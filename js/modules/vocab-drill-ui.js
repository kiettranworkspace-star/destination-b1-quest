// HiNo English — Pure Vocabulary Mastery Drill UI Module (v230)
// Independent 10-streak no-hint vocabulary mastery track with:
// - 3-tier verdict: exact (green), close synonym / form variant (yellow warning: -1 streak or mastered-review warning until limit), wrong (red: reset both sides).
// - Full POS + contextual example sentences in feedback (2+ senses => 2+ examples).

export const VOCAB_DRILL_STREAK_TARGET = 10;

// Tight, high-precision synonym groups (strictly close equivalents, no loose/vague pairings)
const TIGHT_SYNONYM_GROUPS = [
  ['intersection', 'crossroads', 'crossroad', 'junction'],
  ['memorial', 'monument', 'shrine'],
  ['urban', 'metropolitan', 'municipal'],
  ['rural', 'countryside', 'rustic'],
  ['suburb', 'suburbs', 'outskirts'],
  ['journey', 'trip', 'voyage', 'excursion', 'tour'],
  ['purchase', 'buy', 'acquire'],
  ['cheap', 'inexpensive', 'affordable'],
  ['expensive', 'costly', 'pricey'],
  ['begin', 'start', 'commence'],
  ['finish', 'complete', 'end', 'conclude'],
  ['assist', 'help', 'aid'],
  ['repair', 'fix', 'mend'],
  ['choose', 'select', 'pick'],
  ['discover', 'find', 'uncover'],
  ['difficult', 'hard', 'tough', 'challenging'],
  ['easy', 'simple', 'effortless'],
  ['fast', 'quick', 'rapid', 'swift'],
  ['big', 'large', 'huge', 'enormous', 'giant', 'massive'],
  ['small', 'little', 'tiny', 'miniature'],
  ['happy', 'glad', 'joyful', 'cheerful', 'delighted'],
  ['sad', 'unhappy', 'sorrowful', 'depressed'],
  ['angry', 'mad', 'furious', 'annoyed', 'irritated'],
  ['afraid', 'scared', 'frightened', 'terrified', 'fearful'],
  ['smart', 'clever', 'intelligent', 'bright'],
  ['famous', 'well-known', 'renowned'],
  ['ancient', 'old', 'antique'],
  ['modern', 'contemporary'],
  ['annual', 'yearly'],
  ['frequent', 'regular'],
  ['rare', 'uncommon', 'scarce'],
  ['allow', 'permit', 'let'],
  ['forbid', 'ban', 'prohibit'],
  ['prevent', 'stop', 'avoid'],
  ['increase', 'rise', 'grow', 'boost', 'expand'],
  ['decrease', 'reduce', 'drop', 'decline', 'fall'],
  ['reply', 'respond', 'answer'],
  ['ask', 'inquire', 'enquire'],
  ['explain', 'clarify'],
  ['error', 'mistake', 'fault', 'blunder'],
  ['problem', 'issue', 'trouble', 'difficulty'],
  ['solution', 'answer', 'remedy'],
  ['goal', 'aim', 'target', 'objective'],
  ['benefit', 'advantage', 'gain'],
  ['drawback', 'disadvantage', 'downside'],
  ['job', 'occupation', 'profession', 'career'],
  ['salary', 'wage', 'wages', 'pay', 'income'],
  ['colleague', 'coworker', 'co-worker'],
  ['customer', 'client', 'buyer', 'consumer'],
  ['merchant', 'seller', 'vendor'],
  ['road', 'street', 'avenue', 'lane', 'pathway'],
  ['pavement', 'sidewalk', 'footpath'],
  ['highway', 'motorway', 'freeway', 'expressway'],
  ['flat', 'apartment'],
  ['lift', 'elevator'],
  ['rubbish', 'garbage', 'trash', 'waste', 'litter'],
  ['holiday', 'vacation'],
  ['autumn', 'fall'],
  ['petrol', 'gas', 'gasoline', 'fuel'],
  ['lorry', 'truck'],
  ['queue', 'line'],
  ['shop', 'store'],
  ['cinema', 'movie theater', 'theater'],
  ['biscuit', 'cookie'],
  ['sweets', 'candy'],
  ['chemist', 'pharmacy', 'drugstore'],
  ['underground', 'subway', 'metro'],
  ['taxi', 'cab'],
  ['timetable', 'schedule'],
  ['luggage', 'baggage'],
  ['post', 'mail'],
  ['wardrobe', 'closet'],
  ['curtain', 'drape'],
  ['tap', 'faucet'],
  ['bin', 'trash can', 'dustbin'],
  ['preserve', 'protect', 'conserve', 'safeguard'],
  ['destroy', 'ruin', 'demolish', 'wreck'],
  ['damage', 'harm', 'injure', 'hurt'],
  ['create', 'produce', 'make', 'generate'],
  ['build', 'construct', 'erect'],
  ['need', 'require'],
  ['want', 'desire', 'wish'],
  ['important', 'crucial', 'vital', 'essential', 'significant'],
  ['necessary', 'needed', 'required'],
  ['beautiful', 'gorgeous', 'stunning', 'attractive', 'pretty', 'lovely'],
  ['clean', 'tidy', 'neat', 'spotless'],
  ['dirty', 'filthy', 'messy'],
  ['safe', 'secure'],
  ['dangerous', 'risky', 'hazardous', 'unsafe'],
  ['calm', 'peaceful', 'quiet', 'tranquil', 'serene'],
  ['noisy', 'loud'],
  ['crowded', 'packed', 'congested'],
  ['empty', 'vacant'],
  ['wealthy', 'rich', 'affluent'],
  ['poor', 'impoverished', 'needy'],
  ['ill', 'sick', 'unwell'],
  ['tired', 'exhausted', 'fatigued', 'weary'],
  ['hungry', 'starving'],
  ['delicious', 'tasty', 'yummy'],
  ['clothes', 'clothing', 'garments', 'apparel', 'attire'],
  ['gift', 'present'],
  ['prize', 'award', 'reward'],
  ['chance', 'opportunity', 'possibility'],
  ['choice', 'option', 'alternative'],
  ['idea', 'thought', 'concept', 'notion'],
  ['opinion', 'view', 'viewpoint', 'perspective'],
  ['rule', 'regulation', 'law'],
  ['custom', 'tradition', 'habit'],
  ['resident', 'inhabitant', 'citizen'],
  ['visitor', 'guest', 'tourist'],
  ['pedestrian', 'walker'],
  ['bicycle', 'bike'],
  ['ship', 'vessel', 'boat'],
  ['plane', 'airplane', 'aeroplane', 'aircraft'],
  ['chilly', 'cold', 'freezing'],
  ['warm', 'hot', 'boiling'],
  ['often', 'frequently'],
  ['sometimes', 'occasionally'],
  ['seldom', 'rarely'],
  ['immediately', 'instantly', 'at once', 'right away'],
  ['eventually', 'finally', 'ultimately'],
  ['probably', 'likely', 'perhaps', 'maybe'],
  ['actually', 'in fact', 'really'],
  ['especially', 'particularly'],
  ['however', 'nevertheless', 'nonetheless'],
  ['therefore', 'thus', 'consequently', 'hence'],
  ['although', 'though', 'even though']
];

const UK_US_PAIRS = [
  ['colour', 'color'], ['favour', 'favor'], ['favourite', 'favorite'], ['neighbour', 'neighbor'],
  ['honour', 'honor'], ['humour', 'humor'], ['labour', 'labor'], ['flavour', 'flavor'],
  ['behaviour', 'behavior'], ['centre', 'center'], ['theatre', 'theater'], ['metre', 'meter'],
  ['kilometre', 'kilometer'], ['litre', 'liter'], ['fibre', 'fiber'], ['defence', 'defense'],
  ['offence', 'offense'], ['licence', 'license'], ['practise', 'practice'], ['organise', 'organize'],
  ['realise', 'realize'], ['recognise', 'recognize'], ['apologise', 'apologize'], ['criticise', 'criticize'],
  ['memorise', 'memorize'], ['emphasise', 'emphasize'], ['analyse', 'analyze'], ['catalogue', 'catalog'],
  ['dialogue', 'dialog'], ['programme', 'program'], ['travelling', 'traveling'], ['travelled', 'traveled'],
  ['traveller', 'traveler'], ['cancelled', 'canceled'], ['cancelling', 'canceling'], ['jewellery', 'jewelry'],
  ['grey', 'gray'], ['tyre', 'tire'], ['aeroplane', 'airplane'], ['cheque', 'check'], ['pyjamas', 'pajamas']
];

function stripLeadArticle(s) {
  return String(s || '').toLowerCase().trim().replace(/^(?:a|an|the|to)\s+/, '').replace(/\s+/g, ' ');
}

function singularStem(w) {
  const s = stripLeadArticle(w);
  if (s.length <= 3) return s;
  if (s.endsWith('ies') && s.length > 4) return s.slice(0, -3) + 'y';
  if (/(?:ches|shes|xes|zes|sses|oes)$/.test(s)) return s.slice(0, -2);
  if (s.endsWith('s') && !s.endsWith('ss') && !s.endsWith('us') && !s.endsWith('is')) return s.slice(0, -1);
  return s;
}

function isCloseFormVariant(normA, normB) {
  const a = stripLeadArticle(normA);
  const b = stripLeadArticle(normB);
  if (!a || !b || a === b) return false;
  if (singularStem(a) === singularStem(b)) return true;
  for (const [uk, us] of UK_US_PAIRS) {
    if ((a === uk && b === us) || (a === us && b === uk)) return true;
    if ((singularStem(a) === uk && singularStem(b) === us) || (singularStem(a) === us && singularStem(b) === uk)) return true;
  }
  return false;
}

function isInTightSynonymGroup(normA, normB) {
  const a = stripLeadArticle(normA);
  const b = stripLeadArticle(normB);
  if (!a || !b || a === b) return false;
  const aStem = singularStem(a);
  const bStem = singularStem(b);
  for (const grp of TIGHT_SYNONYM_GROUPS) {
    let hasA = false;
    let hasB = false;
    for (const item of grp) {
      const itStem = singularStem(item);
      if (item === a || itStem === aStem) hasA = true;
      if (item === b || itStem === bStem) hasB = true;
      if (hasA && hasB) return true;
    }
  }
  return false;
}

function extractMeaningClauses(meaning) {
  return String(meaning || '')
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .split(/[,;/|]+/)
    .map(s => s.replace(/\s+/g, ' ').trim())
    .filter(s => s.length >= 3);
}

function broadPos(pos) {
  const p = String(pos || '').toLowerCase().trim();
  if (!p) return '';
  if (p.startsWith('n')) return 'n';
  if (p.startsWith('v')) return 'v';
  if (p.startsWith('adj')) return 'adj';
  if (p.startsWith('adv')) return 'adv';
  return p.split(/[.\s/]/)[0] || '';
}

export function createVocabDrillUi(ctx) {
  function evaluateVocabNearMatch(typedRaw, card, allVocab = null, opts = {}) {
    const allowSynonyms = opts.allowSynonyms !== false;
    const altAnswer = opts.altAnswer || '';
    const expectedRaw = opts.expectedAnswer || card?.word || '';
    const normUser = ctx.normalizeExText(typedRaw);
    const normExp = ctx.normalizeExText(expectedRaw);
    const normAlt = altAnswer ? ctx.normalizeExText(altAnswer) : '';

    if (!normUser) return { status: 'wrong', reason: 'empty' };
    if (normUser === normExp || (normAlt && normUser === normAlt)) {
      return { status: 'exact', reason: 'exact' };
    }

    // 1. Singular/plural or UK/US spelling variant of the exact target word
    if (isCloseFormVariant(normUser, normExp) || (normAlt && isCloseFormVariant(normUser, normAlt))) {
      return { status: 'near', reason: 'form' };
    }

    if (!allowSynonyms) {
      return { status: 'wrong', reason: 'wrong' };
    }

    // 2. Tight curated English synonym clusters
    if (isInTightSynonymGroup(normUser, normExp) || (normAlt && isInTightSynonymGroup(normUser, normAlt))) {
      return { status: 'near', reason: 'dict_synonym' };
    }

    // 3. Same-meaning word already in the user's own vocab deck
    const deckList = ctx.expandVocabToSenseItems(allVocab || ctx.getAllVocab());
    const targetClauses = extractMeaningClauses(card?.meaning);
    const targetPos = broadPos(card?.pos);
    if (targetClauses.length) {
      const userStem = singularStem(normUser);
      for (const other of deckList) {
        const otherNorm = ctx.normalizeExText(other.word);
        if (!otherNorm || otherNorm === normExp) continue;
        if (otherNorm !== normUser && singularStem(otherNorm) !== userStem) continue;
        const otherPos = broadPos(other.pos);
        if (targetPos && otherPos && targetPos !== otherPos) continue;
        const otherClauses = extractMeaningClauses(other.meaning);
        const shared = otherClauses.some(oc => targetClauses.includes(oc));
        if (shared) {
          return { status: 'near', reason: 'deck_synonym' };
        }
      }
    }

    return { status: 'wrong', reason: 'wrong' };
  }

  function getVocabDrillWeight(wordId) {
    const st = ctx.getVocabMasteryStat(wordId);
    const decayTable = [1.0, 0.88, 0.76, 0.64, 0.52, 0.41, 0.31, 0.22, 0.14, 0.08];
    const streak = Math.max(0, Number(st.drillStreak) || 0);
    let w = streak < decayTable.length ? decayTable[streak] : 0.05;
    const lastTs = Date.parse(st.lastDrillAt || 0) || 0;
    if (lastTs > 0 && Date.now() - lastTs > 86400000) {
      w = Math.min(1.0, w * 1.25);
    }
    return w;
  }

  function getDrillPendingPool(allVocab) {
    const deck = ctx.expandVocabToSenseItems(allVocab || ctx.getAllVocab());
    return deck.filter(item => {
      const pid = item.parentId ?? item.id;
      const st = ctx.getVocabMasteryStat(pid);
      return !st.drillMastered;
    });
  }

  function pickQuestionTypeForCard(card, subMode = 'auto') {
    if (subMode === 'vi2en') return 'drill_vi2en';
    if (subMode === 'listen') return 'drill_listen';
    if (subMode === 'en2vi') return 'drill_en2vi';
    const pid = card.parentId ?? card.id;
    const st = ctx.getVocabMasteryStat(pid);
    const streak = Math.max(0, Number(st.drillStreak) || 0);
    const r = Math.random();
    if (streak < 2) {
      if (r < 0.34) return 'drill_en2vi';
      if (r < 0.72) return 'drill_vi2en';
      return 'drill_listen';
    }
    if (r < 0.52) return 'drill_vi2en';
    if (r < 0.84) return 'drill_listen';
    return 'drill_en2vi';
  }

  function buildDrillQuestion(card, allSenses, subMode = 'auto') {
    const qType = pickQuestionTypeForCard(card, subMode);
    const base = {
      type: qType,
      card,
      answered: false,
      isCorrect: false,
      verdict: 'pending', // 'exact' | 'near' | 'wrong'
      nearReason: '',
      nearNote: '',
      nearDemoted: false,
      userAnswer: '',
      skipped: false
    };
    if (qType === 'drill_en2vi') {
      const targetNorm = ctx.normalizeExText(card.word);
      const targetMeaning = String(card.meaning || '').trim().toLowerCase();
      const distractors = ctx.shuffleArr(
        allSenses.filter(other =>
          ctx.normalizeExText(other.word) !== targetNorm &&
          String(other.meaning || '').trim().toLowerCase() !== targetMeaning &&
          String(other.meaning || '').trim().length > 0
        )
      ).slice(0, 3);
      const options = ctx.shuffleArr([
        { label: String(card.meaning || '').trim(), correct: true },
        ...distractors.map(d => ({ label: String(d.meaning || '').trim(), correct: false }))
      ]);
      return { ...base, options };
    }
    return base;
  }

  function createVocabDrillRound(allVocab = null, subMode = null, customPool = null) {
    const activeSub = subMode || 'auto';
    const vocabList = allVocab || ctx.getAllVocab();
    const allSenses = ctx.expandVocabToSenseItems(vocabList);
    const isRetry = Array.isArray(customPool) && customPool.length > 0;
    const rawPool = isRetry ? customPool : getDrillPendingPool(vocabList);

    if (!rawPool.length) {
      return {
        subMode: activeSub,
        questions: [],
        index: 0,
        score: 0,
        streak: 0,
        bestStreak: 0,
        xpEarned: 0,
        missedCards: [],
        finished: false
      };
    }

    const seen = new Set();
    const uniquePool = [];
    for (const item of ctx.shuffleArr(rawPool)) {
      const wKey = ctx.normalizeExText(item.word);
      const pKey = String(item.parentId ?? item.id ?? '');
      if ((wKey && seen.has('w:' + wKey)) || (pKey && seen.has('p:' + pKey))) continue;
      if (wKey) seen.add('w:' + wKey);
      if (pKey) seen.add('p:' + pKey);
      uniquePool.push(item);
    }

    const roundSize = isRetry ? uniquePool.length : Math.min(15, uniquePool.length);
    const picked = isRetry
      ? uniquePool.slice(0, roundSize)
      : ctx.pickWeightedUniqueVocab(uniquePool, roundSize, (it) => getVocabDrillWeight(it.parentId ?? it.id));

    return {
      subMode: activeSub,
      questions: picked.map(card => buildDrillQuestion(card, allSenses, activeSub)),
      index: 0,
      score: 0,
      streak: 0,
      bestStreak: 0,
      xpEarned: 0,
      missedCards: [],
      finished: false
    };
  }

  function recordVocabDrillOutcome(q, verdictInput) {
    if (!q || !q.card) return;
    const verdict = typeof verdictInput === 'boolean' ? (verdictInput ? 'exact' : 'wrong') : verdictInput;
    const pid = q.card.parentId ?? q.card.id;
    if (pid === undefined || pid === null) return;
    const now = new Date().toISOString();
    const stat = ctx.getVocabMasteryStat(pid);
    const maxMasteredWrongs = Math.max(1, Number(ctx.MASTERED_MAX_ALLOWED_WRONGS) || 3);

    const dayKey = ctx.todayKey();
    if (!ctx.state.dailyHistory || typeof ctx.state.dailyHistory !== 'object') ctx.state.dailyHistory = {};
    const prevDay = ctx.state.dailyHistory[dayKey] || { xp: 0, exercises: 0, words: 0 };
    ctx.state.dailyHistory[dayKey] = {
      xp: Math.max(Number(prevDay.xp) || 0, Number(ctx.state.dailyXp) || 0),
      exercises: (Number(prevDay.exercises) || 0) + 1,
      words: (Number(prevDay.words) || 0) + (verdict === 'exact' ? 1 : 0)
    };

    try { ctx.triggerExerciseHaptic(verdict === 'exact'); } catch (_) {}

    if (verdict === 'exact') {
      const nextDrillStreak = (Number(stat.drillStreak) || 0) + 1;
      const patch = {
        drillStreak: nextDrillStreak,
        totalCorrect: (Number(stat.totalCorrect) || 0) + 1,
        lastDrillAt: now,
        lastCorrectAt: now
      };
      if (nextDrillStreak >= VOCAB_DRILL_STREAK_TARGET) {
        patch.drillMastered = true;
        patch.drillMasteredAt = now;
        ctx.state.vocabStatus[pid] = 'mastered';
        if (!stat.masteredAt) patch.masteredAt = now;
        ctx.setVocabMasteryStat(pid, patch);
        ctx.dedupeMasteredVocab();
        ctx.showToast(`🏆 "${q.card.word}" đạt ${VOCAB_DRILL_STREAK_TARGET}/${VOCAB_DRILL_STREAK_TARGET} không gợi ý → Chuyển sang Đã thuộc!`);
      } else {
        if (ctx.getVocabStatus(pid) === 'new') {
          ctx.state.vocabStatus[pid] = 'learning';
        }
        ctx.setVocabMasteryStat(pid, patch);
      }
      ctx.saveState();
      return;
    }

    if (verdict === 'near') {
      const isMasteredWord = Boolean(stat.drillMastered || stat.exerciseMastered || ctx.getVocabStatus(pid) === 'mastered');
      if (isMasteredWord) {
        const nextWrongs = (Number(stat.masteredReviewWrongs) || 0) + 1;
        if (nextWrongs > maxMasteredWrongs) {
          q.nearDemoted = true;
          q.nearNote = `Đã chạm quá ${maxMasteredWrongs}/${maxMasteredWrongs} lần cảnh báo ở mục Đã thuộc → Buộc trả về cả 2 bên (0/10 & 0/5).`;
          ctx.resetWordBothSidesOnWrong(pid, q.card.word);
        } else {
          ctx.setVocabMasteryStat(pid, {
            masteredReviewWrongs: nextWrongs,
            lastDrillAt: now
          });
          q.nearNote = `Cảnh báo mục Đã thuộc (lần ${nextWrongs}/${maxMasteredWrongs}) · Vượt quá ${maxMasteredWrongs} lần sẽ trả về cả 2 bên về 0.`;
          ctx.saveState();
        }
      } else {
        const prevStreak = Math.max(0, Number(stat.drillStreak) || 0);
        const nextStreak = Math.max(0, prevStreak - 1);
        ctx.setVocabMasteryStat(pid, {
          drillStreak: nextStreak,
          lastDrillAt: now
        });
        q.nearNote = prevStreak > 0
          ? `Lùi tiến độ đúng lại 1 bước (${prevStreak} → ${nextStreak}/${VOCAB_DRILL_STREAK_TARGET}), không reset về 0.`
          : `Chưa cộng tiến độ (0/${VOCAB_DRILL_STREAK_TARGET}), bên Bài tập giữ nguyên.`;
        ctx.saveState();
      }
      return;
    }

    // Wrong / skipped: reset BOTH sides (0/10 & 0/5)
    ctx.resetWordBothSidesOnWrong(pid, q.card.word);
  }

  function submitDrillTyping(round, rawInput, isSkip = false) {
    if (!round || round.finished) return;
    const q = round.questions[round.index];
    if (!q || q.answered) return;
    const typed = String(rawInput || '').trim();

    let evalRes = { status: 'wrong', reason: isSkip ? 'skip' : 'wrong' };
    if (!isSkip && typed.length > 0) {
      evalRes = evaluateVocabNearMatch(typed, q.card, ctx.getAllVocab(), {
        allowSynonyms: q.type !== 'drill_listen'
      });
    }

    q.answered = true;
    q.verdict = evalRes.status;
    q.nearReason = evalRes.reason || '';
    q.isCorrect = evalRes.status === 'exact';
    q.userAnswer = typed;
    q.skipped = Boolean(isSkip);

    if (evalRes.status === 'exact') {
      round.score++;
      round.streak++;
      round.bestStreak = Math.max(round.bestStreak, round.streak);
      round.xpEarned += 6;
      ctx.awardXp(6);
      ctx.playSound('correct', ctx.state.soundEnabled);
    } else if (evalRes.status === 'near') {
      round.streak = Math.max(0, round.streak - 1);
      round.missedCards.push(q.card);
      ctx.playSound('click', ctx.state.soundEnabled);
    } else {
      round.streak = 0;
      round.missedCards.push(q.card);
      ctx.playSound('wrong', ctx.state.soundEnabled);
    }

    recordVocabDrillOutcome(q, evalRes.status);
    if (ctx.state.soundEnabled && q.card.word) {
      try { ctx.speakEnglish(q.card.word); } catch (_) {}
    }
    ctx.render();
  }

  function submitDrillOption(round, optionIdx) {
    if (!round || round.finished) return;
    const q = round.questions[round.index];
    if (!q || q.answered || !Array.isArray(q.options)) return;
    const opt = q.options[optionIdx];
    if (!opt) return;

    q.answered = true;
    q.selectedIdx = optionIdx;
    q.isCorrect = Boolean(opt.correct);
    q.verdict = q.isCorrect ? 'exact' : 'wrong';
    q.userAnswer = opt.label;

    if (q.isCorrect) {
      round.score++;
      round.streak++;
      round.bestStreak = Math.max(round.bestStreak, round.streak);
      round.xpEarned += 5;
      ctx.awardXp(5);
      ctx.playSound('correct', ctx.state.soundEnabled);
    } else {
      round.streak = 0;
      round.missedCards.push(q.card);
      ctx.playSound('wrong', ctx.state.soundEnabled);
    }

    recordVocabDrillOutcome(q, q.verdict);
    if (ctx.state.soundEnabled && q.card.word) {
      try { ctx.speakEnglish(q.card.word); } catch (_) {}
    }
    ctx.render();
  }

  function advanceDrillQuestion(round) {
    if (!round) return;
    if (round.index + 1 >= round.questions.length) {
      round.finished = true;
      ctx.render();
      return;
    }
    round.index++;
    ctx.render();
    const nextQ = round.questions[round.index];
    if (nextQ && nextQ.type === 'drill_listen' && ctx.state.soundEnabled && nextQ.card?.word) {
      setTimeout(() => { try { ctx.speakEnglish(nextQ.card.word); } catch (_) {} }, 180);
    }
    setTimeout(() => {
      const inp = document.getElementById('fc-drill-input');
      if (inp) inp.focus();
    }, 60);
  }

  function buildSenseExamplesHtml(card, allVocab) {
    const pid = card.parentId ?? card.id;
    const allSenses = ctx.expandVocabToSenseItems(allVocab || ctx.getAllVocab())
      .filter(s => String(s.parentId ?? s.id) === String(pid));
    const list = allSenses.length ? allSenses : [card];

    if (list.length === 1) {
      const s = list[0];
      const posTxt = ctx.formatVocabPosVi(s.pos);
      return `
        <div class="fc-drill-fb-word">
          <span class="en-text"><strong>${ctx.escapeHtml(s.word)}</strong></span>
          ${posTxt ? `<span class="fc-drill-fb-pos">${ctx.escapeHtml(posTxt)}</span>` : ''}
          ${s.ipa ? `<span class="fc-drill-fb-ipa">${ctx.escapeHtml(s.ipa)}</span>` : ''}
          <span>— ${ctx.escapeHtml(s.meaning)}</span>
        </div>
        ${s.example ? `
          <div class="fc-drill-fb-example">
            <div class="fc-drill-fb-ex-row">
              <span class="fc-drill-fb-ex-en en-text">💬 "${ctx.escapeHtml(s.example)}"</span>
              <button type="button" class="fc-drill-ex-speak" data-drill-speak="${ctx.escapeHtml(s.example)}" title="Nghe câu ví dụ">🔊</button>
            </div>
            ${s.exampleVi ? `<div class="fc-drill-fb-ex-vi">→ ${ctx.escapeHtml(s.exampleVi)}</div>` : ''}
          </div>
        ` : ''}
      `;
    }

    return `
      <div class="fc-drill-fb-word">
        <span class="en-text"><strong>${ctx.escapeHtml(card.word)}</strong></span>
        ${card.ipa ? `<span class="fc-drill-fb-ipa">${ctx.escapeHtml(card.ipa)}</span>` : ''}
        <span class="fc-drill-fb-multi-tag">${list.length} nghĩa</span>
      </div>
      <div class="fc-drill-fb-senses">
        ${list.map((s, idx) => {
          const posTxt = ctx.formatVocabPosVi(s.pos);
          return `
            <div class="fc-drill-fb-sense-item">
              <div class="fc-drill-fb-sense-head">
                <span class="fc-drill-fb-sense-num">Nghĩa ${idx + 1}</span>
                ${posTxt ? `<span class="fc-drill-fb-pos">${ctx.escapeHtml(posTxt)}</span>` : ''}
                <span class="fc-drill-fb-sense-mean">${ctx.escapeHtml(s.meaning)}</span>
              </div>
              ${s.example ? `
                <div class="fc-drill-fb-ex-row">
                  <span class="fc-drill-fb-ex-en en-text">💬 "${ctx.escapeHtml(s.example)}"</span>
                  <button type="button" class="fc-drill-ex-speak" data-drill-speak="${ctx.escapeHtml(s.example)}" title="Nghe câu ví dụ">🔊</button>
                </div>
                ${s.exampleVi ? `<div class="fc-drill-fb-ex-vi">→ ${ctx.escapeHtml(s.exampleVi)}</div>` : ''}
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderVocabDrillStage(allVocab) {
    const vocabList = allVocab || ctx.getAllVocab();
    const totalWords = vocabList.length;
    const drillMasteredCount = vocabList.filter(v => ctx.getVocabMasteryStat(v.id).drillMastered).length;
    const activeSub = 'auto';

    if (!ctx.ui.fcDrillRound) {
      ctx.ui.fcDrillRound = createVocabDrillRound(vocabList, activeSub);
    }
    const round = ctx.ui.fcDrillRound;

    if (!round || !round.questions || !round.questions.length) {
      return `
        <div class="fc-drill-stage">
        <section class="card fc-drill-shell">
          <div class="fc-drill-empty">
            <div class="fc-drill-empty-icon">🏆</div>
            <h3>Xuất sắc! Sếp đã đạt chuẩn 10/10 toàn bộ ${totalWords} từ vựng!</h3>
            <p>Mọi từ trong kho đều đã vượt qua bài kiểm tra thuộc hẳn không gợi ý. Thêm từ mới hoặc ôn lại trong mục Bài tập bất cứ lúc nào.</p>
            <button type="button" class="btn-3d btn-indigo btn-sm" data-fc-view="cards">← Quay lại Lật thẻ SRS</button>
          </div>
        </section>
        </div>
      `;
    }

    if (round.finished) {
      const total = round.questions.length;
      const pct = Math.round((round.score / Math.max(1, total)) * 100);
      const uniqueMissed = [];
      const seenMissed = new Set();
      for (const c of (round.missedCards || [])) {
        const k = String(c.parentId ?? c.id);
        if (!seenMissed.has(k)) { seenMissed.add(k); uniqueMissed.push(c); }
      }
      return `
        <div class="fc-drill-stage">
        <section class="card fc-drill-shell">
          <div class="fc-drill-summary">
            <div class="fc-drill-score-ring">${round.score}<span>/${total}</span></div>
            <h3>${pct >= 90 ? '🔥 Thuộc chắc như đinh đóng cột!' : pct >= 65 ? '👍 Tiến bộ rõ rệt, giữ nhịp không gợi ý!' : '💪 Ôn lại ngay các từ chưa chuẩn để ghi nhớ sâu hơn!'}</h3>
            <p>Độ chính xác <strong>${pct}%</strong> · Chuỗi đúng dài nhất <strong>${round.bestStreak}</strong> · Thưởng <strong>+${round.xpEarned} XP</strong></p>
            ${uniqueMissed.length ? `
              <div class="fc-drill-missed-box">
                <div class="fc-drill-missed-title">Các từ cần ôn lại trong vòng vừa rồi:</div>
                <div class="fc-drill-missed-list">
                  ${uniqueMissed.map(c => `<span class="fc-drill-missed-chip"><strong>${ctx.escapeHtml(c.word)}</strong> — ${ctx.escapeHtml(c.meaning)}</span>`).join('')}
                </div>
              </div>
            ` : ''}
            <div class="fc-drill-summary-actions">
              ${uniqueMissed.length ? `<button type="button" class="btn-3d btn-amber btn-sm" data-drill-retry-missed="1">🔁 Ôn lại ngay ${uniqueMissed.length} từ cần luyện</button>` : ''}
              <button type="button" class="btn-3d btn-indigo btn-sm" data-drill-new-round="1">⚡ Vòng ôn mới (15 từ)</button>
              <button type="button" class="btn-3d btn-white btn-sm" data-fc-view="cards">🃏 Về Lật thẻ</button>
            </div>
          </div>
        </section>
        </div>
      `;
    }

    const q = round.questions[round.index];
    const card = q.card;
    const pid = card.parentId ?? card.id;
    const st = ctx.getVocabMasteryStat(pid);
    const curDrillStreak = Math.max(0, Number(st.drillStreak) || 0);
    const curExStreak = Math.max(0, Number(st.correctStreak) || 0);
    const progressPct = Math.round(((round.index + (q.answered ? 1 : 0)) / Math.max(1, round.questions.length)) * 100);
    const posLabel = ctx.formatVocabPosVi(card.pos);

    const typeLabel = q.type === 'drill_vi2en'
      ? '⌨️ Nghĩa Việt → Gõ từ tiếng Anh (Không gợi ý)'
      : q.type === 'drill_listen'
        ? '🎧 Nghe phát âm → Gõ chính xác từ (Không gợi ý)'
        : '🔤 Nhìn từ tiếng Anh → Chọn nghĩa đúng (Không gợi ý)';

    let promptHtml = '';
    let interactionHtml = '';

    if (q.type === 'drill_vi2en') {
      promptHtml = `
        <div class="fc-drill-prompt-box">
          <div class="fc-drill-pos-chip">${ctx.escapeHtml(posLabel)}</div>
          <div class="fc-drill-prompt-main">${ctx.escapeHtml(card.meaning)}</div>
        </div>
      `;
    } else if (q.type === 'drill_listen') {
      promptHtml = `
        <div class="fc-drill-prompt-box is-listen">
          <div class="fc-drill-pos-chip">${ctx.escapeHtml(posLabel)}</div>
          <button type="button" class="btn-3d btn-indigo fc-drill-speak-btn" data-drill-speak="${ctx.escapeHtml(card.word)}">
            🔊 Nghe phát âm từ cần gõ
          </button>
          <div class="fc-drill-listen-sub">Bấm để nghe lại · Gõ chính xác mặt chữ tiếng Anh</div>
        </div>
      `;
    } else {
      promptHtml = `
        <div class="fc-drill-prompt-box">
          <div class="fc-drill-pos-chip">${ctx.escapeHtml(posLabel)}</div>
          <div class="fc-drill-prompt-main en-text">${ctx.escapeHtml(card.word)}</div>
          ${card.ipa ? `<div class="fc-drill-ipa">${ctx.escapeHtml(card.ipa)}</div>` : ''}
        </div>
      `;
    }

    const inputStateClass = q.answered
      ? (q.verdict === 'exact' ? 'is-correct' : (q.verdict === 'near' ? 'is-near' : 'is-wrong'))
      : '';

    if (q.type === 'drill_en2vi') {
      interactionHtml = `
        <div class="fc-drill-options-grid">
          ${(q.options || []).map((opt, idx) => {
            let cls = 'fc-drill-opt-btn';
            if (q.answered) {
              if (opt.correct) cls += ' is-correct';
              else if (idx === q.selectedIdx) cls += ' is-wrong';
              else cls += ' is-muted';
            }
            return `
              <button type="button" class="${cls}" data-drill-option="${idx}" ${q.answered ? 'disabled' : ''}>
                <span class="fc-drill-opt-key">${String.fromCharCode(65 + idx)}</span>
                <span class="fc-drill-opt-text">${ctx.escapeHtml(opt.label)}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    } else {
      interactionHtml = `
        <div class="fc-drill-typing-wrap">
          <input
            type="text"
            id="fc-drill-input"
            class="input-field fc-drill-input ${inputStateClass}"
            value="${ctx.escapeHtml(q.userAnswer || '')}"
            placeholder="Tự gõ chính xác từ tiếng Anh (không gợi ý)..."
            autocomplete="off"
            autocorrect="off"
            autocapitalize="off"
            spellcheck="false"
            ${q.answered ? 'disabled' : ''}
          />
          ${!q.answered ? `
            <div class="fc-drill-typing-actions">
              <button type="button" id="fc-drill-submit-btn" class="btn-3d btn-indigo btn-sm" data-drill-submit="1">✓ Kiểm tra (Enter)</button>
              <button type="button" class="btn-3d btn-white btn-sm" data-drill-skip="1" title="Tính là trả lời sai và reset về 0/10 & 0/5">Không nhớ (Xem đáp án)</button>
            </div>
          ` : ''}
        </div>
      `;
    }

    const fbClass = q.verdict === 'exact' ? 'is-correct' : (q.verdict === 'near' ? 'is-near' : 'is-wrong');
    const fbTitle = q.verdict === 'exact'
      ? '✅ Chính xác tuyệt đối!'
      : q.verdict === 'near'
        ? (q.nearReason === 'form'
            ? '🟡 Gần chuẩn dạng từ (số ít/số nhiều hoặc Anh–Mỹ) — Chưa khớp chính xác mặt chữ cần ôn!'
            : '🟡 Đúng nghĩa / sát nghĩa — Nhưng chưa phải từ cần ôn!')
        : (q.skipped
            ? '🔁 Đã bỏ qua — Tính sai & trả về cả 2 bên (0/10 & 0/5)'
            : '❌ Chưa chính xác — Đã trả về cả 2 bên (0/10 & 0/5)');

    const feedbackHtml = q.answered ? `
      <div class="fc-drill-feedback ${fbClass}">
        <div class="fc-drill-fb-top">
          <strong>${fbTitle}</strong>
          <button type="button" class="btn-3d btn-white btn-sm" data-drill-speak="${ctx.escapeHtml(card.word)}">🔊 Nghe từ</button>
        </div>
        ${q.verdict === 'near' ? `
          <div class="fc-drill-fb-near-note">
            <span>Sếp gõ: <strong class="en-text">${ctx.escapeHtml(q.userAnswer)}</strong> · Từ cần học là: <strong class="en-text">${ctx.escapeHtml(card.word)}</strong></span>
            ${q.nearNote ? `<div class="fc-drill-fb-near-sub">${ctx.escapeHtml(q.nearNote)}</div>` : ''}
          </div>
        ` : ''}
        ${buildSenseExamplesHtml(card, vocabList)}
        <div class="fc-drill-fb-next">
          <button type="button" id="fc-drill-next-btn" class="btn-3d btn-green btn-sm" data-drill-next="1">
            ${round.index + 1 >= round.questions.length ? '🏁 Xem kết quả vòng ôn →' : 'Câu tiếp theo (Enter) →'}
          </button>
        </div>
      </div>
    ` : '';

    return `
      <div class="fc-drill-stage">
      <section class="card fc-drill-shell">
        <div class="fc-drill-progress-wrap">
          <div class="fc-drill-progress-meta">
            <span>Câu <strong>${round.index + 1}/${round.questions.length}</strong> · ${typeLabel}</span>
            <div class="fc-drill-word-meters">
              <span class="fc-drill-meter is-ex" title="Tổng số từ đã đạt chuẩn 10/10">Đã đạt 10×: <strong>${drillMasteredCount}/${totalWords}</strong></span>
              <span class="fc-drill-meter is-drill" title="Tiến độ riêng của mục Ôn thuộc hẳn (cần 10 lần đúng liên tiếp)">Thuộc hẳn: <strong>${Math.min(VOCAB_DRILL_STREAK_TARGET, curDrillStreak)}/${VOCAB_DRILL_STREAK_TARGET}</strong></span>
              <span class="fc-drill-meter is-ex" title="Tiến độ độc lập bên tab Bài tập (cần 5 lần)">Bài tập: <strong>${st.exerciseMastered ? '5/5 ✓' : `${curExStreak}/5`}</strong></span>
              ${round.streak >= 2 ? `<span class="badge badge-amber">🔥 x${round.streak}</span>` : ''}
            </div>
          </div>
          <div class="fc-drill-bar-track"><div class="fc-drill-bar-fill" style="width:${progressPct}%"></div></div>
        </div>

        ${promptHtml}
        ${interactionHtml}
        ${feedbackHtml}
      </section>
      </div>
    `;
  }

  return {
    VOCAB_DRILL_STREAK_TARGET,
    evaluateVocabNearMatch,
    getVocabDrillWeight,
    getDrillPendingPool,
    createVocabDrillRound,
    recordVocabDrillOutcome,
    submitDrillTyping,
    submitDrillOption,
    advanceDrillQuestion,
    renderVocabDrillStage
  };
}
