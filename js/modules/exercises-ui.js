// HiNo English — Vocabulary Exercises, Live 2-Minute AI Exam & Big Update Modes UI Module (v222)
// Extracted from js/app.js with live context bridge for 0% UI/UX regression.

export function createExercisesUi(ctx) {
  function recordVocabExerciseOutcome(q, isCorrect, roundMode = 'mix') {
    // v170: Record skill & Unit/Group weakness stats + subtle mobile haptic feedback
    if (q && q.type) {
      try {
        if (!ctx.state.exerciseSkillStats || typeof ctx.state.exerciseSkillStats !== 'object') ctx.state.exerciseSkillStats = {};
        const sk = ctx.state.exerciseSkillStats[q.type] || { correct: 0, wrong: 0 };
        ctx.state.exerciseSkillStats[q.type] = {
          correct: (Number(sk.correct) || 0) + (isCorrect ? 1 : 0),
          wrong: (Number(sk.wrong) || 0) + (isCorrect ? 0 : 1)
        };
        const unitBucket = ctx.resolveCardUnitBucket(q.card, q.type);
        if (!ctx.state.exerciseUnitStats || typeof ctx.state.exerciseUnitStats !== 'object') ctx.state.exerciseUnitStats = {};
        const uk = ctx.state.exerciseUnitStats[unitBucket] || { correct: 0, wrong: 0 };
        ctx.state.exerciseUnitStats[unitBucket] = {
          correct: (Number(uk.correct) || 0) + (isCorrect ? 1 : 0),
          wrong: (Number(uk.wrong) || 0) + (isCorrect ? 0 : 1)
        };
        ctx.triggerExerciseHaptic(isCorrect);
      } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
    }
    if (!q || !q.card || q.type === 'exam' || q.type === 'error' || q.card.isIdiomCard || q.isFallbackSentence) return;
    const pid = q.card.parentId ?? q.card.id;
    if (pid === undefined || pid === null) return;
    const now = new Date().toISOString();
    const stat = ctx.getVocabMasteryStat(pid);
    // v164: Track daily exercise activity in dailyHistory (synced across devices)
    const exDayKey = ctx.todayKey();
    if (!ctx.state.dailyHistory || typeof ctx.state.dailyHistory !== 'object') ctx.state.dailyHistory = {};
    const prevExDay = ctx.state.dailyHistory[exDayKey] || { xp: 0, exercises: 0, words: 0 };
    ctx.state.dailyHistory[exDayKey] = {
      xp: Math.max(Number(prevExDay.xp) || 0, Number(ctx.state.dailyXp) || 0),
      exercises: (Number(prevExDay.exercises) || 0) + 1,
      words: (Number(prevExDay.words) || 0) + (isCorrect ? 1 : 0)
    };
    if (!isCorrect) {
      ctx.setVocabMasteryStat(pid, { totalWrong: (Number(stat.totalWrong) || 0) + 1 });
    }

    if (roundMode === 'mastered_review') {
      if (isCorrect) {
        ctx.setVocabMasteryStat(pid, {
          totalCorrect: stat.totalCorrect + 1,
          lastCorrectAt: now
        });
      } else {
        const nextWrongs = stat.masteredReviewWrongs + 1;
        if (nextWrongs > ctx.MASTERED_MAX_ALLOWED_WRONGS) {
          if (q.nearMatch) q.nearDemoted = true;
          // Unified wrong reset: demote and reset BOTH sides (Exercise 0/5 & Drill 0/10)
          ctx.resetWordBothSidesOnWrong(pid, q.card.word);
          return;
        } else {
          ctx.setVocabMasteryStat(pid, { masteredReviewWrongs: nextWrongs });
          if (q.nearMatch) {
            q.nearNote = `Cảnh báo mục Đã thuộc (lần ${nextWrongs}/${ctx.MASTERED_MAX_ALLOWED_WRONGS}) · Vượt quá ${ctx.MASTERED_MAX_ALLOWED_WRONGS} lần sẽ trả về cả 2 bên về 0.`;
          }
          ctx.showToast(`⚠️ "${q.card.word}" ${q.nearMatch ? 'gần nghĩa nhưng chưa đúng từ' : 'sai'} lần ${nextWrongs}/${ctx.MASTERED_MAX_ALLOWED_WRONGS} (quá ${ctx.MASTERED_MAX_ALLOWED_WRONGS} lần sẽ quay về Chưa thuộc)`);
        }
      }
      ctx.saveState();
      return;
    }

    // Regular practice mode ('mix' etc.): independent 5-streak track (does NOT touch 10x drillStreak)
    if (isCorrect) {
      const nextStreak = stat.correctStreak + 1;
      const patch = {
        correctStreak: nextStreak,
        totalCorrect: stat.totalCorrect + 1,
        lastCorrectAt: now
      };
      const curStatus = ctx.getVocabStatus(pid);
      if (!stat.exerciseMastered) {
        if (nextStreak >= ctx.AUTO_MASTER_STREAK_TARGET) {
          patch.exerciseMastered = true;
          patch.masteredAt = stat.masteredAt || now;
          patch.masteredReviewWrongs = 0;
          ctx.state.vocabStatus[pid] = 'mastered';
          ctx.setVocabMasteryStat(pid, patch);
          ctx.dedupeMasteredVocab();
          ctx.showToast(`🎓 "${q.card.word}" đúng ${ctx.AUTO_MASTER_STREAK_TARGET} lần liên tiếp → Tự động chuyển vào mục Đã thuộc!`);
          ctx.saveState();
          return;
        } else if (curStatus === 'new') {
          ctx.state.vocabStatus[pid] = 'learning';
        }
      }
      ctx.setVocabMasteryStat(pid, patch);
    } else if (q.nearMatch) {
      const prevExStreak = Math.max(0, Number(stat.correctStreak) || 0);
      const nextExStreak = Math.max(0, prevExStreak - 1);
      ctx.setVocabMasteryStat(pid, { correctStreak: nextExStreak });
      q.nearNote = prevExStreak > 0
        ? `Lùi tiến độ Bài tập lại 1 bước (${prevExStreak} → ${nextExStreak}/${ctx.AUTO_MASTER_STREAK_TARGET}), không reset về 0.`
        : `Chưa cộng tiến độ Bài tập (0/${ctx.AUTO_MASTER_STREAK_TARGET}), bên Ôn thuộc từ giữ nguyên.`;
    } else {
      // Unified wrong-answer rule: return word to BOTH sides and restart from 0/5 & 0/10
      ctx.resetWordBothSidesOnWrong(pid, q.card.word);
      return;
    }
    ctx.saveState();
  }

  function createVocabExerciseRound(deck, mode = ctx.ui.fcExerciseMode || 'mix', customPool = null) {
    const isRetry = Array.isArray(customPool) && customPool.length > 0;
    if (mode === 'exam') {
      const examTarget = isRetry ? customPool.length : (20 + Math.floor(Math.random() * 11));
      const pickedExams = ctx.shuffleArr(isRetry ? customPool : ctx.IELTS_TOEIC_DRILLS).slice(0, examTarget);
      return {
        mode: 'exam',
        questions: pickedExams.map((ex, i) => ctx.makeExamQuestion(ex, i)),
        index: 0, score: 0, streak: 0, bestStreak: 0, xpEarned: 0, missedCards: [], finished: false
      };
    }
    if (mode === 'error') {
      const errTarget = isRetry ? customPool.length : (20 + Math.floor(Math.random() * 11));
      const pickedErrs = ctx.shuffleArr(isRetry ? customPool : ctx.ERROR_SPOT_DRILLS).slice(0, Math.min(errTarget, isRetry ? customPool.length : ctx.ERROR_SPOT_DRILLS.length));
      return {
        mode: 'error',
        questions: pickedErrs.map((er, i) => ctx.makeErrorQuestion(er, i)),
        index: 0, score: 0, streak: 0, bestStreak: 0, xpEarned: 0, missedCards: [], finished: false
      };
    }

    // Handle retry pool that may contain mixed exam/error/vocab items
    if (isRetry) {
      const retryExam = customPool.filter(c => c && c.prompt && Array.isArray(c.options) && !c.correctSentence);
      const retryErr = customPool.filter(c => c && c.prompt && Array.isArray(c.options) && c.correctSentence);
      const retryVocab = customPool.filter(c => c && !c.prompt);
      if (retryExam.length || retryErr.length) {
        const qs = [
          ...retryExam.map((ex, i) => ctx.makeExamQuestion(ex, i)),
          ...retryErr.map((er, i) => ctx.makeErrorQuestion(er, i))
        ];
        if (retryVocab.length) {
          const sub = createVocabExerciseRound(deck, mode === 'mix' ? 'mix' : mode, retryVocab);
          if (sub?.questions?.length) qs.push(...sub.questions);
        }
        return {
          mode,
          questions: ctx.shuffleArr(qs),
          index: 0, score: 0, streak: 0, bestStreak: 0, xpEarned: 0, missedCards: [], finished: false
        };
      }
    }

    const idiomToExerciseCard = (item, num) => ({
      id: `idiom:${item.id}`,
      parentId: `idiom:${item.id}`,
      displayNo: `TN #${num}`,
      idiomNum: num,
      isIdiomCard: true,
      idiomId: item.id,
      word: item.idiom,
      pos: 'idiom',
      ipa: '',
      meaning: item.meaning,
      example: item.example || '',
      exampleVi: item.exampleVi || '',
      tip: item.literal ? `Nghĩa đen: "${item.literal}". ${item.tip || ''}`.trim() : (item.tip || '')
    });

    const allIdiomCards = ctx.IDIOMS_100.map((it, idx) => idiomToExerciseCard(it, idx + 1));
    if (mode === 'essay') mode = 'mix';
    const isMasteredReview = mode === 'mastered_review';
    const isWeakReview = mode === 'weak_review';
    const isSmart5m = mode === 'smart_5m';
    let source = isRetry ? customPool : deck;
    if (!isRetry) {
      if (isMasteredReview) {
        source = deck.filter(item => ctx.getVocabStatus(item.parentId ?? item.id) === 'mastered');
        if (!source.length) return { mode: 'mastered_review', questions: [], index: 0, score: 0, streak: 0, bestStreak: 0, xpEarned: 0, missedCards: [], finished: false };
      } else if (isWeakReview) {
        const weakIds = new Set(ctx.getWeakVocabItems(ctx.getAllVocab(), ctx.state.vocabMasteryStats || {}).map(w => String(w.id)));
        source = deck.filter(item => weakIds.has(String(item.parentId ?? item.id)));
        if (!source.length) return { mode: 'weak_review', questions: [], index: 0, score: 0, streak: 0, bestStreak: 0, xpEarned: 0, missedCards: [], finished: false };
      } else if (mode === 'mix') {
        // Regular Bài tập tracks its own 5x mastery independently of 10x Vocab Drill
        const unmastered = deck.filter(item => !ctx.getVocabMasteryStat(item.parentId ?? item.id).exerciseMastered);
        if (unmastered.length > 0) source = unmastered;
      }
    }
    if (!source.length && !(ctx.state.rememberedIdiomIds || []).length) return null;
    const allSenses = ctx.expandVocabToSenseItems(ctx.getAllVocab());
    const totalTarget = isRetry
      ? source.length
      : isSmart5m
        ? Math.min(source.length, 10)
        : isMasteredReview
          ? Math.min(source.length, 20 + Math.floor(Math.random() * 11))
          : (20 + Math.floor(Math.random() * 11));
    const bonusExamCount = (!isRetry && mode === 'mix') ? (2 + Math.floor(Math.random() * 2)) : 0; // 2–3 IELTS/TOEIC
    const bonusErrCount = (!isRetry && mode === 'mix') ? 2 : 0; // 2 Error-spotting

    // Mastered idioms appear occasionally in regular mix only
    let rolledIdiomCards = [];
    if (!isRetry && !isMasteredReview) {
      const rememberedSet = new Set(ctx.state.rememberedIdiomIds || []);
      if (rememberedSet.size > 0) {
        const candidates = allIdiomCards.filter(c => rememberedSet.has(c.idiomId) && Math.random() < 0.33);
        const idiomCap = Math.max(2, Math.floor(totalTarget * 0.25));
        rolledIdiomCards = ctx.shuffleArr(candidates).slice(0, idiomCap);
      }
    }

    const vocabTarget = Math.max(1, totalTarget - bonusExamCount - bonusErrCount - rolledIdiomCards.length);

    // Guarantee no word (or multi-sense duplicate of the same word) appears twice in a single round
    const seenKeys = new Set();
    const uniqueSource = [];
    for (const item of ctx.shuffleArr(source)) {
      const wordKey = ctx.normalizeExText(item.word);
      const parentKey = String(item.parentId ?? item.id ?? '');
      if ((wordKey && seenKeys.has('w:' + wordKey)) || (parentKey && seenKeys.has('p:' + parentKey))) continue;
      if (wordKey) seenKeys.add('w:' + wordKey);
      if (parentKey) seenKeys.add('p:' + parentKey);
      uniqueSource.push(item);
    }
    const pickedVocab = isRetry
      ? uniqueSource.slice(0, Math.min(vocabTarget, uniqueSource.length))
      : isSmart5m
        ? ctx.selectSmart5mPool(source, ctx.state.vocabMasteryStats || {}, ctx.state.vocabStatus || {}, Math.min(10, source.length))
        : isMasteredReview
          // Prioritize mastered words that have prior review mistakes (1-3) so vulnerable words get verified sooner
          ? ctx.pickWeightedUniqueVocab(uniqueSource, Math.min(vocabTarget, uniqueSource.length), (it) => {
              const st = ctx.getVocabMasteryStat(it.parentId ?? it.id);
              return 1 + (st.masteredReviewWrongs * 0.75);
            })
          // Regular mix: adaptive frequency decay as consecutive correct streak increases!
          : ctx.pickWeightedUniqueVocab(uniqueSource, Math.min(vocabTarget, uniqueSource.length), (it) => ctx.getAdaptiveVocabWeight(it.parentId ?? it.id));

    const picked = (!isSmart5m && rolledIdiomCards.length) ? ctx.shuffleArr([...pickedVocab, ...rolledIdiomCards]) : pickedVocab;
    const mixCycle = ['en2vi', 'vi2en', 'fill', 'listen', 'scramble', 'essay'];
    const smart5mSeq = isSmart5m ? ctx.buildSmart5mTypeSequence(picked.length) : [];

    const questions = picked.map((card, i) => {
      const qType = isSmart5m ? (smart5mSeq[i] || 'en2vi') : ((mode === 'mix' || isMasteredReview) ? mixCycle[i % mixCycle.length] : mode);
      if (qType === 'essay') {
        return ctx.buildEssayQuestion(card, i);
      }
      if (qType === 'scramble') {
        const exWords = String(card?.example || '').trim().replace(/^["']|["']$/g, '').split(/\s+/).filter(Boolean);
        if (exWords.length >= 4 && exWords.length <= 13) {
          return ctx.buildScrambleQuestion(card, i);
        }
        // Card has no suitable 4-13 word example sentence -> test the word directly via vi2en instead of an unrelated fallback sentence
      }
      const effectiveType = (qType === 'scramble') ? 'vi2en' : qType;
      const distractorPool = card.isIdiomCard ? allIdiomCards : allSenses;
      const distractors = ctx.shuffleArr(
        distractorPool.filter(other =>
          ctx.normalizeExText(other.word) !== ctx.normalizeExText(card.word) &&
          String(other.meaning || '').trim().toLowerCase() !== String(card.meaning || '').trim().toLowerCase()
        )
      ).slice(0, 3);

      if (effectiveType === 'fill') {
        const cloze = ctx.buildClozeSentence(card);
        return {
          type: 'fill',
          card,
          maskedSentence: cloze ? cloze.masked : '',
          expectedAnswer: cloze ? cloze.answer : card.word,
          altAnswer: card.word,
          hintShown: false,
          userInput: '',
          answered: false,
          correct: false
        };
      }

      const rawOptions = ctx.shuffleArr([card, ...distractors]).map(opt => ({
        id: String(opt.id),
        isCorrect: opt.id === card.id,
        word: opt.word,
        meaning: opt.meaning,
        pos: opt.pos,
        label: effectiveType === 'en2vi'
          ? opt.meaning
          : effectiveType === 'vi2en'
            ? opt.word
            : `${opt.word} — ${opt.meaning}`
      }));

      return {
        type: effectiveType,
        card,
        options: rawOptions,
        selectedIdx: -1,
        answered: false,
        correct: false
      };
    });

    if (!isRetry && mode === 'mix') {
      const bonusExams = ctx.shuffleArr(ctx.IELTS_TOEIC_DRILLS).slice(0, bonusExamCount).map((ex, i) => ctx.makeExamQuestion(ex, 100 + i));
      const bonusErrs = ctx.shuffleArr(ctx.ERROR_SPOT_DRILLS).slice(0, bonusErrCount).map((er, i) => ctx.makeErrorQuestion(er, 200 + i));
      const finalQuestions = ctx.shuffleArr([...questions, ...bonusExams, ...bonusErrs]);
      return {
        mode,
        questions: finalQuestions,
        index: 0,
        score: 0,
        streak: 0,
        bestStreak: 0,
        xpEarned: 0,
        missedCards: [],
        finished: false
      };
    }
    return {
      mode,
      questions,
      index: 0,
      score: 0,
      streak: 0,
      bestStreak: 0,
      xpEarned: 0,
      missedCards: [],
      finished: false
    };
  }

  function clearFcExAutoTimer() {
    ctx.fcExAdvanceToken++;
    if (ctx.fcExAutoTimer) {
      clearTimeout(ctx.fcExAutoTimer);
      ctx.fcExAutoTimer = null;
    }
  }

  function scheduleFcExAdvanceAfterSpeech() {
    // v213: Disabled auto-advance completely — learner always advances manually via click or Enter
    clearFcExAutoTimer();
  }

  function updateExerciseInPlace() {
    ctx.lastSpeechContextKey = ctx.speechContextKey();
    const host = document.getElementById('exercise-stage-host');
    if (!host) { ctx.render(); return; }
    const savedScrollX = window.scrollX;
    const savedScrollY = window.scrollY;
    const lockedH = Math.max(520, host.offsetHeight || 0);
    host.style.minHeight = `${lockedH}px`;
    host.innerHTML = renderVocabExercises(ctx.expandVocabToSenseItems(ctx.getAllVocab()));
    if (window.lucide && typeof window.lucide.createIcons === 'function' && host.querySelector('i[data-lucide]')) {
      window.lucide.createIcons();
    }
    if (window.scrollY !== savedScrollY || window.scrollX !== savedScrollX) {
      window.scrollTo(savedScrollX, savedScrollY);
    }
    requestAnimationFrame(() => {
      if (window.scrollY !== savedScrollY) window.scrollTo(savedScrollX, savedScrollY);
    });
  }

  function answerVocabExerciseOption(optIdx) {
    const round = ctx.ui.fcExerciseRound;
    if (!round || round.finished) return;
    const q = round.questions[round.index];
    if (!q || q.answered || q.type === 'fill' || q.type === 'scramble') return;
    const opt = q.options[optIdx];
    if (!opt) return;

    clearFcExAutoTimer();
    q.selectedIdx = optIdx;
    q.answered = true;
    q.correct = !!opt.isCorrect;

    recordVocabExerciseOutcome(q, q.correct, round.mode);
    if (q.correct) {
      round.score++;
      round.streak++;
      round.bestStreak = Math.max(round.bestStreak, round.streak);
      round.xpEarned += 10;
      ctx.playSound('correct', ctx.state.soundEnabled);
      ctx.awardXp(10);
      updateExerciseInPlace();
      // v214: Do NOT auto-speak answers to preserve AI TTS quota; user clicks speaker button when desired
    } else {
      round.streak = 0;
      round.missedCards.push(q.type === 'exam' ? q.examItem : q.type === 'error' ? q.errorItem : q.card);
      ctx.playSound('wrong', ctx.state.soundEnabled);
      updateExerciseInPlace();
    }
  }

  function submitVocabExerciseFill(rawVal) {
    const round = ctx.ui.fcExerciseRound;
    if (!round || round.finished) return;
    const q = round.questions[round.index];
    if (!q || q.answered || q.type !== 'fill') return;

    const clean = String(rawVal || '').trim();
    if (!clean) {
      ctx.showToast('⚠️ Hãy nhập từ tiếng Anh trước khi kiểm tra nhé!');
      document.getElementById('fc-ex-input')?.focus();
      return;
    }

    clearFcExAutoTimer();
    const evalRes = ctx.evaluateVocabNearMatch
      ? ctx.evaluateVocabNearMatch(clean, q.card, ctx.getAllVocab(), {
          allowSynonyms: true,
          expectedAnswer: q.expectedAnswer,
          altAnswer: q.altAnswer
        })
      : { status: (ctx.normalizeExText(clean) === ctx.normalizeExText(q.expectedAnswer) || ctx.normalizeExText(clean) === ctx.normalizeExText(q.altAnswer)) ? 'exact' : 'wrong' };
    q.userInput = clean;
    q.answered = true;
    q.correct = evalRes.status === 'exact';
    q.nearMatch = evalRes.status === 'near';

    recordVocabExerciseOutcome(q, q.correct, round.mode);
    if (q.correct) {
      round.score++;
      round.streak++;
      round.bestStreak = Math.max(round.bestStreak, round.streak);
      round.xpEarned += 15;
      ctx.playSound('correct', ctx.state.soundEnabled);
      ctx.awardXp(15);
      updateExerciseInPlace();
      // v214: No auto-speak after answering fill-in-the-blank
    } else {
      round.streak = 0;
      round.missedCards.push(q.card);
      ctx.playSound('wrong', ctx.state.soundEnabled);
      updateExerciseInPlace();
    }
  }

  function submitVocabExerciseScramble() {
    const round = ctx.ui.fcExerciseRound;
    if (!round || round.finished) return;
    const q = round.questions[round.index];
    if (!q || q.answered || q.type !== 'scramble') return;
    if (!q.pickedTokenIds.length) {
      ctx.showToast('⚠️ Hãy bấm chọn các từ để ghép thành câu trước nhé!');
      return;
    }
    if (q.pickedTokenIds.length < q.poolTokens.length) {
      const remaining = q.poolTokens.length - q.pickedTokenIds.length;
      ctx.showToast(`⚠️ Còn ${remaining} từ chưa ghép — hãy chọn đủ tất cả các từ bên dưới rồi kiểm tra nhé!`);
      return;
    }
    clearFcExAutoTimer();
    const built = q.pickedTokenIds
      .map(id => q.poolTokens.find(t => t.id === id)?.text || '')
      .join(' ')
      .trim();
    const normBuilt = ctx.normalizeExText(built);
    const normTarget = ctx.normalizeExText(q.targetSentence);
    q.userSentence = built;
    q.answered = true;
    q.correct = normBuilt === normTarget;

    recordVocabExerciseOutcome(q, q.correct, round.mode);
    if (q.correct) {
      round.score++;
      round.streak++;
      round.bestStreak = Math.max(round.bestStreak, round.streak);
      round.xpEarned += 15;
      ctx.playSound('correct', ctx.state.soundEnabled);
      ctx.awardXp(15);
      updateExerciseInPlace();
      // v214: No auto-speak after answering sentence scramble
    } else {
      round.streak = 0;
      round.missedCards.push(q.card);
      ctx.playSound('wrong', ctx.state.soundEnabled);
      updateExerciseInPlace();
    }
  }

  async function submitVocabExerciseEssay(rawVal) {
    const round = ctx.ui.fcExerciseRound;
    if (!round || round.finished) return;
    const q = round.questions[round.index];
    if (!q || q.answered || q.grading || q.type !== 'essay') return;
    const val = String(rawVal || '').trim();
    if (!val) {
      ctx.showToast('⚠️ Hãy viết lại câu tiếng Anh trước khi chấm nhé!');
      document.getElementById('fc-essay-input')?.focus();
      return;
    }
    clearFcExAutoTimer();
    q.userInput = val;

    // Layer 1: Instant local contraction + synonym grading
    const local = ctx.evaluateEssayLocally(val, q.targetSentence);
    let isCorrect = false;
    let acceptedNoteVi = '';
    let gradeReasonVi = '';
    let betterVersion = '';
    let usedLocalFallback = false;
    let aiFallbackReason = '';

    if (local.matched && local.correct) {
      isCorrect = true;
      acceptedNoteVi = local.noteVi;
      gradeReasonVi = 'Đúng nghĩa và cấu trúc so với câu mẫu!';
    } else {
      // Layer 2: AI semantic grading (Gemini) for valid paraphrases, synonyms & natural grammar
      const hasKey = typeof ctx.getSavedGeminiKey === 'function' && !!ctx.getSavedGeminiKey();
      if (hasKey) {
        q.grading = true;
        updateExerciseInPlace();
        const aiRes = await ctx.gradeEnglishSentenceTranslation({
          targetVi: q.targetVi || q.card?.meaning || '',
          referenceEn: q.targetSentence,
          userEn: val,
          targetWord: q.isFallbackSentence ? '' : (q.card?.word || '')
        });
        q.grading = false;
        if (!aiRes.skipped) {
          isCorrect = !!aiRes.correct;
          acceptedNoteVi = aiRes.acceptedNoteVi || '';
          gradeReasonVi = aiRes.reasonVi || '';
          betterVersion = aiRes.betterVersion || '';
        } else {
          usedLocalFallback = true;
          aiFallbackReason = aiRes.reason || 'AI chưa kịp phản hồi';
          if (local.similarity >= 0.86) {
            isCorrect = true;
            acceptedNoteVi = 'Gần như trùng khớp hoàn toàn (chấp nhận khác biệt nhỏ về từ ngữ).';
          } else {
            gradeReasonVi = `AI chưa chấm được (${aiFallbackReason}) — đang so khớp tạm theo câu mẫu.`;
          }
        }
      } else {
        usedLocalFallback = true;
        aiFallbackReason = 'Chưa có Gemini API Key';
        if (local.similarity >= 0.86) {
          isCorrect = true;
          acceptedNoteVi = 'Gần như trùng khớp hoàn toàn (chấp nhận khác biệt nhỏ về từ ngữ).';
        } else {
          gradeReasonVi = 'Đang chấm bằng so khớp chữ (chưa có Gemini API Key trong Cài đặt).';
        }
      }
    }

    q.answered = true;
    q.correct = isCorrect;
    q.acceptedNoteVi = acceptedNoteVi;
    q.gradeReasonVi = gradeReasonVi;
    q.betterVersion = betterVersion;
    q.usedLocalFallback = usedLocalFallback;
    q.aiFallbackReason = aiFallbackReason;

    recordVocabExerciseOutcome(q, q.correct, round.mode);
    if (q.correct) {
      round.score++;
      round.streak++;
      round.bestStreak = Math.max(round.bestStreak, round.streak);
      round.xpEarned += 20;
      ctx.playSound('correct', ctx.state.soundEnabled);
      ctx.awardXp(20);
      updateExerciseInPlace();
      // v214: No auto-speak after answering essay
    } else {
      round.streak = 0;
      round.missedCards.push(q.card);
      ctx.playSound('wrong', ctx.state.soundEnabled);
      updateExerciseInPlace();
    }
  }

  async function regradeVocabExerciseEssayWithAi() {
    const round = ctx.ui.fcExerciseRound;
    if (!round || round.finished) return;
    const q = round.questions[round.index];
    if (!q || q.type !== 'essay' || !q.answered || q.grading) return;
    const hasKey = typeof ctx.getSavedGeminiKey === 'function' && !!ctx.getSavedGeminiKey();
    if (!hasKey) {
      ctx.showToast('⚠️ Sếp cần nhập Gemini API Key trong Cài đặt (⚙️) để dùng não AI chấm lại nhé!');
      return;
    }
    clearFcExAutoTimer();
    q.grading = true;
    updateExerciseInPlace();
    const aiRes = await ctx.gradeEnglishSentenceTranslation({
      targetVi: q.targetVi || q.card?.meaning || '',
      referenceEn: q.targetSentence,
      userEn: q.userInput || '',
      targetWord: q.isFallbackSentence ? '' : (q.card?.word || '')
    });
    q.grading = false;
    if (aiRes.skipped) {
      q.aiFallbackReason = aiRes.reason || 'AI chưa kịp phản hồi';
      q.gradeReasonVi = `AI vẫn chưa chấm được (${q.aiFallbackReason}). Sếp thử bấm lại sau vài giây nhé.`;
      updateExerciseInPlace();
      ctx.showToast(`⚠️ AI chưa phản hồi: ${q.aiFallbackReason}`);
      return;
    }
    const wasCorrect = !!q.correct;
    const nowCorrect = !!aiRes.correct;
    q.correct = nowCorrect;
    q.usedLocalFallback = false;
    q.aiFallbackReason = '';
    q.acceptedNoteVi = aiRes.acceptedNoteVi || (nowCorrect ? 'AI xác nhận đúng nghĩa & tự nhiên' : '');
    q.gradeReasonVi = aiRes.reasonVi || (nowCorrect ? 'AI xác nhận câu viết đúng nghĩa!' : 'AI phát hiện điểm cần sửa trong câu.');
    q.betterVersion = aiRes.betterVersion || '';

    if (!wasCorrect && nowCorrect) {
      round.score++;
      round.streak++;
      round.bestStreak = Math.max(round.bestStreak, round.streak);
      round.xpEarned += 20;
      const missIdx = round.missedCards.indexOf(q.card);
      if (missIdx >= 0) round.missedCards.splice(missIdx, 1);
      recordVocabExerciseOutcome(q, true, round.mode);
      ctx.playSound('correct', ctx.state.soundEnabled);
      ctx.awardXp(20);
      ctx.showToast('✅ Não AI đã chấm lại: Chính xác! (+20 XP)');
    } else if (wasCorrect && !nowCorrect) {
      round.score = Math.max(0, round.score - 1);
      round.streak = 0;
      if (!round.missedCards.includes(q.card)) round.missedCards.push(q.card);
      ctx.playSound('wrong', ctx.state.soundEnabled);
      ctx.showToast('🧠 Não AI đã chấm lại xong!');
    } else {
      ctx.playSound(nowCorrect ? 'correct' : 'wrong', ctx.state.soundEnabled);
      ctx.showToast('🧠 Não AI đã chấm lại & bổ sung giải thích!');
    }
    updateExerciseInPlace();
  }

  function advanceVocabExercise() {
    clearFcExAutoTimer();
    const round = ctx.ui.fcExerciseRound;
    if (!round || round.finished) return;
    if (round.index + 1 < round.questions.length) {
      round.index++;
      updateExerciseInPlace();
      const nextQ = round.questions[round.index];
      if (nextQ?.type === 'listen') {
        ctx.speakEnglish(nextQ.card.word, ctx.state.speechRate || ctx.ENGLISH_SPEECH_RATE);
      } else if (nextQ?.type === 'fill') {
        document.getElementById('fc-ex-input')?.focus({ preventScroll: true });
      }
    } else {
      round.finished = true;
      if (round.score >= Math.ceil(round.questions.length * 0.7)) {
        ctx.playSound('levelup', ctx.state.soundEnabled);
        ctx.launchConfetti();
      }
      updateExerciseInPlace();
    }
  }

  function renderVocabExercises(deck) {
    if (!deck.length) {
      return `<div class="card" style="text-align:center;padding:44px 20px;"><h3 style="margin:0 0 12px;">Không có từ nào khớp bộ lọc để tạo bài tập!</h3><button type="button" id="fc-reset-filter-btn" class="btn-3d btn-indigo btn-sm">Xem tất cả từ</button></div>`;
    }
    const activeMode = ['ai_exam', 'mastered_review', 'essay', 'smart_5m', 'dictation', 'shadowing', 'mini_b1'].includes(ctx.ui.fcExerciseMode) ? ctx.ui.fcExerciseMode : 'mix';
    const masteredUniqueCount = ctx.getAllVocab().filter(v => ctx.getVocabStatus(v.id) === 'mastered').length;
    const modes = [
      { id: 'mix', label: '🎲 Hỗn hợp phản xạ' },
      { id: 'essay', label: '✍️ Tự luận câu 100%' },
      { id: 'mastered_review', label: `🧠 Từ đã thuộc (${masteredUniqueCount})` },
      { id: 'ai_exam', label: '🎓 Đề thi AI (Live)' }
    ];

    const weakVocabCount = ctx.getWeakVocabItems(ctx.getAllVocab(), ctx.state.vocabMasteryStats || {}).length;
    const analytics = ctx.ui.fcShowSkillStats ? ctx.computeSkillAndUnitWeaknesses(ctx.state.exerciseSkillStats || {}, ctx.state.exerciseUnitStats || {}) : null;
    const statsPanelHtml = ctx.ui.fcShowSkillStats ? `
      <div class="fc-ex-stats-panel" id="fc-ex-stats-panel">
        <div class="fc-ex-stats-head">
          <h4>📊 Thống kê kỹ năng &amp; Điểm yếu (${analytics.totalAttempts} lượt · Chuẩn ${analytics.overallAccuracy}%)</h4>
          <button type="button" class="fc-ex-quick-pill" id="fc-ex-stats-close-btn">✕ Đóng</button>
        </div>
        ${analytics.skills.length ? `
          <div class="fc-ex-stats-grid">
            ${analytics.skills.map(sk => `
              <div class="fc-ex-skill-row">
                <div class="fc-ex-skill-top">
                  <span>${sk.icon} ${ctx.escapeHtml(sk.label)}</span>
                  <span>${sk.accuracyPct}% (${sk.correct}/${sk.total})</span>
                </div>
                <div class="fc-ex-skill-bar ${sk.accuracyPct < 70 ? 'is-weak' : ''}">
                  <span style="width:${sk.accuracyPct}%"></span>
                </div>
              </div>
            `).join('')}
          </div>
        ` : '<p class="muted" style="margin:0;font-size:12.5px;">Chưa có dữ liệu lỗi theo kỹ năng — làm vài câu Bài tập để hệ thống tự tổng hợp điểm yếu nhé!</p>'}
        ${analytics.topWeakUnits.length ? `
          <div>
            <div style="font-size:12px;font-weight:700;margin-bottom:6px;">🎯 Chủ điểm / Nhóm từ hay sai nhất:</div>
            <div class="fc-ex-unit-chips">
              ${analytics.topWeakUnits.map(u => `<span class="fc-ex-unit-chip">${ctx.escapeHtml(u.name)} · sai ${u.wrong} (${u.accuracyPct}%)</span>`).join('')}
            </div>
          </div>
        ` : ''}
        <div class="fc-ex-stats-exports">
          <button type="button" class="fc-ex-quick-pill" id="fc-export-weak-csv-btn" ${weakVocabCount ? '' : 'disabled'}>📥 Xuất Từ hay sai CSV (${weakVocabCount})</button>
          <button type="button" class="fc-ex-quick-pill" id="fc-export-weak-quizlet-btn" ${weakVocabCount ? '' : 'disabled'}>📋 Xuất cho Quizlet (${weakVocabCount})</button>
        </div>
      </div>` : '';

    const modeBar = `
      <div class="fc-ex-hub ${(ctx.ui.fcHubCollapsed ?? (typeof window !== 'undefined' && window.innerWidth <= 768)) ? 'is-collapsed' : ''}" role="region" aria-label="Phân loại chế độ bài tập">
        <div class="fc-ex-hub-groups">
          <div class="fc-ex-hub-group is-practice">
            <div class="fc-ex-hub-label"><span class="fc-ex-hub-ico">⚡</span><span class="fc-ex-hub-title-txt">LUYỆN TẬP &amp; PHẢN XẠ</span></div>
            <div class="fc-ex-hub-pills">
              <button type="button" class="fc-ex-pill ${activeMode === 'mix' ? 'active' : ''}" data-fc-ex-mode="mix">🎲 Hỗn hợp phản xạ</button>
              <button type="button" class="fc-ex-pill is-smart ${activeMode === 'smart_5m' ? 'active' : ''}" data-fc-ex-mode="smart_5m" title="Gom tự động 10 câu ưu tiên từ hay sai + SRS + tự luận ngắn (~5 phút)">⚡ Ôn nhanh 5p</button>
            </div>
          </div>
          <div class="fc-ex-hub-group is-audio">
            <div class="fc-ex-hub-label"><span class="fc-ex-hub-ico">🎧</span><span class="fc-ex-hub-title-txt">NGHE &amp; NÓI AI</span></div>
            <div class="fc-ex-hub-pills">
              <button type="button" class="fc-ex-pill ${activeMode === 'dictation' ? 'active' : ''}" data-fc-ex-mode="dictation" title="Nghe câu mẫu từ giọng AI và chép lại chính xác từng từ">🎧 Nghe chép</button>
              <button type="button" class="fc-ex-pill ${activeMode === 'shadowing' ? 'active' : ''}" data-fc-ex-mode="shadowing" title="Nghe giọng AI mẫu rồi đọc nhại để chấm độ khớp phát âm">🎙️ Đọc nhại</button>
            </div>
          </div>
          <div class="fc-ex-hub-group is-exam">
            <div class="fc-ex-hub-label"><span class="fc-ex-hub-ico">🏆</span><span class="fc-ex-hub-title-txt">KIỂM TRA &amp; THI THỬ</span></div>
            <div class="fc-ex-hub-pills">
              <button type="button" class="fc-ex-pill ${activeMode === 'mini_b1' ? 'active' : ''}" data-fc-ex-mode="mini_b1" title="Thi thử Mini B1 bấm giờ 15 phút theo từng chặng Review (3 Unit)">🏆 Thi thử B1</button>
              <button type="button" class="fc-ex-pill ${activeMode === 'ai_exam' ? 'active' : ''}" data-fc-ex-mode="ai_exam">🎓 Đề thi AI (Live)</button>
            </div>
          </div>
          <div class="fc-ex-hub-group is-vocab">
            <div class="fc-ex-hub-label"><span class="fc-ex-hub-ico">🧠</span><span class="fc-ex-hub-title-txt">TỪ VỰNG CHUYÊN SÂU</span></div>
            <div class="fc-ex-hub-pills">
              <button type="button" class="fc-ex-pill ${activeMode === 'mastered_review' ? 'active' : ''}" data-fc-ex-mode="mastered_review">🧠 Từ đã thuộc (${masteredUniqueCount})</button>
              <button type="button" class="fc-ex-pill ${activeMode === 'weak_review' ? 'active' : ''}" data-fc-ex-mode="weak_review">⚠️ Từ hay sai (${weakVocabCount})</button>
            </div>
          </div>
        </div>
        <div class="fc-ex-hub-utils">
          <button type="button" class="fc-ex-quick-pill ${ctx.ui.fcShowSkillStats ? 'active' : ''}" id="fc-ex-stats-toggle-btn" title="Xem thống kê lỗi theo từng kỹ năng và xuất từ hay sai">📊 Thống kê kỹ năng</button>
          <button type="button" class="fc-ex-quick-pill is-collapse-toggle" id="fc-ex-hub-collapse-btn" aria-expanded="${ctx.ui.fcHubCollapsed ? 'false' : 'true'}" title="Thu gọn hoặc mở bảng chọn chế độ bài tập">${ctx.ui.fcHubCollapsed ? '▼ Mở chọn chế độ' : '▲ Thu gọn'}</button>
          <button type="button" class="fc-ex-share-btn" id="fc-ex-copy-link-btn" title="Sao chép đường dẫn riêng mở thẳng trang Bài tập (#bai-tap)">🔗 Link riêng</button>
        </div>
      </div>
      ${statsPanelHtml}`;

    if (activeMode === 'ai_exam') {
      return renderLiveAiExamPanel(modeBar, deck);
    }
    if (activeMode === 'dictation' || activeMode === 'shadowing' || activeMode === 'mini_b1') {
      return renderBigUpdateModePanel(activeMode, modeBar, deck);
    }

    if (!ctx.ui.fcExerciseRound || ctx.ui.fcExerciseRound.mode !== activeMode || (!ctx.ui.fcExerciseRound.questions?.length && activeMode !== 'mastered_review' && activeMode !== 'weak_review')) {
      ctx.ui.fcExerciseRound = createVocabExerciseRound(deck, activeMode);
    }
    const round = ctx.ui.fcExerciseRound;

    if (activeMode === 'weak_review' && (!round || !round.questions?.length)) {
      return `
        <section class="card fc-ex-card stack-md">
          ${modeBar}
          <div class="empty-state" style="padding:28px 16px;">
            <div style="font-size:38px;margin-bottom:8px;">🎉</div>
            <h3>Chưa có từ hay sai nào!</h3>
            <p class="muted" style="max-width:440px;margin:6px auto 14px;">Tuyệt vời! Bạn chưa bị sai lặp lại từ nào. Hãy luyện tiếp ở chế độ Hỗn hợp phản xạ để hệ thống tự lọc từ khó cho bạn.</p>
            <button type="button" class="btn-3d btn-indigo btn-sm" data-fc-ex-mode="mix">🎲 Quay lại Hỗn hợp phản xạ</button>
          </div>
        </section>`;
    }
    if (activeMode === 'mastered_review' && (!round || !round.questions?.length)) {
      return `
        <section class="card fc-ex-card stack-md">
          ${modeBar}
          <div class="ai-exam-intro" style="text-align:center;padding:34px 20px;">
            <div style="font-size:38px;margin-bottom:8px;">🧠</div>
            <h3 style="margin:0 0 8px;">Chưa có từ nào trong mục Đã thuộc</h3>
            <p class="muted" style="max-width:520px;margin:0 auto 16px;">Trả lời đúng liên tiếp <strong>5 lần</strong> ở mục <strong>Hỗn hợp phản xạ</strong> (tần suất xuất hiện sẽ tự giảm dần) hoặc đánh dấu <em>Đã thuộc</em> trong tab Từ vựng để mở khóa bài kiểm tra này.</p>
            <button type="button" class="btn-3d btn-indigo btn-sm" data-fc-ex-mode="mix">🎲 Quay lại Hỗn hợp phản xạ</button>
          </div>
        </section>`;
    }

    if (round.finished) {
      const total = round.questions.length;
      const pct = total ? Math.round((round.score / total) * 100) : 0;
      return `
        <section class="card fc-ex-card stack-md">
          ${modeBar}
          <div class="fc-ex-summary">
            <div class="fc-ex-score-ring">${round.score}<span>/${total}</span></div>
            <div>
              <h3>${pct >= 80 ? '🔥 Phản xạ xuất sắc!' : pct >= 50 ? '👍 Khá ổn, luyện thêm chút nữa!' : '💪 Cần ôn kỹ lại các từ vừa sai!'}</h3>
              <p>Độ chính xác <strong>${pct}%</strong> · Chuỗi đúng dài nhất <strong>${round.bestStreak}</strong> · Thưởng <strong>+${round.xpEarned} XP</strong></p>
            </div>
          </div>
          ${round.missedCards.length ? `
            <div class="fc-ex-missed">
              <h4>⚠️ Từ cần xem lại (${round.missedCards.length} từ)</h4>
              <div class="fc-ex-missed-list">
                ${round.missedCards.map(c => {
                  if (c.prompt && Array.isArray(c.options)) {
                    const ans = c.options[c.answer];
                    const fullSent = c.prompt.replace(/_{3,}/g, ans);
                    return `
                      <div class="fc-ex-missed-row">
                        <div>
                          <span class="badge badge-amber">${ctx.escapeHtml(c.tag)}</span>
                          <strong class="en-text">${ctx.escapeHtml(ans)}</strong>
                          <span class="fc-ex-missed-vi">— ${ctx.escapeHtml(c.tip)}</span>
                        </div>
                        <button type="button" class="icon-btn" data-speak="${ctx.escapeHtml(fullSent)}" aria-label="Nghe lại câu mẫu"><i data-lucide="volume-2" width="16" height="16"></i></button>
                      </div>`;
                  }
                  return `
                    <div class="fc-ex-missed-row">
                      <div>
                        <strong class="en-text">${ctx.escapeHtml(c.word)}</strong>
                        <span class="badge badge-indigo">STT ${c.displayNo || c.parentId}</span>
                        <span class="fc-ex-missed-vi">— ${ctx.escapeHtml(c.meaning)}</span>
                      </div>
                      <button type="button" class="icon-btn" data-speak="${ctx.escapeHtml(c.word)}" aria-label="Nghe lại ${ctx.escapeHtml(c.word)}"><i data-lucide="volume-2" width="16" height="16"></i></button>
                    </div>`;
                }).join('')}
              </div>
            </div>` : ''}
          <div class="fc-ex-actions">
            <button type="button" class="btn-3d btn-green" id="fc-ex-new-round">🔄 Làm bộ mới (20–30 câu)</button>
            ${round.missedCards.length ? '<button type="button" class="btn-3d btn-amber" id="fc-ex-retry-missed">🎯 Ôn lại các từ vừa sai</button>' : ''}
          </div>
        </section>`;
    }

    const q = round.questions[round.index];
    const card = q.card;
    const pct = Math.round(((round.index + 1) / round.questions.length) * 100);
    const typeTag = q.type === 'exam' ? `🎓 ${q.examItem.tag}`
      : q.type === 'error' ? `🔎 ${q.errorItem.tag}`
      : q.type === 'essay' ? '✍️ Tự luận viết câu 100%'
      : q.type === 'scramble' ? '🧩 Ghép câu phản xạ'
      : q.type === 'en2vi' ? '🇬🇧→🇻🇳 Chọn nghĩa tiếng Việt'
      : q.type === 'vi2en' ? '🇻🇳→🇬🇧 Chọn từ tiếng Anh'
      : q.type === 'fill' ? '⚡ Điền từ nhanh vào ngữ cảnh'
      : '🎧 Nghe phát âm & Chọn đáp án';

    const hintText = (() => {
      const target = String(q.expectedAnswer || card.word || '').trim();
      if (!target) return '';
      return target.split(' ').map(w => w.length <= 2 ? w[0] + '_' : w[0] + ' ' + '_ '.repeat(Math.max(1, w.length - 2)) + w[w.length - 1]).join('   ');
    })();

    return `
      <section class="card fc-ex-card stack-md">
        ${modeBar}
        <div class="fc-ex-meta">
          <span>Câu <strong>${round.index + 1} / ${round.questions.length}</strong>${q.type === 'exam' ? ` · <span class="badge badge-indigo" title="Mỗi lượt bốc ngẫu nhiên 20–30 câu từ toàn bộ ngân hàng đề">Ngẫu nhiên từ kho ${ctx.IELTS_TOEIC_DRILLS.length} câu</span>` : q.type === 'error' ? ` · <span class="badge badge-indigo" title="Mỗi lượt bốc ngẫu nhiên từ toàn bộ ngân hàng sửa lỗi">Ngẫu nhiên từ kho ${ctx.ERROR_SPOT_DRILLS.length} câu</span>` : card.isIdiomCard ? ` · <span class="badge badge-amber">✨ Thành ngữ #${card.idiomNum}</span>` : ` · <span class="badge badge-indigo">STT ${card.displayNo || card.parentId}</span>`}</span>
          <div class="fc-ex-meta-right">
            ${activeMode === 'smart_5m' ? '<span class="badge badge-amber">⚡ Phiên 5 phút</span>' : ''}
            <span class="badge badge-sky">${typeTag}</span>
            ${(() => {
              if (!card || q.type === 'exam' || q.type === 'error' || card.isIdiomCard) return '';
              const st = ctx.getVocabMasteryStat(card.parentId ?? card.id);
              if (activeMode === 'mastered_review') {
                const cls = st.masteredReviewWrongs >= 2 ? 'badge-amber' : 'badge-indigo';
                return `<span class="badge ${cls}" title="Sai quá 3 lần từ lúc vào Đã thuộc sẽ tự quay lại Chưa thuộc">🧠 Sai đã thuộc: ${st.masteredReviewWrongs}/${ctx.MASTERED_MAX_ALLOWED_WRONGS}</span>`;
              }
              if (st.correctStreak > 0) {
                return `<span class="badge badge-indigo" title="Trả lời đúng 5 lần liên tiếp sẽ tự động đưa vào Đã thuộc">📈 Chuỗi từ: ${st.correctStreak}/${ctx.AUTO_MASTER_STREAK_TARGET}</span>`;
              }
              return '';
            })()}
            <span class="badge badge-green">Đúng: ${round.score}</span>
            ${round.streak >= 2 ? `<span class="badge badge-amber">🔥 Combo x${round.streak}</span>` : ''}
          </div>
        </div>
        <div class="progress-track" style="height:9px;background:var(--border);"><div class="progress-fill" style="width:${pct}%"></div></div>

        <div class="fc-ex-prompt">
          ${q.type === 'exam' ? `
            <div class="fc-ex-prompt-kicker">Dạng bài hay gặp trong đề thi IELTS / TOEIC:</div>
            <div class="fc-ex-cloze en-text">${ctx.renderExamPromptHtml(q)}</div>
          ` : q.type === 'error' ? `
            <div class="fc-ex-prompt-kicker">Tìm chỗ sai & cách sửa đúng trong câu sau:</div>
            <div class="fc-ex-cloze en-text">${ctx.escapeHtml(q.errorItem.prompt)}</div>
          ` : q.type === 'essay' ? `
            <div class="fc-ex-prompt-kicker">Viết lại câu tiếng Việt sau bằng tiếng Anh hoàn chỉnh (chấp nhận viết tắt & từ đồng nghĩa):</div>
            <div class="fc-ex-prompt-main">${q.targetVi ? ctx.escapeHtml(q.targetVi) : (q.viPending ? '⏳ Đang tự dịch nghĩa câu ví dụ...' : `Viết một câu tiếng Anh dùng từ "${ctx.escapeHtml(card.word || '')}"`)}</div>
            ${q.hintShown && !q.answered ? `<div class="fc-ex-hint-pill">💡 Gợi ý nhẹ: <strong>${ctx.escapeHtml(q.lightHint)}</strong></div>` : ''}
          ` : q.type === 'scramble' ? `
            <div class="fc-ex-prompt-kicker">Bấm ghép tất cả ${q.poolTokens.length} từ bên dưới thành câu tiếng Anh hoàn chỉnh:</div>
            <div class="fc-ex-prompt-main">${q.targetVi ? ctx.escapeHtml(q.targetVi) : (q.viPending ? '⏳ Đang tự dịch nghĩa câu ví dụ...' : `Ghép câu có chứa từ "${ctx.escapeHtml(card.word || '')}"`)}</div>
            ${(!q.targetVi && card.meaning) ? `<div class="fc-ex-prompt-sub"><span>Từ trọng tâm: <strong class="en-text">${ctx.escapeHtml(card.word || '')}</strong> — ${ctx.escapeHtml(card.meaning)}</span></div>` : ''}
          ` : q.type === 'en2vi' ? `
            <div class="fc-ex-prompt-kicker">Từ tiếng Anh này có nghĩa là gì?</div>
            <div class="fc-ex-prompt-main en-text">${ctx.escapeHtml(card.word)}</div>
            <div class="fc-ex-prompt-sub">
              <span class="vocab-pos-pill">${ctx.escapeHtml(card.pos)}</span>
              ${card.ipa ? `<span class="fc-ipa" style="margin:0;">${ctx.escapeHtml(card.ipa)}</span>` : ''}
              <button type="button" class="btn-3d btn-sky btn-sm" data-speak="${ctx.escapeHtml(card.word)}" data-speak-ipa="${ctx.escapeHtml(card.ipa || '')}" data-speak-pos="${ctx.escapeHtml(card.pos || '')}"><i data-lucide="volume-2" width="15" height="15"></i> Nghe</button>
              <button type="button" class="fc-ex-slow-btn" data-speak="${ctx.escapeHtml(card.word)}" data-speak-rate="0.75" data-speak-ipa="${ctx.escapeHtml(card.ipa || '')}" data-speak-pos="${ctx.escapeHtml(card.pos || '')}" title="Nghe chậm 0.75x rõ nối âm">🐢 0.75x</button>
            </div>
          ` : q.type === 'vi2en' ? `
            <div class="fc-ex-prompt-kicker">Chọn từ/cụm tiếng Anh đúng cho nghĩa sau:</div>
            <div class="fc-ex-prompt-main">${ctx.escapeHtml(card.meaning)}</div>
            <div class="fc-ex-prompt-sub"><span class="vocab-pos-pill">${ctx.escapeHtml(card.pos)}</span></div>
          ` : q.type === 'listen' ? `
            <div class="fc-ex-prompt-kicker">Nghe kỹ giọng AI và chọn đúng từ + nghĩa tương ứng:</div>
            <div class="fc-ex-listen-row">
              <button type="button" class="btn-3d btn-sky" data-speak="${ctx.escapeHtml(card.word)}" data-speak-ipa="${ctx.escapeHtml(card.ipa || '')}" data-speak-pos="${ctx.escapeHtml(card.pos || '')}"><i data-lucide="volume-2" width="18" height="18"></i> Nghe phát âm (phím S)</button>
              <button type="button" class="fc-ex-slow-btn" data-speak="${ctx.escapeHtml(card.word)}" data-speak-rate="0.75" data-speak-ipa="${ctx.escapeHtml(card.ipa || '')}" data-speak-pos="${ctx.escapeHtml(card.pos || '')}" title="Nghe chậm 0.75x để bắt rõ nối âm">🐢 Nghe chậm 0.75x</button>
            </div>
            ${q.answered && !q.correct ? `<div class="fc-ex-prompt-sub"><strong class="en-text">${ctx.escapeHtml(card.word)}</strong> ${card.ipa ? `<span>${ctx.escapeHtml(card.ipa)}</span>` : ''}</div>` : ''}
          ` : `
            <div class="fc-ex-prompt-kicker">${q.maskedSentence ? 'Điền từ tiếng Anh thích hợp vào chỗ trống:' : 'Gõ nhanh từ tiếng Anh tương ứng với nghĩa sau:'}</div>
            ${q.maskedSentence
              ? `<div class="fc-ex-cloze en-text">${ctx.renderClozeSentenceHtml(q)}</div>`
              : `<div class="fc-ex-prompt-main">${ctx.escapeHtml(card.meaning)}</div>
                 <div class="fc-ex-cloze fc-ex-cloze-standalone en-text">${ctx.renderClozeBlankSlots(q.expectedAnswer, q.userInput, q.answered, q.correct)}</div>`}
            <div class="fc-ex-prompt-sub">
              <span class="vocab-pos-pill">${ctx.escapeHtml(card.pos)}</span>
              ${ctx.formatClozeLengthMeta(q.expectedAnswer) ? `<span class="fc-cloze-len-pill">${ctx.escapeHtml(ctx.formatClozeLengthMeta(q.expectedAnswer))}</span>` : ''}
              <span>Nghĩa: <strong>${ctx.escapeHtml(card.meaning)}</strong></span>
              ${card.exampleVi && q.maskedSentence ? `<span class="fc-ex-cloze-vi">(${ctx.escapeHtml(card.exampleVi)})</span>` : ''}
            </div>
            ${q.hintShown && !q.answered ? `<div class="fc-ex-hint-pill">💡 Gợi ý mặt chữ: <strong class="en-text">${ctx.escapeHtml(hintText)}</strong></div>` : ''}
          `}
        </div>

        ${q.type === 'essay' ? `
          <form id="fc-ex-essay-form" class="fc-essay-wrap">
            <textarea id="fc-essay-input" class="input-field en-text fc-essay-textarea" rows="1" placeholder="Viết câu tiếng Anh tại đây... (Enter nộp · Shift+Enter xuống dòng)" autocomplete="off" ${q.answered || q.grading ? 'disabled' : ''}>${ctx.escapeHtml(q.userInput || '')}</textarea>
            ${!q.answered ? `
              <div class="fc-sc-actions">
                <button type="button" class="btn-3d btn-white btn-sm" id="fc-ex-hint-btn" ${q.grading ? 'disabled' : ''}>💡 Gợi ý nhẹ</button>
                <button type="submit" class="btn-3d btn-green" id="fc-essay-check-btn" ${q.grading ? 'disabled' : ''}>${q.grading ? '⏳ AI đang chấm...' : 'Chấm câu tự luận (+20 XP)'}</button>
              </div>
            ` : ''}
          </form>
        ` : q.type === 'fill' ? `
          <form id="fc-ex-fill-form" class="fc-ex-fill-row">
            <input id="fc-ex-input" class="input-field en-text ${q.answered ? (q.correct ? 'is-correct' : (q.nearMatch ? 'is-near' : 'is-wrong')) : ''}" type="text" placeholder="Gõ từ tiếng Anh tại đây..." autocomplete="off" value="${ctx.escapeHtml(q.userInput || '')}" ${q.answered ? 'disabled' : ''}>
            ${!q.answered ? `
              <button type="button" class="btn-3d btn-white btn-sm" id="fc-ex-hint-btn">💡 Gợi ý</button>
              <button type="submit" class="btn-3d btn-green">Kiểm tra</button>
            ` : ''}
          </form>
        ` : q.type === 'scramble' ? `
          <div class="fc-sc-wrap">
            <div class="fc-sc-dropzone ${q.answered ? (q.correct ? 'is-ok' : 'is-bad') : ''}">
              ${q.pickedTokenIds.length
                ? q.pickedTokenIds.map((tid, pos) => {
                    const tok = q.poolTokens.find(t => t.id === tid);
                    return `<button type="button" class="fc-sc-chip is-picked en-text" data-fc-sc-unpick="${pos}" ${q.answered ? 'disabled' : ''}>${ctx.escapeHtml(tok?.text || '')}</button>`;
                  }).join('')
                : '<span class="fc-sc-placeholder">Bấm vào từng từ bên dưới để ghép thành câu...</span>'}
            </div>
            <div class="fc-sc-bank">
              ${q.poolTokens.map(tok => {
                const used = q.pickedTokenIds.includes(tok.id);
                return `<button type="button" class="fc-sc-chip en-text ${used ? 'is-used' : ''}" data-fc-sc-pick="${tok.id}" ${used || q.answered ? 'disabled' : ''}>${ctx.escapeHtml(tok.text)}</button>`;
              }).join('')}
            </div>
            ${!q.answered ? `
              <div class="fc-sc-actions">
                <button type="button" class="btn-3d btn-white btn-sm" id="fc-sc-clear-btn">↺ Xóa chọn</button>
                <button type="button" class="btn-3d btn-green" id="fc-sc-check-btn">Kiểm tra câu (${q.pickedTokenIds.length}/${q.poolTokens.length})</button>
              </div>
            ` : ''}
          </div>
        ` : `
          <div class="fc-ex-options">
            ${q.options.map((opt, idx) => {
              let cls = 'fc-ex-opt';
              if (q.answered) {
                if (opt.isCorrect) cls += ' is-correct';
                else if (idx === q.selectedIdx) cls += ' is-wrong';
              }
              return `
                <button type="button" class="${cls}" data-fc-ex-opt="${idx}" ${q.answered ? 'disabled' : ''}>
                  <span class="fc-ex-opt-key">${idx + 1}</span>
                  <span class="fc-ex-opt-text ${q.type === 'vi2en' || q.type === 'exam' || q.type === 'error' ? 'en-text' : ''}">${ctx.escapeHtml(opt.label)}</span>
                </button>`;
            }).join('')}
          </div>
        `}

        ${q.answered ? `
          <div class="fc-ex-feedback ${q.correct ? 'ok' : (q.nearMatch ? 'warn' : 'bad')}">
            <div class="fc-ex-feedback-head">
              <strong>${q.correct ? (q.acceptedNoteVi ? `✅ Chính xác! <span style="font-weight:600;font-size:12.5px;">(${ctx.escapeHtml(q.acceptedNoteVi)})</span>` : '✅ Chính xác!') : q.nearMatch ? `🟡 Đúng nghĩa nhưng chưa phải từ cần ôn — Từ cần học: ${ctx.escapeHtml(q.expectedAnswer)}${q.nearNote ? ` <span style="font-weight:600;font-size:12px;">(${ctx.escapeHtml(q.nearNote)})</span>` : ''}` : `❌ Chưa đúng — Câu mẫu: ${ctx.escapeHtml(q.type === 'exam' ? q.examItem.options[q.examItem.answer] : q.type === 'error' ? q.errorItem.options[q.errorItem.answer] : (q.type === 'scramble' || q.type === 'essay') ? q.targetSentence : q.type === 'fill' ? q.expectedAnswer : q.type === 'en2vi' ? card.meaning : card.word)}`}</strong>
              <button type="button" class="icon-btn" data-speak="${ctx.escapeHtml((q.type === 'essay' || q.type === 'scramble') ? (q.targetSentence || card.example || card.word) : (card.example || card.word))}" aria-label="Nghe ví dụ"><i data-lucide="volume-2" width="16" height="16"></i></button>
            </div>
            ${card.example ? `<div class="en-text" style="font-style:italic;font-size:13px;">"${ctx.escapeHtml(card.example)}"${card.exampleVi ? ` <span style="font-style:normal;color:var(--indigo-text);font-weight:700;">→ ${ctx.escapeHtml(card.exampleVi)}</span>` : ''}</div>` : ''}
            ${q.type === 'essay' && q.gradeReasonVi ? `<div style="font-size:12.5px;margin-top:4px;font-weight:600;">🧠 ${ctx.escapeHtml(q.gradeReasonVi)}</div>` : ''}${q.type === 'essay' && q.betterVersion ? `<div style="font-size:12.5px;margin-top:3px;">✨ Cách viết tự nhiên hơn: <strong class="en-text">${ctx.escapeHtml(q.betterVersion)}</strong></div>` : ''}${card.tip ? `<div style="font-size:12.5px;margin-top:3px;">💡 ${ctx.escapeHtml(card.tip)}</div>` : ''}${q.type === 'essay' && q.usedLocalFallback ? `<div class="fc-essay-regrade-row"><button type="button" id="fc-essay-regrade-ai-btn" class="fc-essay-regrade-btn" ${q.grading ? 'disabled' : ''}>${q.grading ? '⏳ Đang chấm bằng não AI...' : '🧠 Chấm lại bằng não AI'}</button></div>` : ''}
          </div>
          <div class="fc-ex-actions">
            <button type="button" class="btn-3d btn-green" id="fc-ex-next-btn">${round.index + 1 < round.questions.length ? 'Câu tiếp theo →' : 'Xem kết quả tổng kết →'}</button>
          </div>
        ` : ''}
      </section>`;
  }

  function renderExercisesTab() {
    const allVocab = ctx.getAllVocab();
    const deck = ctx.expandVocabToSenseItems(allVocab);
    return `
      <div class="stack-lg fade-in">
        ${ctx.renderTabHeroBanner({
          character: 'bino',
          theme: 'indigo',
          eyebrow: '📝 BÀI TẬP PHẢN XẠ & LUYỆN THI',
          title: `Bài Tập Phản Xạ Tiếng Anh (${deck.length} từ · ${ctx.IELTS_TOEIC_DRILLS.length} câu IELTS/TOEIC)`,
          desc: 'Luyện phản xạ giao tiếp qua trắc nghiệm Anh–Việt, Việt–Anh, điền từ nhanh, nghe chọn và mục luyện dạng bẫy hay gặp trong IELTS, TOEIC.'
        })}
        <div id="exercise-stage-host">${renderVocabExercises(deck)}</div>
      </div>
    `;
  }

  function renderFlashcards() {
    const allVocab = ctx.getAllVocab();
    const filtered = ctx.getFilteredVocab();
    const deck = ctx.expandVocabToSenseItems(filtered);
    const allSenseCount = filtered.length === allVocab.length ? deck.length : ctx.expandVocabToSenseItems(allVocab).length;
    const weakCount = allVocab.filter(v => { const m = ctx.getVocabMasteryStat(v.id); return (Number(m.totalWrong) || 0) > 0 || (Number(m.masteredReviewWrongs) || 0) > 0; }).length;
    if (ctx.ui.fcIndex >= deck.length) ctx.ui.fcIndex = Math.max(0, deck.length - 1);
    const current = deck[ctx.ui.fcIndex] || null;
    const pct = deck.length ? Math.round(((ctx.ui.fcIndex + 1) / deck.length) * 100) : 0;

    return `
      <div class="stack-lg fade-in">
        ${ctx.renderTabHeroBanner({
          character: 'flashy',
          theme: 'amber',
          eyebrow: '⭐ FLASHY · THẺ LẬT DỌC ÊM MẮT KHÔNG GIẬT',
          title: `Kho Từ Vựng Trọng Tâm (${allVocab.length} từ · ${allSenseCount} nghĩa)`,
          desc: 'Từ có nhiều nghĩa/từ loại được giữ gọn 1 STT trong danh sách, nhưng tách thành các thẻ & câu hỏi độc lập kèm gợi ý loại từ khi lật thẻ!'
        })}
        <section class="card card-compact fc-command-bar-v94">
          <div class="fc-cmd-row fc-cmd-top">
            <div class="fc-cmd-left">
              <div class="segmented fc-seg-v94">
                <button type="button" class="seg-btn ${ctx.ui.fcView === 'cards' ? 'active' : ''}" data-fc-view="cards">🃏 Lật thẻ SRS (${deck.length})</button>
                <button type="button" class="seg-btn ${ctx.ui.fcView === 'table' ? 'active' : ''}" data-fc-view="table">📋 Danh sách (${allVocab.length})</button>
              </div>
              <button type="button" class="fc-drill-cta-btn ${ctx.ui.fcView === 'drill' ? 'active' : ''}" data-fc-view="drill" title="Ôn thuần từ vựng không gợi ý (10 lần đúng → Đã thuộc, độc lập với Bài tập)">🎯 Ôn thuộc từ (10×)</button>
            </div>
            <div class="fc-cmd-right">
              <select id="fc-status-select" class="select-field fc-select-v94" aria-label="Lọc trạng thái thuộc">
                <option value="all" ${ctx.ui.fcStatus === 'all' ? 'selected' : ''}>Mọi trạng thái</option>
                <option value="new" ${ctx.ui.fcStatus === 'new' ? 'selected' : ''}>Chưa thuộc</option>
                <option value="learning" ${ctx.ui.fcStatus === 'learning' ? 'selected' : ''}>Đang nhớ</option>
                <option value="mastered" ${ctx.ui.fcStatus === 'mastered' ? 'selected' : ''}>Đã thuộc</option>
                <option value="weak" ${ctx.ui.fcStatus === 'weak' ? 'selected' : ''}>⚠️ Từ hay sai (${weakCount})</option>
              </select>
              <select id="fc-sort-select" class="select-field fc-select-v94" title="Sắp xếp thứ tự từ vựng">
                <option value="newest" ${ctx.ui.fcSort === 'newest' ? 'selected' : ''}>🆕 Mới nhất → Cũ nhất</option>
                <option value="oldest" ${ctx.ui.fcSort === 'oldest' ? 'selected' : ''}>🔢 Cũ nhất → Mới nhất</option>
              </select>
            </div>
          </div>
          <div class="fc-cmd-divider" aria-hidden="true"></div>
          <div class="fc-cmd-row fc-cmd-bottom">
            <div class="fc-cmd-left">
              <span class="fc-voice-pill">🇺🇸 Giọng Anh–Mỹ · <strong>${ctx.state.speechRate || ctx.ENGLISH_SPEECH_RATE}x</strong></span>
              ${ctx.ui.fcView === 'cards' ? '<button type="button" id="fc-shuffle-btn" class="btn-3d btn-white btn-sm fc-act-subtle"><i data-lucide="shuffle" width="14" height="14"></i> Trộn thẻ</button>' : ''}

            </div>
            <div class="fc-cmd-right">
              ${ctx.ui.fcStatus === 'weak' ? '<button type="button" id="fc-export-weak-csv-btn" class="btn-3d btn-white btn-sm fc-act-subtle" title="Xuất danh sách từ hay sai ra file CSV">📥 CSV</button><button type="button" id="fc-export-weak-quizlet-btn" class="btn-3d btn-white btn-sm fc-act-subtle" title="Xuất danh sách từ hay sai chuẩn Quizlet">📋 Quizlet</button>' : ''}
              <button type="button" id="open-add-word-btn" class="btn-3d btn-green btn-sm fc-act-primary"><i data-lucide="plus" width="15" height="15"></i> Thêm từ mới</button>
            </div>
          </div>
        </section>
        ${ctx.ui.fcView === 'drill' ? ctx.renderVocabDrillStage(allVocab) : (ctx.ui.fcView === 'table' ? ctx.renderVocabTable(filtered) : ctx.renderFlashcardStage(current, deck.length, pct))}
      </div>
    `;
  }

  function formatVocabPosVi(pos) {
    const raw = String(pos || '').trim();
    const low = raw.toLowerCase();
    const map = {
      'v': 'v. / động từ',
      'v.': 'v. / động từ',
      'n': 'n. / danh từ',
      'n.': 'n. / danh từ',
      'adj': 'adj. / tính từ',
      'adj.': 'adj. / tính từ',
      'adv': 'adv. / trạng từ',
      'adv.': 'adv. / trạng từ',
      'prep': 'prep. / giới từ',
      'conj': 'conj. / liên từ',
      'phr': 'phr. / cụm từ',
      'phr v': 'phr.v / cụm động từ',
      'idiom': 'idiom / thành ngữ'
    };
    return map[low] || raw || 'từ vựng';
  }

  async function triggerLiveAiExamGeneration(deck = []) {
    if (ctx.liveAiExamState.loading) return;
    ctx.stopLiveAiExamTimer();
    ctx.liveAiExamState.loading = true;
    ctx.liveAiExamState.error = '';
    ctx.liveAiExamState.exam = null;
    ctx.liveAiExamState.answers = {};
    ctx.liveAiExamState.currentIndex = 0;
    ctx.liveAiExamState.remainingSec = ctx.AI_EXAM_MAX_SECONDS;
    ctx.liveAiExamState.finished = false;
    ctx.liveAiExamState.timedOut = false;
    ctx.render();

    try {
      const words = (deck || []).map(c => c?.word).filter(Boolean);
      const exam = await ctx.generateLiveIeltsToeicExam({ vocabWords: words, count: 5 });
      ctx.liveAiExamState.exam = exam;
      ctx.liveAiExamState.loading = false;
      ctx.liveAiExamState.remainingSec = ctx.AI_EXAM_MAX_SECONDS;
      ctx.startLiveAiExamTimer();
      ctx.render();
      // Auto-prefetch audio if question 1 has audioText
      if (exam.questions?.[0]?.audioText) {
        // v217: No passive AI TTS prefetch — audio loads on demand when listening
      }
    } catch (err) {
      ctx.liveAiExamState.loading = false;
      ctx.liveAiExamState.error = err?.message || 'Không thể kết nối Gemini AI lúc này. Sếp kiểm tra lại API Key nhé!';
      ctx.render();
    }
  }

  function renderAiExamCatchableText(rawText) {
    const str = String(rawText || '');
    if (!str) return '';
    // Match English words (including hyphenated words like eco-friendly) while leaving spaces, blanks (_____), and punctuation intact
    return str.replace(/[A-Za-z]+(?:-[A-Za-z]+)*/g, (token) => {
      const lower = token.toLowerCase();
      const isHyphenated = token.includes('-');
      if (!isHyphenated && (lower.length < 4 || ctx.AI_EXAM_BASIC_WORDS.has(lower))) {
        return ctx.escapeHtml(token);
      }
      if (isHyphenated && lower.split('-').every(part => part.length < 3 || ctx.AI_EXAM_BASIC_WORDS.has(part))) {
        return ctx.escapeHtml(token);
      }
      const cleanWord = ctx.escapeHtml(lower);
      return `<span class="ai-exam-catch-word" data-catch-exam-word="${cleanWord}" title="Bấm để bắt từ &quot;${cleanWord}&quot;">${ctx.escapeHtml(token)}</span>`;
    });
  }

  function renderLiveAiExamPanel(modeBar, deck) {
    if (ctx.liveAiExamState.loading) {
      return `
        <section class="card fc-ex-card stack-md">
          ${modeBar}
          <div class="ai-exam-loading">
            <div class="ai-exam-spinner" aria-hidden="true"></div>
            <div class="ai-exam-loading-title">✨ Gemini AI đang ra đề thi IELTS / TOEIC trực tiếp...</div>
            <div class="ai-exam-loading-sub">Đề hoàn toàn mới theo xu hướng ra đề mới nhất · Làm bài thoải mái, không giới hạn thời gian.</div>
          </div>
        </section>`;
    }

    if (ctx.liveAiExamState.error || !ctx.liveAiExamState.exam) {
      const hasKey = !!ctx.getSavedGeminiKey();
      return `
        <section class="card fc-ex-card stack-md">
          ${modeBar}
          <div class="ai-exam-intro">
            <div class="ai-exam-intro-badge">⚡ LIVE AI SIMULATOR · KHÔNG GIỚI HẠN GIỜ</div>
            <h3 class="ai-exam-intro-title">Thi thử nhanh IELTS / TOEIC do AI tạo trực tiếp</h3>
            <p class="ai-exam-intro-desc">Không dùng bộ đề form sẵn. Mỗi lần bấm bắt đầu, Gemini AI mới nhất sẽ tự biên soạn <strong>5 câu hỏi thực chiến</strong> (TOEIC Part 2/5/6 &amp; IELTS Reading MCQ / True-False-NG) theo xu hướng đề thi mới nhất, làm bài thoải mái không áp lực thời gian và tự bấm Nộp bài khi hoàn thành.</p>
            ${ctx.liveAiExamState.error ? `<div class="hino-ai-fallback-bar"><span>⚠️ ${ctx.escapeHtml(ctx.liveAiExamState.error)}</span><button type="button" class="hino-ai-reactivate-btn" id="ai-exam-retry-btn">🧠 Gọi lại não AI</button></div>` : ''}
            <div class="ai-exam-intro-actions">
              <button type="button" class="btn-3d btn-indigo" id="ai-exam-start-btn">🚀 Bắt đầu tạo đề AI</button>
              ${!hasKey ? `<button type="button" class="btn-3d btn-white btn-sm" id="ai-exam-open-key-btn">🔑 Nhập Gemini API Key</button>` : ''}
            </div>
          </div>
        </section>`;
    }

    const exam = ctx.liveAiExamState.exam;
    const qs = exam.questions;

    if (ctx.liveAiExamState.finished) {
      let correctCount = 0;
      qs.forEach((q, idx) => {
        if (Number(ctx.liveAiExamState.answers[idx]) === Number(q.answer)) correctCount++;
      });
      const usedSec = ctx.liveAiExamState.elapsedSec || 0;
      const pct = Math.round((correctCount / Math.max(1, qs.length)) * 100);
      return `
        <section class="card fc-ex-card stack-md">
          ${modeBar}
          <div class="ai-exam-result-head">
            <div class="fc-ex-score-ring">${correctCount}<span>/${qs.length}</span></div>
            <div style="flex:1;min-width:0;">
              <div class="ai-exam-result-kicker">✅ Hoàn thành bài thi · Thời gian làm: ${ctx.formatCountdownMMSS(usedSec)}</div>
              <h3 style="margin:2px 0 4px;font-size:19px;">${pct >= 80 ? 'Xuất sắc! Chuẩn phong độ phòng thi!' : pct >= 50 ? 'Khá chắc tay! Xem kỹ bẫy phòng thi bên dưới nhé.' : 'Cần luyện thêm tốc độ & bẫy đề thi!'}</h3>
              <div style="font-size:12.5px;color:var(--text-secondary);">${ctx.escapeHtml(exam.examTitle)} · Tạo lúc ${ctx.escapeHtml(exam.generatedAt)}</div>
            </div>
            <button type="button" class="btn-3d btn-indigo btn-sm" id="ai-exam-start-btn">🔄 Tạo đề AI mới</button>
          </div>
          <div class="ai-exam-review-list">
            ${qs.map((q, idx) => {
              const picked = ctx.liveAiExamState.answers[idx];
              const isRight = Number(picked) === Number(q.answer);
              const letters = ['A', 'B', 'C', 'D'];
              return `
                <div class="ai-exam-rev-item ${isRight ? 'is-ok' : 'is-bad'}">
                  <div class="ai-exam-rev-top">
                    <span class="ai-exam-fmt-pill">Câu ${idx + 1} · ${ctx.escapeHtml(q.format)}</span>
                    <strong>${isRight ? '✅ Đúng' : picked === undefined ? '⚪ Bỏ trống' : `❌ Chọn ${letters[picked]}`} · Đáp án: ${letters[q.answer]}</strong>
                  </div>
                  ${q.passage ? `<div class="ai-exam-rev-passage en-text">${renderAiExamCatchableText(q.passage)}</div>` : ''}
                  ${q.audioText ? `<div class="ai-exam-rev-audio">🎧 <span class="en-text">"${ctx.escapeHtml(q.audioText)}"</span> <button type="button" class="icon-btn" data-speak="${ctx.escapeHtml(q.audioText)}" title="Nghe lại">🔊</button></div>` : ''}
                  <div class="ai-exam-rev-prompt en-text">${renderAiExamCatchableText(q.prompt)}</div>
                  <div class="ai-exam-rev-ans">Đáp án đúng: <strong class="en-text">${letters[q.answer]}. ${ctx.escapeHtml(q.options[q.answer])}</strong></div>
                  ${q.explainVi ? `<div class="ai-exam-rev-exp">💡 <strong>Giải thích:</strong> ${ctx.escapeHtml(q.explainVi)}</div>` : ''}
                  ${q.examTrapVi ? `<div class="ai-exam-rev-trap">⚠️ <strong>Bẫy đề thi:</strong> ${ctx.escapeHtml(q.examTrapVi)}</div>` : ''}
                </div>`;
            }).join('')}
          </div>
        </section>`;
    }

    const idx = Math.max(0, Math.min(qs.length - 1, ctx.liveAiExamState.currentIndex));
    const q = qs[idx];
    const picked = ctx.liveAiExamState.answers[idx];
    const answeredCount = Object.keys(ctx.liveAiExamState.answers).length;
    const letters = ['A', 'B', 'C', 'D'];
    const timerCls = '';

    return `
      <section class="card fc-ex-card stack-md">
        ${modeBar}
        <div class="ai-exam-hud">
          <div class="ai-exam-hud-left">
            <span class="ai-exam-fmt-pill">${ctx.escapeHtml(q.format)}</span>
            <span class="ai-exam-count">Câu <strong>${idx + 1}/${qs.length}</strong> · Đã chọn ${answeredCount}/${qs.length}</span>
          </div>
          <div class="ai-exam-hud-right">
            <span id="ai-exam-live-timer" class="ai-exam-timer">⏱️ ${ctx.formatCountdownMMSS(ctx.liveAiExamState.elapsedSec || 0)}</span>
            <button type="button" class="btn-3d btn-green btn-sm" id="ai-exam-submit-btn">Nộp bài</button>
          </div>
        </div>

        <div class="ai-exam-dots">
          ${qs.map((_, i) => `<button type="button" class="ai-exam-dot ${i === idx ? 'is-active' : ''} ${ctx.liveAiExamState.answers[i] !== undefined ? 'is-done' : ''}" data-ai-exam-jump="${i}">${i + 1}</button>`).join('')}
        </div>

        <div class="ai-exam-stage">
          ${q.passage ? `<div class="ai-exam-passage en-text">${renderAiExamCatchableText(q.passage)}</div>` : ''}
          ${q.audioText ? `
            <div class="ai-exam-audio-bar">
              <button type="button" class="btn-3d btn-sky btn-sm" data-speak="${ctx.escapeHtml(q.audioText)}">🔊 Nghe câu hỏi (TOEIC Audio)</button>
              <span class="ai-exam-audio-hint">Bấm nghe giọng AI bản xứ rồi chọn câu đáp lại tự nhiên nhất</span>
            </div>` : ''}
          <div class="ai-exam-prompt en-text">${renderAiExamCatchableText(q.prompt)}</div>
          <div class="fc-ex-options">
            ${q.options.map((opt, optIdx) => `
              <button type="button" class="fc-ex-opt ${Number(picked) === optIdx ? 'is-selected' : ''}" data-ai-exam-pick="${optIdx}">
                <span class="opt-key">${letters[optIdx]}</span>
                <span class="en-text">${ctx.escapeHtml(opt)}</span>
              </button>`).join('')}
          </div>
        </div>

        <div class="ai-exam-nav">
          <button type="button" class="btn-3d btn-white btn-sm" id="ai-exam-prev-btn" ${idx === 0 ? 'disabled' : ''}>← Câu trước</button>
          <button type="button" class="btn-3d btn-white btn-sm" id="ai-exam-start-btn">🔄 Đổi đề AI mới</button>
          ${idx + 1 < qs.length
            ? `<button type="button" class="btn-3d btn-indigo btn-sm" id="ai-exam-next-btn">Câu tiếp →</button>`
            : `<button type="button" class="btn-3d btn-green btn-sm" id="ai-exam-submit-btn-2">✅ Nộp bài &amp; Chấm điểm</button>`}
        </div>
      </section>`;
  }

  function hasSeenOnboardingOnDevice(username = '') {
    try {
      const raw = localStorage.getItem(ctx.ONBOARDING_DEVICE_KEY);
      if (!raw) return false;
      const map = JSON.parse(raw);
      if (map && typeof map === 'object') {
        return !!(map[username || '__any'] || map.__any);
      }
      return raw === '1';
    } catch (_) {
      return false;
    }
  }

  function markOnboardingSeenOnDevice(username = '') {
    try {
      let map = {};
      const raw = localStorage.getItem(ctx.ONBOARDING_DEVICE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') map = parsed;
      }
      map.__any = new Date().toISOString();
      if (username) map[username] = map.__any;
      localStorage.setItem(ctx.ONBOARDING_DEVICE_KEY, JSON.stringify(map));
    } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
  }

  function maybeShowFirstTimeOnboarding(username = '', isNewRegistration = false) {
    if (isNewRegistration || !hasSeenOnboardingOnDevice(username)) {
      setTimeout(() => {
        ctx.openOnboardingGuideModal({ isFirstTime: true, username });
      }, 320);
    }
  }

  function closeOnboardingGuideModal(markSeen = true) {
    const modal = document.getElementById('hino-onboarding-modal');
    if (modal) modal.remove();
    if (markSeen) {
      markOnboardingSeenOnDevice(ctx.activeAccount?.username || '');
    }
  }

  function startMiniB1Timer() {
    ctx.stopMiniB1Timer();
    ctx.buState.miniB1.timerId = setInterval(() => {
      const ex = ctx.buState.miniB1.exam;
      if (!ex || ex.finished || ctx.ui.tab !== 'exercises' || ctx.ui.fcExerciseMode !== 'mini_b1') {
        ctx.stopMiniB1Timer();
        return;
      }
      ex.remainingSec = Math.max(0, (ex.remainingSec || 0) - 1);
      const el = document.getElementById('bu-exam-timer-val');
      if (el) {
        const m = String(Math.floor(ex.remainingSec / 60)).padStart(2, '0');
        const s = String(ex.remainingSec % 60).padStart(2, '0');
        el.textContent = `${m}:${s}`;
        const pill = el.closest('.bu-exam-timer');
        if (pill) {
          pill.classList.toggle('is-urgent', ex.remainingSec <= 60);
          pill.classList.toggle('is-warn', ex.remainingSec > 60 && ex.remainingSec <= 180);
        }
      }
      if (ex.remainingSec <= 0) finishMiniB1ExamNow();
    }, 1000);
  }

  function finishMiniB1ExamNow() {
    ctx.stopMiniB1Timer();
    const ex = ctx.buState.miniB1.exam;
    if (!ex || ex.finished) return;
    ex.finished = true;
    const rep = ctx.gradeMiniB1Exam(ex);
    ctx.buState.miniB1.report = rep;
    if (!Array.isArray(ctx.state.miniB1History)) ctx.state.miniB1History = [];
    ctx.state.miniB1History.unshift({
      date: new Date().toISOString().slice(0, 10),
      stageId: ex.stageId,
      stageLabel: ex.stageLabel,
      pct: rep.pct,
      correct: rep.correct,
      total: rep.total,
      band: rep.band.code
    });
    if (ctx.state.miniB1History.length > 20) ctx.state.miniB1History.length = 20;
    ctx.awardXp(Math.max(15, rep.correct * 4));
    ctx.saveState();
    if (rep.pct >= 75) ctx.launchConfetti();
    if (ctx.activeAccount?.mode === 'cloud') ctx.commitActiveAccountNow({ silent: true }); // v186-b1
    updateExerciseInPlace();
  }

  function ensureBuPool(mode, deck) {
    const st = ctx.buState[mode];
    if (!st.items.length) {
      st.items = ctx.buildListeningSpeakingPool(deck, ctx.ALL_COMM_LESSONS, 8);
      st.idx = 0;
      st.score = 0;
      st.done = false;
      st.result = null;
      st.input = '';
      st.transcript = '';
      st.revealed = false;
    }
    return st;
  }

  function renderDiffTokensHtml(tokens = []) {
    return `<div class="bu-diff-chips">${tokens.map(t => `<span class="bu-diff-chip is-${t.status}">${ctx.escapeHtml(t.word)}</span>`).join('')}</div>`;
  }

  function renderBigUpdateModePanel(activeMode, modeBar, deck) {
    if (activeMode === 'dictation') {
      const st = ensureBuPool('dictation', deck);
      if (st.done || !st.items.length) {
        const pct = st.items.length ? Math.round((st.score / st.items.length) * 100) : 0;
        return `
          <section class="card fc-ex-card stack-md">
            ${modeBar}
            <div class="bu-panel bu-summary">
              <div style="font-size:38px;">🎧</div>
              <h3>Hoàn thành phiên Nghe chép chính tả!</h3>
              <p class="muted">Đạt <strong>${st.score}/${st.items.length}</strong> câu chuẩn (${pct}%). Giọng mẫu đã lưu sẵn trong máy để nghe lại siêu nhanh.</p>
              <button type="button" class="btn-3d btn-indigo btn-sm" id="bu-dict-restart-btn">🔄 Luyện 8 câu mới</button>
            </div>
          </section>`;
      }
      const item = st.items[st.idx];
      return `
        <section class="card fc-ex-card stack-md">
          ${modeBar}
          <div class="bu-panel stack-sm">
            <div class="bu-head">
              <span class="badge badge-indigo">🎧 Nghe chép · Câu ${st.idx + 1}/${st.items.length}</span>
              <span class="badge badge-slate">${ctx.escapeHtml(item.source)}</span>
            </div>
            <div class="bu-audio-row">
              <button type="button" class="btn-3d btn-indigo btn-sm" id="bu-dict-play-btn">🔊 Nghe câu mẫu</button>
              <button type="button" class="fc-ex-quick-pill" id="bu-dict-slow-btn">🐢 Nghe chậm 0.75x</button>
              <button type="button" class="fc-ex-quick-pill" id="bu-dict-reveal-btn">${st.revealed ? '🙈 Ẩn gợi ý' : '💡 Gợi ý nghĩa'}</button>
            </div>
            ${st.revealed && item.vi ? `<div class="bu-hint-box">Nghĩa tiếng Việt: <strong>${ctx.escapeHtml(item.vi)}</strong></div>` : ''}
            <textarea id="bu-dict-input" class="bu-textarea" rows="2" placeholder="Gõ lại chính xác câu tiếng Anh bạn vừa nghe...">${ctx.escapeHtml(st.input)}</textarea>
            <div class="bu-actions">
              <button type="button" class="btn-3d btn-green btn-sm" id="bu-dict-check-btn">✓ Kiểm tra</button>
              <button type="button" class="fc-ex-quick-pill" id="bu-dict-next-btn">${st.idx + 1 >= st.items.length ? 'Hoàn thành →' : 'Câu tiếp →'}</button>
            </div>
            ${st.result ? `
              <div class="bu-feedback is-${st.result.passed ? 'good' : 'warn'}">
                <div><strong>${st.result.passed ? '✅ Chuẩn xác!' : '⚡ Gần đúng rồi:'}</strong> Khớp ${st.result.matchedCount}/${st.result.totalCount} từ (${st.result.scorePct}%)</div>
                ${renderDiffTokensHtml(st.result.tokens)}
                <div class="bu-answer-line">Câu gốc: <strong>${ctx.escapeHtml(item.en)}</strong>${item.vi ? ` — <em>${ctx.escapeHtml(item.vi)}</em>` : ''}</div>
              </div>` : ''}
          </div>
        </section>`;
    }

    if (activeMode === 'shadowing') {
      const st = ensureBuPool('shadowing', deck);
      const micSupported = ctx.isSpeechRecSupported();
      if (st.done || !st.items.length) {
        const pct = st.items.length ? Math.round((st.score / st.items.length) * 100) : 0;
        return `
          <section class="card fc-ex-card stack-md">
            ${modeBar}
            <div class="bu-panel bu-summary">
              <div style="font-size:38px;">🎙️</div>
              <h3>Hoàn thành phiên Đọc nhại (Shadowing)!</h3>
              <p class="muted">Đạt <strong>${st.score}/${st.items.length}</strong> câu phát âm rõ (${pct}%).</p>
              <button type="button" class="btn-3d btn-indigo btn-sm" id="bu-shad-restart-btn">🔄 Luyện 8 câu mới</button>
            </div>
          </section>`;
      }
      const item = st.items[st.idx];
      return `
        <section class="card fc-ex-card stack-md">
          ${modeBar}
          <div class="bu-panel stack-sm">
            <div class="bu-head">
              <span class="badge badge-indigo">🎙️ Đọc nhại · Câu ${st.idx + 1}/${st.items.length}</span>
              <span class="badge badge-slate">${ctx.escapeHtml(item.source)}</span>
            </div>
            <div class="bu-target-card">
              <div class="bu-target-en">${ctx.escapeHtml(item.en)}</div>
              ${item.vi ? `<div class="bu-target-vi">${ctx.escapeHtml(item.vi)}</div>` : ''}
            </div>
            <div class="bu-audio-row">
              <button type="button" class="btn-3d btn-indigo btn-sm" id="bu-shad-play-btn">🔊 Nghe giọng mẫu</button>
              <button type="button" class="fc-ex-quick-pill" id="bu-shad-slow-btn">🐢 Chậm 0.75x</button>
              <button type="button" class="bu-mic-btn ${st.listening ? 'is-recording' : ''}" id="bu-shad-mic-btn" ${micSupported ? '' : 'disabled'}>
                ${st.listening ? '⏹️ Đang nghe... (bấm để dừng)' : '🎙️ Bấm để đọc nhại'}
              </button>
            </div>
            ${!micSupported ? '<div class="bu-hint-box">⚠️ Trình duyệt hiện tại chưa hỗ trợ nhận diện giọng nói (Web Speech API). Sếp dùng Chrome hoặc Safari bản mới để bấm mic đọc nhại nhé.</div>' : ''}
            ${st.transcript ? `<div class="bu-transcript-box">Máy nghe được: <strong>"${ctx.escapeHtml(st.transcript)}"</strong></div>` : ''}
            ${st.result ? `
              <div class="bu-feedback is-${st.result.passed ? 'good' : 'warn'}">
                <div><strong>${st.result.passed ? '✅ Phát âm rất rõ!' : '⚡ Đọc lại chậm hơn chút nhé:'}</strong> Độ khớp ${st.result.scorePct}% (${st.result.matchedCount}/${st.result.totalCount} từ)</div>
                ${renderDiffTokensHtml(st.result.tokens)}
              </div>` : ''}
            <div class="bu-actions">
              <button type="button" class="fc-ex-quick-pill" id="bu-shad-next-btn">${st.idx + 1 >= st.items.length ? 'Hoàn thành →' : 'Câu tiếp →'}</button>
            </div>
          </div>
        </section>`;
    }

    const mb = ctx.buState.miniB1;
    if (mb.loading) {
      return `
        <section class="card fc-ex-card stack-md">
          ${modeBar}
          <div class="ai-exam-loading">
            <div class="ai-exam-spinner" aria-hidden="true"></div>
            <div class="ai-exam-loading-title">🏆 Đang tổng hợp đề Thi thử Mini B1 (15 câu)...</div>
            <div class="ai-exam-loading-sub">Đang bốc ngẫu nhiên Từ vựng · Ngữ cảnh Collocation · Tự luận câu B1 theo chặng sếp chọn.</div>
          </div>
        </section>`;
    }
    const ex = mb.exam;
    if (!ex || !Array.isArray(ex.questions) || !ex.questions.length) {
      const recent = (ctx.state.miniB1History || []).slice(0, 3);
      return `
        <section class="card fc-ex-card stack-md">
          ${modeBar}
          <div class="bu-panel bu-b1-shell stack-sm">
            <div class="bu-b1-hero">
              <div class="bu-b1-hero-badge">🏆 PHÒNG THI MINI B1 · CAMBRIDGE FORMAT</div>
              <h3 class="bu-b1-hero-title">Thi thử Tổng hợp Destination B1</h3>
              <p class="bu-b1-hero-sub">15 câu hỏi · 15 phút bấm giờ liên tục, tổng hợp 3 kỹ năng trọng tâm theo đúng chặng Review 3 Unit.</p>
              <div class="bu-b1-feature-pills">
                <span class="bu-b1-fpill">📘 Từ vựng chuẩn B1</span>
                <span class="bu-b1-fpill">🧩 Ngữ cảnh &amp; Collocation</span>
                <span class="bu-b1-fpill">✍️ Tự luận viết câu</span>
              </div>
            </div>
            <div class="bu-b1-launch-box">
              <label for="bu-b1-stage-select" class="bu-b1-launch-label">Chọn chặng Review:</label>
              <div class="bu-stage-row">
                <select id="bu-b1-stage-select" class="bu-select">
                  ${ctx.REVIEW_STAGES.map(s => `<option value="${s.id}" ${mb.stageId === s.id ? 'selected' : ''}>${ctx.escapeHtml(s.label)}</option>`).join('')}
                </select>
                <button type="button" class="btn-3d btn-green btn-sm bu-b1-start-cta" id="bu-b1-start-btn">🚀 Bắt đầu thi (15:00)</button>
              </div>
            </div>
            ${recent.length ? `
              <div class="bu-history-box">
                <div class="bu-history-title">📜 Lịch sử điểm gần đây</div>
                ${recent.map(h => `
                  <div class="bu-history-row">
                    <span class="bu-history-stage">${ctx.escapeHtml(h.stageLabel)} <small>(${h.date})</small></span>
                    <span class="bu-history-score"><strong>${h.correct}/${h.total}</strong> · ${h.pct}% · <em>${ctx.escapeHtml(h.band)}</em></span>
                  </div>`).join('')}
              </div>` : ''}
          </div>
        </section>`;
    }

    if (ex.finished && mb.report) {
      const rep = mb.report;
      const bandTone = rep.band.tone === 'good' ? 'good' : rep.band.tone === 'ok' ? 'ok' : 'warn';
      return `
        <section class="card fc-ex-card stack-md">
          ${modeBar}
          <div class="bu-panel bu-b1-shell stack-sm">
            <div class="bu-b1-result-banner is-${bandTone}">
              <div class="bu-b1-result-meta">
                <span class="badge badge-indigo">${ctx.escapeHtml(ex.stageLabel)}</span>
                <span class="badge badge-${rep.band.tone === 'good' ? 'green' : rep.band.tone === 'ok' ? 'indigo' : 'amber'}">${ctx.escapeHtml(rep.band.code)}</span>
              </div>
              <div class="bu-b1-result-score-row">
                <div class="bu-b1-result-pct">${rep.pct}%</div>
                <div class="bu-b1-result-copy">
                  <div class="bu-b1-result-big">${rep.correct} / ${rep.total} câu chính xác</div>
                  <div class="bu-b1-result-note">${rep.pct >= 80 ? 'Phong độ rất chắc tay ở mức B1!' : rep.pct >= 60 ? 'Khá ổn — ôn lại vài câu sai dưới đây là bứt phá.' : 'Cần củng cố lại từ vựng & collocation ở chặng này.'}</div>
                </div>
              </div>
            </div>
            <div class="bu-skill-list">
              ${rep.skills.map(sk => {
                const spct = sk.total ? Math.round((sk.correct / sk.total) * 100) : 0;
                return `
                  <div class="bu-skill-pill">
                    <div class="bu-skill-pill-top"><span>${ctx.escapeHtml(sk.skill)}</span><strong>${sk.correct}/${sk.total}</strong></div>
                    <div class="bu-skill-mini-bar"><span style="width:${spct}%"></span></div>
                  </div>`;
              }).join('')}
            </div>
            ${rep.wrongList.length ? `
              <div class="bu-wrong-review">
                <div class="bu-history-title">🔍 Câu cần ôn lại (${rep.wrongList.length})</div>
                ${rep.wrongList.slice(0, 8).map(w => `
                  <div class="bu-wrong-item">
                    <div class="bu-wrong-q">${ctx.escapeHtml(w.prompt)}</div>
                    <div class="bu-wrong-a">Bạn chọn/viết: <span class="is-bad">${ctx.escapeHtml(w.userAns)}</span> → Đáp án: <strong class="is-ok">${ctx.escapeHtml(w.answer)}</strong></div>
                  </div>`).join('')}
              </div>` : '<div class="bu-feedback is-good"><strong>🎉 Tuyệt đối 100%! Không sai câu nào.</strong></div>'}
            <div class="bu-actions">
              <button type="button" class="btn-3d btn-indigo btn-sm" id="bu-b1-reset-btn">🔄 Chọn chặng thi mới</button>
            </div>
          </div>
        </section>`;
    }

    const q = ex.questions[ex.idx];
    const curAns = ex.answers[q.id] || '';
    const mm = String(Math.floor((ex.remainingSec || 0) / 60)).padStart(2, '0');
    const ss = String((ex.remainingSec || 0) % 60).padStart(2, '0');
    const answeredCount = ex.questions.reduce((acc, item) => acc + (String(ex.answers[item.id] || '').trim() ? 1 : 0), 0);
    const progressPct = Math.round((answeredCount / Math.max(1, ex.questions.length)) * 100);
    const timerClass = (ex.remainingSec || 0) <= 60 ? ' is-urgent' : ((ex.remainingSec || 0) <= 180 ? ' is-warn' : '');
    const optLetters = ['A', 'B', 'C', 'D'];
    return `
      <section class="card fc-ex-card stack-md">
        ${modeBar}
        <div class="bu-panel bu-b1-shell stack-sm">
          <div class="bu-exam-hud">
            <div class="bu-exam-hud-left">
              <span class="bu-exam-qbadge">Câu ${ex.idx + 1}/${ex.questions.length}</span>
              <span class="bu-exam-skill-tag">${ctx.escapeHtml(q.skill)}</span>
              <span class="bu-exam-done-tag">Đã làm ${answeredCount}/${ex.questions.length}</span>
            </div>
            <span class="bu-exam-timer${timerClass}">⏱️ <strong id="bu-exam-timer-val">${mm}:${ss}</strong></span>
          </div>
          <div class="bu-exam-progress" aria-label="Tiến độ bài thi">
            <div class="bu-exam-progress-fill" style="width:${progressPct}%"></div>
          </div>
          <div class="bu-exam-qmap" role="navigation" aria-label="Bản đồ câu hỏi">
            ${ex.questions.map((item, qi) => {
              const isCur = qi === ex.idx;
              const isDone = !!String(ex.answers[item.id] || '').trim();
              return `<button type="button" class="bu-qmap-dot${isCur ? ' is-current' : ''}${isDone ? ' is-answered' : ''}" data-bu-b1-jump="${qi}" title="Câu ${qi + 1}">${qi + 1}</button>`;
            }).join('')}
          </div>
          <div class="bu-target-card is-b1-stage">
            <div class="bu-stage-eyebrow">CÂU ${String(ex.idx + 1).padStart(2, '0')} · ${ctx.escapeHtml(q.skill.toUpperCase())}</div>
            <div class="bu-target-en">${ctx.escapeHtml(q.prompt)}</div>
            ${q.sub ? `<div class="bu-target-vi">${ctx.escapeHtml(q.sub)}</div>` : ''}
          </div>
          ${q.kind === 'mcq' ? `
            <div class="bu-mcq-grid">
              ${q.options.map((opt, oi) => `
                <button type="button" class="bu-mcq-opt${curAns === opt ? ' is-selected' : ''}" data-bu-b1-opt="${oi}">
                  <span class="bu-mcq-key">${optLetters[oi] || (oi + 1)}</span>
                  <span class="bu-mcq-label">${ctx.escapeHtml(opt)}</span>
                  <span class="bu-mcq-check" aria-hidden="true">${curAns === opt ? '✓' : ''}</span>
                </button>`).join('')}
            </div>` : `
            <div class="bu-input-wrap">
              <input type="text" id="bu-b1-text-input" class="bu-text-input is-b1-input" value="${ctx.escapeHtml(curAns)}" placeholder="${q.kind === 'fill' ? 'Nhập từ tiếng Anh rồi bấm Enter...' : 'Viết câu tiếng Anh hoàn chỉnh rồi bấm Enter...'}" autocomplete="off" />
            </div>`}
          <div class="bu-kbd-hint">
            <span><kbd>Enter</kbd> ${ex.idx + 1 < ex.questions.length ? 'Câu tiếp' : 'Nộp bài'}</span>
            <span><kbd>←</kbd> <kbd>→</kbd> Chuyển câu</span>
            ${q.kind === 'mcq' ? '<span><kbd>1–4</kbd> Chọn nhanh đáp án</span>' : ''}
          </div>
          <div class="bu-actions is-b1-footer">
            <button type="button" class="fc-ex-quick-pill" id="bu-b1-prev-btn" ${ex.idx === 0 ? 'disabled' : ''}>← Câu trước</button>
            <div class="bu-actions-right">
              ${ex.idx + 1 < ex.questions.length
                ? '<button type="button" class="btn-3d btn-indigo btn-sm" id="bu-b1-next-btn">Câu tiếp →</button>'
                : '<button type="button" class="btn-3d btn-green btn-sm" id="bu-b1-submit-btn">✓ Nộp bài &amp; Chấm điểm</button>'}
              <button type="button" class="fc-ex-quick-pill" id="bu-b1-submit-early-btn">Nộp sớm</button>
            </div>
          </div>
        </div>
      </section>`;
  }

  return {
    recordVocabExerciseOutcome,
    createVocabExerciseRound,
    clearFcExAutoTimer,
    scheduleFcExAdvanceAfterSpeech,
    updateExerciseInPlace,
    answerVocabExerciseOption,
    submitVocabExerciseFill,
    submitVocabExerciseScramble,
    submitVocabExerciseEssay,
    regradeVocabExerciseEssayWithAi,
    advanceVocabExercise,
    renderVocabExercises,
    renderExercisesTab,
    renderFlashcards,
    formatVocabPosVi,
    triggerLiveAiExamGeneration,
    renderAiExamCatchableText,
    renderLiveAiExamPanel,
    hasSeenOnboardingOnDevice,
    markOnboardingSeenOnDevice,
    maybeShowFirstTimeOnboarding,
    closeOnboardingGuideModal,
    startMiniB1Timer,
    finishMiniB1ExamNow,
    ensureBuPool,
    renderDiffTokensHtml,
    renderBigUpdateModePanel
  };
}
