// Destination B1 Quest — Hybrid AI Voice Conversation & Coaching Engine
// Works 100% out-of-the-box via Web Speech API + Local NLP Coach, with optional Gemini API upgrade

const GEMINI_KEY_STORAGE = 'destination_b1_gemini_api_key';

export function getSavedGeminiKey() {
  try { return localStorage.getItem(GEMINI_KEY_STORAGE) || ''; } catch (_) { return ''; }
}

export function saveGeminiKey(key) {
  try {
    const clean = String(key || '').trim();
    if (clean) localStorage.setItem(GEMINI_KEY_STORAGE, clean);
    else localStorage.removeItem(GEMINI_KEY_STORAGE);
  } catch (_) {}
}

export function isSpeechRecSupported() {
  return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
}

let activeRecognition = null;

export function stopVoiceCapture() {
  if (activeRecognition) {
    try { activeRecognition.stop(); } catch (_) {}
    activeRecognition = null;
  }
}

export function startVoiceCapture({ lang = 'en-US', onInterim, onResult, onError, onEnd }) {
  stopVoiceCapture();
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    onError?.('Trình duyệt này chưa hỗ trợ nhận diện giọng nói. Bạn có thể gõ câu trả lời bên dưới!');
    return null;
  }
  const rec = new SR();
  rec.lang = lang;
  rec.interimResults = true;
  rec.continuous = false;
  rec.maxAlternatives = 1;

  let finalTranscript = '';
  let finalConfidence = 0.85;

  rec.onresult = event => {
    let interim = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const res = event.results[i];
      if (res.isFinal) {
        finalTranscript += res[0].transcript;
        if (typeof res[0].confidence === 'number' && res[0].confidence > 0) {
          finalConfidence = res[0].confidence;
        }
      } else {
        interim += res[0].transcript;
      }
    }
    if (interim) onInterim?.(finalTranscript + interim);
    if (finalTranscript.trim()) {
      onResult?.(finalTranscript.trim(), finalConfidence);
    }
  };

  rec.onerror = event => {
    const msg = event.error === 'not-allowed'
      ? 'Bạn chưa cấp quyền Micro cho trình duyệt. Hãy bật quyền Micro hoặc gõ câu trả lời.'
      : event.error === 'no-speech'
        ? 'Chưa nghe thấy giọng nói. Hãy bấm Micro và nói to, rõ hơn nhé!'
        : `Lỗi Micro (${event.error}). Bạn có thể thử lại hoặc gõ câu trả lời.`;
    onError?.(msg);
  };

  rec.onend = () => {
    activeRecognition = null;
    onEnd?.();
  };

  activeRecognition = rec;
  try {
    rec.start();
  } catch (_) {
    onError?.('Không thể khởi động Micro. Vui lòng thử lại.');
  }
  return rec;
}

const GRAMMAR_RULES = [
  { re: /\bi\s+is\b/i, msg: 'Chủ ngữ "I" đi với "am" (không dùng "I is").', fix: t => t.replace(/\bi\s+is\b/gi, 'I am') },
  { re: /\b(he|she|it)\s+are\b/i, msg: 'Chủ ngữ số ít (he/she/it) đi với "is" (không dùng "are").', fix: t => t.replace(/\b(he|she|it)\s+are\b/gi, '$1 is') },
  { re: /\b(you|we|they)\s+is\b/i, msg: 'Chủ ngữ (you/we/they) đi với "are" (không dùng "is").', fix: t => t.replace(/\b(you|we|they)\s+is\b/gi, '$1 are') },
  { re: /\bi\s+(?:am|'m)\s+(like|love|want|need|know|agree|work|live|go|have)\b/i, msg: 'Không dùng "am + V nguyên mẫu" ở thì hiện tại đơn (ví dụ: nói "I like / I work", không nói "I am like / I am work").', fix: t => t.replace(/\bi\s+(?:am|'m)\s+(like|love|want|need|know|agree|work|live|go|have)\b/gi, 'I $1') },
  { re: /\b(can|could|would|should|must|will)\s+to\s+([a-z]+)/i, msg: 'Sau động từ khuyết thiếu (can/could/would/should/will) dùng V nguyên mẫu, KHÔNG có "to".', fix: t => t.replace(/\b(can|could|would|should|must|will)\s+to\s+([a-z]+)/gi, '$1 $2') },
  { re: /\bvery\s+(like|love|want|enjoy)\b/i, msg: 'Không dùng "very" trước động từ — hãy dùng "really like/love" hoặc "like ... very much".', fix: t => t.replace(/\bvery\s+(like|love|want|enjoy)\b/gi, 'really $1') },
  { re: /\bgo\s+to\s+(home|abroad)\b/i, msg: 'Trước "home / abroad" không dùng giới từ "to" → nói "go home / go abroad".', fix: t => t.replace(/\bgo\s+to\s+(home|abroad)\b/gi, 'go $1') },
  { re: /\blisten\s+music\b/i, msg: 'Động từ "listen" luôn đi với giới từ "to" → "listen to music".', fix: t => t.replace(/\blisten\s+music\b/gi, 'listen to music') },
  { re: /\bthanks\s+you\b/i, msg: 'Dùng "Thank you" (không có s) hoặc "Thanks" (không có you).', fix: t => t.replace(/\bthanks\s+you\b/gi, 'Thank you') },
  { re: /\bmore\s+(better|easier|faster|cheaper|bigger)\b/i, msg: 'Tránh so sánh hơn kép — bỏ "more" trước better/easier/faster.', fix: t => t.replace(/\bmore\s+(better|easier|faster|cheaper|bigger)\b/gi, '$1') },
  { re: /\bmarried\s+with\b/i, msg: 'Dùng "married TO" (không dùng "married with").', fix: t => t.replace(/\bmarried\s+with\b/gi, 'married to') },
  { re: /\bhave\s+(\d+)\s+years\s+old\b/i, msg: 'Nói tuổi bằng động từ "be": "I am ... years old" (không dùng "have").', fix: t => t.replace(/\bhave\s+(\d+)\s+years\s+old\b/gi, 'am $1 years old') }
];

function localEvaluateTurn(userText, confidence, viaMic, lesson, turnIndex) {
  const clean = String(userText || '').trim();
  const lower = clean.toLowerCase();
  const words = clean.split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  // 1. Vocabulary check against lesson vocab
  const vocabList = lesson.vocab || [];
  const usedVocab = vocabList.filter(v => {
    const core = v.word.toLowerCase().replace(/\(.*?\)/g, '').trim();
    return core && lower.includes(core);
  });
  const suggestedVocab = vocabList.filter(v => !usedVocab.includes(v)).slice(0, 2);

  // 2. Grammar rule check
  const grammarIssues = [];
  let fixedText = clean;
  for (const rule of GRAMMAR_RULES) {
    if (rule.re.test(clean)) {
      grammarIssues.push(rule.msg);
      fixedText = rule.fix(fixedText);
    }
  }
  const hasPolite = /\b(please|could you|would you|thank|thanks|excuse me|sorry|sure|certainly|i'd like|i would like|nice to)\b/i.test(clean);

  // 3. Scores (1..10)
  let scorePron = viaMic
    ? Math.max(5, Math.min(10, Math.round((confidence || 0.8) * 10)))
    : (wordCount >= 4 ? 8 : 7);

  let scoreVocab = Math.min(10, 6 + Math.min(2, usedVocab.length) + (wordCount >= 6 ? 1 : 0) + (hasPolite ? 1 : 0));
  if (wordCount <= 2) scoreVocab = Math.min(scoreVocab, 5);

  let scoreGrammar = Math.max(4, 9 - grammarIssues.length * 2 - (wordCount <= 2 ? 2 : 0));
  if (wordCount >= 5 && grammarIssues.length === 0) scoreGrammar = Math.min(10, scoreGrammar + 1);

  // 4. Good points (Từ tốt...)
  const goodPoints = [];
  if (wordCount >= 5) goodPoints.push('Câu trả lời đủ ý, mạch lạc và đúng ngữ cảnh hội thoại.');
  else goodPoints.push('Bạn đã phản xạ trả lời kịp thời theo tình huống.');
  if (hasPolite) goodPoints.push('Sử dụng từ ngữ lịch sự, tự nhiên như người bản xứ.');
  if (usedVocab.length > 0) {
    goodPoints.push(`Vận dụng tốt từ vựng trọng tâm của bài: ${usedVocab.map(v => `"${v.word}"`).join(', ')}.`);
  }
  if (viaMic && confidence >= 0.85) {
    goodPoints.push(`Giọng nói rõ ràng (độ nhận diện giọng nói ${Math.round(confidence * 100)}%).`);
  }
  if (grammarIssues.length === 0 && wordCount >= 4) {
    goodPoints.push('Cấu trúc câu cơ bản chính xác, không mắc lỗi ngữ pháp phổ biến.');
  }

  // 5. Pronunciation feedback
  const thWords = words.filter(w => /th/i.test(w)).slice(0, 2);
  let pronunciation;
  if (viaMic) {
    const pct = Math.round((confidence || 0.8) * 100);
    if (pct >= 88) {
      pronunciation = `Rất tốt (${pct}% rõ ràng)! ${thWords.length ? `Chú ý giữ nhẹ đầu lưỡi ở âm "th" trong "${thWords.join(', ')}" và bật rõ âm cuối (-s/-t/-d).` : 'Nhịp nói đều và dễ nghe — hãy giữ âm cuối (-s/-ed/-t) thật rõ.'}`;
    } else if (pct >= 72) {
      pronunciation = `Khá ổn (${pct}% rõ ràng), nhưng một vài từ hơi lướt nhanh. Hãy nói chậm hơn 10%, nhấn đúng trọng âm từ và đọc rõ âm cuối${thWords.length ? ` (đặc biệt âm "th" trong "${thWords.join(', ')}")` : ''}.`;
    } else {
      pronunciation = `Chưa rõ lắm (${pct}% độ nhận diện). Hãy bấm nghe câu mẫu bên dưới, luyện tách từng cụm 2–3 từ và bật rõ nguyên âm + phụ âm cuối.`;
    }
  } else {
    const sampleIpa = (suggestedVocab[0] || vocabList[0]);
    pronunciation = `Bạn đang gõ chữ — hãy bấm nút Micro 🎙️ để AI chấm giọng nói trực tiếp nhé! Mẹo phát âm bài này: chú ý đọc chuẩn ${sampleIpa ? `"${sampleIpa.word}" ${sampleIpa.ipa}` : 'trọng âm và âm cuối'}.`;
  }

  // 6. Vocabulary feedback
  const vocabulary = usedVocab.length > 0
    ? `Tốt! Bạn đã dùng ${usedVocab.length} cụm từ trong bài (${usedVocab.map(v => v.word).join(', ')}). Để phong phú hơn, lần tới thử ghép thêm: ${suggestedVocab.map(v => `"${v.word}" (${v.meaning})`).join(' hoặc ')}.`
    : `Từ vựng ở mức cơ bản${wordCount <= 3 ? ' và hơi ngắn' : ''}. Nên lồng ghép thêm từ khóa của chủ đề này để tự nhiên hơn: ${suggestedVocab.map(v => `"${v.word}" (${v.meaning})`).join(', ')}.`;

  // 7. Grammar feedback
  let grammar;
  if (grammarIssues.length > 0) {
    grammar = `Cần sửa ${grammarIssues.length} điểm: ${grammarIssues.join(' ')}`;
  } else if (wordCount <= 3) {
    grammar = 'Câu còn quá ngắn (dạng cụm từ). Hãy mở rộng thành câu đầy đủ Chủ ngữ + Động từ + Tân ngữ để giao tiếp lịch sự và chuyên nghiệp hơn.';
  } else {
    grammar = 'Ngữ pháp ổn định và dễ hiểu! Có thể nâng cấp thêm bằng các cấu trúc lịch sự như "Could I...", "I would like to...", "Actually, ...".';
  }

  // 8. Better native version
  const patternPick = (lesson.patterns || [])[turnIndex % Math.max(1, (lesson.patterns || []).length)];
  const betterVersion = grammarIssues.length > 0
    ? (fixedText.charAt(0).toUpperCase() + fixedText.slice(1) + (/[.!?]$/.test(fixedText) ? '' : '.'))
    : (patternPick ? patternPick.en.replace(/\[.*?\]/g, '...') : clean);

  return {
    good: goodPoints.join(' '),
    pronunciation,
    vocabulary,
    grammar,
    betterVersion,
    scorePron,
    scoreVocab,
    scoreGrammar,
    engine: 'local'
  };
}

export async function evaluateUserTurn({ userText, confidence = 0.85, viaMic = false, lesson, turnIndex, nextAiTurn }) {
  const apiKey = getSavedGeminiKey();
  if (apiKey) {
    try {
      const prompt = `Bạn là giáo viên tiếng Anh giao tiếp bản xứ thân thiện. Học viên người Việt đang luyện chủ đề "${lesson.title}" (${lesson.category === 'office' ? 'Văn phòng' : 'Hằng ngày'}).
Câu hỏi của AI vừa hỏi: "${lesson.aiScenario?.turns?.[turnIndex]?.ai || ''}"
Câu trả lời của học viên (${viaMic ? `nói qua micro, độ rõ ${Math.round(confidence * 100)}%` : 'gõ văn bản'}): "${userText}"
Hãy trả về ĐÚNG 1 JSON hợp lệ (không markdown) với các trường:
{
  "good": "Nhận xét điểm tốt bằng tiếng Việt (1-2 câu cụ thể)",
  "pronunciation": "Nhận xét phát âm / âm cuối / trọng âm bằng tiếng Việt (1-2 câu)",
  "vocabulary": "Nhận xét từ vựng đã dùng & gợi ý 1-2 từ tự nhiên hơn bằng tiếng Việt",
  "grammar": "Nhận xét ngữ pháp từ tốt đến lỗi cần sửa bằng tiếng Việt",
  "betterVersion": "1 câu tiếng Anh tự nhiên chuẩn bản xứ sửa từ ý của học viên",
  "scorePron": 8,
  "scoreVocab": 8,
  "scoreGrammar": 8,
  "naturalReply": "${nextAiTurn ? '1 câu tiếng Anh tự nhiên phản hồi ý học viên và nối mượt sang ý: ' + nextAiTurn.ai : '1 câu tiếng Anh khen ngợi và kết thúc cuộc hội thoại tự nhiên'}"
}`;
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: 'application/json', temperature: 0.4 }
        })
      });
      if (res.ok) {
        const data = await res.json();
        const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (raw) {
          const parsed = JSON.parse(raw);
          return {
            good: parsed.good || 'Phản xạ tự nhiên!',
            pronunciation: parsed.pronunciation || 'Giọng nói dễ nghe.',
            vocabulary: parsed.vocabulary || 'Từ vựng phù hợp ngữ cảnh.',
            grammar: parsed.grammar || 'Cấu trúc câu rõ ràng.',
            betterVersion: parsed.betterVersion || userText,
            scorePron: Number(parsed.scorePron) || 8,
            scoreVocab: Number(parsed.scoreVocab) || 8,
            scoreGrammar: Number(parsed.scoreGrammar) || 8,
            naturalReply: parsed.naturalReply || null,
            engine: 'gemini'
          };
        }
      }
    } catch (_) {
      // Fallback gracefully to local coach
    }
  }
  return localEvaluateTurn(userText, confidence, viaMic, lesson, turnIndex);
}
