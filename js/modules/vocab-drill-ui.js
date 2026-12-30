// HiNo English — Pure Vocabulary Mastery Drill UI Module (v225)
// Independent 10-streak no-hint vocabulary mastery track with adaptive frequency decay,
// mastered deduplication, and unified wrong-answer reset across both sides.

export const VOCAB_DRILL_STREAK_TARGET = 10;

export function createVocabDrillUi(ctx) {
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
    // Early exposure (0-1): mix recognition + active recall.
    // From streak >= 2 up to 9: 80% pure no-hint typing (vi2en / listen) to guarantee true memorization.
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
    const activeSub = subMode || ctx.ui.fcDrillSubMode || 'auto';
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

    // Deduplicate same word within a single round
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

  function recordVocabDrillOutcome(q, isCorrect) {
    if (!q || !q.card) return;
    const pid = q.card.parentId ?? q.card.id;
    if (pid === undefined || pid === null) return;
    const now = new Date().toISOString();
    const stat = ctx.getVocabMasteryStat(pid);

    // Track daily activity
    const dayKey = ctx.todayKey();
    if (!ctx.state.dailyHistory || typeof ctx.state.dailyHistory !== 'object') ctx.state.dailyHistory = {};
    const prevDay = ctx.state.dailyHistory[dayKey] || { xp: 0, exercises: 0, words: 0 };
    ctx.state.dailyHistory[dayKey] = {
      xp: Math.max(Number(prevDay.xp) || 0, Number(ctx.state.dailyXp) || 0),
      exercises: (Number(prevDay.exercises) || 0) + 1,
      words: (Number(prevDay.words) || 0) + (isCorrect ? 1 : 0)
    };

    try { ctx.triggerExerciseHaptic(isCorrect); } catch (_) {}

    if (isCorrect) {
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
        ctx.showToast(`🏆 "${q.card.word}" đạt ${VOCAB_DRILL_STREAK_TARGET}/${VOCAB_DRILL_STREAK_TARGET} không gợi ý → Chuyển sang Đã thuộc (bên Bài tập vẫn giữ tiến độ độc lập)!`);
      } else {
        if (ctx.getVocabStatus(pid) === 'new') {
          ctx.state.vocabStatus[pid] = 'learning';
        }
        ctx.setVocabMasteryStat(pid, patch);
      }
      ctx.saveState();
    } else {
      // Unified wrong-answer rule: reset BOTH sides (Drill 0/10 & Exercise 0/5) and return to unmastered
      ctx.resetWordBothSidesOnWrong(pid, q.card.word);
    }
  }

  function submitDrillTyping(round, rawInput, isSkip = false) {
    if (!round || round.finished) return;
    const q = round.questions[round.index];
    if (!q || q.answered) return;
    const typed = String(rawInput || '').trim();
    const expected = String(q.card.word || '').trim();
    const isCorrect = !isSkip && typed.length > 0 && ctx.normalizeExText(typed) === ctx.normalizeExText(expected);

    q.answered = true;
    q.isCorrect = isCorrect;
    q.userAnswer = typed;
    q.skipped = Boolean(isSkip);

    if (isCorrect) {
      round.score++;
      round.streak++;
      round.bestStreak = Math.max(round.bestStreak, round.streak);
      round.xpEarned += 6;
      ctx.awardXp(6);
      ctx.playSound('correct', ctx.state.soundEnabled);
    } else {
      round.streak = 0;
      round.missedCards.push(q.card);
      ctx.playSound('wrong', ctx.state.soundEnabled);
    }

    recordVocabDrillOutcome(q, isCorrect);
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

    recordVocabDrillOutcome(q, q.isCorrect);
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

  function renderVocabDrillStage(allVocab) {
    const vocabList = allVocab || ctx.getAllVocab();
    const totalWords = vocabList.length;
    const drillMasteredCount = vocabList.filter(v => ctx.getVocabMasteryStat(v.id).drillMastered).length;
    const drillRemainingCount = Math.max(0, totalWords - drillMasteredCount);
    const activeSub = ctx.ui.fcDrillSubMode || 'auto';

    if (!ctx.ui.fcDrillRound) {
      ctx.ui.fcDrillRound = createVocabDrillRound(vocabList, activeSub);
    }
    const round = ctx.ui.fcDrillRound;

    const subModeChips = [
      { id: 'auto', label: '⚡ Thông minh (ưu tiên gõ)' },
      { id: 'vi2en', label: '⌨️ Việt → Gõ Anh' },
      { id: 'listen', label: '🎧 Nghe → Gõ Anh' },
      { id: 'en2vi', label: '🔤 Anh → Chọn nghĩa' }
    ];

    const headerBar = `
      <div class="fc-drill-head">
        <div class="fc-drill-head-left">
          <div class="fc-drill-title-row">
            <span class="fc-drill-badge-core">🎯 ÔN THUỘC HẲN · KHÔNG GỢI Ý</span>
            <span class="fc-drill-stat-pill">Đã đạt 10×: <strong>${drillMasteredCount}/${totalWords}</strong> · Còn lại: <strong>${drillRemainingCount}</strong></span>
          </div>
          <p class="fc-drill-rule-note">Độc lập hoàn toàn với tab Bài tập · Đúng giảm dần tần suất, đủ <strong>10/10</strong> chuyển sang Đã thuộc · Trả lời sai trả về cả 2 bên (<strong>0/10</strong> &amp; <strong>0/5</strong>).</p>
        </div>
        <div class="fc-drill-submodes" role="group" aria-label="Chọn dạng ôn từ vựng">
          ${subModeChips.map(c => `<button type="button" class="fc-drill-sub-btn ${activeSub === c.id ? 'active' : ''}" data-drill-submode="${c.id}">${c.label}</button>`).join('')}
        </div>
      </div>
    `;

    if (!round || !round.questions || !round.questions.length) {
      return `
        <section class="card fc-drill-shell">
          ${headerBar}
          <div class="fc-drill-empty">
            <div class="fc-drill-empty-icon">🏆</div>
            <h3>Xuất sắc! Sếp đã đạt chuẩn 10/10 toàn bộ ${totalWords} từ vựng!</h3>
            <p>Mọi từ trong kho đều đã vượt qua bài kiểm tra thuộc hẳn không gợi ý. Thêm từ mới hoặc ôn lại trong mục Bài tập bất cứ lúc nào.</p>
            <button type="button" class="btn-3d btn-indigo btn-sm" data-fc-view="cards">← Quay lại Lật thẻ SRS</button>
          </div>
        </section>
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
        <section class="card fc-drill-shell">
          ${headerBar}
          <div class="fc-drill-summary">
            <div class="fc-drill-score-ring">${round.score}<span>/${total}</span></div>
            <h3>${pct >= 90 ? '🔥 Thuộc chắc như đinh đóng cột!' : pct >= 65 ? '👍 Tiến bộ rõ rệt, giữ nhịp không gợi ý!' : '💪 Các từ vừa sai đã được đưa về 0/10 & 0/5 để luyện lại!'}</h3>
            <p>Độ chính xác <strong>${pct}%</strong> · Chuỗi đúng dài nhất <strong>${round.bestStreak}</strong> · Thưởng <strong>+${round.xpEarned} XP</strong></p>
            ${uniqueMissed.length ? `
              <div class="fc-drill-missed-box">
                <div class="fc-drill-missed-title">Các từ vừa sai (đã reset cả 2 bên về 0):</div>
                <div class="fc-drill-missed-list">
                  ${uniqueMissed.map(c => `<span class="fc-drill-missed-chip"><strong>${ctx.escapeHtml(c.word)}</strong> — ${ctx.escapeHtml(c.meaning)}</span>`).join('')}
                </div>
              </div>
            ` : ''}
            <div class="fc-drill-summary-actions">
              ${uniqueMissed.length ? `<button type="button" class="btn-3d btn-amber btn-sm" data-drill-retry-missed="1">🔁 Ôn lại ngay ${uniqueMissed.length} từ vừa sai</button>` : ''}
              <button type="button" class="btn-3d btn-indigo btn-sm" data-drill-new-round="1">⚡ Vòng ôn mới (15 từ)</button>
              <button type="button" class="btn-3d btn-white btn-sm" data-fc-view="cards">🃏 Về Lật thẻ</button>
            </div>
          </div>
        </section>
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
            class="input-field fc-drill-input ${q.answered ? (q.isCorrect ? 'is-correct' : 'is-wrong') : ''}"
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

    const feedbackHtml = q.answered ? `
      <div class="fc-drill-feedback ${q.isCorrect ? 'is-correct' : 'is-wrong'}">
        <div class="fc-drill-fb-top">
          <strong>${q.isCorrect ? '✅ Chính xác tuyệt đối!' : (q.skipped ? '🔁 Đã bỏ qua — Tính sai & trả về cả 2 bên (0/10 & 0/5)' : '❌ Chưa chính xác — Đã trả về cả 2 bên (0/10 & 0/5)')}</strong>
          <button type="button" class="btn-3d btn-white btn-sm" data-drill-speak="${ctx.escapeHtml(card.word)}">🔊 Nghe</button>
        </div>
        <div class="fc-drill-fb-word">
          <span class="en-text"><strong>${ctx.escapeHtml(card.word)}</strong></span>
          ${card.ipa ? `<span class="fc-drill-fb-ipa">${ctx.escapeHtml(card.ipa)}</span>` : ''}
          <span>— ${ctx.escapeHtml(card.meaning)}</span>
        </div>
        <div class="fc-drill-fb-next">
          <button type="button" id="fc-drill-next-btn" class="btn-3d btn-green btn-sm" data-drill-next="1">
            ${round.index + 1 >= round.questions.length ? '🏁 Xem kết quả vòng ôn →' : 'Câu tiếp theo (Enter) →'}
          </button>
        </div>
      </div>
    ` : '';

    return `
      <section class="card fc-drill-shell">
        ${headerBar}
        <div class="fc-drill-progress-wrap">
          <div class="fc-drill-progress-meta">
            <span>Câu <strong>${round.index + 1}/${round.questions.length}</strong> · ${typeLabel}</span>
            <div class="fc-drill-word-meters">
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
    `;
  }

  return {
    VOCAB_DRILL_STREAK_TARGET,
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
