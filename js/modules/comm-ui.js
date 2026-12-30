// HiNo English — Communication Hub, Situations, AI Coach & Luxury Icons UI Module (v222)
// Extracted from js/app.js with live context bridge for 0% UI/UX regression.

export function createCommUi(ctx) {
  function stopScenarioVoice(cancel = true) {
    if (ctx.scenarioRuntime.listening) {
      ctx.stopVoiceCapture({ cancel });
      ctx.scenarioRuntime.listening = false;
      ctx.scenarioRuntime.interimText = '';
    }
  }

  function createSituationSession(index, filter = 'all') {
    const safeIndex = ctx.SITUATIONS[index] ? index : 0;
    const [, exchanges] = ctx.SITUATIONS[safeIndex];
    const [firstCue, firstReply, firstCueVi, firstReplyVi] = exchanges[0];
    return {
      index: safeIndex,
      filter: filter === 'Dễ' || filter === 'Trung bình' ? filter : 'all',
      turn: 0,
      maxTurns: exchanges.length,
      hintOpen: false,
      draft: '',
      messages: [
        {
          role: 'partner',
          turn: 1,
          en: firstCue,
          vi: firstCueVi,
          hintEn: firstReply,
          hintVi: firstReplyVi
        }
      ],
      finished: false,
      evaluation: null,
      offlineUsed: false
    };
  }

  function ensureSituationSession() {
    if (!ctx.ui.situation || !ctx.SITUATIONS[ctx.ui.situation.index] || !Array.isArray(ctx.ui.situation.messages) || !ctx.ui.situation.messages.length) {
      ctx.ui.situation = pickRandomSituation(-1, ctx.ui.situation?.filter || 'all');
    }
    return ctx.ui.situation;
  }

  function pickRandomSituation(previous = -1, filter = ctx.ui.situation?.filter || 'all') {
    const validFilter = filter === 'Dễ' || filter === 'Trung bình' ? filter : 'all';
    const indexed = ctx.SITUATIONS.map((item, index) => ({ index, level: item[0] }));
    const filtered = validFilter === 'all' ? indexed : indexed.filter(item => item.level === validFilter);
    const pool = filtered.length ? filtered : indexed;
    const withoutPrev = pool.length > 1 ? pool.filter(item => item.index !== previous) : pool;
    const easyFirst = previous < 0 && validFilter === 'all'
      ? withoutPrev.filter(item => item.level === 'Dễ')
      : [];
    const finalPool = easyFirst.length ? easyFirst : withoutPrev;
    const picked = finalPool[Math.floor(Math.random() * finalPool.length)];
    ctx.scenarioRuntime.requestSeq++;
    ctx.scenarioRuntime.loading = false;
    ctx.scenarioRuntime.evaluating = false;
    ctx.scenarioRuntime.errorMsg = '';
    return createSituationSession(picked.index, validFilter);
  }

  function buildOfflineSituationEvaluation(sess) {
    const userMsgs = sess.messages.filter(m => m.role === 'user');
    const shortCount = userMsgs.filter(m => m.text.trim().split(/\s+/).length <= 2).length;
    const avgWords = userMsgs.length
      ? Math.round(userMsgs.reduce((acc, m) => acc + m.text.trim().split(/\s+/).length, 0) / userMsgs.length)
      : 0;
    return {
      offline: true,
      overallScore: null,
      summary: `Bạn đã hoàn thành đủ ${userMsgs.length}/${sess.maxTurns} lượt đối đáp (trung bình ~${avgWords} từ/câu). Hãy dán Gemini API Key (miễn phí) ở khung cài đặt để AI phản hồi thật theo từng câu bạn nói và chấm điểm chi tiết điểm mạnh, điểm yếu & câu mẫu tự nhiên hơn.`,
      strengths: [
        `Hoàn thành trọn vẹn ${userMsgs.length} lượt giao tiếp không bỏ dở.`,
        userMsgs.some(m => m.viaMic) ? 'Đã chủ động dùng micro để luyện nói thành tiếng.' : 'Đã luyện phản xạ tự viết câu trả lời cho từng lượt.'
      ],
      weaknesses: [
        shortCount >= 2 ? `Có ${shortCount} lượt trả lời khá ngắn (≤ 2 từ), nên mở rộng thành câu hoàn chỉnh hơn.` : 'Chưa có đánh giá ngữ pháp & độ sát ngữ cảnh sâu vì chưa kết nối Gemini API Key.'
      ],
      improvements: [],
      nextTip: 'Nhập Gemini API Key (miễn phí từ Google AI Studio) ngay ở đầu mục Tình huống để bật đối thoại AI thật và nhận xét chi tiết sau mỗi bài.'
    };
  }

  async function runSituationTurnRequest(sess, userText, viaMic, turnNumber) {
    const reqId = ++ctx.scenarioRuntime.requestSeq;
    const [level, exchanges] = ctx.SITUATIONS[sess.index];
    const [openingCue, , openingCueVi] = exchanges[0];
    const maxTurns = sess.maxTurns || exchanges.length || 6;
    const isFinalTurn = turnNumber >= maxTurns;
    const hasKey = !!ctx.getSavedGeminiKey();

    if (!hasKey) {
      sess.offlineUsed = true;
      if (!isFinalTurn && exchanges[turnNumber]) {
        const [nextCue, nextReply, nextCueVi, nextReplyVi] = exchanges[turnNumber];
        sess.messages.push({
          role: 'partner',
          turn: turnNumber + 1,
          en: nextCue,
          vi: nextCueVi,
          hintEn: nextReply,
          hintVi: nextReplyVi
        });
        sess.turn = turnNumber;
        ctx.render();
        ctx.speakEnglish(nextCue, ctx.state.speechRate || ctx.ENGLISH_SPEECH_RATE);
      } else {
        sess.finished = true;
        sess.evaluation = buildOfflineSituationEvaluation(sess);
        ctx.render();
      }
      return;
    }

    ctx.scenarioRuntime.loading = true;
    ctx.scenarioRuntime.errorMsg = '';
    ctx.render();

    try {
      const res = await ctx.continueSituationTurn({
        level,
        openingCue,
        openingCueVi,
        history: sess.messages.slice(0, -1),
        userText,
        viaMic,
        turnNumber,
        maxTurns
      });
      if (reqId !== ctx.scenarioRuntime.requestSeq || ctx.ui.situation !== sess) return;

      const partnerEn = String(res?.partnerEn || '').trim() || (isFinalTurn ? 'Thanks for chatting! Have a great day.' : 'Got it! Could you tell me a bit more?');
      const partnerVi = String(res?.partnerVi || '').trim();
      const nextHintEn = isFinalTurn ? '' : String(res?.nextHintEn || '').trim();
      const nextHintVi = isFinalTurn ? '' : String(res?.nextHintVi || '').trim();

      sess.messages.push({
        role: 'partner',
        turn: isFinalTurn ? null : turnNumber + 1,
        en: partnerEn,
        vi: partnerVi,
        hintEn: nextHintEn,
        hintVi: nextHintVi
      });
      ctx.scenarioRuntime.loading = false;

      if (!isFinalTurn) {
        sess.turn = turnNumber;
        ctx.render();
        ctx.speakEnglish(partnerEn, ctx.state.speechRate || ctx.ENGLISH_SPEECH_RATE);
        document.getElementById('scenario-reply-input')?.focus({ preventScroll: true });
        return;
      }

      // Final turn finished -> trigger AI overall evaluation
      sess.finished = true;
      ctx.scenarioRuntime.evaluating = true;
      ctx.render();
      ctx.speakEnglish(partnerEn, ctx.state.speechRate || ctx.ENGLISH_SPEECH_RATE);

      try {
        const evalRes = await ctx.evaluateSituationConversation({
          level,
          openingCue,
          history: sess.messages
        });
        if (reqId !== ctx.scenarioRuntime.requestSeq || ctx.ui.situation !== sess) return;
        sess.evaluation = {
          overallScore: Math.max(1, Math.min(10, Number(evalRes?.overallScore) || 7)),
          scoreRelevance: Math.max(1, Math.min(10, Number(evalRes?.scoreRelevance) || 7)),
          scoreVocab: Math.max(1, Math.min(10, Number(evalRes?.scoreVocab) || 7)),
          scoreGrammar: Math.max(1, Math.min(10, Number(evalRes?.scoreGrammar) || 7)),
          summary: String(evalRes?.summary || '').trim(),
          strengths: Array.isArray(evalRes?.strengths) ? evalRes.strengths.filter(Boolean) : [],
          weaknesses: Array.isArray(evalRes?.weaknesses) ? evalRes.weaknesses.filter(Boolean) : [],
          improvements: Array.isArray(evalRes?.improvements) ? evalRes.improvements.filter(it => it && (it.said || it.better)) : [],
          nextTip: String(evalRes?.nextTip || '').trim()
        };
        ctx.playSound('correct', ctx.state.soundEnabled);
      } catch (evalErr) {
        if (reqId !== ctx.scenarioRuntime.requestSeq || ctx.ui.situation !== sess) return;
        ctx.scenarioRuntime.errorMsg = `Chưa tải được đánh giá tổng thể: ${evalErr?.message || 'Lỗi kết nối Gemini API.'}`;
      } finally {
        if (reqId === ctx.scenarioRuntime.requestSeq && ctx.ui.situation === sess) {
          ctx.scenarioRuntime.evaluating = false;
          ctx.render();
        }
      }
    } catch (err) {
      if (reqId !== ctx.scenarioRuntime.requestSeq || ctx.ui.situation !== sess) return;
      ctx.scenarioRuntime.loading = false;
      ctx.scenarioRuntime.errorMsg = err?.message || 'Không thể kết nối Gemini API để phản hồi.';
      ctx.playSound('wrong', ctx.state.soundEnabled);
      ctx.render();
    }
  }

  async function submitScenarioAnswer(rawText, viaMic = false) {
    const sess = ensureSituationSession();
    if (sess.finished || ctx.scenarioRuntime.loading || ctx.scenarioRuntime.evaluating) return;
    const clean = String(rawText || '').trim();
    if (!clean) {
      ctx.showToast('⚠️ Hãy nói hoặc nhập câu trả lời của bạn trước khi gửi nhé!');
      document.getElementById('scenario-reply-input')?.focus();
      return;
    }
    const turnNumber = sess.turn + 1;
    sess.messages.push({ role: 'user', turn: turnNumber, text: clean, viaMic: !!viaMic });
    sess.hintOpen = false;
    sess.draft = '';
    ctx.playSound('click', ctx.state.soundEnabled);
    await runSituationTurnRequest(sess, clean, !!viaMic, turnNumber);
  }

  function startScenarioVoiceRecording() {
    const sess = ensureSituationSession();
    if (sess.finished || ctx.scenarioRuntime.loading || ctx.scenarioRuntime.evaluating) return;
    ctx.scenarioRuntime.listening = true;
    ctx.scenarioRuntime.interimText = '';
    ctx.render();
    const applyVoiceDraftForReview = (rawText) => {
      const clean = String(rawText || '').trim();
      const curSess = ensureSituationSession();
      if (clean) {
        const prevDraft = String(curSess.draft || '').trim();
        curSess.draft = prevDraft ? `${prevDraft} ${clean}` : clean;
        ctx.scenarioRuntime.draftViaMic = true;
        ctx.playSound('click', ctx.state.soundEnabled);
      }
      ctx.scenarioRuntime.listening = false;
      ctx.scenarioRuntime.interimText = '';
      ctx.render();
      if (clean) {
        requestAnimationFrame(() => {
          const inp = document.getElementById('scenario-reply-input');
          if (inp) {
            inp.focus();
            try { inp.setSelectionRange(inp.value.length, inp.value.length); } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
          }
        });
        ctx.showToast('🎤 Đã ghi xong — xem lại, chỉnh sửa rồi bấm Gửi ➤ nhé!');
      }
    };
    ctx.startVoiceCapture({
      lang: ctx.state.accent || 'en-US',
      onInterim: txt => {
        if (!ctx.scenarioRuntime.listening) return;
        ctx.scenarioRuntime.interimText = txt;
        const liveEl = document.getElementById('scenario-mic-live');
        if (liveEl) {
          liveEl.innerHTML = txt
            ? `“${ctx.escapeHtml(txt)}”`
            : '<span class="scenario-mic-hint">Hãy nói bằng tiếng Anh — bấm Dừng ghi âm để xem lại &amp; chỉnh sửa trước khi gửi...</span>';
        }
      },
      onResult: transcript => {
        applyVoiceDraftForReview(transcript || ctx.scenarioRuntime.interimText);
      },
      onError: msg => {
        const fallbackTxt = ctx.scenarioRuntime.interimText;
        if (fallbackTxt && fallbackTxt.trim()) {
          applyVoiceDraftForReview(fallbackTxt);
          return;
        }
        ctx.scenarioRuntime.listening = false;
        ctx.scenarioRuntime.interimText = '';
        ctx.showToast('⚠️ ' + msg);
        ctx.render();
      },
      onEnd: () => {
        if (ctx.scenarioRuntime.listening) {
          applyVoiceDraftForReview(ctx.scenarioRuntime.interimText);
        }
      }
    });
  }

  function renderScenarioEvaluation(ev) {
    if (!ev) return '';
    const scoreClass = n => (n >= 8 ? 'badge-green' : n >= 6 ? 'badge-amber' : 'badge-rose');
    return `
      <div class="scenario-eval-card">
        <div class="scenario-eval-head">
          <div>
            <h3>📊 Đánh giá tổng thể từ AI</h3>
            ${ev.summary ? `<p class="scenario-eval-summary">${ctx.escapeHtml(ev.summary)}</p>` : ''}
          </div>
          ${ev.overallScore ? `<div class="scenario-eval-score">${ev.overallScore}<span>/10</span></div>` : ''}
        </div>
        ${ev.overallScore ? `
          <div class="scenario-eval-badges">
            <span class="badge ${scoreClass(ev.scoreRelevance)}">Phản xạ &amp; Sát ngữ cảnh: ${ev.scoreRelevance}/10</span>
            <span class="badge ${scoreClass(ev.scoreVocab)}">Từ vựng &amp; Tự nhiên: ${ev.scoreVocab}/10</span>
            <span class="badge ${scoreClass(ev.scoreGrammar)}">Ngữ pháp: ${ev.scoreGrammar}/10</span>
          </div>` : ''}
        ${ev.strengths?.length ? `
          <div class="scenario-eval-block">
            <h4>✅ Điểm mạnh</h4>
            <ul>${ev.strengths.map(s => `<li>${ctx.escapeHtml(s)}</li>`).join('')}</ul>
          </div>` : ''}
        ${ev.weaknesses?.length ? `
          <div class="scenario-eval-block">
            <h4>⚠️ Điểm yếu &amp; chỗ cần lưu ý</h4>
            <ul>${ev.weaknesses.map(w => `<li>${ctx.escapeHtml(w)}</li>`).join('')}</ul>
          </div>` : ''}
        ${ev.improvements?.length ? `
          <div class="scenario-eval-block">
            <h4>🎯 Cần cải thiện &amp; câu mẫu tự nhiên hơn</h4>
            <div class="scenario-improve-list">
              ${ev.improvements.map(item => `
                <div class="scenario-improve-item">
                  ${item.said ? `<div class="scenario-improve-said"><span>Bạn đã nói:</span> <em lang="en">${ctx.escapeHtml(item.said)}</em></div>` : ''}
                  ${item.better ? `
                    <div class="scenario-improve-better">
                      <div><span>Nên nói:</span> <strong lang="en">${ctx.escapeHtml(item.better)}</strong></div>
                      <button class="icon-btn" type="button" data-speak="${ctx.escapeHtml(item.better)}" aria-label="Nghe câu mẫu tự nhiên hơn"><i data-lucide="volume-2" width="16" height="16" aria-hidden="true"></i></button>
                    </div>` : ''}
                  ${item.reason ? `<div class="scenario-improve-reason">💡 ${ctx.escapeHtml(item.reason)}</div>` : ''}
                </div>
              `).join('')}
            </div>
          </div>` : ''}
        ${ev.nextTip ? `<div class="scenario-eval-tip">🚀 <strong>Gợi ý luyện tiếp:</strong> ${ctx.escapeHtml(ev.nextTip)}</div>` : ''}
      </div>`;
  }

  function renderSituations() {
    const sess = ensureSituationSession();
    const activeFilter = sess.filter === 'Dễ' || sess.filter === 'Trung bình' ? sess.filter : 'all';
    const [level, exchanges] = ctx.SITUATIONS[sess.index];
    const maxTurns = sess.maxTurns || exchanges.length || 6;
    const currentTurnDisplay = Math.min(sess.turn + 1, maxTurns);
    const easyCount = ctx.SITUATIONS.filter(([lvl]) => lvl === 'Dễ').length;
    const medCount = ctx.SITUATIONS.length - easyCount;
    const micSupported = ctx.isSpeechRecSupported();
    const hasKey = !!ctx.getSavedGeminiKey();
    const lastPartner = [...sess.messages].reverse().find(m => m.role === 'partner');
    const lastMsg = sess.messages[sess.messages.length - 1];
    const needsRetryTurn = !sess.finished && !ctx.scenarioRuntime.loading && lastMsg?.role === 'user' && !!ctx.scenarioRuntime.errorMsg;

    const capyImg = ctx.scenarioRuntime.listening
      ? 'assets/capy-idle/06-deo-tai-nghe.webp?v=fix-225'
      : (ctx.scenarioRuntime.loading || ctx.scenarioRuntime.evaluating)
        ? 'assets/capy-idle/08-hoc-bai.webp?v=fix-225'
        : sess.finished
          ? 'assets/capy-idle/04-lap-lanh.webp?v=fix-225'
          : 'assets/capy-idle/09-laptop-va-ly.webp?v=fix-225';

    const capyStatusText = ctx.scenarioRuntime.listening
      ? '🎙️ Capy đang đeo tai nghe lắng nghe bạn...'
      : ctx.scenarioRuntime.loading
        ? '💭 Capy đang suy nghĩ câu đáp lại...'
        : ctx.scenarioRuntime.evaluating
          ? '✨ Capy đang chấm điểm & góp ý cả bài...'
          : sess.finished
            ? '🎉 Quá đỉnh! Hoàn thành xuất sắc!'
            : '💬 Tới lượt bạn phản xạ cùng Capy!';

    const capyMoodCls = ctx.scenarioRuntime.listening
      ? 'is-listening'
      : (ctx.scenarioRuntime.loading || ctx.scenarioRuntime.evaluating)
        ? 'is-thinking'
        : sess.finished
          ? 'is-done'
          : 'is-ready';

    return `
      <section class="card scenario-page capy-roleplay-studio capy-studio-v84" aria-labelledby="scenario-title">
        <div class="capy-rp-topbar">
          <div class="capy-rp-title-wrap">
            <span class="capy-rp-kicker">🎙️ LIVE VIDEO CALL · ĐỐI THOẠI CÙNG CAPY AI</span>
            <h1 id="scenario-title">Luyện phản xạ giao tiếp</h1>
          </div>
          <div class="scenario-header-actions">
            <button type="button" class="btn-3d btn-white btn-sm" id="scenario-key-toggle" title="Cấu hình Gemini API Key cho đối thoại AI thật">
              ${hasKey ? '🔑 AI Đã bật' : '🔑 Bật AI tương tác'}
            </button>
            <button type="button" class="btn-3d btn-indigo btn-sm" id="scenario-new"><i data-lucide="shuffle" width="16" height="16" aria-hidden="true"></i> Đổi tình huống</button>
          </div>
        </div>

        ${(!hasKey || ctx.scenarioRuntime.showKeyConfig) ? `
          <div class="scenario-key-box">
            <div class="scenario-key-copy">
              <strong>${hasKey ? '🔑 Gemini API Key đang hoạt động' : '✨ Nhập Gemini API Key (miễn phí) để Capy tương tác thật theo từng câu bạn nói & chấm điểm cuối bài'}</strong>
              <span>Key chỉ lưu riêng trên trình duyệt của bạn. <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer" style="color:var(--indigo-text);font-weight:800;text-decoration:underline;">Lấy key miễn phí tại Google AI Studio ↗</a></span>
              ${!hasKey ? `
                <details class="scenario-key-guide">
                  <summary>📖 Hướng dẫn lấy Gemini API Key miễn phí (30 giây) ▾</summary>
                  <ol>
                    <li>Mở <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer">Google AI Studio — API Keys</a> và đăng nhập Google.</li>
                    <li>Bấm <strong>Create API key</strong> → chọn project mặc định để tạo khóa (bắt đầu bằng <code>AIza...</code>).</li>
                    <li>Dán vào ô bên dưới rồi bấm <strong>Lưu &amp; Bật AI</strong>.</li>
                  </ol>
                </details>` : ''}
            </div>
            <form id="scenario-key-form" class="scenario-key-form">
              <input id="scenario-key-input" class="input-field" type="password" placeholder="Dán Gemini API Key (AIza...) vào đây" value="${ctx.escapeHtml(ctx.getSavedGeminiKey() || '')}" autocomplete="off">
              <button type="submit" class="btn-3d btn-green btn-sm" ${ctx.scenarioRuntime.testingKey ? 'disabled' : ''}>${ctx.scenarioRuntime.testingKey ? 'Đang kiểm tra...' : 'Lưu & Bật AI'}</button>
              ${hasKey ? '<button type="button" class="btn-3d btn-white btn-sm" id="scenario-key-clear">Xóa Key</button>' : ''}
            </form>
            ${ctx.scenarioRuntime.keyStatus ? `<div class="scenario-key-status">${ctx.escapeHtml(ctx.scenarioRuntime.keyStatus)}</div>` : ''}
          </div>` : ''}

        <div class="capy-rp-stage capy-v84-stage">
          <aside class="capy-v84-callcard ${capyMoodCls}">
            <div class="capy-v84-beam" aria-hidden="true"></div>
            <div class="capy-v84-calltop">
              <span class="capy-v84-live-pill"><span class="capy-v84-live-dot"></span>LIVE · AI VOICE</span>
              <span class="capy-v84-lvl-pill ${level === 'Dễ' ? 'is-easy' : 'is-med'}">${level}</span>
            </div>

            <div class="capy-v84-hero-wrap">
              <div class="capy-v84-halo" aria-hidden="true"></div>
              <img src="${capyImg}" alt="Capy Coach đối thoại" class="capy-v84-hero-img" onerror="this.src='assets/capy-laptop-nobg.webp'">
              <div class="capy-v84-pedestal" aria-hidden="true"></div>
            </div>

            <div class="capy-v84-eq ${ctx.scenarioRuntime.listening || ctx.scenarioRuntime.loading ? 'is-active' : ''}" aria-hidden="true">
              <span></span><span></span><span></span><span></span><span></span><span></span><span></span>
            </div>

            <div class="capy-v84-name">Capy Coach</div>
            <div class="capy-v84-status">${capyStatusText}</div>

            <div class="capy-v84-progress" aria-label="Tiến độ lượt hội thoại">
              ${Array.from({ length: maxTurns }).map((_, i) => `<span class="capy-v84-seg ${i < sess.turn ? 'is-done' : i === sess.turn && !sess.finished ? 'is-now' : ''}"></span>`).join('')}
              <span class="capy-v84-turn">${sess.finished ? `${maxTurns}/${maxTurns}` : `${currentTurnDisplay}/${maxTurns}`}</span>
            </div>

            <div class="scenario-filters capy-v84-filters" role="group" aria-label="Lọc độ khó tình huống">
              <button type="button" class="scenario-filter-btn ${activeFilter === 'all' ? 'active' : ''}" data-scenario-filter="all">Tất cả (${ctx.SITUATIONS.length})</button>
              <button type="button" class="scenario-filter-btn ${activeFilter === 'Dễ' ? 'active' : ''}" data-scenario-filter="Dễ">Dễ (${easyCount})</button>
              <button type="button" class="scenario-filter-btn ${activeFilter === 'Trung bình' ? 'active' : ''}" data-scenario-filter="Trung bình">Trung bình (${medCount})</button>
            </div>
          </aside>

          <div class="capy-rp-chat-col">
            <div class="scenario-conversation capy-rp-feed capy-v84-feed" data-scroll-preserve="capy-rp-feed">
              ${sess.messages.map((m, idx) => {
                if (m.role === 'partner') {
                  return `
                    <div class="capy-msg-row is-partner">
                      <img src="assets/capy-idle/09-laptop-va-ly.webp" alt="" class="capy-msg-mini-avt" aria-hidden="true">
                      <div class="scenario-bubble capy-bubble-partner capy-v84-bubble-p">
                        <div class="capy-v84-bhead">
                          <span class="scenario-speaker">${m.turn ? `Capy · Lượt ${m.turn}` : 'Capy · Kết thúc'}</span>
                          <button class="capy-v84-play-btn" type="button" data-speak="${ctx.escapeHtml(m.en)}" aria-label="Nghe câu Capy ${idx + 1}">🔊 Nghe</button>
                        </div>
                        <div class="capy-v84-btext" lang="en">${ctx.escapeHtml(m.en)}</div>
                        ${m.vi ? `<details class="capy-vi-toggle"><summary>👀 Xem nghĩa tiếng Việt</summary><span>${ctx.escapeHtml(m.vi)}</span></details>` : ''}
                      </div>
                    </div>`;
                }
                return `
                  <div class="capy-msg-row is-user">
                    <div class="scenario-bubble scenario-user-reply capy-bubble-user capy-v84-bubble-u">
                      <div class="capy-v84-bhead">
                        <span class="scenario-speaker">${m.viaMic ? '🎙️ Bạn nói' : '⌨️ Bạn nhập'} · Lượt ${m.turn}</span>
                        <button class="capy-v84-play-btn is-user" type="button" data-speak="${ctx.escapeHtml(m.text)}" aria-label="Nghe lại câu bạn trả lời lượt ${m.turn}">🔊</button>
                      </div>
                      <div class="capy-v84-btext" lang="en">${ctx.escapeHtml(m.text)}</div>
                    </div>
                  </div>`;
              }).join('')}

              ${ctx.scenarioRuntime.loading ? `
                <div class="capy-msg-row is-partner">
                  <img src="assets/capy-idle/08-hoc-bai.webp" alt="" class="capy-msg-mini-avt" aria-hidden="true">
                  <div class="scenario-bubble scenario-loading-bubble capy-bubble-partner capy-v84-bubble-p" role="status">
                    <span class="scenario-speaker">Capy Coach</span>
                    <div class="capy-v84-typing"><span></span><span></span><span></span> Đang nghĩ câu đáp lại bạn...</div>
                  </div>
                </div>` : ''}

              ${ctx.scenarioRuntime.evaluating ? `
                <div class="capy-msg-row is-partner">
                  <img src="assets/capy-idle/04-lap-lanh.webp" alt="" class="capy-msg-mini-avt" aria-hidden="true">
                  <div class="scenario-bubble scenario-loading-bubble capy-bubble-partner capy-v84-bubble-p" role="status">
                    <span class="scenario-speaker">✨ Capy AI Coach</span>
                    <div>⏳ Đang chấm điểm &amp; tổng kết toàn bộ ${maxTurns} lượt hội thoại...</div>
                  </div>
                </div>` : ''}
            </div>

            ${sess.offlineUsed && !ctx.scenarioRuntime.errorMsg ? `
              <div class="hino-ai-fallback-bar">
                <span>⚠️ Đang chạy kịch bản dự phòng (chưa dùng não AI).</span>
                ${sess.finished
                  ? '<button type="button" class="hino-ai-reactivate-btn" id="scenario-retry-eval">🧠 Chấm lại bằng não AI</button>'
                  : '<button type="button" class="hino-ai-reactivate-btn" id="scenario-reactivate-ai">🧠 Kích hoạt lại não AI</button>'}
              </div>` : ''}
            ${ctx.scenarioRuntime.errorMsg ? `
              <div class="scenario-error-box hino-ai-fallback-bar">
                <span>⚠️ ${ctx.escapeHtml(ctx.scenarioRuntime.errorMsg)}</span>
                ${needsRetryTurn ? '<button type="button" class="hino-ai-reactivate-btn" id="scenario-retry-turn">🧠 Gọi lại não AI</button>' : ''}
                ${sess.finished ? '<button type="button" class="hino-ai-reactivate-btn" id="scenario-retry-eval">🧠 Chấm lại bằng não AI</button>' : ''}
              </div>` : ''}

            ${!sess.finished && !ctx.scenarioRuntime.loading && !needsRetryTurn ? `
              <div class="scenario-composer capy-rp-composer capy-v84-dock">
                ${sess.hintOpen && lastPartner?.hintEn ? `
                  <div class="scenario-hint-box capy-v84-hint">
                    <div class="scenario-hint-head">💡 Gợi ý mở lời (nói theo ý bạn thoải mái nhé):</div>
                    <div class="scenario-line"><strong lang="en">${ctx.escapeHtml(lastPartner.hintEn)}</strong><button class="capy-v84-play-btn" type="button" data-speak="${ctx.escapeHtml(lastPartner.hintEn)}" aria-label="Nghe câu gợi ý">🔊 Nghe</button></div>
                    ${lastPartner.hintVi ? `<span class="scenario-hint-vi">${ctx.escapeHtml(lastPartner.hintVi)}</span>` : ''}
                  </div>` : ''}
                ${ctx.scenarioRuntime.listening ? `
                  <div class="scenario-mic-live-box" role="status" aria-live="polite">
                    <span class="scenario-mic-dot" aria-hidden="true"></span>
                    <div id="scenario-mic-live">${ctx.scenarioRuntime.interimText ? `“${ctx.escapeHtml(ctx.scenarioRuntime.interimText)}”` : '<span class="scenario-mic-hint">Hãy nói bằng tiếng Anh — bấm Dừng ghi âm để xem lại &amp; chỉnh sửa trước khi gửi...</span>'}</div>
                  </div>` : ''}
                <form id="scenario-reply-form" class="scenario-input-row capy-v84-form">
                  ${micSupported ? `
                    <button type="button" class="btn-3d ${ctx.scenarioRuntime.listening ? 'mic-btn-recording' : 'btn-green'} capy-v84-mic" id="scenario-mic-btn" aria-pressed="${ctx.scenarioRuntime.listening ? 'true' : 'false'}">
                      <i data-lucide="${ctx.scenarioRuntime.listening ? 'square' : 'mic'}" width="18" height="18" aria-hidden="true"></i>
                      ${ctx.scenarioRuntime.listening ? 'Dừng ghi âm' : 'Nói ngay'}
                    </button>` : ''}
                  <input id="scenario-reply-input" class="input-field" type="text" placeholder="Nói hoặc gõ câu tiếng Anh trả lời Capy..." autocomplete="off" value="${ctx.escapeHtml(sess.draft || '')}" ${ctx.scenarioRuntime.listening ? 'disabled' : ''}>
                  <button type="submit" class="btn-3d btn-indigo capy-v84-send" id="scenario-submit-btn" ${ctx.scenarioRuntime.listening ? 'disabled' : ''}>Gửi ➤</button>
                </form>
                ${lastPartner?.hintEn ? `
                  <div class="scenario-hint-actions">
                    <button type="button" class="btn-3d btn-white btn-sm" id="scenario-hint-toggle">
                      ${sess.hintOpen ? '🙈 Ẩn gợi ý' : '💡 Bí từ? Xem câu gợi ý'}
                    </button>
                  </div>` : ''}
              </div>` : ''}

            ${sess.finished && sess.evaluation ? renderScenarioEvaluation(sess.evaluation) : ''}

            ${sess.finished && !ctx.scenarioRuntime.evaluating ? `
              <div class="scenario-actions">
                <button type="button" class="btn-3d btn-green" id="scenario-another">🔄 Luyện tình huống khác</button>
                <button type="button" class="btn-3d btn-white" id="scenario-replay">🔁 Luyện lại tình huống này</button>
              </div>` : ''}
          </div>
        </div>
      </section>`;
  }

  function renderCommReviewDetail(dayObj) {
    const lessons = (dayObj.reviewCommIds || [])
      .map(cid => ctx.ALL_COMM_LESSONS.find(c => c.id === cid))
      .filter(Boolean);
    const isDone = ctx.state.completedDays.includes(dayObj.id);

    // Pull 2 core patterns & 2 reflex quiz questions from each reviewed topic
    const reviewPatterns = lessons.flatMap(l =>
      (l.patterns || []).slice(0, 2).map(p => ({ ...p, topicTitle: l.title, topicIcon: l.icon }))
    );
    const reviewQuizzes = lessons.flatMap(l =>
      (l.quiz || []).slice(0, 2).map((q, qi) => ({ ...q, lessonId: l.id, qi, topicTitle: l.title }))
    );

    return `
      <div class="stack-lg fade-in">
        <section class="card card-compact">
          <div class="toolbar-row">
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <button type="button" class="btn-3d btn-white btn-sm" data-tab="path">← Về Lộ trình ngày</button>
              <span class="badge badge-indigo">📅 Ngày ${dayObj.day} · 🔁 Ôn tập định kỳ</span>
            </div>
            <button type="button" class="btn-3d ${isDone ? 'btn-white' : 'btn-green'} btn-sm" data-complete-day="${dayObj.id}">
              ${isDone ? `✓ Đã xong Ngày ${dayObj.day}` : `✓ Hoàn thành Ôn tập (+35 XP)`}
            </button>
          </div>
        </section>

        <section class="card stack-md">
          <div>
            <div style="font-size:32px;margin-bottom:4px;">🔁</div>
            <h2 style="margin:0;font-size:24px;font-weight:900;">${ctx.escapeHtml(dayObj.title)} — Tổng ôn ${lessons.length} chủ đề giao tiếp</h2>
            <p style="margin:4px 0 0;font-size:14px;color:var(--text-secondary);">Ôn lại mẫu câu phản xạ, luyện Shadowing giọng Nam Anh-Mỹ và thử sức trắc nghiệm tổng hợp để nhớ sâu không bao giờ quên!</p>
          </div>

          <!-- Reviewed Topics Quick Jump -->
          <div class="stack-md">
            <h3 style="margin:0;font-size:15.5px;font-weight:900;color:var(--indigo-text);">📌 ${lessons.length} chủ đề trong đợt ôn này (bấm để mở lại & nói với AI):</h3>
            <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px;">
              ${lessons.map(l => `
                <button type="button" class="comm-card" style="text-align:left;cursor:pointer;" data-open-comm="${l.id}">
                  <div style="font-size:20px;">${l.icon}</div>
                  <div style="font-weight:900;font-size:14px;color:var(--text-primary);">${ctx.escapeHtml(l.title)}</div>
                  <div style="font-size:12px;color:var(--indigo-text);font-weight:800;">Mở bài & luyện nói AI →</div>
                </button>
              `).join('')}
            </div>
          </div>

          <!-- 1. Combined Patterns & Shadowing -->
          <div class="stack-md" style="padding-top:10px;border-top:2px dashed var(--border);">
            <h3 style="margin:0;font-size:16px;font-weight:900;color:var(--green-text);">1️⃣ Ôn nhanh ${reviewPatterns.length} mẫu câu phản xạ + Shadowing</h3>
            <div class="stack-md" style="gap:8px;">
              ${reviewPatterns.map(p => `
                <div style="padding:11px 14px;border-radius:14px;background:var(--surface-subtle);border:2px solid var(--border);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                  <div style="min-width:0;flex:1;">
                    <span class="badge badge-slate" style="font-size:10.5px;margin-bottom:3px;">${p.topicIcon} ${ctx.escapeHtml(p.topicTitle)}</span>
                    <div class="en-text" style="font-weight:900;font-size:14.5px;color:var(--text-primary);">"${ctx.escapeHtml(p.en)}"</div>
                    <div style="font-size:13px;color:var(--text-secondary);font-weight:600;">→ ${ctx.escapeHtml(p.vi)}</div>
                  </div>
                  <div style="display:flex;gap:6px;flex-shrink:0;">
                    <button type="button" class="btn-3d btn-sky btn-sm" style="padding:5px 10px;" data-speak="${ctx.escapeHtml(p.en)}">🔊 Nghe</button>
                    <button type="button" class="btn-3d btn-amber btn-sm" style="padding:5px 10px;" data-shadow="${ctx.escapeHtml(p.en)}">🔁 Shadow</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- 2. Combined Situational Reflex Quiz -->
          <div class="stack-md" style="padding-top:10px;border-top:2px dashed var(--border);">
            <h3 style="margin:0;font-size:16px;font-weight:900;color:var(--amber-text);">2️⃣ Kiểm tra phản xạ tổng hợp (${reviewQuizzes.length} tình huống)</h3>
            ${reviewQuizzes.map((qObj, idx) => {
              const key = `${qObj.lessonId}-${qObj.qi}`;
              const picked = ctx.ui.commQuizAnswers[key];
              const hasPicked = picked !== undefined;
              const isOk = picked === qObj.answer;
              return `
                <div style="padding:12px 14px;border-radius:14px;background:var(--surface-subtle);border:2px solid ${hasPicked ? (isOk ? 'var(--green)' : 'var(--rose)') : 'var(--border)'};">
                  <div style="font-size:11.5px;font-weight:800;color:var(--indigo-text);margin-bottom:3px;">Câu ${idx + 1} · ${ctx.escapeHtml(qObj.topicTitle)}</div>
                  <div style="font-weight:800;font-size:13.5px;margin-bottom:8px;">${ctx.escapeHtml(qObj.q)}</div>
                  <div style="display:flex;flex-wrap:wrap;gap:6px;">
                    ${qObj.options.map((opt, oi) => {
                      let cls = 'btn-white';
                      if (hasPicked) {
                        if (oi === qObj.answer) cls = 'btn-green';
                        else if (oi === picked) cls = 'btn-rose';
                      }
                      return `<button type="button" class="btn-3d ${cls} btn-sm" data-comm-quiz="${qObj.lessonId}" data-qi="${qObj.qi}" data-oi="${oi}" ${hasPicked ? 'disabled' : ''}>${ctx.escapeHtml(opt)}</button>`;
                    }).join('')}
                  </div>
                  ${hasPicked ? `<div style="margin-top:8px;font-size:12.5px;font-weight:700;color:${isOk ? 'var(--green-text)' : 'var(--rose-text)'};">${isOk ? '✓ Chuẩn xác! ' : '✗ Chưa đúng! '}${ctx.escapeHtml(qObj.explain)}</div>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </section>
      </div>
    `;
  }

  function getCommCrystalWatermarkSvg(isOffice, isDone) {
    if (isDone) {
      return `<svg class="comm-v104-crystal-wm" width="96" height="86" viewBox="0 0 120 100" fill="none" aria-hidden="true">
        <polygon points="62,6 106,34 86,92 38,92 18,34" fill="url(#crDoneA)" stroke="rgba(255,255,255,0.75)" stroke-width="1.2"/>
        <polygon points="62,6 84,34 62,56 40,34" fill="rgba(255,255,255,0.45)"/>
        <polygon points="62,56 106,34 86,92" fill="rgba(16,185,129,0.16)"/>
        <polygon points="62,56 18,34 38,92" fill="rgba(255,255,255,0.22)"/>
        <path d="M98 14L101 20L107 23L101 26L98 32L95 26L89 23L95 20Z" fill="rgba(255,255,255,0.88)"/>
        <defs><linearGradient id="crDoneA" x1="18" y1="6" x2="106" y2="92" gradientUnits="userSpaceOnUse"><stop stop-color="#ffffff" stop-opacity="0.72"/><stop offset="0.5" stop-color="#a7f3d0" stop-opacity="0.38"/><stop offset="1" stop-color="#99f6e4" stop-opacity="0.18"/></linearGradient></defs>
      </svg>`;
    }
    if (isOffice) {
      return `<svg class="comm-v104-crystal-wm" width="96" height="86" viewBox="0 0 120 100" fill="none" aria-hidden="true">
        <polygon points="60,8 108,38 60,94 12,38" fill="url(#crOffA)" stroke="rgba(255,255,255,0.78)" stroke-width="1.2"/>
        <polygon points="60,8 84,38 60,52 36,38" fill="rgba(255,255,255,0.48)"/>
        <polygon points="60,52 108,38 60,94" fill="rgba(99,102,241,0.15)"/>
        <polygon points="60,52 12,38 60,94" fill="rgba(255,255,255,0.20)"/>
        <path d="M100 12L102.5 17.5L108 20L102.5 22.5L100 28L97.5 22.5L92 20L97.5 17.5Z" fill="rgba(255,255,255,0.9)"/>
        <defs><linearGradient id="crOffA" x1="12" y1="8" x2="108" y2="94" gradientUnits="userSpaceOnUse"><stop stop-color="#ffffff" stop-opacity="0.75"/><stop offset="0.5" stop-color="#c7d2fe" stop-opacity="0.40"/><stop offset="1" stop-color="#bae6fd" stop-opacity="0.18"/></linearGradient></defs>
      </svg>`;
    }
    return `<svg class="comm-v104-crystal-wm" width="96" height="86" viewBox="0 0 120 100" fill="none" aria-hidden="true">
      <polygon points="36,10 84,10 108,38 60,92 12,38" fill="url(#crDayA)" stroke="rgba(255,255,255,0.78)" stroke-width="1.2"/>
      <polygon points="36,10 84,10 74,38 46,38" fill="rgba(255,255,255,0.46)"/>
      <polygon points="46,38 74,38 60,92" fill="rgba(244,114,182,0.14)"/>
      <polygon points="12,38 46,38 60,92" fill="rgba(255,255,255,0.24)"/>
      <path d="M102 12L104.5 17.5L110 20L104.5 22.5L102 28L99.5 22.5L94 20L99.5 17.5Z" fill="rgba(255,255,255,0.9)"/>
      <defs><linearGradient id="crDayA" x1="12" y1="10" x2="108" y2="92" gradientUnits="userSpaceOnUse"><stop stop-color="#ffffff" stop-opacity="0.76"/><stop offset="0.5" stop-color="#fbcfe8" stop-opacity="0.42"/><stop offset="1" stop-color="#fed7aa" stop-opacity="0.20"/></linearGradient></defs>
    </svg>`;
  }

  function getCommLuxuryIconSvg(c) {
    const txt = `${c.title || ''} ${c.subtitle || ''} ${c.icon || ''}`.toLowerCase();
    const uid = String(c.id || Math.random()).replace(/[^a-z0-9]/gi, '').slice(0, 10);
    const wrap = (inner) => `<svg class="comm-v109-3d-ico" width="34" height="34" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

    // 1. Email / Thư tín — Sapphire 3D Envelope + Gold Seal
    if (/email|thư|mail|✉️|📧/.test(txt)) {
      return wrap(`
        <defs>
          <linearGradient id="emA${uid}" x1="4" y1="8" x2="36" y2="33" gradientUnits="userSpaceOnUse"><stop stop-color="#60a5fa"/><stop offset="1" stop-color="#2563eb"/></linearGradient>
          <linearGradient id="emB${uid}" x1="20" y1="8" x2="20" y2="24" gradientUnits="userSpaceOnUse"><stop stop-color="#dbeafe"/><stop offset="1" stop-color="#93c5fd"/></linearGradient>
          <linearGradient id="emG${uid}" x1="16" y1="18" x2="24" y2="26" gradientUnits="userSpaceOnUse"><stop stop-color="#fde047"/><stop offset="1" stop-color="#f59e0b"/></linearGradient>
        </defs>
        <rect x="4" y="8" width="32" height="24" rx="6" fill="url(#emA${uid})"/>
        <path d="M5.5 10.5L20 21.5L34.5 10.5C33.5 8.9 31.8 8 30 8H10C8.2 8 6.5 8.9 5.5 10.5Z" fill="url(#emB${uid})"/>
        <path d="M4 26L14.5 17.5M36 26L25.5 17.5" stroke="rgba(255,255,255,0.45)" stroke-width="1.5" stroke-linecap="round"/>
        <circle cx="20" cy="21" r="4.2" fill="url(#emG${uid})" stroke="#ffffff" stroke-width="1.4"/>
        <path d="M18.3 21l1.2 1.2 2.4-2.4" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      `);
    }

    // 2. Lịch họp / Hẹn lịch — Ruby-Coral & Pearl 3D Calendar + Emerald Check
    if (/lịch|hẹn|📅|🗓️/.test(txt) && !/phát biểu|mở đầu cuộc họp/.test(txt)) {
      return wrap(`
        <defs>
          <linearGradient id="caT${uid}" x1="5" y1="6" x2="35" y2="16" gradientUnits="userSpaceOnUse"><stop stop-color="#fb7185"/><stop offset="1" stop-color="#e11d48"/></linearGradient>
          <linearGradient id="caB${uid}" x1="5" y1="14" x2="35" y2="35" gradientUnits="userSpaceOnUse"><stop stop-color="#ffffff"/><stop offset="1" stop-color="#e2e8f0"/></linearGradient>
          <linearGradient id="caC${uid}" x1="23" y1="22" x2="36" y2="35" gradientUnits="userSpaceOnUse"><stop stop-color="#34d399"/><stop offset="1" stop-color="#059669"/></linearGradient>
        </defs>
        <rect x="5" y="8" width="30" height="27" rx="6.5" fill="url(#caB${uid})" stroke="#cbd5e1" stroke-width="1"/>
        <path d="M5 14.5C5 10.9 7.9 8 11.5 8H28.5C32.1 8 35 10.9 35 14.5V16.5H5V14.5Z" fill="url(#caT${uid})"/>
        <rect x="11.5" y="4.5" width="3.5" height="7" rx="1.75" fill="#9f1239"/>
        <rect x="25" y="4.5" width="3.5" height="7" rx="1.75" fill="#9f1239"/>
        <rect x="10" y="20.5" width="5" height="4" rx="1.2" fill="#94a3b8"/>
        <rect x="17.5" y="20.5" width="5" height="4" rx="1.2" fill="#94a3b8"/>
        <rect x="10" y="26.5" width="5" height="4" rx="1.2" fill="#cbd5e1"/>
        <circle cx="29.5" cy="28.5" r="6.5" fill="url(#caC${uid})" stroke="#ffffff" stroke-width="1.6"/>
        <path d="M26.8 28.5l1.9 1.9 3.6-3.8" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
      `);
    }

    // 3. Cà phê / Nhà hàng / Đặt món — Warm Caramel & Gold 3D Coffee Cup
    if (/cà phê|nhà hàng|đồ uống|đặt món|ăn|☕|🍽️/.test(txt)) {
      return wrap(`
        <defs>
          <linearGradient id="cfA${uid}" x1="7" y1="14" x2="29" y2="33" gradientUnits="userSpaceOnUse"><stop stop-color="#fbbf24"/><stop offset="0.55" stop-color="#d97706"/><stop offset="1" stop-color="#92400e"/></linearGradient>
          <linearGradient id="cfS${uid}" x1="5" y1="31" x2="35" y2="35" gradientUnits="userSpaceOnUse"><stop stop-color="#fde68a"/><stop offset="1" stop-color="#f59e0b"/></linearGradient>
        </defs>
        <path d="M13 10.5c0-1.6 1.6-2.4 1.6-4M19 10.5c0-1.6 1.6-2.4 1.6-4M25 10.5c0-1.6 1.6-2.4 1.6-4" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/>
        <path d="M28 16.5h3.2a4 4 0 0 1 0 8H28" stroke="#b45309" stroke-width="3" stroke-linecap="round"/>
        <path d="M7 14.5h22v8.5c0 5-4 9-9 9h-4c-5 0-9-4-9-9v-8.5z" fill="url(#cfA${uid})"/>
        <ellipse cx="18" cy="15" rx="10" ry="2.2" fill="#fef3c7" fill-opacity="0.7"/>
        <rect x="6" y="32.5" width="24" height="3.2" rx="1.6" fill="url(#cfS${uid})"/>
      `);
    }

    // 4. Hỏi đường / Chỉ đường / Địa điểm — Emerald & Gold 3D Luxury Compass
    if (/đường|chỉ đường|địa điểm|bản đồ|🗺️|🧭/.test(txt)) {
      return wrap(`
        <defs>
          <linearGradient id="mpA${uid}" x1="5" y1="5" x2="35" y2="35" gradientUnits="userSpaceOnUse"><stop stop-color="#34d399"/><stop offset="0.55" stop-color="#0d9488"/><stop offset="1" stop-color="#0f766e"/></linearGradient>
          <linearGradient id="mpN${uid}" x1="20" y1="10" x2="26" y2="20" gradientUnits="userSpaceOnUse"><stop stop-color="#fb7185"/><stop offset="1" stop-color="#e11d48"/></linearGradient>
        </defs>
        <circle cx="20" cy="20" r="15.5" fill="url(#mpA${uid})"/>
        <circle cx="20" cy="20" r="12" fill="rgba(255,255,255,0.20)" stroke="rgba(255,255,255,0.55)" stroke-width="1.2"/>
        <polygon points="26.5,13.5 22.2,22.2 17.8,17.8" fill="url(#mpN${uid})"/>
        <polygon points="13.5,26.5 17.8,17.8 22.2,22.2" fill="#ffffff"/>
        <circle cx="20" cy="20" r="2.3" fill="#fde047" stroke="#0f766e" stroke-width="1"/>
      `);
    }

    // 5. Mua sắm / Giá / Siêu thị — Rose-Gold & Coral 3D Luxury Shopping Tote
    if (/mua sắm|giá|trả giá|siêu thị|🛍️|🛒/.test(txt)) {
      return wrap(`
        <defs>
          <linearGradient id="shA${uid}" x1="7" y1="12" x2="33" y2="35" gradientUnits="userSpaceOnUse"><stop stop-color="#f472b6"/><stop offset="0.55" stop-color="#ec4899"/><stop offset="1" stop-color="#be185d"/></linearGradient>
          <linearGradient id="shH${uid}" x1="14" y1="5" x2="26" y2="14" gradientUnits="userSpaceOnUse"><stop stop-color="#fde047"/><stop offset="1" stop-color="#f59e0b"/></linearGradient>
        </defs>
        <path d="M14 14V10a6 6 0 0 1 12 0v4" stroke="url(#shH${uid})" stroke-width="3" stroke-linecap="round"/>
        <path d="M8.5 13h23l2 18.5a4 4 0 0 1-4 4.5h-19a4 4 0 0 1-4-4.5l2-18.5z" fill="url(#shA${uid})"/>
        <path d="M10 15.5h20" stroke="rgba(255,255,255,0.45)" stroke-width="1.6" stroke-linecap="round"/>
        <circle cx="15" cy="19.5" r="1.6" fill="#ffffff"/>
        <circle cx="25" cy="19.5" r="1.6" fill="#ffffff"/>
        <path d="M15 19.5a5 5 0 0 0 10 0" stroke="rgba(255,255,255,0.85)" stroke-width="1.7" stroke-linecap="round"/>
      `);
    }

    // 6. Phát biểu / Cuộc họp / Thuyết trình / Phỏng vấn — Royal Violet & Silver 3D Studio Mic
    if (/phát biểu|thuyết trình|phỏng vấn|mở đầu cuộc họp|cuộc họp|🎤|🎙️/.test(txt)) {
      return wrap(`
        <defs>
          <linearGradient id="mcA${uid}" x1="13" y1="5" x2="27" y2="23" gradientUnits="userSpaceOnUse"><stop stop-color="#a78bfa"/><stop offset="0.5" stop-color="#7c3aed"/><stop offset="1" stop-color="#4c1d95"/></linearGradient>
          <linearGradient id="mcS${uid}" x1="10" y1="18" x2="30" y2="35" gradientUnits="userSpaceOnUse"><stop stop-color="#60a5fa"/><stop offset="1" stop-color="#4f46e5"/></linearGradient>
        </defs>
        <rect x="13.5" y="4.5" width="13" height="19" rx="6.5" fill="url(#mcA${uid})"/>
        <path d="M16 10h8M16 14h8M16 18h8" stroke="rgba(255,255,255,0.55)" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M9.5 18.5a10.5 10.5 0 0 0 21 0" stroke="url(#mcS${uid})" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M20 29v5.5M14 34.5h12" stroke="url(#mcS${uid})" stroke-width="2.8" stroke-linecap="round"/>
      `);
    }

    // 7. Thời tiết / Bắt chuyện — Golden Sun & Pearl-Sky 3D Cloud
    if (/thời tiết|small talk|🌤️|☀️|⛅/.test(txt)) {
      return wrap(`
        <defs>
          <linearGradient id="wtS${uid}" x1="18" y1="5" x2="34" y2="21" gradientUnits="userSpaceOnUse"><stop stop-color="#fde047"/><stop offset="1" stop-color="#f97316"/></linearGradient>
          <linearGradient id="wtC${uid}" x1="6" y1="16" x2="32" y2="33" gradientUnits="userSpaceOnUse"><stop stop-color="#ffffff"/><stop offset="1" stop-color="#bae6fd"/></linearGradient>
        </defs>
        <circle cx="25.5" cy="14" r="7.5" fill="url(#wtS${uid})"/>
        <path d="M12.5 32.5h15a6.5 6.5 0 0 0 .8-12.95A9 9 0 0 0 11 21.2a6 6 0 0 0 1.5 11.3z" fill="url(#wtC${uid})" stroke="#7dd3fc" stroke-width="1.2"/>
      `);
    }

    // 8. Sân bay / Máy bay / Du lịch — Sky-Azure 3D Jet
    if (/sân bay|máy bay|chuyến bay|du lịch|✈️/.test(txt)) {
      return wrap(`
        <defs>
          <linearGradient id="plA${uid}" x1="6" y1="6" x2="34" y2="34" gradientUnits="userSpaceOnUse"><stop stop-color="#38bdf8"/><stop offset="1" stop-color="#2563eb"/></linearGradient>
        </defs>
        <circle cx="20" cy="20" r="15.5" fill="#e0f2fe"/>
        <path d="M31 11.5c1.1 1.1.4 3.2-1.4 5L25 21l2.8 10.2-2.6 2.6-4.4-8.4-4.5 4.5.8 3.6-2 2-2.5-4.3-4.3-2.5 2-2 3.6.8 4.5-4.5-8.4-4.4 2.6-2.6L22 18l4.5-4.6c1.8-1.8 3.4-2.5 4.5-1.9z" fill="url(#plA${uid})"/>
      `);
    }

    // 9. Khách sạn / Thuê nhà / Căn hộ — Amber-Gold & Indigo 3D Building
    if (/khách sạn|thuê nhà|căn hộ|phòng|🏨|🏠/.test(txt)) {
      return wrap(`
        <defs>
          <linearGradient id="htA${uid}" x1="7" y1="6" x2="33" y2="35" gradientUnits="userSpaceOnUse"><stop stop-color="#818cf8"/><stop offset="1" stop-color="#4338ca"/></linearGradient>
          <linearGradient id="htR${uid}" x1="6" y1="5" x2="34" y2="16" gradientUnits="userSpaceOnUse"><stop stop-color="#fbbf24"/><stop offset="1" stop-color="#ea580c"/></linearGradient>
        </defs>
        <path d="M8 17v17h24V17L20 7 8 17z" fill="url(#htA${uid})"/>
        <path d="M5.5 18L20 6l14.5 12" stroke="url(#htR${uid})" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="16" y="23" width="8" height="11" rx="2" fill="#fde68a"/>
        <rect x="12.5" y="16.5" width="4" height="4" rx="1" fill="#e0e7ff"/>
        <rect x="23.5" y="16.5" width="4" height="4" rx="1" fill="#e0e7ff"/>
      `);
    }

    // 10. Hiệu thuốc / Bác sĩ / Sức khỏe — Emerald-Teal 3D Medical Shield
    if (/thuốc|bác sĩ|bệnh viện|sức khỏe|khám|💊|🏥/.test(txt)) {
      return wrap(`
        <defs>
          <linearGradient id="mdA${uid}" x1="8" y1="5" x2="32" y2="35" gradientUnits="userSpaceOnUse"><stop stop-color="#34d399"/><stop offset="1" stop-color="#047857"/></linearGradient>
        </defs>
        <path d="M20 5l12 4.5v9.5c0 7.5-5 12.8-12 16-7-3.2-12-8.5-12-16V9.5L20 5z" fill="url(#mdA${uid})"/>
        <rect x="17.5" y="12.5" width="5" height="14" rx="2" fill="#ffffff"/>
        <rect x="13" y="17" width="14" height="5" rx="2" fill="#ffffff"/>
      `);
    }

    // 11. Điện thoại / Hỗ trợ / Khách hàng — Violet-Blue 3D Phone Badge
    if (/điện thoại|gọi|hotline|hỗ trợ|khách hàng|📞|☎️/.test(txt)) {
      return wrap(`
        <defs>
          <linearGradient id="phA${uid}" x1="6" y1="6" x2="34" y2="34" gradientUnits="userSpaceOnUse"><stop stop-color="#38bdf8"/><stop offset="1" stop-color="#6366f1"/></linearGradient>
        </defs>
        <rect x="5" y="5" width="30" height="30" rx="9" fill="url(#phA${uid})"/>
        <path d="M14.2 11.5h3.2l1.6 4.4-2.2 1.7a12 12 0 0 0 5.6 5.6l1.7-2.2 4.4 1.6v3.2a2.2 2.2 0 0 1-2.2 2.2C17.2 28 12 22.8 12 13.7a2.2 2.2 0 0 1 2.2-2.2z" fill="#ffffff"/>
      `);
    }

    // 12. Ngân hàng / Thanh toán / Lương / Đàm phán — Gold & Navy 3D Card
    if (/ngân hàng|thanh toán|lương|đàm phán|tài chính|ngân sách|💳|💰/.test(txt)) {
      return wrap(`
        <defs>
          <linearGradient id="bkA${uid}" x1="4" y1="9" x2="36" y2="31" gradientUnits="userSpaceOnUse"><stop stop-color="#4f46e5"/><stop offset="1" stop-color="#1e1b4b"/></linearGradient>
          <linearGradient id="bkG${uid}" x1="9" y1="15" x2="17" y2="21" gradientUnits="userSpaceOnUse"><stop stop-color="#fde047"/><stop offset="1" stop-color="#d97706"/></linearGradient>
        </defs>
        <rect x="4" y="9" width="32" height="22" rx="5.5" fill="url(#bkA${uid})"/>
        <rect x="4" y="13.5" width="32" height="4" fill="rgba(255,255,255,0.18)"/>
        <rect x="8.5" y="20" width="7" height="5" rx="1.4" fill="url(#bkG${uid})"/>
        <circle cx="27.5" cy="23.5" r="3" fill="#f43f5e" fill-opacity="0.9"/>
        <circle cx="30.5" cy="23.5" r="3" fill="#fbbf24" fill-opacity="0.88"/>
      `);
    }

    // 13. Báo cáo / Dự án / Kế hoạch / Deadline — Indigo-Cyan 3D Analytics Bars
    if (/báo cáo|dự án|kế hoạch|deadline|tiến độ|📊|📈/.test(txt)) {
      return wrap(`
        <defs>
          <linearGradient id="rpA${uid}" x1="6" y1="6" x2="34" y2="34" gradientUnits="userSpaceOnUse"><stop stop-color="#eef2ff"/><stop offset="1" stop-color="#c7d2fe"/></linearGradient>
          <linearGradient id="rp1${uid}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#38bdf8"/><stop offset="1" stop-color="#2563eb"/></linearGradient>
          <linearGradient id="rp2${uid}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#a78bfa"/><stop offset="1" stop-color="#6d28d9"/></linearGradient>
          <linearGradient id="rp3${uid}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#34d399"/><stop offset="1" stop-color="#059669"/></linearGradient>
        </defs>
        <rect x="5" y="5" width="30" height="30" rx="8" fill="url(#rpA${uid})" stroke="#a5b4fc" stroke-width="1.2"/>
        <rect x="10.5" y="21" width="4.8" height="9.5" rx="2" fill="url(#rp1${uid})"/>
        <rect x="17.6" y="15" width="4.8" height="15.5" rx="2" fill="url(#rp2${uid})"/>
        <rect x="24.7" y="10.5" width="4.8" height="20" rx="2" fill="url(#rp3${uid})"/>
      `);
    }

    // 14. Chào hỏi / Giới thiệu / Đồng nghiệp — Dual-Bubble 3D Emerald & Gold Sparkle Chat
    if (/chào hỏi|giới thiệu|đồng nghiệp|kết bạn|giao tiếp|👋/.test(txt)) {
      return wrap(`
        <defs>
          <linearGradient id="grA${uid}" x1="4" y1="6" x2="28" y2="28" gradientUnits="userSpaceOnUse"><stop stop-color="#34d399"/><stop offset="1" stop-color="#059669"/></linearGradient>
          <linearGradient id="grB${uid}" x1="16" y1="14" x2="36" y2="34" gradientUnits="userSpaceOnUse"><stop stop-color="#fbbf24"/><stop offset="1" stop-color="#f97316"/></linearGradient>
        </defs>
        <path d="M6 11a5 5 0 0 1 5-5h12a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5h-9l-5 4.5V24a5 5 0 0 1-3-4.6V11z" fill="url(#grA${uid})"/>
        <path d="M11.5 13h11M11.5 17.5h7" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="29" cy="25" r="7.5" fill="url(#grB${uid})" stroke="#ffffff" stroke-width="1.8"/>
        <path d="M29 21.2l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1 1-2.5z" fill="#ffffff"/>
      `);
    }

    // 15. Fallback Office — Luxury Sapphire & Gold Executive Briefcase
    if (c.category === 'office') {
      return wrap(`
        <defs>
          <linearGradient id="ofA${uid}" x1="5" y1="12" x2="35" y2="34" gradientUnits="userSpaceOnUse"><stop stop-color="#6366f1"/><stop offset="1" stop-color="#312e81"/></linearGradient>
          <linearGradient id="ofG${uid}" x1="17" y1="19" x2="23" y2="25" gradientUnits="userSpaceOnUse"><stop stop-color="#fde047"/><stop offset="1" stop-color="#f59e0b"/></linearGradient>
        </defs>
        <path d="M14.5 12V9.5a3 3 0 0 1 3-3h5a3 3 0 0 1 3 3V12" stroke="#4338ca" stroke-width="2.8" stroke-linecap="round"/>
        <rect x="5" y="12" width="30" height="22" rx="6" fill="url(#ofA${uid})"/>
        <path d="M5 19.5c5 2.5 10 3.5 15 3.5s10-1 15-3.5" stroke="rgba(255,255,255,0.35)" stroke-width="1.6"/>
        <rect x="17" y="20" width="6" height="5" rx="1.6" fill="url(#ofG${uid})"/>
      `);
    }

    // 16. Fallback Daily — Rose-Coral & Gold 3D Sparkle Emblem
    return wrap(`
      <defs>
        <linearGradient id="dyA${uid}" x1="6" y1="6" x2="34" y2="34" gradientUnits="userSpaceOnUse"><stop stop-color="#fb7185"/><stop offset="1" stop-color="#f97316"/></linearGradient>
      </defs>
      <circle cx="20" cy="20" r="15.5" fill="url(#dyA${uid})"/>
      <path d="M20 9.5l2.7 6.8 6.8 2.7-6.8 2.7-2.7 6.8-2.7-6.8-6.8-2.7 6.8-2.7L20 9.5z" fill="#ffffff"/>
    `);
  }

  function renderComm() {
    if (ctx.ui.activeCommReviewDayId && !ctx.ui.activeCommId) {
      const dayObj = ctx.getDayById(ctx.ui.activeCommReviewDayId);
      if (dayObj && dayObj.kind === 'comm-review') return renderCommReviewDetail(dayObj);
    }
    if (ctx.ui.activeCommId) {
      const lesson = ctx.ALL_COMM_LESSONS.find(c => c.id === ctx.ui.activeCommId) || ctx.ALL_COMM_LESSONS[0];
      return renderCommDetail(lesson);
    }

    const dailyCount = ctx.ALL_COMM_LESSONS.filter(c => c.category === 'daily').length;
    const officeCount = ctx.ALL_COMM_LESSONS.filter(c => c.category === 'office').length;

    const list = ctx.ALL_COMM_LESSONS.filter(c => {
      if (ctx.ui.commFilter !== 'all' && c.category !== ctx.ui.commFilter) return false;
      if (ctx.ui.commSearch.trim()) {
        const q = ctx.ui.commSearch.trim().toLowerCase();
        if (!`${c.title} ${c.subtitle} ${c.vocab.map(v => v.word + ' ' + v.meaning).join(' ')}`.toLowerCase().includes(q)) return false;
      }
      return true;
    });

    const doneCount = ctx.state.completedComm.length;

    return `
      <div class="stack-lg fade-in">
        ${ctx.renderTabHeroBanner({
          character: 'max',
          theme: 'sky',
          eyebrow: '🎙️ COACH MAX · GIỌNG NAM ANH-MỸ & GEMINI AI THẬT',
          title: 'Tiếng Anh Giao Tiếp Hằng Ngày & Văn Phòng',
          desc: `${ctx.ALL_COMM_LESSONS.length} tình huống thực chiến (${dailyCount} Đời sống + ${officeCount} Văn phòng) · Đã hoàn thành ${doneCount}/${ctx.ALL_COMM_LESSONS.length} chủ đề. Luyện Shadowing & đối thoại trực tiếp với AI!`
        })}
        <section class="card card-compact stack-md">
          <div class="toolbar-row">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span style="font-weight:900;font-size:15px;">🔎 Lọc & Tìm chủ đề giao tiếp</span>
              <button type="button" id="open-add-word-btn" class="btn-3d btn-green btn-sm">⚡ Bắt từ mới (AI)</button>
            </div>
            <div class="segmented">
              <button type="button" class="seg-btn ${ctx.ui.commFilter === 'all' ? 'active' : ''}" data-comm-filter="all">Tất cả (${ctx.ALL_COMM_LESSONS.length})</button>
              <button type="button" class="seg-btn ${ctx.ui.commFilter === 'daily' ? 'active' : ''}" data-comm-filter="daily">🏠 Hằng ngày (${dailyCount})</button>
              <button type="button" class="seg-btn ${ctx.ui.commFilter === 'office' ? 'active' : ''}" data-comm-filter="office">💼 Văn phòng (${officeCount})</button>
            </div>
          </div>
          <input id="comm-search-input" class="input-field" style="width:100%;" placeholder="🔎 Tìm chủ đề giao tiếp, từ vựng, tình huống (VD: siêu thị, thuê nhà, hiệu thuốc, email, họp, sân bay...)" value="${ctx.escapeHtml(ctx.ui.commSearch)}">
        </section>

        <div class="comm-grid">
          ${list.map(c => {
            const isDone = ctx.state.completedComm.includes(c.id);
            const linkedDay = ctx.DAILY_PLAN.find(d => d.commId === c.id);
            const catCls = c.category === 'office' ? 'is-office' : 'is-daily';
            return `
              <div class="comm-card comm-card-v2 comm-card-v95 ${catCls} ${isDone ? 'done' : ''}" data-open-comm="${c.id}">
                <div class="comm-v95-banner">
                  <span class="comm-v95-wm" aria-hidden="true">${getCommCrystalWatermarkSvg(c.category === 'office', isDone)}</span>
                  <div class="comm-v95-banner-top">
                    <span class="comm-v95-cat-pill">
                      ${c.category === 'office'
                        ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M9 6V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1" stroke="#c7d2fe" stroke-width="2.2" stroke-linecap="round"/><rect x="3" y="6.5" width="18" height="13.5" rx="3.5" fill="#ffffff" fill-opacity="0.96"/><path d="M3 12h18" stroke="#4f46e5" stroke-width="1.5"/><rect x="10.2" y="10.8" width="3.6" height="2.8" rx="1" fill="#f59e0b"/></svg><span>Văn phòng</span>'
                        : '<svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M3 10.5L12 3l9 7.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8.5z" fill="#ffffff" fill-opacity="0.96"/><path d="M9.5 21v-6.5h5V21" fill="#fb7185"/></svg><span>Hằng ngày</span>'}
                    </span>
                    <div class="comm-v95-banner-right">
                      ${isDone ? '<span class="comm-v95-done-pill">✓ Đã xong</span>' : ''}
                      ${linkedDay
                        ? `<span class="comm-v114-day-stamp" aria-label="Ngày ${linkedDay.day}"><span class="comm-v114-day-lbl">NGÀY</span><strong class="comm-v114-day-num">${String(linkedDay.day).padStart(2, '0')}</strong></span>`
                        : `<span class="comm-v114-day-stamp is-extra" aria-label="Chủ đề mở rộng"><span class="comm-v114-day-lbl">CHỦ ĐỀ</span><strong class="comm-v114-day-num is-txt">MỞ RỘNG</strong></span>`}
                    </div>
                  </div>
                </div>
                <div class="comm-v95-medallion-row">
                  <div class="comm-v95-medallion" aria-hidden="true">${getCommLuxuryIconSvg(c)}</div>
                  <span class="comm-v95-level-hint">${isDone ? 'Đã hoàn thành' : 'Sẵn sàng luyện nói'}</span>
                </div>
                <div class="comm-v95-body">
                  <div class="comm-v95-title">${ctx.escapeHtml(c.title)}</div>
                  <div class="comm-v95-sub">${ctx.escapeHtml(c.subtitle)}</div>
                </div>
                <div class="comm-v95-foot">
                  <div class="comm-v95-stats">
                    <span class="comm-v95-stat">📚 ${c.vocab.length} từ</span>
                    <span class="comm-v95-stat">💬 ${c.patterns.length} câu</span>
                  </div>
                  <span class="comm-v95-cta">${isDone
                    ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg><span>Ôn lại</span>'
                    : '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5 10.5a7 7 0 0 0 14 0M12 17.5v3.5"/></svg><span>Luyện nói →</span>'}</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function getIdiomReviewItems() {
    const rememberedIds = Array.isArray(ctx.state.rememberedIdiomIds) ? ctx.state.rememberedIdiomIds : [];
    const rememberedSet = new Set(rememberedIds);
    const byId = new Map(ctx.IDIOMS_100.map(it => [it.id, it]));
    if (Array.isArray(ctx.ui.idiomReviewOrder)) {
      const valid = ctx.ui.idiomReviewOrder.filter(id => rememberedSet.has(id) && byId.has(id));
      const missing = rememberedIds.filter(id => !valid.includes(id) && byId.has(id));
      const mergedIds = [...valid, ...missing];
      if (mergedIds.length) return mergedIds.map(id => byId.get(id));
    }
    return ctx.IDIOMS_100.filter(it => rememberedSet.has(it.id));
  }

  function getIdiomCatMeta(catObj) {
    const lbl = (catObj && catObj.label ? catObj.label : 'Thông dụng').trim();
    const s = lbl.toLowerCase();
    if (/đời sống|hằng ngày/.test(s)) {
      return {
        cls: 'icat-daily',
        label: lbl,
        svg: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="5" fill="#f59e0b"/><path d="M12 2.5v2.5M12 19v2.5M4.5 12H2M22 12h-2.5M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8" stroke="#ea580c" stroke-width="2.2" stroke-linecap="round"/></svg>'
      };
    }
    if (/công sở|sự nghiệp|công việc/.test(s)) {
      return {
        cls: 'icat-work',
        label: lbl,
        svg: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M9 6V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1" stroke="#4338ca" stroke-width="2.2" stroke-linecap="round"/><rect x="3" y="6.5" width="18" height="13.5" rx="3.5" fill="#4f46e5"/><path d="M3 12h18" stroke="#c7d2fe" stroke-width="1.4"/><rect x="10.2" y="10.6" width="3.6" height="2.8" rx="1" fill="#fde047"/></svg>'
      };
    }
    if (/cảm xúc|tâm trạng/.test(s)) {
      return {
        cls: 'icat-emotion',
        label: lbl,
        svg: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 20.5S4 15.2 4 9.5a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9.5c0 5.7-8 11-8 11z" fill="#f43f5e"/><circle cx="9" cy="9.5" r="1.4" fill="#ffe4e6"/></svg>'
      };
    }
    if (/giao tiếp|quan hệ/.test(s)) {
      return {
        cls: 'icat-social',
        label: lbl,
        svg: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M4 7a3.5 3.5 0 0 1 3.5-3.5h9A3.5 3.5 0 0 1 20 7v6a3.5 3.5 0 0 1-3.5 3.5H10l-4 3.5v-3.5A3.5 3.5 0 0 1 4 13V7z" fill="#0891b2"/><path d="M8.5 9.2h7M8.5 12.2h4.5" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round"/></svg>'
      };
    }
    if (/nỗ lực|thành công|quyết tâm|thử thách/.test(s)) {
      return {
        cls: 'icat-success',
        label: lbl,
        svg: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 3l2.6 5.4 6 .8-4.3 4.2 1 6-5.3-2.8-5.3 2.8 1-6-4.3-4.2 6-.8L12 3z" fill="#7c3aed"/><circle cx="12" cy="11.5" r="2" fill="#fde047"/></svg>'
      };
    }
    if (/thời gian|tiền bạc|tiền/.test(s)) {
      return {
        cls: 'icat-time',
        label: lbl,
        svg: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" fill="#10b981"/><path d="M12 7.2V12l3.2 2" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="12" r="1.4" fill="#fde047"/></svg>'
      };
    }
    return {
      cls: 'icat-all',
      label: lbl,
      svg: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="3.5" y="3.5" width="7" height="7" rx="2" fill="#4f46e5"/><rect x="13.5" y="3.5" width="7" height="7" rx="2" fill="#0ea5e9"/><rect x="3.5" y="13.5" width="7" height="7" rx="2" fill="#ec4899"/><rect x="13.5" y="13.5" width="7" height="7" rx="2" fill="#10b981"/></svg>'
    };
  }

  function renderIdioms() {
    const savedSet = new Set(ctx.state.savedIdiomIds || []);
    const rememberedSet = new Set(ctx.state.rememberedIdiomIds || []);
    const easyCount = ctx.IDIOMS_100.filter(i => i.level === 'easy').length;
    const medCount = ctx.IDIOMS_100.filter(i => i.level === 'medium').length;
    const hardCount = ctx.IDIOMS_100.filter(i => i.level === 'hard').length;

    const filtered = ctx.IDIOMS_100.filter(item => {
      if (ctx.ui.idiomLevel === 'saved') {
        if (!savedSet.has(item.id)) return false;
      } else if (ctx.ui.idiomLevel !== 'all' && item.level !== ctx.ui.idiomLevel) {
        return false;
      }
      if (ctx.ui.idiomCategory !== 'all' && item.category !== ctx.ui.idiomCategory) return false;
      if (ctx.ui.idiomSearch.trim()) {
        const q = ctx.ui.idiomSearch.trim().toLowerCase();
        if (!`${item.idiom} ${item.meaning} ${item.literal} ${item.example} ${item.exampleVi}`.toLowerCase().includes(q)) return false;
      }
      return true;
    });

    // Unremembered idioms bubble up to the top; remembered idioms dim softly & sink to the bottom!
    const activeList = filtered.filter(it => !rememberedSet.has(it.id));
    const rememberedList = filtered.filter(it => rememberedSet.has(it.id));

    const levelMeta = {
      easy: { label: '🟢 Dễ (A2–B1)', cls: 'badge-green' },
      medium: { label: '🟡 Trung bình (B1)', cls: 'badge-amber' },
      hard: { label: '🔴 Nâng cao (B1+–B2)', cls: 'badge-rose' }
    };

    const indexMap = new Map(ctx.IDIOMS_100.map((it, idx) => [it.id, idx + 1]));

    const renderIdiomCard = item => {
      const isSaved = savedSet.has(item.id);
      const isRemembered = rememberedSet.has(item.id);
      const catObj = ctx.IDIOM_CATEGORIES.find(c => c.id === item.category);
      const num = indexMap.get(item.id) || 1;
      const numStr = String(num).padStart(2, '0');
      const lvlCls = item.level === 'hard' ? 'lvl-hard' : item.level === 'medium' ? 'lvl-medium' : 'lvl-easy';
      const lvlText = item.level === 'hard' ? 'Nâng cao · B1+' : item.level === 'medium' ? 'Trung bình · B1' : 'Dễ · A2–B1';
      return `
        <article class="idiom-card idiom-card-v98 ${lvlCls} ${isSaved ? 'is-saved' : ''} ${isRemembered ? 'is-remembered' : ''}" data-open-idiom="${item.id}" role="button" tabindex="0">
          <div class="idiom-v98-head">
            <span class="idiom-v98-wm" aria-hidden="true">${numStr}</span>
            <div class="idiom-v98-top">
              <span class="idiom-v98-lvl-pill">#${numStr} · ${lvlText}</span>
              <button type="button" class="idiom-v98-star ${isSaved ? 'is-active' : ''}" data-toggle-idiom="${item.id}" title="${isSaved ? 'Bỏ lưu' : 'Lưu thành ngữ yêu thích'}" aria-label="Lưu thành ngữ">
                ${isSaved ? '★' : '☆'}
              </button>
            </div>
            <div class="idiom-v98-stage">
              <h3 class="idiom-v98-phrase" lang="en">${ctx.escapeHtml(item.idiom)}</h3>
              <button type="button" class="idiom-v98-play" data-speak="${ctx.escapeHtml(item.idiom)}" title="Nghe phát âm thành ngữ" aria-label="Nghe phát âm">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
              </button>
            </div>
          </div>

          <div class="idiom-v98-body">
            <div class="idiom-v98-seam-row">
              ${(() => { const cm = getIdiomCatMeta(catObj); return `<span class="idiom-v98-cat-pill idiom-cat-chip-v113 ${cm.cls}">${cm.svg}<span>${ctx.escapeHtml(cm.label)}</span></span>`; })()}
              ${isRemembered ? '<span class="idiom-v98-done-tag">✓ Đã thuộc</span>' : ''}
            </div>

            <p class="idiom-v98-meaning">${ctx.escapeHtml(item.meaning)}</p>

            <div class="idiom-v98-foot">
              <button type="button" class="idiom-v98-btn is-check ${isRemembered ? 'is-done' : ''}" data-remember-idiom="${item.id}" title="${isRemembered ? 'Bỏ đánh dấu đã nhớ' : 'Đánh dấu đã nhớ'}">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                <span>${isRemembered ? 'Đã nhớ' : 'Ghi nhớ'}</span>
              </button>
              <button type="button" class="idiom-v98-btn is-detail" data-open-idiom="${item.id}">
                <span>Ví dụ &amp; Mẹo</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </article>
      `;
    };

    const renderIdiomModal = () => {
      if (!ctx.ui.activeIdiomModalId) return '';
      const item = ctx.IDIOMS_100.find(it => it.id === ctx.ui.activeIdiomModalId);
      if (!item) return '';
      const isSaved = savedSet.has(item.id);
      const isRemembered = rememberedSet.has(item.id);
      const catObj = ctx.IDIOM_CATEGORIES.find(c => c.id === item.category);
      const num = indexMap.get(item.id) || 1;
      const numStr = String(num).padStart(2, '0');
      const lvlCls = item.level === 'hard' ? 'lvl-hard' : item.level === 'medium' ? 'lvl-medium' : 'lvl-easy';
      const lvlText = item.level === 'hard' ? 'Nâng cao · B1+–B2' : item.level === 'medium' ? 'Trung bình · B1' : 'Dễ · A2–B1';
      const navPool = [...activeList, ...rememberedList];
      const curIdx = navPool.findIndex(it => it.id === item.id);
      const prevId = curIdx > 0 ? navPool[curIdx - 1].id : null;
      const nextId = curIdx >= 0 && curIdx < navPool.length - 1 ? navPool[curIdx + 1].id : null;
      return `
        <div class="idiom-v98-modal-backdrop" data-close-idiom-modal="1" role="dialog" aria-modal="true" aria-label="${ctx.escapeHtml(item.idiom)}">
          <div class="idiom-v98-modal ${lvlCls} ${isRemembered ? 'is-remembered' : ''}">
            <div class="idiom-v98-modal-head">
              <span class="idiom-v98-wm" aria-hidden="true">${numStr}</span>
              <div class="idiom-v98-top">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                  <span class="idiom-v98-lvl-pill">#${numStr} · ${lvlText}</span>
                  ${(() => { const cm = getIdiomCatMeta(catObj); return `<span class="idiom-cat-chip-v113 is-on-dark ${cm.cls}">${cm.svg}<span>${ctx.escapeHtml(cm.label)}</span></span>`; })()}
                </div>
                <div style="display:flex;align-items:center;gap:8px;">
                  <button type="button" class="idiom-v98-star ${isSaved ? 'is-active' : ''}" data-toggle-idiom="${item.id}" title="${isSaved ? 'Bỏ lưu' : 'Lưu yêu thích'}">${isSaved ? '★' : '☆'}</button>
                  <button type="button" class="idiom-v98-close" data-close-idiom-modal="1" aria-label="Đóng cửa sổ"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="pointer-events:none;display:block;"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button>
                </div>
              </div>
              <div class="idiom-v98-modal-title-row">
                <div>
                  <h2 class="idiom-v98-modal-phrase" lang="en">${ctx.escapeHtml(item.idiom)}</h2>
                  <div class="idiom-v98-modal-lit">Nghĩa đen: <em>"${ctx.escapeHtml(item.literal)}"</em></div>
                </div>
                <button type="button" class="idiom-v98-play is-lg" data-speak="${ctx.escapeHtml(item.idiom)}" title="Nghe phát âm thành ngữ">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
                </button>
              </div>
            </div>

            <div class="idiom-v98-modal-body">
              <div class="idiom-v98-modal-sec">
                <div class="idiom-v98-sec-kicker">Ý NGHĨA THỰC TẾ</div>
                <div class="idiom-v98-modal-meaning">${ctx.escapeHtml(item.meaning)}</div>
              </div>

              <div class="idiom-v98-modal-ex-card">
                <div class="idiom-v98-ex-top">
                  <span class="idiom-v98-sec-kicker" style="margin:0;">VÍ DỤ GIAO TIẾP</span>
                  <div style="display:flex;gap:6px;">
                    <button type="button" class="idiom-v98-mini-btn" data-speak="${ctx.escapeHtml(item.example)}">🔊 Nghe câu</button>
                    <button type="button" class="idiom-v98-mini-btn is-accent" data-shadow="${ctx.escapeHtml(item.example)}">🔁 Shadow</button>
                  </div>
                </div>
                <div class="idiom-v98-modal-ex-en" lang="en">"${ctx.escapeHtml(item.example)}"</div>
                <div class="idiom-v98-modal-ex-vi">${ctx.escapeHtml(item.exampleVi)}</div>
              </div>

              <div class="idiom-v98-modal-tip">
                <span class="idiom-v98-tip-badge">💡 Mẹo dùng</span>
                <span>${ctx.escapeHtml(item.tip)}</span>
              </div>

              <div class="idiom-v98-modal-foot">
                <div class="idiom-v98-nav-group">
                  <button type="button" class="idiom-v98-nav-btn" ${prevId ? `data-open-idiom="${prevId}"` : 'disabled'}>← Trước</button>
                  <button type="button" class="idiom-v98-nav-btn" ${nextId ? `data-open-idiom="${nextId}"` : 'disabled'}>Sau →</button>
                </div>
                <button type="button" class="idiom-v98-btn is-check is-lg ${isRemembered ? 'is-done' : ''}" data-remember-idiom="${item.id}">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  <span>${isRemembered ? 'Đã nhớ thành ngữ này' : 'Đánh dấu đã nhớ'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
    };

    // Quick Review panel for all remembered idioms (v114 fixed branch + crisp SVG icons)
    let reviewPanelHtml = '';
    if (ctx.ui.idiomReviewOpen) {
      const revItems = getIdiomReviewItems();
      if (!revItems.length) {
        reviewPanelHtml = `
          <section class="idiom-review-v112 lvl-easy animate-pop">
            <div class="idiom-rev-head">
              <div class="idiom-rev-topbar">
                <div class="idiom-rev-meta">
                  <span class="idiom-rev-pill is-mode">Review đã nhớ · 0 câu</span>
                </div>
                <div class="idiom-rev-top-acts">
                  <button type="button" class="idiom-rev-ghost is-close" id="idiom-review-close-btn">✕ Đóng</button>
                </div>
              </div>
              <div class="idiom-rev-stage" style="padding:18px 0 8px;">
                <div class="idiom-rev-prompt">Bạn chưa đánh dấu thành ngữ nào là đã nhớ!</div>
                <div style="font-size:13.5px;color:rgba(255,255,255,0.9);margin-top:6px;">Bấm nút <strong>Đã nhớ</strong> trên các thẻ thành ngữ bên dưới để gom vào đây ôn tập nhanh nhé.</div>
              </div>
            </div>
          </section>
        `;
      } else {
        const safeIdx = ((ctx.ui.idiomReviewIdx % revItems.length) + revItems.length) % revItems.length;
        const cur = revItems[safeIdx];
        const curNum = ctx.IDIOMS_100.findIndex(x => x.id === cur.id) + 1;
        const curCat = ctx.IDIOM_CATEGORIES.find(c => c.id === cur.category);
        const curLvlCls = cur.level === 'hard' ? 'lvl-hard' : cur.level === 'medium' ? 'lvl-medium' : 'lvl-easy';
        const curLvlTxt = cur.level === 'hard' ? 'Nâng cao · B1+' : cur.level === 'medium' ? 'Trung bình · B1' : 'Dễ · A2–B1';
        const curNumStr = String(curNum).padStart(2, '0');
        reviewPanelHtml = `
          <section class="idiom-review-v112 ${curLvlCls} animate-pop">
            <div class="idiom-rev-head">
              <span class="idiom-rev-wm" aria-hidden="true">${curNumStr}</span>
              <div class="idiom-rev-topbar">
                <div class="idiom-rev-meta">
                  <span class="idiom-rev-pill is-mode">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>
                    <span>Review đã nhớ · ${safeIdx + 1}/${revItems.length}</span>
                  </span>
                  <span class="idiom-rev-pill">#${curNumStr} · ${curLvlTxt}</span>
                  ${curCat ? (() => { const cm = getIdiomCatMeta(curCat); return `<span class="idiom-cat-chip-v113 is-on-dark ${cm.cls}">${cm.svg}<span>${ctx.escapeHtml(cm.label)}</span></span>`; })() : ''}
                </div>
                <div class="idiom-rev-top-acts">
                  <button type="button" class="idiom-rev-ghost" id="idiom-review-shuffle-btn">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>
                    <span>Xáo trộn</span>
                  </button>
                  <button type="button" class="idiom-rev-ghost is-close" id="idiom-review-close-btn">✕ Đóng</button>
                </div>
              </div>

              <div class="idiom-rev-stage">
                <div class="idiom-rev-prompt">Thử nhớ lại nghĩa &amp; cách dùng thành ngữ này:</div>
                <div class="idiom-rev-phrase-row">
                  <h2 class="idiom-rev-phrase" lang="en">${ctx.escapeHtml(cur.idiom)}</h2>
                  <button type="button" class="idiom-v98-play is-lg" data-speak="${ctx.escapeHtml(cur.idiom + '. ' + cur.example)}" title="Nghe thành ngữ & câu mẫu" aria-label="Nghe mẫu">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
                  </button>
                </div>
                <div class="idiom-rev-stage-acts">
                  <button type="button" class="idiom-rev-cta-white" id="idiom-review-reveal-btn">
                    ${ctx.ui.idiomReviewRevealed
                      ? '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg><span>Ẩn đáp án</span>'
                      : '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg><span>Xem nghĩa &amp; ví dụ</span>'}
                  </button>
                  <button type="button" class="idiom-rev-ghost" data-shadow="${ctx.escapeHtml(cur.example)}">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/></svg>
                    <span>Luyện Shadow</span>
                  </button>
                </div>
              </div>
            </div>

            <div class="idiom-rev-body">
              ${ctx.ui.idiomReviewRevealed ? `
                <div class="idiom-rev-answer animate-pop">
                  <div class="idiom-rev-ans-top">
                    <div class="idiom-v98-sec-kicker">Ý NGHĨA THỰC TẾ</div>
                    <div class="idiom-rev-meaning">${ctx.escapeHtml(cur.meaning)}</div>
                    <div class="idiom-rev-lit">Nghĩa đen: <em>"${ctx.escapeHtml(cur.literal)}"</em></div>
                  </div>
                  <div class="idiom-v98-modal-ex-card">
                    <div class="idiom-v98-ex-top">
                      <span class="idiom-v98-sec-kicker" style="margin:0;">VÍ DỤ GIAO TIẾP</span>
                      <div style="display:flex;gap:6px;">
                        <button type="button" class="idiom-v98-mini-btn" data-speak="${ctx.escapeHtml(cur.example)}">Nghe câu</button>
                        <button type="button" class="idiom-v98-mini-btn is-accent" data-shadow="${ctx.escapeHtml(cur.example)}">Shadow</button>
                      </div>
                    </div>
                    <div class="idiom-v98-modal-ex-en" lang="en">"${ctx.escapeHtml(cur.example)}"</div>
                    <div class="idiom-v98-modal-ex-vi">${ctx.escapeHtml(cur.exampleVi)}</div>
                  </div>
                  <div class="idiom-v98-modal-tip">
                    <span class="idiom-v98-tip-badge">Mẹo dùng</span>
                    <span>${ctx.escapeHtml(cur.tip)}</span>
                  </div>
                </div>
              ` : ''}

              <div class="idiom-rev-foot">
                <button type="button" class="idiom-v98-nav-btn" id="idiom-review-prev-btn" ${revItems.length <= 1 ? 'disabled' : ''}>← Câu trước</button>
                <button type="button" class="idiom-rev-forget-btn" data-remember-idiom="${cur.id}">Quên rồi — Đưa lên học lại</button>
                <button type="button" class="idiom-v98-btn is-detail" id="idiom-review-next-btn" ${revItems.length <= 1 ? 'disabled' : ''}><span>Câu tiếp →</span></button>
              </div>

              <div class="idiom-rev-chips">
                ${revItems.map((it, i) => `
                  <button type="button" class="idiom-rev-chip ${i === safeIdx ? 'active' : ''}" data-idiom-review-jump="${i}" title="${ctx.escapeHtml(it.meaning)}">
                    ${ctx.escapeHtml(it.idiom)}
                  </button>
                `).join('')}
              </div>
            </div>
          </section>
        `;
      }
    }

    return `
      <div class="stack-lg fade-in">
        ${ctx.renderTabHeroBanner({
          character: 'sage',
          theme: 'violet',
          eyebrow: '✨ KHO THAM KHẢO THÊM · KHÔNG BẮT BUỘC · CÚ SAGE HƯỚNG DẪN',
          title: `100 Thành Ngữ Tiếng Anh Thông Dụng (Dễ → Khó)`,
          desc: `Mục tham khảo mở rộng giúp bạn hiểu người bản xứ nói tự nhiên hơn! Bấm ✅ Đã nhớ để đẩy câu thuộc xuống cuối & dùng nút 🔁 Review để ôn nhanh (${rememberedSet.size}/${ctx.IDIOMS_100.length} đã nhớ · ${savedSet.size} đã lưu).`
        })}

        <section class="idiom-toolbar-v114">
          <div class="idiom-toolbar-top-v114">
            <div class="idiom-lvl-bar-v114" role="tablist" aria-label="Lọc theo độ khó">
              <button type="button" class="idiom-lvl-chip-v114 ilvl-all ${ctx.ui.idiomLevel === 'all' ? 'is-active' : ''}" data-idiom-level="all">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7.5" height="7.5" rx="2.2" fill="#4f46e5"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2.2" fill="#818cf8"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2.2" fill="#818cf8"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2.2" fill="#4f46e5"/></svg>
                <span>Tất cả</span>
                <span class="idiom-lvl-cnt">${ctx.IDIOMS_100.length}</span>
              </button>
              <button type="button" class="idiom-lvl-chip-v114 ilvl-easy ${ctx.ui.idiomLevel === 'easy' ? 'is-active' : ''}" data-idiom-level="easy">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="3" y="13" width="4.8" height="8" rx="1.6" fill="#10b981"/><rect x="9.6" y="8" width="4.8" height="13" rx="1.6" fill="#a7f3d0"/><rect x="16.2" y="3" width="4.8" height="18" rx="1.6" fill="#d1fae5"/></svg>
                <span>Dễ</span>
                <span class="idiom-lvl-cnt">${easyCount}</span>
              </button>
              <button type="button" class="idiom-lvl-chip-v114 ilvl-medium ${ctx.ui.idiomLevel === 'medium' ? 'is-active' : ''}" data-idiom-level="medium">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="3" y="13" width="4.8" height="8" rx="1.6" fill="#f59e0b"/><rect x="9.6" y="8" width="4.8" height="13" rx="1.6" fill="#f59e0b"/><rect x="16.2" y="3" width="4.8" height="18" rx="1.6" fill="#fde68a"/></svg>
                <span>Trung bình</span>
                <span class="idiom-lvl-cnt">${medCount}</span>
              </button>
              <button type="button" class="idiom-lvl-chip-v114 ilvl-hard ${ctx.ui.idiomLevel === 'hard' ? 'is-active' : ''}" data-idiom-level="hard">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="3" y="13" width="4.8" height="8" rx="1.6" fill="#f43f5e"/><rect x="9.6" y="8" width="4.8" height="13" rx="1.6" fill="#e11d48"/><rect x="16.2" y="3" width="4.8" height="18" rx="1.6" fill="#be123c"/></svg>
                <span>Nâng cao</span>
                <span class="idiom-lvl-cnt">${hardCount}</span>
              </button>
              <button type="button" class="idiom-lvl-chip-v114 ilvl-saved ${ctx.ui.idiomLevel === 'saved' ? 'is-active' : ''}" data-idiom-level="saved">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 2.8l2.8 5.7 6.3.9-4.5 4.4 1.1 6.2L12 17l-5.7 3 1.1-6.2-4.5-4.4 6.3-.9L12 2.8z" fill="#f59e0b"/><circle cx="12" cy="11.5" r="2.2" fill="#fef3c7"/></svg>
                <span>Đã lưu</span>
                <span class="idiom-lvl-cnt">${savedSet.size}</span>
              </button>
            </div>
            <div class="idiom-toolbar-right-v114">
              <button type="button" id="idiom-review-toggle-btn" class="idiom-rev-toggle-v114 ${ctx.ui.idiomReviewOpen ? 'is-open' : ''}">
                ${ctx.ui.idiomReviewOpen
                  ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg><span>Đang mở Review</span><span class="idiom-rev-toggle-cnt">${rememberedSet.size}</span>`
                  : `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg><span>Review đã nhớ</span><span class="idiom-rev-toggle-cnt">${rememberedSet.size}</span>`}
              </button>
              <div class="idiom-stat-pill-v114">
                <span>Còn học <strong>${activeList.length}</strong></span>
                <span class="idiom-stat-sep"></span>
                <span class="is-done">Đã nhớ <strong>${rememberedList.length}</strong></span>
              </div>
            </div>
          </div>

          <div class="idiom-toolbar-bot-v117">
            <div class="idiom-cat-dropdown-v117">
              ${(() => {
                const activeCatObj = ctx.ui.idiomCategory === 'all'
                  ? { label: 'Mọi chủ đề' }
                  : (ctx.IDIOM_CATEGORIES.find(c => c.id === ctx.ui.idiomCategory) || { label: 'Mọi chủ đề' });
                const activeMeta = getIdiomCatMeta(activeCatObj);
                return `
                  <button type="button" id="idiom-cat-dropdown-toggle" class="idiom-cat-chip-v113 is-filter is-active is-trigger-v117 ${activeMeta.cls} ${ctx.ui.idiomCatDropdownOpen ? 'is-open' : ''}" aria-expanded="${ctx.ui.idiomCatDropdownOpen ? 'true' : 'false'}">
                    ${activeMeta.svg}
                    <span>${ctx.escapeHtml(activeMeta.label)}</span>
                    <svg class="idiom-cat-chev-v117" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                  </button>
                `;
              })()}
            </div>
            <div class="idiom-search-wrap-v114">
              <svg class="idiom-search-ico-v114" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7.5"/><line x1="20.5" y1="20.5" x2="16.4" y2="16.4"/></svg>
              <input id="idiom-search-input" class="idiom-search-input-v114" placeholder="Tìm thành ngữ tiếng Anh hoặc nghĩa tiếng Việt (VD: piece of cake, dễ, công sở, tiền, thời gian...)" value="${ctx.escapeHtml(ctx.ui.idiomSearch)}">
            </div>
          </div>

          ${ctx.ui.idiomCatDropdownOpen ? `
            <div class="idiom-cat-tray-v117 animate-pop">
              ${(() => {
                const allMeta = getIdiomCatMeta({ label: 'Mọi chủ đề' });
                return `<button type="button" class="idiom-cat-chip-v113 is-filter ${allMeta.cls} ${ctx.ui.idiomCategory === 'all' ? 'is-active' : ''}" data-idiom-cat="all">${allMeta.svg}<span>Mọi chủ đề</span></button>`;
              })()}
              ${ctx.IDIOM_CATEGORIES.map(cat => {
                const cm = getIdiomCatMeta(cat);
                return `<button type="button" class="idiom-cat-chip-v113 is-filter ${cm.cls} ${ctx.ui.idiomCategory === cat.id ? 'is-active' : ''}" data-idiom-cat="${cat.id}">${cm.svg}<span>${ctx.escapeHtml(cm.label)}</span></button>`;
              }).join('')}
            </div>
          ` : ''}
        </section>

        ${reviewPanelHtml}

        ${filtered.length === 0 ? `
          <div class="card" style="text-align:center;padding:42px 20px;">
            <div style="font-size:36px;margin-bottom:8px;">🦉</div>
            <h3 style="margin:0 0 8px;">Chưa có thành ngữ nào khớp bộ lọc!</h3>
            <button type="button" class="btn-3d btn-indigo btn-sm" data-idiom-level="all" data-idiom-cat="all">Xem lại tất cả 100 thành ngữ</button>
          </div>
        ` : `
          ${activeList.length > 0 ? `
            <div class="idiom-grid">
              ${activeList.map(renderIdiomCard).join('')}
            </div>
          ` : `
            <div class="card" style="text-align:center;padding:24px 18px;background:var(--green-soft);border-color:var(--green);">
              <div style="font-size:28px;margin-bottom:4px;">🎉</div>
              <div style="font-weight:900;font-size:15.5px;color:var(--green-text);">Bạn đã nhớ hết toàn bộ thành ngữ trong mục này!</div>
              <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px;">Các câu đã nhớ đang nằm gọn bên dưới — bấm <strong>🔁 Review đã nhớ</strong> để ôn nhanh nhé.</div>
            </div>
          `}

          ${rememberedList.length > 0 ? `
            <div class="idiom-remembered-divider">
              <span>✅ Đã nhớ (${rememberedList.length} câu) — Tự động làm xám nhẹ và xếp xuống cuối</span>
              <button type="button" class="btn-3d btn-white btn-sm" data-idiom-open-review="1" style="padding:4px 10px;font-size:11.5px;">🔁 Ôn nhanh</button>
            </div>
            <div class="idiom-grid">
              ${rememberedList.map(renderIdiomCard).join('')}
            </div>
          ` : ''}
        `}
        ${renderIdiomModal()}
      </div>
    `;
  }

  function renderAiCoachSection(lesson) {
    const sess = ctx.getAiSession(lesson.id);
    const scenario = lesson.aiScenario;
    const totalTurns = sess.maxTurns || 4;
    const savedKey = ctx.getSavedGeminiKey();
    const savedModel = ctx.getSavedGeminiModel();
    const hasKey = !!savedKey;

    const userMsgs = sess.messages.filter(m => m.role === 'user' && m.feedback);
    const avgPron = userMsgs.length ? (userMsgs.reduce((s, m) => s + m.feedback.scorePron, 0) / userMsgs.length).toFixed(1) : '0';
    const avgVocab = userMsgs.length ? (userMsgs.reduce((s, m) => s + m.feedback.scoreVocab, 0) / userMsgs.length).toFixed(1) : '0';
    const avgGram = userMsgs.length ? (userMsgs.reduce((s, m) => s + m.feedback.scoreGrammar, 0) / userMsgs.length).toFixed(1) : '0';

    return `
      <div class="ai-coach-box" id="ai-coach-section">
        <div class="toolbar-row">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:17px;font-weight:900;color:var(--indigo-text);">5️⃣ 🎙️ Trò chuyện trực tiếp với Gemini AI (${totalTurns} lượt thật)</h3>
              <span class="badge ${hasKey ? 'badge-green' : 'badge-amber'}">${hasKey ? `✨ Đã kết nối ${ctx.escapeHtml(savedModel)}` : '🔑 Cần nhập Gemini API Key'}</span>
            </div>
            <div style="font-size:12.5px;color:var(--text-secondary);margin-top:2px;">
              Vai trò AI: <strong>${ctx.escapeHtml(scenario?.role || 'Bạn giao tiếp người Mỹ')}</strong> · Phản hồi thật theo đúng câu bạn nói, nhận xét chi tiết <strong>Điểm tốt → Phát âm → Từ vựng → Ngữ pháp</strong>!
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${hasKey ? `<button type="button" class="btn-3d btn-white btn-sm" data-ai-toggle-key="${lesson.id}">⚙️ Đổi API Key</button>` : ''}
            ${sess.started ? `<button type="button" class="btn-3d btn-white btn-sm" data-ai-restart="${lesson.id}">🔄 Bắt đầu lại</button>` : ''}
          </div>
        </div>

        ${(!hasKey || sess.showKeyConfig) ? `
          <div style="padding:14px 16px;border-radius:16px;background:var(--surface);border:2px solid #a5b4fc;font-size:13px;" class="stack-md">
            <div style="font-weight:900;color:var(--indigo-text);">🔑 Kết nối Gemini API Key cá nhân của bạn</div>
            <div style="font-size:12.5px;color:var(--text-secondary);line-height:1.5;">
              Key của bạn chỉ lưu riêng trong <strong>trình duyệt của bạn</strong> (không bao giờ đẩy lên GitHub công khai). Lấy key miễn phí tại <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener" style="color:var(--indigo-text);font-weight:800;">Google AI Studio</a> rồi dán vào bên dưới:
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <input id="gemini-key-input" type="password" class="input-field" style="flex:1;min-width:220px;" placeholder="Dán Gemini API Key (AIzaSy...)..." value="${ctx.escapeHtml(savedKey)}">
              <button type="button" class="btn-3d btn-green btn-sm" data-ai-save-key="${lesson.id}" ${sess.testingKey ? 'disabled' : ''}>
                ${sess.testingKey ? '⏳ Đang kiểm tra...' : '✅ Kiểm tra & Lưu Key'}
              </button>
            </div>
            ${hasKey ? `<div><button type="button" class="btn-3d btn-white btn-sm" style="color:var(--rose-text);font-size:11.5px;padding:4px 10px;" data-ai-clear-key="${lesson.id}">🗑️ Xóa Key khỏi trình duyệt này</button></div>` : ''}
          </div>
        ` : ''}

        ${sess.errorMsg ? `
          <div class="hino-ai-fallback-bar">
            <span>⚠️ Não AI tạm gián đoạn: ${ctx.escapeHtml(sess.errorMsg)}</span>
            <button type="button" class="hino-ai-reactivate-btn" data-ai-retry-comm="${ctx.escapeHtml(lesson.id)}" ${sess.evaluating ? 'disabled' : ''}>🧠 Kích hoạt lại não AI</button>
          </div>
        ` : ''}

        ${!hasKey ? '' : !sess.started ? `
          <div style="text-align:center;padding:22px 14px;background:var(--surface);border-radius:18px;border:2px dashed #a5b4fc;" class="stack-md">
            <div style="font-size:40px;">🎙️✨</div>
            <div style="font-weight:900;font-size:16px;">Sẵn sàng trò chuyện tiếng Anh thật với Gemini AI?</div>
            <div style="font-size:13px;color:var(--text-secondary);max-width:540px;margin:0 auto;">
              Gemini sẽ tự mở lời bằng giọng Nam Anh-Mỹ, lắng nghe câu trả lời thật của bạn, phân tích cụ thể từng từ về <strong>Điểm tốt → Phát âm → Từ vựng → Ngữ pháp</strong> và trò chuyện tiếp tự nhiên!
            </div>
            <div>
              <button type="button" class="btn-3d btn-green btn-lg" data-ai-start="${lesson.id}" ${sess.evaluating ? 'disabled' : ''}>
                ${sess.evaluating ? '⏳ Gemini đang mở lời...' : '▶ Bắt đầu trò chuyện thật với Gemini'}
              </button>
            </div>
          </div>
        ` : `
          <!-- Real Multi-Turn Chat Feed -->
          <div class="ai-chat-feed" id="ai-chat-feed">
            ${sess.messages.map(m => {
              if (m.role === 'ai') {
                return `
                  <div class="ai-bubble from-ai">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px;">
                      <span class="badge badge-indigo">✨ Gemini AI${m.turn ? ` · Lượt ${m.turn}/${totalTurns}` : ' · Kết phiên'}</span>
                      <div style="display:flex;gap:4px;">
                        <button type="button" class="icon-btn" style="width:28px;height:28px;" data-speak="${ctx.escapeHtml(m.en)}" title="Nghe giọng Nam Anh-Mỹ">
                          <i data-lucide="volume-2" width="14" height="14"></i>
                        </button>
                        <button type="button" class="btn-3d btn-amber btn-sm" style="padding:2px 7px;font-size:10.5px;" data-shadow="${ctx.escapeHtml(m.en)}" title="Shadowing câu của AI">🔁</button>
                      </div>
                    </div>
                    <div style="font-weight:800;font-size:14.5px;">${ctx.escapeHtml(m.en)}</div>
                    ${m.vi ? `<div style="font-size:12.5px;color:var(--text-secondary);margin-top:2px;">→ ${ctx.escapeHtml(m.vi)}</div>` : ''}
                    ${m.hint ? `<div style="font-size:12px;color:var(--sky-text);font-weight:700;margin-top:4px;">💡 Gợi ý: ${ctx.escapeHtml(m.hint)}</div>` : ''}
                  </div>
                `;
              }
              const fb = m.feedback;
              return `
                <div class="ai-bubble from-user">
                  <div style="font-size:11px;opacity:0.85;font-weight:800;margin-bottom:2px;">${m.viaMic ? '🎙️ Bạn đã nói:' : '⌨️ Bạn đã trả lời:'}</div>
                  <div style="font-weight:800;font-size:14.5px;">"${ctx.escapeHtml(m.text)}"</div>
                </div>
                ${fb ? `
                  <div class="ai-feedback-card fade-in">
                    <div class="ai-score-row">
                      <span class="badge badge-green">🎤 Phát âm: ${fb.scorePron}/10</span>
                      <span class="badge badge-indigo">📚 Từ vựng: ${fb.scoreVocab}/10</span>
                      <span class="badge badge-sky">📐 Ngữ pháp: ${fb.scoreGrammar}/10</span>
                    </div>
                    <div><strong style="color:var(--green-text);">🌟 Điểm tốt:</strong> ${ctx.escapeHtml(fb.good)}</div>
                    <div><strong style="color:var(--indigo-text);">🎤 Phát âm:</strong> ${ctx.escapeHtml(fb.pronunciation)}</div>
                    <div><strong style="color:var(--amber-text);">📚 Từ vựng:</strong> ${ctx.escapeHtml(fb.vocabulary)}</div>
                    <div><strong style="color:var(--rose-text);">📐 Ngữ pháp:</strong> ${ctx.escapeHtml(fb.grammar)}</div>
                    <div style="padding:8px 10px;border-radius:11px;background:var(--indigo-soft);display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                      <div><strong>✨ Cách nói tự nhiên như người Mỹ:</strong> "${ctx.escapeHtml(fb.betterVersion)}"</div>
                      <div style="display:flex;gap:5px;">
                        <button type="button" class="btn-3d btn-sky btn-sm" style="padding:3px 9px;font-size:11px;" data-speak="${ctx.escapeHtml(fb.betterVersion)}">🔊 Nghe mẫu</button>
                        <button type="button" class="btn-3d btn-amber btn-sm" style="padding:3px 9px;font-size:11px;" data-shadow="${ctx.escapeHtml(fb.betterVersion)}">🔁 Shadow</button>
                      </div>
                    </div>
                  </div>
                ` : ''}
              `;
            }).join('')}
          </div>

          ${sess.finished ? `
            <div class="animate-pop stack-md" style="padding:18px;border-radius:18px;background:var(--green-soft);border:2px solid var(--green);">
              <div style="text-align:center;">
                <div style="font-size:34px;">🏆</div>
                <div style="font-weight:900;font-size:18px;color:var(--green-text);">Hoàn thành phiên trò chuyện thật với Gemini AI! (+30 XP)</div>
                <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin:10px 0;">
                  <span class="badge badge-green">🎤 TB Phát âm: ${avgPron}/10</span>
                  <span class="badge badge-indigo">📚 TB Từ vựng: ${avgVocab}/10</span>
                  <span class="badge badge-sky">📐 TB Ngữ pháp: ${avgGram}/10</span>
                </div>
              </div>
              ${sess.sessionSummary ? `<div style="padding:11px 13px;border-radius:12px;background:var(--surface);font-size:13px;line-height:1.55;"><strong>📋 Nhận xét tổng kết từ Gemini:</strong> ${ctx.escapeHtml(sess.sessionSummary)}</div>` : ''}
              <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:10px;">
                <button type="button" class="btn-3d btn-indigo btn-sm" data-ai-extend="${lesson.id}">💬 Trò chuyện thêm 2 lượt</button>
                <button type="button" class="btn-3d btn-green btn-sm" data-ai-restart="${lesson.id}">🔄 Bắt đầu cuộc hội thoại mới</button>
              </div>
            </div>
          ` : `
            <!-- Live Mic & Text Input Bar -->
            <div class="stack-md" style="padding:12px;border-radius:16px;background:var(--surface);border:2px solid var(--border);">
              ${sess.listening ? `
                <div style="font-size:13px;font-weight:800;color:var(--rose-text);line-height:1.5;">
                  🔴 Đang thu giọng nói (không tự ngắt khi bạn dừng suy nghĩ — bấm <strong>⏹ Ngưng & ghi nhận</strong> khi nói xong):
                  <div style="margin-top:5px;padding:8px 11px;border-radius:10px;background:var(--surface-subtle);border:1.5px solid var(--border);color:var(--text-primary);font-size:14px;" class="en-text">
                    ${sess.interimText ? `“${ctx.escapeHtml(sess.interimText)}”` : '<span style="color:var(--text-muted);font-weight:600;">(Hãy nói tự nhiên bằng tiếng Anh — micro sẽ giữ mở cho tới khi bạn bấm Ngưng...)</span>'}
                  </div>
                </div>
              ` : sess.evaluating ? `
                <div style="font-size:13px;font-weight:800;color:var(--indigo-text);">⏳ Gemini AI đang phân tích câu nói của bạn & chuẩn bị phản hồi thật...</div>
              ` : sess.pendingVoice ? `
                <div class="voice-confirm-box animate-pop">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                    <span style="font-size:12.5px;font-weight:900;color:var(--indigo-text);">🎙️ Đã ghi nhận câu nói — Kiểm tra trước khi gửi:</span>
                    <span class="badge badge-sky">🎯 Độ rõ nhận diện: ${Math.round((sess.pendingVoice.confidence || 0.85) * 100)}%</span>
                  </div>
                  <textarea id="ai-voice-confirm-input" class="voice-confirm-transcript en-text" rows="2" data-ai-voice-edit="${lesson.id}" placeholder="Chỉnh sửa câu tiếng Anh trước khi gửi...">${ctx.escapeHtml(sess.pendingVoice.text)}</textarea>
                  <div style="font-size:12px;color:var(--text-secondary);font-weight:700;">
                    Bạn có thể <strong>chỉnh sửa trực tiếp ký tự</strong> trong ô trên nếu AI nghe nhầm dấu câu/từ, rồi bấm <strong>Xác nhận gửi kết quả</strong> hoặc <strong>Nói lại</strong>!
                  </div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:2px;">
                    <button type="button" class="btn-3d btn-green btn-sm" data-ai-confirm-voice="${lesson.id}">✅ Xác nhận gửi kết quả</button>
                    <button type="button" class="btn-3d btn-amber btn-sm" data-ai-retry-voice="${lesson.id}">🔄 Nói lại</button>
                    <button type="button" id="ai-voice-speak-preview" class="btn-3d btn-white btn-sm" data-speak="${ctx.escapeHtml(sess.pendingVoice.text)}" title="Nghe lại câu trong ô">🔊 Nghe câu này</button>
                    <button type="button" class="btn-3d btn-white btn-sm" data-ai-cancel-voice="${lesson.id}">✕ Hủy</button>
                  </div>
                </div>
              ` : ''}

              <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                <button type="button" class="btn-3d ${sess.listening ? 'mic-btn-recording' : 'btn-green'}" data-ai-mic="${lesson.id}" ${sess.evaluating ? 'disabled' : ''}>
                  ${sess.listening ? '⏹ Ngưng & ghi nhận' : (sess.pendingVoice ? '🎙️ Nói lại câu khác' : '🎙️ Bấm để nói')}
                </button>
                <form id="ai-text-reply-form" data-ai-form="${lesson.id}" style="display:flex;gap:8px;flex:1;min-width:210px;">
                  <input id="ai-reply-input" class="input-field" style="flex:1;" placeholder="Hoặc gõ câu trả lời tiếng Anh của bạn..." autocomplete="off" value="${ctx.escapeHtml(sess.draftText || '')}" ${sess.evaluating ? 'disabled' : ''}>
                  <button type="submit" class="btn-3d btn-indigo btn-sm" ${sess.evaluating ? 'disabled' : ''}>Gửi →</button>
                </form>
              </div>
            </div>
          `}
        `}
      </div>
    `;
  }

  function renderCommDetail(lesson) {
    const isDone = ctx.state.completedComm.includes(lesson.id);
    const linkedDay = ctx.DAILY_PLAN.find(d => d.commId === lesson.id);

    return `
      <div class="stack-lg fade-in">
        <section class="card card-compact">
          <div class="toolbar-row">
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <button type="button" id="comm-back-btn" class="btn-3d btn-white btn-sm">← Danh sách ${ctx.ALL_COMM_LESSONS.length} chủ đề</button>
              <span class="badge ${lesson.category === 'office' ? 'badge-sky' : 'badge-amber'}">
                ${lesson.category === 'office' ? '💼 Giao tiếp Văn phòng cơ bản' : '🏠 Giao tiếp Hằng ngày'}
              </span>
              ${linkedDay ? `<span class="badge badge-indigo">📅 Ngày ${linkedDay.day} trong lộ trình</span>` : ''}
            </div>
            <button type="button" class="btn-3d ${isDone ? 'btn-white' : 'btn-green'} btn-sm" data-complete-comm="${lesson.id}">
              ${isDone ? '✓ Đã hoàn thành bài này' : '✓ Hoàn thành bài giao tiếp (+25 XP)'}
            </button>
          </div>
        </section>

        <section class="card stack-md">
          <div>
            <div style="font-size:32px;margin-bottom:4px;">${lesson.icon}</div>
            <h2 style="margin:0;font-size:24px;font-weight:900;">${ctx.escapeHtml(lesson.title)}</h2>
            <p style="margin:4px 0 0;font-size:14px;color:var(--text-secondary);">${ctx.escapeHtml(lesson.subtitle)}</p>
          </div>

          <!-- 1. Core Basic Vocabulary (12 items) -->
          <div class="stack-md">
            <h3 style="margin:0;font-size:16px;font-weight:900;color:var(--indigo-text);" class="capy-heading-row">${ctx.capyMini('camera')} 1️⃣ Từ vựng & Cụm từ cốt lõi (${lesson.vocab.length} mục)</h3>
            <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(225px,1fr));gap:10px;">
              ${lesson.vocab.map(v => {
                const posParts = ctx.splitPosList(v.pos);
                const existingWord = ctx.getAllVocab().find(x => x.word.toLowerCase() === v.word.toLowerCase());
                const existingPosSet = new Set(existingWord ? ctx.getWordAllPosList(existingWord) : []);
                const captureButtonsHtml = posParts.length > 1
                  ? `<div class="comm-capture-split">${posParts.map(p => {
                      const hasP = existingPosSet.has(p);
                      return `<button type="button" class="comm-capture-pos-btn ${hasP ? 'is-captured' : ''}" data-quick-save-comm-word="${ctx.escapeHtml(v.word)}" data-quick-save-pos="${ctx.escapeHtml(p)}" data-quick-save-ipa="${ctx.escapeHtml(v.ipa || '')}" data-quick-save-meaning="${ctx.escapeHtml(v.meaning || '')}" data-quick-save-unit="${ctx.escapeHtml('Giao tiếp · ' + lesson.title)}" title="${hasP ? `Đã lưu loại từ (${p})` : `Bắt từ ở loại từ (${p})`}">${hasP ? '✓' : '⚡'} ${ctx.escapeHtml(p)}</button>`;
                    }).join('')}</div>`
                  : `<button type="button" class="icon-btn" style="width:32px;height:32px;color:var(--green-text);" data-quick-save-comm-word="${ctx.escapeHtml(v.word)}" data-quick-save-pos="${ctx.escapeHtml(posParts[0] || 'phr')}" data-quick-save-ipa="${ctx.escapeHtml(v.ipa || '')}" data-quick-save-meaning="${ctx.escapeHtml(v.meaning || '')}" data-quick-save-unit="${ctx.escapeHtml('Giao tiếp · ' + lesson.title)}" title="Bắt từ này vào Kho Từ Vựng">${existingPosSet.has(posParts[0]) ? '✓' : '⚡'}</button>`;
                return `
                <div style="padding:12px 14px;border-radius:16px;background:var(--surface-subtle);border:2px solid var(--border);display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                  <div style="min-width:0;">
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                      <span class="en-text" style="font-weight:900;font-size:15px;">${ctx.escapeHtml(v.word)}</span>
                      ${v.pos ? `<span class="badge badge-indigo" style="font-size:10.5px;padding:2px 6px;">${ctx.escapeHtml(v.pos)}</span>` : ''}
                    </div>
                    <div style="font-family:monospace;font-size:12px;color:var(--indigo-text);margin-top:2px;">${ctx.escapeHtml(v.ipa)}</div>
                    <div style="font-size:13px;color:var(--text-secondary);margin-top:3px;font-weight:700;">${ctx.escapeHtml(v.meaning)}</div>
                  </div>
                  <div style="display:flex;flex-direction:column;align-items:flex-end;gap:5px;flex-shrink:0;">
                    <button type="button" class="icon-btn" style="width:32px;height:32px;" data-speak="${ctx.escapeHtml(v.word)}" title="Nghe phát âm">
                      <i data-lucide="volume-2" width="15" height="15"></i>
                    </button>
                    ${captureButtonsHtml}
                  </div>
                </div>
                `;
              }).join('')}
            </div>
          </div>

          <!-- 2. Ready-to-Speak Patterns (8 items) -->
          <div class="stack-md" style="padding-top:10px;border-top:2px dashed var(--border);">
            <h3 style="margin:0;font-size:16px;font-weight:900;color:var(--green-text);">2️⃣ Mẫu câu cơ bản dùng ngay (${lesson.patterns.length} mẫu câu)</h3>
            <div class="stack-md" style="gap:10px;">
              ${lesson.patterns.map((p, idx) => `
                <div style="padding:13px 15px;border-radius:16px;background:var(--surface-subtle);border:2px solid var(--border);display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
                  <div>
                    <div style="font-weight:900;font-size:14.5px;color:var(--text-primary);">${idx + 1}. ${ctx.escapeHtml(p.en)}</div>
                    <div style="font-size:13.5px;color:var(--indigo-text);font-weight:700;margin-top:2px;">→ ${ctx.escapeHtml(p.vi)}</div>
                    <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">💡 ${ctx.escapeHtml(p.note)}</div>
                  </div>
                  <div style="display:flex;gap:6px;flex-shrink:0;flex-wrap:wrap;">
                    <button type="button" class="btn-3d btn-sky btn-sm" data-speak="${ctx.escapeHtml(p.en)}">🔊 Nghe</button>
                    <button type="button" class="btn-3d btn-amber btn-sm" data-shadow="${ctx.escapeHtml(p.en)}" title="Nghe chuẩn → dừng 2s cho bạn nhại lại → nghe chậm">🔁 Shadow</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- 3. Mini Dialogue (6 turns) -->
          <div class="stack-md" style="padding-top:10px;border-top:2px dashed var(--border);">
            <h3 style="margin:0;font-size:16px;font-weight:900;color:var(--sky-text);">3️⃣ Hội thoại thực tế (${lesson.dialogue.length} lượt)</h3>
            <div class="stack-md" style="gap:8px;">
              ${lesson.dialogue.map(turn => `
                <div class="dialogue-line">
                  <div class="dialogue-avatar" style="background:${turn.speaker === 'A' ? 'var(--indigo)' : 'var(--green)'};">${ctx.escapeHtml(turn.speaker)}</div>
                  <div style="flex:1;">
                    <div style="font-weight:800;font-size:14px;">${ctx.escapeHtml(turn.en)}</div>
                    <div style="font-size:12.5px;color:var(--text-secondary);margin-top:2px;">${ctx.escapeHtml(turn.vi)}</div>
                  </div>
                  <div style="display:flex;gap:5px;flex-shrink:0;">
                    <button type="button" class="icon-btn" style="width:32px;height:32px;" data-speak="${ctx.escapeHtml(turn.en)}" title="Nghe giọng Nam Anh-Mỹ">
                      <i data-lucide="volume-2" width="15" height="15"></i>
                    </button>
                    <button type="button" class="btn-3d btn-amber btn-sm" style="padding:4px 8px;font-size:11px;" data-shadow="${ctx.escapeHtml(turn.en)}" title="Luyện Shadowing câu thoại này">🔁</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- 4. 3-Question Reflex Check -->
          <div class="stack-md" style="padding-top:10px;border-top:2px dashed var(--border);">
            <h3 style="margin:0;font-size:16px;font-weight:900;">4️⃣ Luyện phản xạ nhanh (3 câu · +10 XP/câu)</h3>
            ${lesson.quiz.map((qObj, qi) => {
              const key = `${lesson.id}-${qi}`;
              const picked = ctx.ui.commQuizAnswers[key];
              const hasPicked = picked !== undefined;
              const isOk = picked === qObj.answer;
              return `
                <div style="padding:13px 15px;border-radius:16px;background:var(--surface-subtle);border:2px solid ${hasPicked ? (isOk ? 'var(--green)' : 'var(--rose)') : 'var(--border)'};">
                  <div style="font-weight:800;font-size:14px;margin-bottom:8px;">${qi + 1}. ${ctx.escapeHtml(qObj.q)}</div>
                  <div style="display:flex;flex-wrap:wrap;gap:8px;">
                    ${qObj.options.map((opt, oi) => {
                      let cls = 'btn-white';
                      if (hasPicked) {
                        if (oi === qObj.answer) cls = 'btn-green';
                        else if (oi === picked) cls = 'btn-rose';
                      }
                      return `<button type="button" class="btn-3d ${cls} btn-sm" data-comm-quiz="${lesson.id}" data-qi="${qi}" data-oi="${oi}" ${hasPicked ? 'disabled' : ''}>${ctx.escapeHtml(opt)}</button>`;
                    }).join('')}
                  </div>
                  ${hasPicked ? `<div style="margin-top:8px;font-size:12.5px;font-weight:700;color:${isOk ? 'var(--green-text)' : 'var(--rose-text)'};">${isOk ? '✓ Chuẩn xác! ' : '✗ Chưa đúng! '}${ctx.escapeHtml(qObj.explain)}</div>` : ''}
                </div>
              `;
            }).join('')}
          </div>

          <!-- 5. Interactive AI Voice Coach -->
          <div style="padding-top:10px;border-top:2px dashed var(--border);">
            ${renderAiCoachSection(lesson)}
          </div>

          <!-- 6. Quick Vocab Capture (AI Auto-Fill 5 Fields) -->
          <div style="padding-top:12px;border-top:2px dashed var(--border);" class="stack-md">
            <h3 style="margin:0;font-size:16px;font-weight:900;color:var(--green-text);" class="capy-heading-row">${ctx.capyMini('chef')} 6️⃣ ⚡ Bắt từ mới trong bài giao tiếp (AI tự điền đủ 5 mục)</h3>
            <div style="padding:14px 16px;border-radius:18px;background:var(--surface-subtle);border:2px solid var(--border);">
              ${ctx.renderQuickCapturePanel(null, `Giao tiếp · ${lesson.title}`)}
            </div>
          </div>
        </section>
      </div>
    `;
  }

  async function handleAiUserReply(commId, userText, confidence, viaMic) {
    const lesson = ctx.ALL_COMM_LESSONS.find(x => x.id === commId);
    if (!lesson) return;
    const sess = ctx.getAiSession(commId);
    if (sess.evaluating || sess.finished) return;

    sess.pendingVoice = null;
    sess.replyInFlight = userText;
    sess.evaluating = true;
    sess.errorMsg = '';
    const turnNumber = sess.turnIdx + 1;
    ctx.render();

    try {
      const res = await ctx.continueGeminiConversation({
        lesson,
        history: sess.messages,
        userText,
        confidence,
        viaMic,
        turnNumber,
        maxTurns: sess.maxTurns || 4
      });
      if (ctx.ui.aiSessions[commId] !== sess) return;

      const fb = {
        good: res.good || '',
        pronunciation: res.pronunciation || '',
        vocabulary: res.vocabulary || '',
        grammar: res.grammar || '',
        betterVersion: res.betterVersion || userText,
        scorePron: Number(res.scorePron) || 7,
        scoreVocab: Number(res.scoreVocab) || 7,
        scoreGrammar: Number(res.scoreGrammar) || 7
      };

      sess.messages.push({ role: 'user', text: userText, viaMic, feedback: fb });
      sess.draftText = '';
      sess.replyInFlight = '';
      sess.evaluating = false;

      const isDone = turnNumber >= (sess.maxTurns || 4);
      if (res.aiEn) {
        sess.messages.push({
          role: 'ai',
          turn: isDone ? null : turnNumber + 1,
          en: res.aiEn,
          vi: res.aiVi || '',
          hint: isDone ? '' : (res.hint || '')
        });
      }

      if (isDone) {
        sess.finished = true;
        sess.sessionSummary = res.sessionSummary || '';
        ctx.playSound('levelup', ctx.state.soundEnabled);
        ctx.launchConfetti();
        ctx.awardXp(30);
      } else {
        sess.turnIdx = turnNumber;
        ctx.playSound('correct', ctx.state.soundEnabled);
      }

      ctx.render();
      if (ctx.state.soundEnabled && res.aiEn) ctx.speakEnglish(res.aiEn, ctx.state.speechRate || ctx.ENGLISH_SPEECH_RATE);
      setTimeout(() => {
        const feed = document.getElementById('ai-chat-feed');
        if (feed) feed.scrollTop = feed.scrollHeight;
      }, 60);
    } catch (err) {
      if (ctx.ui.aiSessions[commId] !== sess) return;
      sess.draftText = userText;
      sess.replyInFlight = '';
      sess.evaluating = false;
      sess.errorMsg = err?.message || 'Lỗi khi gọi Gemini API.';
      ctx.playSound('wrong', ctx.state.soundEnabled);
      ctx.render();
    }
  }

  return {
    stopScenarioVoice,
    createSituationSession,
    ensureSituationSession,
    pickRandomSituation,
    buildOfflineSituationEvaluation,
    runSituationTurnRequest,
    submitScenarioAnswer,
    startScenarioVoiceRecording,
    renderScenarioEvaluation,
    renderSituations,
    renderCommReviewDetail,
    getCommCrystalWatermarkSvg,
    getCommLuxuryIconSvg,
    renderComm,
    getIdiomReviewItems,
    getIdiomCatMeta,
    renderIdioms,
    renderAiCoachSection,
    renderCommDetail,
    handleAiUserReply
  };
}
