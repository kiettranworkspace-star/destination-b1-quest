// HiNo English — Vocabulary Management, Idioms, Flashcards, Word Modal & Error Log UI Module (v222)
// Extracted from js/app.js with live context bridge for 0% UI/UX regression.

export function createVocabUi(ctx) {
  function upsertVocabWordWithSenses({ word, senses, sourceUnit = 'Tự thêm', editId = null }) {
    const cleanWord = String(word || '').trim();
    const cleanSenses = (senses || [])
      .map(s => ({
        pos: String(s?.pos || 'phr').trim().toLowerCase(),
        ipa: String(s?.ipa || '').trim(),
        meaning: String(s?.meaning || '').trim(),
        example: String(s?.example || '').trim(),
        exampleVi: String(s?.exampleVi || '').trim(),
        tip: String(s?.tip || '').trim()
      }))
      .filter(s => s.meaning);

    if (!cleanWord || !cleanSenses.length) return null;

    const primary = cleanSenses[0];
    const extras = cleanSenses.slice(1);

    if (editId !== null && editId !== undefined && String(editId).trim() !== '') {
      const numId = Number(editId);
      const customIdx = (ctx.state.customVocab || []).findIndex(v => v.id === numId);
      if (customIdx >= 0) {
        ctx.state.customVocab[customIdx] = {
          ...ctx.state.customVocab[customIdx],
          word: cleanWord,
          pos: primary.pos,
          ipa: primary.ipa,
          meaning: primary.meaning,
          example: primary.example,
          exampleVi: primary.exampleVi,
          tip: primary.tip,
          extraSenses: extras
        };
        return { merged: false, edited: true, item: ctx.state.customVocab[customIdx], senseCount: cleanSenses.length };
      }
      if (!ctx.state.vocabOverrides) ctx.state.vocabOverrides = {};
      ctx.state.vocabOverrides[numId] = {
        word: cleanWord,
        pos: primary.pos,
        ipa: primary.ipa,
        meaning: primary.meaning,
        example: primary.example,
        exampleVi: primary.exampleVi,
        tip: primary.tip,
        extraSenses: extras
      };
      return { merged: false, edited: true, item: { id: numId, word: cleanWord, ...ctx.state.vocabOverrides[numId] }, senseCount: cleanSenses.length };
    }

    const existing = getAllVocab().find(v => v.word.toLowerCase() === cleanWord.toLowerCase());
    if (existing) {
      const allExisting = ctx.getWordAllSenses(existing);
      for (const incoming of cleanSenses) {
        const sameIdx = allExisting.findIndex(
          e => e.pos === incoming.pos && e.meaning.toLowerCase() === incoming.meaning.toLowerCase()
        );
        if (sameIdx >= 0) {
          allExisting[sameIdx] = { ...allExisting[sameIdx], ...incoming };
        } else {
          allExisting.push(incoming);
        }
      }
      const mergedPrimary = allExisting[0];
      const mergedExtras = allExisting.slice(1);
      const updatedItem = {
        ...existing,
        pos: mergedPrimary.pos,
        ipa: mergedPrimary.ipa,
        meaning: mergedPrimary.meaning,
        example: mergedPrimary.example,
        exampleVi: mergedPrimary.exampleVi,
        tip: mergedPrimary.tip,
        extraSenses: mergedExtras
      };
      const customIdx = (ctx.state.customVocab || []).findIndex(v => v.id === existing.id);
      if (customIdx >= 0) {
        ctx.state.customVocab[customIdx] = { ...ctx.state.customVocab[customIdx], ...updatedItem };
      } else {
        if (!ctx.state.vocabOverrides) ctx.state.vocabOverrides = {};
        ctx.state.vocabOverrides[existing.id] = {
          word: updatedItem.word,
          pos: updatedItem.pos,
          ipa: updatedItem.ipa,
          meaning: updatedItem.meaning,
          example: updatedItem.example,
          exampleVi: updatedItem.exampleVi,
          tip: updatedItem.tip,
          extraSenses: updatedItem.extraSenses
        };
      }
      return { merged: true, edited: false, item: updatedItem, senseCount: allExisting.length };
    }

    const maxId = [...ctx.INITIAL_VOCAB, ...(ctx.state.customVocab || [])].reduce((m, v) => Math.max(m, v.id), 65);
    const newId = maxId + 1;
    const newItem = {
      id: newId,
      batch: 0,
      unit: sourceUnit,
      word: cleanWord,
      pos: primary.pos,
      ipa: primary.ipa,
      meaning: primary.meaning,
      example: primary.example,
      exampleVi: primary.exampleVi,
      tip: primary.tip,
      extraSenses: extras,
      isCustom: true
    };
    ctx.state.customVocab.unshift(newItem);
    if (ctx.ui.fcOrderIds && ctx.ui.fcOrderIds.length) ctx.ui.fcOrderIds = [newId, ...ctx.ui.fcOrderIds];
    return { merged: false, edited: false, item: newItem, senseCount: cleanSenses.length };
  }

  function upsertVocabWordOrSense({ word, pos, ipa, meaning, example, exampleVi, tip, sourceUnit = 'Tự thêm' }) {
    const res = upsertVocabWordWithSenses({
      word,
      senses: [{ pos, ipa, meaning, example, exampleVi, tip }],
      sourceUnit
    });
    return { merged: !!res?.merged, item: res?.item, pos: String(pos || 'phr').trim().toLowerCase() };
  }

  function removeExtraSenseFromWord(wordId, senseIdx) {
    const item = getAllVocab().find(v => v.id === wordId);
    if (!item || !Array.isArray(item.extraSenses) || senseIdx < 0 || senseIdx >= item.extraSenses.length) return;
    const nextExtra = item.extraSenses.filter((_, i) => i !== senseIdx);
    const customIdx = (ctx.state.customVocab || []).findIndex(v => v.id === wordId);
    if (customIdx >= 0) {
      ctx.state.customVocab[customIdx] = { ...ctx.state.customVocab[customIdx], extraSenses: nextExtra };
    } else {
      if (!ctx.state.vocabOverrides) ctx.state.vocabOverrides = {};
      ctx.state.vocabOverrides[wordId] = {
        ...(ctx.state.vocabOverrides[wordId] || {}),
        word: item.word,
        pos: item.pos,
        ipa: item.ipa,
        meaning: item.meaning,
        example: item.example,
        exampleVi: item.exampleVi,
        tip: item.tip,
        extraSenses: nextExtra
      };
    }
    ctx.saveState();
    ctx.render();
  }

  function getAllVocab() {
    const deleted = new Set(ctx.state.deletedVocabIds || []);
    const overrides = ctx.state.vocabOverrides || {};
    const active = [...(ctx.state.customVocab || []), ...ctx.INITIAL_VOCAB]
      .filter(item => !deleted.has(item.id))
      .map(item => (overrides[item.id] ? { ...item, ...overrides[item.id] } : { ...item }));
    // Assign continuous displayNo (1..N) from oldest -> newest so deleting words never leaves STT gaps
    const orderedAsc = [...active].sort((a, b) => a.id - b.id);
    const noMap = new Map(orderedAsc.map((it, idx) => [it.id, idx + 1]));
    return active.map(it => ({ ...it, displayNo: noMap.get(it.id) || it.id }));
  }

  function getTipDom(kind) {
    if (kind === 'nw') {
      const isEdit = !!(document.getElementById('nw-edit-id')?.value || '').trim();
      return {
        wordEl: document.getElementById('nw-word'),
        posEl: document.getElementById('nw-pos'),
        posChipsEl: document.getElementById('nw-pos-chips'),
        ipaEl: document.getElementById('nw-ipa'),
        meaningEl: document.getElementById('nw-meaning'),
        exampleEl: document.getElementById('nw-example'),
        exampleViEl: document.getElementById('nw-example-vi'),
        tipEl: document.getElementById('nw-tip'),
        statusEl: document.getElementById('nw-tip-ai-status'),
        submitEl: document.getElementById('add-word-submit-btn'),
        defaultSubmitText: isEdit ? '💾 Lưu thay đổi' : '+ Lưu từ (+10 XP)'
      };
    }
    return {
      wordEl: document.getElementById('cap-word'),
      posEl: document.getElementById('cap-pos'),
      posChipsEl: document.getElementById('cap-pos-chips'),
      ipaEl: document.getElementById('cap-ipa'),
      meaningEl: document.getElementById('cap-meaning'),
      exampleEl: document.getElementById('cap-example'),
      exampleViEl: document.getElementById('cap-example-vi'),
      tipEl: document.getElementById('cap-tip'),
      statusEl: document.getElementById('cap-tip-ai-status'),
      submitEl: document.getElementById('pdf-capture-submit-btn'),
      defaultSubmitText: '+ Lưu vào Kho Từ Vựng (+10 XP)'
    };
  }

  function syncNwPrimaryBadge() {
    const posVal = document.getElementById('nw-pos')?.value || 'v';
    const wordVal = (document.getElementById('nw-word')?.value || '').trim();
    const badge = document.getElementById('nw-primary-badge');
    const chk = document.getElementById('nw-primary-checked');
    const card = document.getElementById('nw-primary-sense-card');
    const total = 1 + ctx.nwExtraSenses.length;
    const isSynMode = ctx.nwExtraSenses.some(s => String(s?.word || '').trim());
    if (badge) {
      const vi = ctx.POS_LABEL_VI[posVal] || posVal;
      if (isSynMode && total > 1) {
        badge.textContent = `Từ 1${wordVal ? ` · ${wordVal}` : ''} · ${vi}`;
      } else {
        badge.textContent = `${total > 1 ? 'Nghĩa 1' : 'Nghĩa chính'} · ${vi}`;
      }
    }
    if (chk) chk.style.display = total > 1 ? '' : 'none';
    if (card && chk) card.classList.toggle('is-unchecked', total > 1 && !chk.checked);
  }

  function renderNwExtraSensePanels() {
    const grid = document.getElementById('nw-senses-grid');
    const box = document.getElementById('add-word-modal-box');
    if (!grid) return;

    // Remove previously rendered extra sense cards (keep #nw-primary-sense-card intact!)
    grid.querySelectorAll('.nw-extra-sense-card').forEach(el => el.remove());

    const total = 1 + ctx.nwExtraSenses.length;
    grid.classList.toggle('cols-2', total === 2);
    grid.classList.toggle('cols-3', total >= 3);
    if (box) {
      box.classList.toggle('is-multi-2', total === 2);
      box.classList.toggle('is-multi-3', total >= 3);
    }
    syncNwPrimaryBadge();

    ctx.nwExtraSenses.forEach((s, idx) => {
      const card = document.createElement('div');
      card.className = `nw-sense-card nw-extra-sense-card ${s.checked === false ? 'is-unchecked' : ''}`;
      card.dataset.nwExtraIdx = String(idx);
      const pos = s.pos || 'n';
      const vi = ctx.POS_LABEL_VI[pos] || pos;
      const synWord = String(s.word || '').trim();
      const isSynCard = !!synWord;
      card.innerHTML = `
        <div class="nw-sense-card-head">
          <label class="nw-sense-check">
            <input type="checkbox" data-nw-extra-check="${idx}" ${s.checked === false ? '' : 'checked'}>
            <span class="badge badge-green">${isSynCard ? `Từ ${idx + 2} · ${ctx.escapeHtml(synWord)} · ${ctx.escapeHtml(vi)}` : `Nghĩa ${idx + 2} · ${ctx.escapeHtml(vi)}`}</span>
          </label>
          <div style="display:flex;align-items:center;gap:5px;">
            <select class="select-field" style="padding:5px 8px;font-size:12px;min-width:124px;" data-nw-extra-field="pos" data-nw-extra-idx="${idx}">
              ${ctx.NW_POS_OPTIONS.map(([val, lbl]) => `<option value="${val}" ${pos === val ? 'selected' : ''}>${lbl}</option>`).join('')}
            </select>
            <button type="button" class="icon-btn" style="width:28px;height:28px;color:var(--rose);" data-nw-remove-extra="${idx}" title="${isSynCard ? 'Bỏ từ đồng nghĩa này' : 'Bỏ nghĩa này'}">✕</button>
          </div>
        </div>
        ${isSynCard ? `
        <div>
          <label style="display:block;font-size:11.5px;font-weight:800;margin-bottom:4px;">Từ / Cụm tiếng Anh đồng nghĩa *</label>
          <div style="display:flex;align-items:center;gap:6px;">
            <input class="input-field en-text" style="flex:1;min-width:0;font-weight:800;" data-nw-extra-field="word" data-nw-extra-idx="${idx}" value="${ctx.escapeHtml(synWord)}" placeholder="Nhập từ tiếng Anh...">
            <button type="button" class="icon-btn" style="width:34px;height:34px;flex-shrink:0;" data-speak="${ctx.escapeHtml(synWord)}" title="Nghe phát âm"><i data-lucide="volume-2" width="16" height="16"></i></button>
          </div>
        </div>` : ''}
        <div>
          <label style="display:block;font-size:11.5px;font-weight:800;margin-bottom:4px;">Phiên âm IPA Anh-Mỹ</label>
          <input class="input-field" style="width:100%;" data-nw-extra-field="ipa" data-nw-extra-idx="${idx}" value="${ctx.escapeHtml(s.ipa || '')}" placeholder="VD: /rɪˈɡrɛt/">
        </div>
        <div>
          <label style="display:block;font-size:11.5px;font-weight:800;margin-bottom:4px;">Nghĩa tiếng Việt *</label>
          <input class="input-field" style="width:100%;" data-nw-extra-field="meaning" data-nw-extra-idx="${idx}" value="${ctx.escapeHtml(s.meaning || '')}" placeholder="Nhập nghĩa tiếng Việt...">
        </div>
        <div>
          <label style="display:block;font-size:11.5px;font-weight:800;margin-bottom:4px;">Câu ví dụ tiếng Anh & Dịch nghĩa</label>
          <textarea class="input-field nw-example-field en-text" rows="2" aria-label="Ví dụ cho nghĩa ${idx + 2}" data-nw-extra-field="example" data-nw-extra-idx="${idx}" placeholder="Câu ví dụ tiếng Anh...">${ctx.escapeHtml(s.example || '')}</textarea>
          <textarea class="input-field nw-example-field" rows="2" aria-label="Bản dịch cho nghĩa ${idx + 2}" data-nw-extra-field="exampleVi" data-nw-extra-idx="${idx}" placeholder="→ Dịch nghĩa câu ví dụ">${ctx.escapeHtml(s.exampleVi || '')}</textarea>
        </div>
        <div>
          <label style="display:block;font-size:11.5px;font-weight:800;margin-bottom:4px;">Mẹo nhớ / Giới từ đi kèm</label>
          <input class="input-field" style="width:100%;" data-nw-extra-field="tip" data-nw-extra-idx="${idx}" value="${ctx.escapeHtml(s.tip || '')}" placeholder="Mẹo nhớ hoặc giới từ đi kèm...">
        </div>
      `;
      grid.appendChild(card);
    });
    if (window.lucide && typeof window.lucide.createIcons === 'function' && grid.querySelector('i[data-lucide]')) {
      window.lucide.createIcons();
    }
  }

  function renderPosChips(kind, posList, selectedPos) {
    const { posChipsEl } = getTipDom(kind);
    if (!posChipsEl) return;
    if (kind === 'nw') {
      // In Add Word modal, multi-POS/multi-meaning words already render as full side-by-side cards!
      posChipsEl.classList.add('hidden');
      posChipsEl.innerHTML = '';
      return;
    }
    if (!Array.isArray(posList) || posList.length === 0) {
      posChipsEl.classList.add('hidden');
      posChipsEl.innerHTML = '';
      return;
    }
    posChipsEl.classList.remove('hidden');
    const title = posList.length > 1
      ? `✨ Từ này có ${posList.length} loại từ — chọn loại bạn muốn lưu:`
      : '✨ AI đề xuất loại từ phù hợp:';
    posChipsEl.innerHTML = `
      <div style="font-size:11.5px;font-weight:900;color:var(--indigo-text);">${title}</div>
      <div class="pos-suggest-row">
        ${posList.map(item => {
          const isActive = item.pos === selectedPos;
          const viLabel = ctx.POS_LABEL_VI[item.pos] || item.pos;
          return `
            <button type="button" class="pos-chip-btn ${isActive ? 'active' : ''}" data-pick-pos="${ctx.escapeHtml(item.pos)}" data-pick-pos-note="${ctx.escapeHtml(item.note || '')}" data-pick-pos-kind="${kind}">
              <span>${ctx.escapeHtml(item.pos)}</span>
              <span style="opacity:0.9;font-weight:700;">· ${ctx.escapeHtml(viLabel)}${item.note ? ` (${ctx.escapeHtml(item.note)})` : ''}</span>
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  function setTipSubmitBusy(kind, busy) {
    const st = ctx.aiTipState[kind];
    const { submitEl, defaultSubmitText } = getTipDom(kind);
    st.loading = busy;
    if (!submitEl) return;
    submitEl.disabled = busy;
    submitEl.textContent = busy ? '⏳ AI đang điền Nghĩa, Loại từ, IPA, Ví dụ & Mẹo...' : defaultSubmitText;
  }

  function flashFilledField(el) {
    if (!el) return;
    el.style.borderColor = 'var(--green)';
    setTimeout(() => { if (el) el.style.borderColor = ''; }, 1400);
  }

  async function runAiTipSuggestion(kind, force = false, targetPos = '') {
    const st = ctx.aiTipState[kind];
    const { wordEl, posEl, ipaEl, meaningEl, exampleEl, exampleViEl, tipEl, statusEl } = getTipDom(kind);
    if (!wordEl || !tipEl) return;
    const word = wordEl.value.trim();
    const meaning = st.manualMeaning ? (meaningEl?.value || '').trim() : '';

    if (word.length < 2) {
      if (statusEl) statusEl.textContent = '';
      renderPosChips(kind, [], '');
      setTipSubmitBusy(kind, false);
      return;
    }
    const allManuallyFilled = st.manualMeaning && st.manualTip && st.manualIpa && st.manualExample;
    if (!force && allManuallyFilled) {
      setTipSubmitBusy(kind, false);
      return;
    }
    if (!force && word.toLowerCase() === st.lastWord.toLowerCase() && tipEl.value.trim()) {
      setTipSubmitBusy(kind, false);
      return;
    }

    const reqSeq = ++st.seq;
    const wordChanged = (st.lastWord || '').trim().toLowerCase() !== word.toLowerCase();
    st.lastWord = word;
    if (wordChanged) {
      // v209: Clear stale fields from previous word immediately so old Vietnamese translations NEVER bleed into the new word!
      if (ipaEl && !st.manualIpa) ipaEl.value = '';
      if (meaningEl && !st.manualMeaning) meaningEl.value = '';
      if (exampleEl && !st.manualExample) exampleEl.value = '';
      if (exampleViEl && !st.manualExampleVi) exampleViEl.value = '';
      if (tipEl && !st.manualTip) tipEl.value = '';
    }
    if (kind === 'nw' && ctx.nwExtraSenses.length) { ctx.nwExtraSenses = []; renderNwExtraSensePanels(); } // bỏ thẻ nghĩa của từ cũ
    if (statusEl) {
      statusEl.textContent = targetPos
        ? `✨ AI đang điền thông tin cho loại từ (${targetPos})...`
        : '✨ AI đang điền Nghĩa, Loại từ, IPA, Ví dụ & Mẹo...';
      statusEl.style.color = 'var(--indigo-text)';
    }
    setTipSubmitBusy(kind, true);

    try {
      const res = await ctx.suggestVocabMemoryTip(word, meaning, targetPos);
      if (reqSeq !== st.seq) return;
      if (Array.isArray(res?.posList) && res.posList.length > 0) {
        const chosenPos = res.posList[0].pos;
        if (posEl) {
          if (![...posEl.options].some(o => o.value === chosenPos)) {
            const opt = document.createElement('option');
            opt.value = chosenPos;
            opt.textContent = chosenPos;
            posEl.appendChild(opt);
          }
          posEl.value = chosenPos;
          flashFilledField(posEl);
        }
        renderPosChips(kind, res.posList, posEl ? posEl.value : chosenPos);
      }
      if (meaningEl && res?.meaning && (force || !st.manualMeaning)) {
        meaningEl.value = res.meaning;
        flashFilledField(meaningEl);
      }
      if (ipaEl && res?.ipa && (force || !st.manualIpa)) {
        ipaEl.value = res.ipa;
        flashFilledField(ipaEl);
      }
      if (exampleEl && res?.example && (force || !st.manualExample)) {
        exampleEl.value = res.example;
        flashFilledField(exampleEl);
      }
      if (exampleViEl && (force || !st.manualExampleVi)) {
        if (res?.exampleVi) {
          exampleViEl.value = res.exampleVi;
          flashFilledField(exampleViEl);
        } else if (wordChanged || force) {
          exampleViEl.value = '';
        }
      }
      if (res?.tip && (force || !st.manualTip)) {
        tipEl.value = res.tip;
        if (!Array.isArray(st.tipHistory)) st.tipHistory = [];
        if (!st.tipHistory.includes(res.tip)) st.tipHistory.push(res.tip);
        flashFilledField(tipEl);
      }
      // For Add Word modal: auto-split multi-POS / multi-meaning words into independent side-by-side panels!
      if (kind === 'nw') {
        const aiSenses = Array.isArray(res?.senses) ? res.senses : [];
        if (aiSenses.length > 1) {
          ctx.nwExtraSenses = aiSenses.slice(1).map(s => ({
            checked: true,
            pos: s.pos || 'n',
            ipa: s.ipa || '',
            meaning: s.meaning || '',
            example: s.example || '',
            exampleVi: s.exampleVi || '',
            tip: s.tip || ''
          }));
        } else {
          ctx.nwExtraSenses = [];
        }
        renderNwExtraSensePanels();
      }
      if (statusEl) {
        const senseCount = res?.senses?.length || 0;
        const posCount = res?.posList?.length || 0;
        const posLabel = posCount === 1 ? ` (${ctx.POS_LABEL_VI[res.posList[0].pos] || res.posList[0].pos})` : '';
        if (res?.source === 'error' || !senseCount) {
          statusEl.innerHTML = `<span class="hino-ai-fallback-inline">⚠️ Đang dùng dự phòng (${ctx.escapeHtml(res?.error || 'chưa gọi được Gemini')}) <button type="button" class="hino-ai-reactivate-btn" data-ai-retry-tip="${ctx.escapeHtml(kind)}">🧠 Gọi lại não AI</button></span>`;
          statusEl.style.color = '#dc2626';
        } else if (res?.source === 'dict' || res?.source === 'offline') {
          statusEl.innerHTML = `<span class="hino-ai-fallback-inline">⚠️ Đang dùng từ điển dự phòng (${senseCount} nghĩa · ${posCount} từ loại${ctx.escapeHtml(posLabel)}) <button type="button" class="hino-ai-reactivate-btn" data-ai-retry-tip="${ctx.escapeHtml(kind)}">🧠 Gọi lại não AI</button></span>`;
          statusEl.style.color = '#b45309';
        } else {
          statusEl.textContent = kind === 'nw' && senseCount
            ? `✨ AI gợi ý ${senseCount} nghĩa · ${posCount} từ loại${posLabel}${senseCount > 1 ? '. Bỏ chọn nghĩa bạn không muốn lưu.' : '.'}`
            : '✨ AI đã điền thông tin.';
          statusEl.style.color = 'var(--green-text)';
        }
      }
    } finally {
      if (reqSeq === st.seq) setTipSubmitBusy(kind, false);
    }
  }

  async function runReverseViToEnSuggestion(kind = 'nw', force = false) {
    const st = ctx.aiTipState[kind];
    const { wordEl, posEl, ipaEl, meaningEl, exampleEl, exampleViEl, tipEl, statusEl } = getTipDom(kind);
    if (!wordEl || !meaningEl || !tipEl) return;
    const viMeaning = meaningEl.value.trim();
    if (viMeaning.length < 2) {
      if (statusEl) statusEl.textContent = '';
      setTipSubmitBusy(kind, false);
      return;
    }
    const normVi = viMeaning.normalize('NFC').toLowerCase();
    if (!force && normVi === (st.lastViMeaning || '').toLowerCase() && wordEl.value.trim()) {
      setTipSubmitBusy(kind, false);
      return;
    }

    const reqSeq = ++st.seq;
    st.reverseMode = true;
    st.lastViMeaning = viMeaning;
    if (kind === 'nw' && ctx.nwExtraSenses.length) {
      ctx.nwExtraSenses = [];
      renderNwExtraSensePanels();
    }
    if (statusEl) {
      statusEl.textContent = '✨ AI đang tìm từ tiếng Anh, đồng nghĩa, IPA & ví dụ...';
      statusEl.style.color = 'var(--indigo-text)';
    }
    setTipSubmitBusy(kind, true);

    try {
      const res = await ctx.suggestEnglishFromVietnamese(viMeaning);
      if (reqSeq !== st.seq) return;
      const words = Array.isArray(res?.words) ? res.words : [];
      if (words.length) {
        const first = words[0];
        wordEl.value = first.word || '';
        st.lastWord = first.word || '';
        flashFilledField(wordEl);
        if (kind === 'nw') renderNwDupSidePanel(first.word || '');
        if (posEl && first.pos) {
          if (![...posEl.options].some(o => o.value === first.pos)) {
            const opt = document.createElement('option');
            opt.value = first.pos;
            opt.textContent = first.pos;
            posEl.appendChild(opt);
          }
          posEl.value = first.pos;
          flashFilledField(posEl);
        }
        if (ipaEl) { ipaEl.value = first.ipa || ''; if (first.ipa) flashFilledField(ipaEl); }
        if (exampleEl) { exampleEl.value = first.example || ''; if (first.example) flashFilledField(exampleEl); }
        if (exampleViEl) { exampleViEl.value = first.exampleVi || ''; if (first.exampleVi) flashFilledField(exampleViEl); }
        if (tipEl) { tipEl.value = first.tip || ''; if (first.tip) flashFilledField(tipEl); }

        if (kind === 'nw') {
          if (words.length > 1) {
            ctx.nwExtraSenses = words.slice(1).map(w => ({
              checked: true,
              word: w.word || '',
              pos: w.pos || 'phr',
              ipa: w.ipa || '',
              meaning: w.meaning || viMeaning,
              example: w.example || '',
              exampleVi: w.exampleVi || '',
              tip: w.tip || ''
            }));
          } else {
            ctx.nwExtraSenses = [];
          }
          renderNwExtraSensePanels();
        }
      }

      if (statusEl) {
        if (res?.source === 'error' || !words.length) {
          statusEl.innerHTML = `<span class="hino-ai-fallback-inline">⚠️ Chưa tìm được từ tiếng Anh (${ctx.escapeHtml(res?.error || 'chưa gọi được Gemini')}) <button type="button" class="hino-ai-reactivate-btn" data-ai-retry-vi2en="${ctx.escapeHtml(kind)}">🧠 Gọi lại não AI</button></span>`;
          statusEl.style.color = '#dc2626';
        } else if (res?.source === 'dict') {
          statusEl.innerHTML = `<span class="hino-ai-fallback-inline">⚠️ Đang dùng dịch dự phòng ("${ctx.escapeHtml(words[0].word)}") <button type="button" class="hino-ai-reactivate-btn" data-ai-retry-vi2en="${ctx.escapeHtml(kind)}">🧠 Gọi lại não AI</button></span>`;
          statusEl.style.color = '#b45309';
        } else {
          const names = words.map(w => `"${w.word}"`).join(', ');
          statusEl.textContent = words.length > 1
            ? `✨ AI gợi ý ${words.length} từ tiếng Anh đồng nghĩa (${names}). Bỏ chọn từ bạn không muốn lưu.`
            : `✨ AI gợi ý từ tiếng Anh: "${words[0].word}" (${ctx.POS_LABEL_VI[words[0].pos] || words[0].pos}).`;
          statusEl.style.color = 'var(--green-text)';
        }
      }
    } finally {
      if (reqSeq === st.seq) setTipSubmitBusy(kind, false);
    }
  }

  function scheduleReverseViToEnSuggestion(kind = 'nw', force = false) {
    const st = ctx.aiTipState[kind];
    if (st.timer) clearTimeout(st.timer);
    const { meaningEl, statusEl } = getTipDom(kind);
    const viMeaning = (meaningEl?.value || '').trim();
    if (viMeaning.length < 2) {
      st.seq++;
      if (statusEl) statusEl.textContent = '';
      setTipSubmitBusy(kind, false);
      return;
    }
    st.timer = setTimeout(() => {
      st.timer = null;
      runReverseViToEnSuggestion(kind, force);
    }, force ? 60 : 650);
  }

  async function runRegenerateTipOnly(kind) {
    const st = ctx.aiTipState[kind];
    const { wordEl, meaningEl, tipEl, statusEl } = getTipDom(kind);
    if (!wordEl || !tipEl) return;
    const word = wordEl.value.trim();
    const meaning = (meaningEl?.value || '').trim();
    if (word.length < 2) {
      ctx.showToast('Nhập từ tiếng Anh trước để AI đề xuất mẹo nhớ nhé!');
      return;
    }

    // If this word hasn't been scanned at all yet, run the full 5-field auto-fill first
    if (word.toLowerCase() !== (st.lastWord || '').toLowerCase() || !tipEl.value.trim()) {
      st.manualMeaning = false;
      st.manualTip = false;
      st.manualIpa = false;
      st.manualExample = false;
      st.tipHistory = [];
      ctx.resetAiModelHealth();
      scheduleAiTipSuggestion(kind, true);
      return;
    }

    if (st.timer) { clearTimeout(st.timer); st.timer = null; }
    const reqSeq = ++st.seq;
    if (!Array.isArray(st.tipHistory)) st.tipHistory = [];
    const curTip = tipEl.value.trim();
    if (curTip && !st.tipHistory.includes(curTip)) st.tipHistory.push(curTip);

    st.manualTip = false;
    if (statusEl) {
      statusEl.textContent = '✨ Đang đổi mẹo nhớ khác...';
      statusEl.style.color = 'var(--indigo-text)';
    }
    setTipSubmitBusy(kind, true);
    try {
      const res = await ctx.suggestAnotherVocabTip(word, meaning, st.tipHistory);
      if (reqSeq !== st.seq) return;
      if (res?.tip) {
        tipEl.value = res.tip;
        if (!st.tipHistory.includes(res.tip)) st.tipHistory.push(res.tip);
        flashFilledField(tipEl);
        if (statusEl) {
          if (res?.source === 'offline' || res?.source === 'error') {
            statusEl.innerHTML = `<span class="hino-ai-fallback-inline">⚠️ Đang dùng mẹo dự phòng (chưa gọi được AI) <button type="button" class="hino-ai-reactivate-btn" data-ai-retry-tip-only="${ctx.escapeHtml(kind)}">🧠 Gọi lại não AI</button></span>`;
            statusEl.style.color = '#b45309';
          } else {
            statusEl.textContent = `✨ Đã đổi mẹo khác (#${st.tipHistory.length})!`;
            statusEl.style.color = 'var(--green-text)';
          }
        }
      }
    } finally {
      if (reqSeq === st.seq) setTipSubmitBusy(kind, false);
    }
  }

  function scheduleAiTipSuggestion(kind, force = false, targetPos = '') {
    const st = ctx.aiTipState[kind];
    if (st.timer) clearTimeout(st.timer);
    const { wordEl, statusEl } = getTipDom(kind);
    const word = (wordEl?.value || '').trim();
    if (word.length < 2) {
      st.seq++;
      if (statusEl) statusEl.textContent = '';
      renderPosChips(kind, [], '');
      setTipSubmitBusy(kind, false);
      return;
    }
    if (!force && st.manualMeaning && st.manualTip && st.manualIpa && st.manualExample) return;

    if (statusEl) {
      statusEl.textContent = targetPos
        ? `✨ Chuẩn bị quét loại từ (${targetPos})...`
        : '✨ Chuẩn bị quét từ mới...';
      statusEl.style.color = 'var(--indigo-text)';
    }
    setTipSubmitBusy(kind, true);
    st.timer = setTimeout(() => {
      st.timer = null;
      runAiTipSuggestion(kind, force, targetPos);
    }, force ? 0 : 520);
  }

  function pickNextGhostSuggestion() {
    const existingWords = new Set(getAllVocab().map(v => v.word.toLowerCase()));
    const freshPool = ctx.B1_B2_GHOST_SUGGESTIONS.filter(g => !existingWords.has(g.word.toLowerCase()) && g.word !== ctx.currentGhostSuggestion?.word);
    const pool = freshPool.length ? freshPool : ctx.B1_B2_GHOST_SUGGESTIONS.filter(g => g.word !== ctx.currentGhostSuggestion?.word);
    ctx.currentGhostSuggestion = pool[Math.floor(Math.random() * pool.length)] || ctx.B1_B2_GHOST_SUGGESTIONS[0];
    return ctx.currentGhostSuggestion;
  }

  function applyGhostPlaceholders(ghost) {
    if (!ghost) return;
    const wordEl = document.getElementById('nw-word');
    const ipaEl = document.getElementById('nw-ipa');
    const meaningEl = document.getElementById('nw-meaning');
    const exampleEl = document.getElementById('nw-example');
    const exampleViEl = document.getElementById('nw-example-vi');
    const tipEl = document.getElementById('nw-tip');
    const ghostLbl = document.getElementById('nw-ghost-word-label');

    if (wordEl) wordEl.placeholder = `VD: ${ghost.word}`;
    if (ipaEl) ipaEl.placeholder = `VD: ${ghost.ipa} (AI tự điền)`;
    if (meaningEl) meaningEl.placeholder = `VD: ${ghost.meaning} (AI tự điền)`;
    if (exampleEl) exampleEl.placeholder = `VD: ${ghost.example}`;
    if (tipEl) tipEl.placeholder = `VD: ${ghost.tip}`;
    if (ghostLbl) ghostLbl.textContent = `${ghost.word} (${ghost.meaning})`;
  }

  function nwLevenshtein(a, b) {
    const s = String(a || '');
    const t = String(b || '');
    if (s === t) return 0;
    if (!s.length) return t.length;
    if (!t.length) return s.length;
    const prev = Array.from({ length: t.length + 1 }, (_, j) => j);
    const curr = new Array(t.length + 1);
    for (let i = 1; i <= s.length; i++) {
      curr[0] = i;
      for (let j = 1; j <= t.length; j++) {
        const cost = s[i - 1] === t[j - 1] ? 0 : 1;
        curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
      }
      for (let j = 0; j <= t.length; j++) prev[j] = curr[j];
    }
    return prev[t.length];
  }

  function findDuplicateVocabMatches(rawWord, excludeId = null) {
    const q = String(rawWord || '').trim().toLowerCase().replace(/\s+/g, ' ');
    if (q.length < 2) return [];
    const exIdStr = excludeId !== null && excludeId !== undefined && String(excludeId).trim() !== '' ? String(excludeId).trim() : '';
    const all = getAllVocab();
    const hits = [];
    for (const item of all) {
      if (!item || !item.word) continue;
      if (exIdStr && String(item.id) === exIdStr) continue;
      const w = String(item.word).trim().toLowerCase().replace(/\s+/g, ' ');
      if (!w) continue;
      if (w === q) {
        hits.push({ item, matchType: 'exact', dist: 0 });
        continue;
      }
      const maxDist = q.length >= 5 ? 2 : (q.length >= 3 ? 1 : 0);
      const dist = nwLevenshtein(q, w);
      const isSub = q.length >= 3 && (w.includes(q) || (w.length >= 3 && q.includes(w)));
      if ((maxDist > 0 && dist <= maxDist) || isSub) {
        hits.push({ item, matchType: 'similar', dist: isSub ? Math.min(dist, 2) : dist });
      }
    }
    hits.sort((a, b) => {
      if (a.matchType !== b.matchType) return a.matchType === 'exact' ? -1 : 1;
      return a.dist - b.dist;
    });
    return hits.slice(0, 5);
  }

  function renderNwDupSidePanel(rawWord) {
    const panel = document.getElementById('nw-dup-side-panel');
    if (!panel) return;
    const editId = document.getElementById('nw-edit-id')?.value || '';
    const q = String(rawWord || '').trim();
    const matches = findDuplicateVocabMatches(q, editId);
    if (!matches.length) {
      panel.classList.add('hidden');
      panel.innerHTML = '';
      return;
    }
    const hasExact = matches.some(m => m.matchType === 'exact');
    panel.classList.remove('hidden');
    panel.classList.toggle('is-exact-dup', hasExact);
    panel.innerHTML = `
      <div class="nw-dup-head">
        <div class="nw-dup-title">${hasExact ? '⚠️ Đã có trong danh sách!' : '🔎 Phát hiện từ gần giống'}</div>
        <div class="nw-dup-sub">Đang khớp ${matches.length} từ với "<strong>${ctx.escapeHtml(q)}</strong>" — rà soát trước khi lưu để tránh trùng lặp.</div>
      </div>
      <div class="nw-dup-list">
        ${matches.map(({ item, matchType }) => {
          const st = ctx.getVocabStatus(item.id);
          const stLabel = st === 'mastered' ? 'Đã thuộc' : st === 'learning' ? 'Đang nhớ' : 'Chưa thuộc';
          const stCls = st === 'mastered' ? 'is-mastered' : st === 'learning' ? 'is-learning' : 'is-new';
          const senses = ctx.getWordAllSenses(item);
          const posText = [...new Set(senses.map(s => s.pos).filter(Boolean))].join(', ') || item.pos || '';
          const meanText = senses.map(s => s.meaning).filter(Boolean).slice(0, 2).join(' · ') || item.meaning || '';
          return `
            <div class="nw-dup-card ${matchType === 'exact' ? 'is-exact' : ''}">
              <div class="nw-dup-card-top">
                <strong class="en-text">${ctx.escapeHtml(item.word)}</strong>
                <span class="nw-dup-tag ${matchType === 'exact' ? 'is-exact' : 'is-sim'}">${matchType === 'exact' ? 'Trùng 100%' : 'Gần giống'}</span>
              </div>
              <div class="nw-dup-meta">
                <span>STT ${ctx.escapeHtml(String(item.displayNo || item.id))}</span>
                ${posText ? `<span>· ${ctx.escapeHtml(posText)}</span>` : ''}
                ${item.ipa ? `<span class="en-text">· ${ctx.escapeHtml(item.ipa)}</span>` : ''}
                <span class="nw-dup-st ${stCls}">${stLabel}</span>
              </div>
              <div class="nw-dup-mean">${ctx.escapeHtml(meanText)}</div>
              <button type="button" class="nw-dup-edit-btn" data-nw-open-existing="${ctx.escapeHtml(String(item.id))}">✏️ Mở sửa từ này</button>
            </div>`;
        }).join('')}
      </div>
    `;
  }

  function openCaptureConfirmModal({ word, pos = 'phr', ipa = '', meaning = '', unitLabel = 'Tự thêm', addPosMode = false }) {
    const modal = document.getElementById('add-word-modal');
    const titleEl = document.getElementById('add-word-title');
    const submitBtn = document.getElementById('add-word-submit-btn');
    const editIdEl = document.getElementById('nw-edit-id');
    const sourceEl = document.getElementById('nw-source-unit');
    const ghostBar = document.getElementById('nw-ghost-bar');
    const wordEl = document.getElementById('nw-word');
    const posEl = document.getElementById('nw-pos');
    const ipaEl = document.getElementById('nw-ipa');
    const meaningEl = document.getElementById('nw-meaning');
    const exampleEl = document.getElementById('nw-example');
    const exampleViEl = document.getElementById('nw-example-vi');
    const tipEl = document.getElementById('nw-tip');
    const statusEl = document.getElementById('nw-tip-ai-status');
    if (!modal) return;

    const existingWord = getAllVocab().find(v => v.word.toLowerCase() === String(word || '').trim().toLowerCase());
    const isAddingPos = addPosMode || !!existingWord;

    if (ctx.aiTipState.nw.timer) clearTimeout(ctx.aiTipState.nw.timer);
    ctx.aiTipState.nw = {
      timer: null,
      seq: ctx.aiTipState.nw.seq + 1,
      manualMeaning: false,
      manualTip: false,
      manualIpa: false,
      manualExample: false,
      manualExampleVi: false,
      lastWord: '',
      tipHistory: [],
      loading: false
    };
    document.getElementById('add-word-form')?.reset();
    if (ghostBar) ghostBar.style.display = 'none';
    if (titleEl) {
      titleEl.textContent = isAddingPos
        ? `➕ Bổ sung loại từ (${pos}) cho "${word}"`
        : `⚡ Xác nhận bắt từ (${pos}) vào Kho Từ Vựng`;
    }
    if (submitBtn) {
      submitBtn.textContent = isAddingPos ? '✓ Bổ sung loại từ (+10 XP)' : '✓ Xác nhận & Lưu từ (+10 XP)';
      submitBtn.disabled = false;
    }
    if (editIdEl) editIdEl.value = '';
    if (sourceEl) sourceEl.value = unitLabel || 'Tự thêm';
    if (wordEl) wordEl.value = word || '';
    if (posEl) {
      if (!Array.from(posEl.options).some(o => o.value === pos)) {
        const opt = document.createElement('option');
        opt.value = pos;
        opt.textContent = pos;
        posEl.appendChild(opt);
      }
      posEl.value = pos;
    }
    if (ipaEl) ipaEl.value = ipa || '';
    if (meaningEl) meaningEl.value = meaning || '';
    if (exampleEl) exampleEl.value = '';
    if (exampleViEl) exampleViEl.value = '';
    if (tipEl) tipEl.value = '';
    if (statusEl) statusEl.textContent = '';
    renderPosChips('nw', [], '');
    ctx.nwExtraSenses = [];
    const pChk = document.getElementById('nw-primary-checked');
    if (pChk) pChk.checked = true;
    renderNwExtraSensePanels();

    modal.classList.remove('hidden');
    renderNwDupSidePanel(word || '');
    scheduleAiTipSuggestion('nw', true, pos);
  }

  function openWordModal(editItem = null, opts = {}) {
    const modal = document.getElementById('add-word-modal');
    const titleEl = document.getElementById('add-word-title');
    const submitBtn = document.getElementById('add-word-submit-btn');
    const editIdEl = document.getElementById('nw-edit-id');
    const wordEl = document.getElementById('nw-word');
    const posEl = document.getElementById('nw-pos');
    const ipaEl = document.getElementById('nw-ipa');
    const meaningEl = document.getElementById('nw-meaning');
    const exampleEl = document.getElementById('nw-example');
    const exampleViEl = document.getElementById('nw-example-vi');
    const tipEl = document.getElementById('nw-tip');
    const statusEl = document.getElementById('nw-tip-ai-status');
    if (!modal) return;
    if (ctx.aiTipState.nw.timer) clearTimeout(ctx.aiTipState.nw.timer);
    ctx.aiTipState.nw = {
      timer: null,
      seq: ctx.aiTipState.nw.seq + 1,
      manualMeaning: !!(editItem && editItem.meaning),
      manualTip: !!(editItem && editItem.tip),
      manualIpa: !!(editItem && editItem.ipa),
      manualExample: !!(editItem && editItem.example),
      manualExampleVi: !!(editItem && editItem.exampleVi),
      lastWord: editItem?.word || '',
      loading: false
    };
    if (statusEl) statusEl.textContent = '';
    renderPosChips('nw', [], '');
    if (submitBtn) submitBtn.disabled = false;

    const ghostBar = document.getElementById('nw-ghost-bar');
    if (editItem) {
      if (ghostBar) ghostBar.style.display = 'none';
      if (titleEl) titleEl.textContent = `✏️ Chỉnh sửa từ STT ${editItem.displayNo || editItem.id}`;
      if (submitBtn) submitBtn.textContent = '✓ Lưu thay đổi';
      if (editIdEl) editIdEl.value = String(editItem.id);
      if (wordEl) wordEl.value = editItem.word || '';
      if (posEl) {
        if (!Array.from(posEl.options).some(o => o.value === editItem.pos)) {
          const opt = document.createElement('option');
          opt.value = editItem.pos || 'phr';
          opt.textContent = editItem.pos || 'phr';
          posEl.appendChild(opt);
        }
        posEl.value = editItem.pos || 'v';
      }
      if (ipaEl) ipaEl.value = editItem.ipa || '';
      if (meaningEl) meaningEl.value = editItem.meaning || '';
      if (exampleEl) exampleEl.value = editItem.example || '';
      if (exampleViEl) exampleViEl.value = editItem.exampleVi || '';
      if (tipEl) tipEl.value = editItem.tip || '';
      ctx.nwExtraSenses = Array.isArray(editItem.extraSenses)
        ? editItem.extraSenses.map(s => ({
            checked: true,
            pos: s.pos || 'n',
            ipa: s.ipa || '',
            meaning: s.meaning || '',
            example: s.example || '',
            exampleVi: s.exampleVi || '',
            tip: s.tip || ''
          }))
        : [];
      if (opts.appendBlankSense && ctx.nwExtraSenses.length < 3) {
        ctx.nwExtraSenses.push({
          checked: true,
          pos: opts.nextPos || 'n',
          ipa: editItem.ipa || '',
          meaning: '',
          example: '',
          exampleVi: '',
          tip: ''
        });
      }
    } else {
      document.getElementById('add-word-form')?.reset();
      if (ghostBar) ghostBar.style.display = 'flex';
      const ghost = pickNextGhostSuggestion();
      applyGhostPlaceholders(ghost);
      if (titleEl) titleEl.textContent = '✨ Thêm từ vựng mới';
      if (submitBtn) submitBtn.textContent = '+ Lưu từ (+10 XP)';
      if (editIdEl) editIdEl.value = '';
      const sourceEl = document.getElementById('nw-source-unit');
      if (sourceEl) sourceEl.value = '';
      ctx.nwExtraSenses = [];
    }
    const pChk2 = document.getElementById('nw-primary-checked');
    if (pChk2) pChk2.checked = true;
    renderNwExtraSensePanels();
    modal.classList.remove('hidden');
    if (opts.appendBlankSense && ctx.nwExtraSenses.length > 0) {
      const newIdx = ctx.nwExtraSenses.length - 1;
      const focusEl = modal.querySelector(`[data-nw-extra-idx="${newIdx}"][data-nw-extra-field="meaning"]`);
      if (focusEl) { focusEl.focus(); return; }
    }
    wordEl?.focus();
  }

  function getFilteredVocab() {
    const all = getAllVocab();
    let list = all.filter(item => {
      const st = ctx.getVocabStatus(item.id);
      if (ctx.ui.fcStatus === 'weak') {
        const mStat = getVocabMasteryStat(item.id);
        if (!((Number(mStat.totalWrong) || 0) > 0 || (Number(mStat.masteredReviewWrongs) || 0) > 0)) return false;
      } else if (ctx.ui.fcStatus !== 'all' && st !== ctx.ui.fcStatus) return false;
      if (ctx.ui.fcSearch.trim()) {
        const q = ctx.ui.fcSearch.trim().toLowerCase();
        if (!`${item.word} ${item.meaning} ${item.tip || ''} ${item.unit || ''}`.toLowerCase().includes(q)) return false;
      }
      return true;
    });
    if (ctx.ui.fcOrderIds && ctx.ui.fcOrderIds.length) {
      const orderMap = new Map(ctx.ui.fcOrderIds.map((id, idx) => [id, idx]));
      list.sort((a, b) => (orderMap.get(a.id) ?? -1) - (orderMap.get(b.id) ?? -1));
    } else if (ctx.ui.fcSort === 'oldest') {
      list.sort((a, b) => a.id - b.id);
    } else if (ctx.ui.fcStatus === 'weak') {
      list.sort((a, b) => {
        const sa = getVocabMasteryStat(a.id), sb = getVocabMasteryStat(b.id);
        const wa = (Number(sa.totalWrong) || 0) + (Number(sa.masteredReviewWrongs) || 0) * 2;
        const wb = (Number(sb.totalWrong) || 0) + (Number(sb.masteredReviewWrongs) || 0) * 2;
        return wb - wa || b.id - a.id;
      });
    } else {
      list.sort((a, b) => b.id - a.id);
    }
    return list;
  }

  function statusBadgeHtml(st) {
    if (st === 'mastered') return '<span class="badge badge-green">✓ Đã thuộc</span>';
    if (st === 'learning') return '<span class="badge badge-amber">◐ Đang nhớ</span>';
    return '<span class="badge badge-slate">○ Chưa thuộc</span>';
  }

  function getFlashcardDeck() {
    return ctx.expandVocabToSenseItems(getFilteredVocab());
  }

  function persistAutoExampleViToCustomVocab(card, viText) {
    const cleanVi = String(viText || '').trim();
    if (!card || !cleanVi || card.isIdiomCard) return;
    const pid = card.parentId ?? card.id;
    if (pid === undefined || pid === null) return;
    const list = Array.isArray(ctx.state.customVocab) ? ctx.state.customVocab : [];
    const item = list.find(v => v && String(v.id) === String(pid));
    if (!item) return;
    let changed = false;
    const senseIdx = Number.isInteger(card.senseIdx) ? card.senseIdx : 0;
    if (Array.isArray(item.senses) && item.senses[senseIdx]) {
      if (!String(item.senses[senseIdx].exampleVi || '').trim()) {
        item.senses[senseIdx].exampleVi = cleanVi;
        changed = true;
      }
      if (senseIdx === 0 && !String(item.exampleVi || '').trim()) {
        item.exampleVi = cleanVi;
        changed = true;
      }
    } else if (!String(item.exampleVi || '').trim()) {
      item.exampleVi = cleanVi;
      changed = true;
    }
    if (changed) {
      try { ctx.saveState(); } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
    }
  }

  function hydrateScrambleQuestionVi(q, idx = 0) {
    if (!q || (q.type !== 'scramble' && q.type !== 'essay') || !q.viPending || !q.targetSentence) return;
    ctx.translateEnglishSentenceToVi(q.targetSentence).then((vi) => {
      const cleanVi = String(vi || '').trim();
      if (cleanVi) {
        q.targetVi = cleanVi;
        q.viPending = false;
        q.viFailed = false;
        if (q.card && !String(q.card.exampleVi || '').trim()) {
          q.card.exampleVi = cleanVi;
        }
        persistAutoExampleViToCustomVocab(q.card, cleanVi);
      } else {
        q.viPending = false;
        q.viFailed = true;
        // Only swap to a guaranteed EN+VI fallback sentence if user hasn't started picking chips yet
        if (!q.answered && (!q.pickedTokenIds || !q.pickedTokenIds.length)) {
          const fb = ctx.SCRAMBLE_FALLBACK_SENTENCES[idx % ctx.SCRAMBLE_FALLBACK_SENTENCES.length];
          const fbWords = fb.en.split(/\s+/).filter(Boolean);
          q.targetSentence = fb.en;
          q.targetVi = fb.vi;
          q.poolTokens = shuffleArr(fbWords.map((w, i) => ({ id: i, text: w })));
          q.isFallbackSentence = true;
        }
      }
      const round = ctx.ui.fcExerciseRound;
      if (round && !round.finished && round.questions[round.index] === q) {
        ctx.updateExerciseInPlace();
      }
    }).catch(() => {
      q.viPending = false;
      q.viFailed = true;
    });
  }

  function buildScrambleQuestion(card, idx) {
    let rawEn = String(card?.example || '').trim().replace(/^["']|["']$/g, '');
    let rawExVi = String(card?.exampleVi || '').trim();
    let words = rawEn.split(/\s+/).filter(Boolean);
    let isFallbackSentence = false;
    let viPending = false;

    if (words.length < 4 || words.length > 13) {
      const fb = ctx.SCRAMBLE_FALLBACK_SENTENCES[idx % ctx.SCRAMBLE_FALLBACK_SENTENCES.length];
      rawEn = fb.en;
      rawExVi = fb.vi;
      words = rawEn.split(/\s+/).filter(Boolean);
      isFallbackSentence = true;
    } else if (!rawExVi) {
      // Never substitute single-word card.meaning as the full sentence prompt!
      // Auto-translate the actual English example sentence in the background immediately.
      viPending = true;
    }

    const poolTokens = shuffleArr(words.map((w, i) => ({ id: i, text: w })));
    const q = {
      type: 'scramble',
      card: card || { id: `sc-${idx}`, displayNo: idx + 1, word: rawEn, meaning: rawExVi, example: rawEn, exampleVi: rawExVi, tip: 'Chú ý trật tự Chủ ngữ → Động từ → Tân ngữ → Trạng ngữ.' },
      targetSentence: rawEn,
      targetVi: rawExVi,
      viPending,
      viFailed: false,
      isFallbackSentence,
      poolTokens,
      pickedTokenIds: [],
      answered: false,
      correct: false
    };
    if (viPending) hydrateScrambleQuestionVi(q, idx);
    return q;
  }

  function buildEssayQuestion(card, idx) {
    let rawEn = String(card?.example || '').trim().replace(/^["']|["']$/g, '');
    let rawExVi = String(card?.exampleVi || '').trim();
    let words = rawEn.split(/\s+/).filter(Boolean);
    let isFallbackSentence = false;
    let viPending = false;

    if (words.length < 4 || words.length > 14) {
      const fb = ctx.SCRAMBLE_FALLBACK_SENTENCES[idx % ctx.SCRAMBLE_FALLBACK_SENTENCES.length];
      rawEn = fb.en;
      rawExVi = fb.vi;
      words = rawEn.split(/\s+/).filter(Boolean);
      isFallbackSentence = true;
    } else if (!rawExVi) {
      viPending = true;
    }

    const firstWord = words[0] || '';
    const lightHint = `Khoảng ${words.length} từ · Bắt đầu bằng "${firstWord.slice(0, 1).toUpperCase()}..."` + (card?.word && !isFallbackSentence ? ` · Có thể dùng nghĩa của từ "${card.word}"` : '');

    const q = {
      type: 'essay',
      card: card || { id: `es-${idx}`, displayNo: idx + 1, word: rawEn, meaning: rawExVi, example: rawEn, exampleVi: rawExVi, tip: 'Diễn đạt tự nhiên, chấp nhận viết tắt và từ đồng nghĩa đúng nghĩa.' },
      targetSentence: rawEn,
      targetVi: rawExVi,
      lightHint,
      hintShown: false,
      userInput: '',
      grading: false,
      answered: false,
      correct: false,
      acceptedNoteVi: '',
      gradeReasonVi: '',
      betterVersion: '',
      viPending,
      viFailed: false,
      isFallbackSentence
    };
    if (viPending) hydrateScrambleQuestionVi(q, idx);
    return q;
  }

  function makeExamQuestion(ex, i) {
    const correctText = ex.options[ex.answer];
    const opts = shuffleArr(ex.options.map((text, idx) => ({
      id: `exam-${i}-${idx}`,
      isCorrect: text === correctText,
      word: text,
      meaning: text,
      label: text
    })));
    return {
      type: 'exam',
      examItem: ex,
      card: {
        id: `exam-${i}`,
        displayNo: i + 1,
        word: ex.prompt.replace(/_{3,}/g, correctText),
        meaning: ex.vi,
        example: ex.prompt.replace(/_{3,}/g, correctText),
        exampleVi: ex.vi,
        tip: ex.tip
      },
      options: opts,
      selectedIdx: -1,
      answered: false,
      correct: false
    };
  }

  function makeErrorQuestion(er, i) {
    const correctText = er.options[er.answer];
    const opts = shuffleArr(er.options.map((text, idx) => ({
      id: `err-${i}-${idx}`,
      isCorrect: text === correctText,
      word: text,
      meaning: text,
      label: text
    })));
    return {
      type: 'error',
      errorItem: er,
      card: {
        id: `err-${i}`,
        displayNo: i + 1,
        word: er.correctSentence,
        meaning: er.vi,
        example: er.correctSentence,
        exampleVi: er.vi,
        tip: er.tip
      },
      options: opts,
      selectedIdx: -1,
      answered: false,
      correct: false
    };
  }

  function normalizeExText(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[’'`]/g, "'")
      .replace(/[^a-z0-9'\s-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function buildClozeSentence(card) {
    const ex = String(card.example || '').trim();
    const word = String(card.word || '').trim();
    if (!ex || !word) return null;
    const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`\\b${escaped}\\b`, 'i');
    if (re.test(ex)) {
      return {
        masked: ex.replace(re, ctx.CLOZE_BLANK_TOKEN),
        answer: ex.match(re)[0]
      };
    }
    // Try first significant word stem if phrase/verb inflection
    const baseWord = word.split(/\s+/)[0];
    if (baseWord.length >= 4 && !/\s/.test(word)) {
      const stemRe = new RegExp(`\\b${baseWord.slice(0, Math.max(4, baseWord.length - 1)).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[a-z]*\\b`, 'i');
      if (stemRe.test(ex)) {
        return {
          masked: ex.replace(stemRe, ctx.CLOZE_BLANK_TOKEN),
          answer: ex.match(stemRe)[0]
        };
      }
    }
    return null;
  }

  function renderClozeBlankSlots(expectedAnswer, userInput = '', answered = false, isCorrect = false) {
    const target = String(expectedAnswer || '').trim();
    if (!target) return '';
    const words = target.split(/\s+/).filter(Boolean);
    const rawTyped = String(userInput || '').replace(/^\s+/, '');
    const typedWords = rawTyped ? rawTyped.split(/\s+/) : [];
    const hasTrailingSpace = /\s$/.test(rawTyped) && rawTyped.trim().length > 0;
    const activeWordIdx = hasTrailingSpace ? typedWords.length : Math.max(0, typedWords.length - 1);

    const wordHtml = words.map((word, wi) => {
      // Pure separator token such as "/" in "wait for / wait to"
      if (/^[^a-zA-Z0-9]+$/.test(word)) {
        return `<span class="fc-cloze-sep">${ctx.escapeHtml(word)}</span>`;
      }
      const typedForWord = typedWords[wi] || '';
      const typedAlnum = typedForWord.replace(/[^a-zA-Z0-9]/g, '');
      let slotIdx = 0;
      const charsHtml = [...word].map(ch => {
        if (/[a-zA-Z0-9]/.test(ch)) {
          const myIdx = slotIdx++;
          if (answered) {
            return `<span class="fc-cloze-char is-filled">${ctx.escapeHtml(ch)}</span>`;
          }
          const typedCh = typedAlnum[myIdx] || '';
          const isCurrentCursor = !answered && wi === activeWordIdx && myIdx === typedAlnum.length;
          const cls = `fc-cloze-char${typedCh ? ' is-filled' : ''}${isCurrentCursor ? ' is-active' : ''}`;
          return `<span class="${cls}">${typedCh ? ctx.escapeHtml(typedCh) : '&nbsp;'}</span>`;
        }
        return `<span class="fc-cloze-punct">${ctx.escapeHtml(ch)}</span>`;
      }).join('');
      return `<span class="fc-cloze-word">${charsHtml}</span>`;
    }).join('');

    const stateCls = answered ? (isCorrect ? ' is-ok' : ' is-bad') : '';
    return `<span id="fc-ex-cloze-slots" class="fc-cloze-blank-wrap${stateCls}" aria-label="${words.length} từ">${wordHtml}</span>`;
  }

  function formatClozeLengthMeta(expectedAnswer) {
    const target = String(expectedAnswer || '').trim();
    if (!target) return '';
    const words = target.split(/\s+/).filter(w => /[a-zA-Z0-9]/.test(w));
    const letters = (target.match(/[a-zA-Z0-9]/g) || []).length;
    if (!letters) return '';
    return words.length > 1 ? `${words.length} từ · ${letters} ký tự` : `${letters} ký tự`;
  }

  function renderClozeSentenceHtml(q) {
    const masked = String(q.maskedSentence || '');
    const slotsHtml = renderClozeBlankSlots(q.expectedAnswer, q.userInput, q.answered, q.correct);
    if (masked.includes(ctx.CLOZE_BLANK_TOKEN)) {
      const parts = masked.split(ctx.CLOZE_BLANK_TOKEN);
      return parts.map(p => ctx.escapeHtml(p)).join(slotsHtml);
    }
    return ctx.escapeHtml(masked);
  }

  function renderExamPromptHtml(q) {
    const prompt = String(q.examItem?.prompt || '');
    if (!/_{3,}/.test(prompt)) return ctx.escapeHtml(prompt);
    const ansText = q.answered ? String(q.examItem?.options?.[q.examItem.answer] || '') : '';
    const stateCls = q.answered ? (q.correct ? ' is-ok' : ' is-bad') : '';
    const blankHtml = `<span class="fc-exam-blank${stateCls}" aria-label="chỗ trống">${ansText ? ctx.escapeHtml(ansText) : '&nbsp;'}</span>`;
    return prompt.split(/_{3,}/).map(part => ctx.escapeHtml(part)).join(blankHtml);
  }

  function getVocabMasteryStat(wordId) {
    if (!ctx.state.vocabMasteryStats || typeof ctx.state.vocabMasteryStats !== 'object') {
      ctx.state.vocabMasteryStats = {};
    }
    const key = String(wordId);
    const raw = ctx.state.vocabMasteryStats[key];
    const isMasteredStatus = ctx.state.vocabStatus?.[key] === 'mastered';
    return {
      correctStreak: Math.max(0, Number(raw?.correctStreak) || 0),
      totalCorrect: Math.max(0, Number(raw?.totalCorrect) || 0),
      totalWrong: Math.max(0, Number(raw?.totalWrong) || 0),
      lastCorrectAt: String(raw?.lastCorrectAt || ''),
      masteredAt: String(raw?.masteredAt || ''),
      masteredReviewWrongs: Math.max(0, Number(raw?.masteredReviewWrongs) || 0),
      exerciseMastered: typeof raw?.exerciseMastered === 'boolean'
        ? raw.exerciseMastered
        : (isMasteredStatus && !raw?.drillMastered),
      drillStreak: Math.max(0, Number(raw?.drillStreak) || 0),
      drillMastered: Boolean(raw?.drillMastered),
      drillMasteredAt: String(raw?.drillMasteredAt || ''),
      lastDrillAt: String(raw?.lastDrillAt || ''),
      updatedAt: String(raw?.updatedAt || '')
    };
  }

  function dedupeMasteredVocab() {
    if (!ctx.state.vocabStatus || typeof ctx.state.vocabStatus !== 'object') return 0;
    const all = ctx.getAllVocab();
    const seen = new Map();
    let mergedCount = 0;
    for (const item of all) {
      const pid = String(item.parentId ?? item.id ?? '');
      if (!pid || ctx.state.vocabStatus[pid] !== 'mastered') continue;
      const normWord = ctx.normalizeExText(item.word || '');
      const normPos = ctx.normalizeExText(item.pos || '');
      const sig = normWord ? (normWord + '|' + normPos) : pid;
      if (!seen.has(sig)) {
        seen.set(sig, pid);
        continue;
      }
      const primaryPid = seen.get(sig);
      if (primaryPid === pid) continue;
      // Merge duplicate mastered records into one to optimize memory
      const pStat = getVocabMasteryStat(primaryPid);
      const dStat = getVocabMasteryStat(pid);
      setVocabMasteryStat(primaryPid, {
        correctStreak: Math.max(pStat.correctStreak, dStat.correctStreak),
        totalCorrect: Math.max(pStat.totalCorrect, dStat.totalCorrect),
        totalWrong: Math.max(pStat.totalWrong, dStat.totalWrong),
        exerciseMastered: Boolean(pStat.exerciseMastered || dStat.exerciseMastered),
        drillStreak: Math.max(pStat.drillStreak, dStat.drillStreak),
        drillMastered: Boolean(pStat.drillMastered || dStat.drillMastered),
        masteredAt: pStat.masteredAt || dStat.masteredAt,
        drillMasteredAt: pStat.drillMasteredAt || dStat.drillMasteredAt
      });
      delete ctx.state.vocabStatus[pid];
      if (ctx.state.vocabMasteryStats) delete ctx.state.vocabMasteryStats[pid];
      mergedCount++;
    }
    return mergedCount;
  }

  function resetWordBothSidesOnWrong(wordId, wordLabel = '') {
    const key = String(wordId);
    const stat = getVocabMasteryStat(key);
    const wasMasteredOrProgressed = ctx.state.vocabStatus?.[key] === 'mastered'
      || stat.drillStreak > 0
      || stat.correctStreak > 0
      || stat.drillMastered
      || stat.exerciseMastered;
    ctx.state.vocabStatus[key] = 'new';
    setVocabMasteryStat(key, {
      correctStreak: 0,
      exerciseMastered: false,
      drillStreak: 0,
      drillMastered: false,
      drillMasteredAt: '',
      masteredAt: '',
      masteredReviewWrongs: 0,
      totalWrong: (Number(stat.totalWrong) || 0) + 1
    });
    if (wasMasteredOrProgressed && wordLabel) {
      ctx.showToast(`🔁 "${wordLabel}" trả lời sai → Đưa về lại cả 2 bên (Bài tập 0/5 & Ôn thuộc từ 0/10) để bắt đầu lại từ đầu!`);
    }
    ctx.saveState();
  }

  function setVocabMasteryStat(wordId, patch) {
    if (!ctx.state.vocabMasteryStats || typeof ctx.state.vocabMasteryStats !== 'object') {
      ctx.state.vocabMasteryStats = {};
    }
    const key = String(wordId);
    const cur = getVocabMasteryStat(key);
    ctx.state.vocabMasteryStats[key] = { ...cur, ...patch, updatedAt: new Date().toISOString() };
    return ctx.state.vocabMasteryStats[key];
  }

  function markWordManuallyMastered(wordId) {
    const now = new Date().toISOString();
    setVocabMasteryStat(wordId, {
      masteredAt: now,
      masteredReviewWrongs: 0
    });
  }

  function getAdaptiveVocabWeight(wordId) {
    const st = getVocabMasteryStat(wordId);
    // Frequency decays steadily as consecutive correct answers increase (0 -> 4)
    const decayTable = [1.0, 0.72, 0.48, 0.28, 0.14];
    let w = st.correctStreak < decayTable.length ? decayTable[st.correctStreak] : 0.06;
    // Gentle spaced-repetition time boost if last correct was > 24h ago
    const lastTs = Date.parse(st.lastCorrectAt || 0) || 0;
    if (lastTs > 0 && Date.now() - lastTs > 86400000) {
      w = Math.min(1.0, w * 1.35);
    }
    return w;
  }

  function pickWeightedUniqueVocab(items, count, weightFn) {
    const pool = [...items];
    const picked = [];
    while (pool.length && picked.length < count) {
      let totalW = 0;
      const weights = pool.map(it => {
        const w = Math.max(0.02, Number(weightFn(it)) || 0.5);
        totalW += w;
        return w;
      });
      let r = Math.random() * totalW;
      let chosenIdx = pool.length - 1;
      for (let i = 0; i < pool.length; i++) {
        r -= weights[i];
        if (r <= 0) { chosenIdx = i; break; }
      }
      picked.push(pool.splice(chosenIdx, 1)[0]);
    }
    return picked;
  }

  function renderFlashcardInnerHtml(card) {
    const st = ctx.getVocabStatus(card.parentId ?? card.id);
    const srsMeta = st === 'mastered'
      ? { ratio: '3/3', pct: 100, label: 'Thuộc', cls: 'is-mastered' }
      : st === 'learning'
        ? { ratio: '2/3', pct: 66, label: 'Đang nhớ', cls: 'is-learning' }
        : { ratio: '0/3', pct: 14, label: 'Mới học', cls: 'is-new' };
    const posFull = ctx.formatVocabPosVi(card.pos);
    const unitLabel = card.unit ? ctx.escapeHtml(card.unit) : 'Destination B1';
    const senseTag = card.isMultiSense ? ` · Nghĩa ${card.senseIdx + 1}/${card.senseCount}` : '';
    return `
      <div class="flashcard-inner ${ctx.ui.fcFlipped ? 'flipped' : ''}">
        <div class="flashcard-face flashcard-front is-v189-front">
          <div class="fc-v189-top">
            <div class="fc-v189-pills">
              <span class="fc-v189-badge">STT ${card.displayNo || card.parentId} · ${unitLabel}${senseTag}</span>
            </div>
            <div class="fc-srs-ring-wrap ${srsMeta.cls}" title="Mức ghi nhớ SRS: ${srsMeta.label}">
              <div class="fc-srs-ring" style="--srs-pct:${srsMeta.pct}%;">
                <span>${srsMeta.ratio}</span>
              </div>
              <small>${srsMeta.label}</small>
            </div>
          </div>

          <div class="fc-v189-front-body">
            <div class="fc-word fc-v189-word en-text">${ctx.escapeHtml(card.word)}</div>
            <div class="fc-v189-meta-row">
              ${card.ipa ? `<span class="fc-ipa fc-v189-ipa">${ctx.escapeHtml(card.ipa)}</span>` : ''}
              <span class="fc-v189-pos-pill">${ctx.escapeHtml(posFull)}</span>
            </div>
          </div>

          <div class="fc-v189-bottom-bar">
            <div class="fc-v189-audio-group">
              <button type="button" class="btn-3d btn-sky fc-v189-audio-btn" data-speak="${ctx.escapeHtml(card.word)}" data-speak-ipa="${ctx.escapeHtml(card.ipa || '')}" data-speak-pos="${ctx.escapeHtml(card.pos || '')}">🔊 Giọng AI chuẩn</button>
              <button type="button" class="fc-v189-slow-btn" data-speak="${ctx.escapeHtml(card.word)}" data-speak-rate="0.75" data-speak-ipa="${ctx.escapeHtml(card.ipa || '')}" data-speak-pos="${ctx.escapeHtml(card.pos || '')}" title="Nghe chậm 0.75x">🐢 0.75x</button>
            </div>
            <span class="fc-v189-flip-hint">⇅ Chạm để lật dọc</span>
          </div>
        </div>

        <div class="flashcard-face flashcard-back is-v189-back">
          <div class="fc-v189-top">
            <span class="fc-v189-back-pill">💡 Nghĩa &amp; Ví dụ</span>
            <div style="display:flex;align-items:center;gap:10px;">
              <button type="button" class="fc-v189-back-audio" data-speak="${ctx.escapeHtml(card.example || card.word)}">🔊 Nghe ví dụ</button>
              <span class="fc-v189-flip-hint is-light">⇅ Lật lại</span>
            </div>
          </div>

          <div class="fc-v189-back-body">
            <div class="fc-v189-back-word-row">
              <span class="fc-v189-back-word en-text">${ctx.escapeHtml(card.word)}</span>
              <span class="fc-v189-back-pos">${ctx.escapeHtml(card.pos || '')}</span>
            </div>
            <div class="fc-v189-back-meaning">${ctx.escapeHtml(card.meaning)}</div>
            ${card.example ? `
              <div class="fc-v189-example-box">
                <div class="fc-v189-ex-en en-text">"${ctx.escapeHtml(card.example)}"</div>
                ${card.exampleVi ? `<div class="fc-v189-ex-vi">→ ${ctx.escapeHtml(card.exampleVi)}</div>` : ''}
              </div>
            ` : ''}
            ${card.tip ? `<div class="fc-v189-tip-line">✨ Mẹo nhớ: ${ctx.escapeHtml(card.tip)}</div>` : ''}
          </div>
        </div>
      </div>
    `;
  }

  function updateFlashcardInPlace(direction = 'next') {
    ctx.lastSpeechContextKey = ctx.speechContextKey();
    const list = getFlashcardDeck();
    if (!list.length) { ctx.render(); return; }
    if (ctx.ui.fcIndex >= list.length) ctx.ui.fcIndex = 0;
    const card = list[ctx.ui.fcIndex];
    const zone = document.getElementById('flashcard-flip-zone');
    if (!zone) { ctx.render(); return; }

    const pct = Math.round(((ctx.ui.fcIndex + 1) / list.length) * 100);
    const counterEl = document.getElementById('fc-counter-label');
    if (counterEl) {
      counterEl.innerHTML = `Thẻ <strong>${ctx.ui.fcIndex + 1} / ${list.length}</strong> · ${ctx.escapeHtml(card.unit || 'Tự thêm')}`;
      counterEl.title = card.unit || 'Tự thêm';
    }
    const progEl = document.getElementById('fc-progress-fill');
    if (progEl) progEl.style.width = `${pct}%`;

    zone.innerHTML = renderFlashcardInnerHtml(card);
    zone.classList.remove('fc-slide-next', 'fc-slide-prev');
    void zone.offsetWidth;
    zone.classList.add(direction === 'prev' ? 'fc-slide-prev' : 'fc-slide-next');

    const realWordId = String(card.parentId ?? card.id);
    document.querySelectorAll('[data-srs-rate]').forEach(btn => { btn.dataset.cardId = realWordId; });
    const editBtn = document.getElementById('fc-edit-current-btn');
    if (editBtn) editBtn.dataset.editWord = realWordId;
    const delBtn = document.getElementById('fc-delete-current-btn');
    if (delBtn) delBtn.dataset.deleteWord = realWordId;
    const prevBtn = document.getElementById('fc-prev-btn');
    if (prevBtn) prevBtn.disabled = ctx.ui.fcIndex <= 0;

    ctx.updateHeaderStats();
    ctx.refreshIcons();
  }

  function renderFlashcardStage(card, total, pct) {
    if (!card) {
      return `<div class="card" style="text-align:center;padding:44px 20px;"><h3 style="margin:0 0 12px;">Không có thẻ nào khớp bộ lọc!</h3><button type="button" id="fc-reset-filter-btn" class="btn-3d btn-indigo btn-sm">Xem tất cả từ</button></div>`;
    }
    const realWordId = card.parentId ?? card.id;
    return `
      <div class="flashcard-stage is-v189-stage stack-md">
        <div class="fc-stage-topbar">
          <span id="fc-counter-label" class="fc-stage-counter" title="${ctx.escapeHtml(card.unit || 'Tự thêm')}">Thẻ <strong>${ctx.ui.fcIndex + 1} / ${total}</strong> · ${ctx.escapeHtml(card.unit || 'Tự thêm')}</span>
          <span class="fc-stage-shortcuts">Space / ↓: lật · ↑: nghe từ / ví dụ · ←/→: chuyển thẻ · 1/2/3: đánh giá</span>
        </div>
        <div class="progress-track" style="height:8px;background:rgba(255,255,255,0.65);"><div id="fc-progress-fill" class="progress-fill" style="width:${pct}%"></div></div>
        <div class="fc-deck-carousel">
          <button type="button" id="fc-prev-btn" class="fc-side-arrow is-prev" aria-label="Thẻ trước" title="Thẻ trước (←)" ${ctx.ui.fcIndex <= 0 ? 'disabled' : ''}>‹</button>
          <div class="perspective-scene fc-stacked-deck" id="flashcard-flip-zone">
            ${renderFlashcardInnerHtml(card)}
          </div>
          <button type="button" id="fc-next-btn" class="fc-side-arrow is-next" aria-label="Thẻ sau" title="Thẻ sau (→)">›</button>
        </div>
        <div class="srs-grid is-v189-3d">
          <button type="button" class="fc-srs-btn is-forgot" data-srs-rate="new" data-card-id="${realWordId}">
            <strong>😟 Quên</strong>
            <small>1 · Ôn lại ngay</small>
          </button>
          <button type="button" class="fc-srs-btn is-hard" data-srs-rate="learning" data-card-id="${realWordId}">
            <strong>😐 Hơi nhớ</strong>
            <small>2 · +5 XP · Ôn sớm</small>
          </button>
          <button type="button" class="fc-srs-btn is-good" data-srs-rate="mastered" data-card-id="${realWordId}">
            <strong>✅ Thuộc lòng</strong>
            <small>3 · +10 XP · Đã thuộc</small>
          </button>
        </div>
        <div class="fc-v189-tools-row">
          <button type="button" id="fc-edit-current-btn" class="btn-3d btn-white btn-sm" data-edit-word="${realWordId}">✏️ Sửa từ</button>
          <button type="button" id="fc-delete-current-btn" class="btn-3d btn-white btn-sm" style="color:var(--rose-text);" data-delete-word="${realWordId}" title="Đã thuộc và không muốn ôn lại từ này nữa">🗑️ Xóa khỏi ôn</button>
        </div>
      </div>
    `;
  }

  function renderVocabTable(list) {
    return `
      <div class="stack-md">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <input id="fc-search-input" class="input-field" style="flex:1;min-width:220px;" placeholder="🔎 Tìm từ tiếng Anh, nghĩa tiếng Việt..." value="${ctx.escapeHtml(ctx.ui.fcSearch)}">
          <span class="badge badge-indigo">Hiển thị ${list.length} từ (${ctx.expandVocabToSenseItems(list).length} nghĩa)</span>
        </div>
        <div class="table-wrap">
          <table class="vocab-table">
            <thead><tr><th style="width:62px;">STT</th><th style="min-width:185px;">Từ vựng</th><th>Nghĩa, Ví dụ & Mẹo nhớ</th><th style="width:195px;">Trạng thái & Sửa / Xóa</th></tr></thead>
            <tbody>
              ${list.map(item => {
                const st = ctx.getVocabStatus(item.id);
                const allSenses = ctx.getWordAllSenses(item);
                const isMulti = allSenses.length > 1;
                const posSummary = ctx.formatWordPosSummary(item);
                return `
                  <tr>
                    <td style="font-weight:900;color:var(--text-muted);">${item.displayNo || item.id}</td>
                    <td>
                      <div style="display:flex;align-items:center;gap:6px;">
                        <button type="button" class="icon-btn" style="width:30px;height:30px;" data-speak="${ctx.escapeHtml(item.word)}" data-speak-ipa="${ctx.escapeHtml(item.ipa || '')}" data-speak-pos="${ctx.escapeHtml(posSummary || item.pos || '')}"><i data-lucide="volume-2" width="14" height="14"></i></button>
                        <div>
                          <div style="font-weight:900;">${ctx.escapeHtml(item.word)} <span style="font-size:12px;color:var(--indigo-text);">(${ctx.escapeHtml(posSummary)})</span></div>
                          <div style="font-size:11.5px;color:var(--text-muted);">${ctx.escapeHtml(item.ipa || '')} · ${ctx.escapeHtml(item.unit || 'Tự thêm')}${isMulti ? ` · ${allSenses.length} nghĩa` : ''}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      ${isMulti ? `
                        <div class="vocab-senses-stack">
                          ${allSenses.map((s, sIdx) => `
                            <div class="vocab-sense-block">
                              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                                <div style="font-weight:800;">
                                  <span class="vocab-pos-pill">${ctx.escapeHtml(s.pos)}</span>
                                  ${s.ipa ? `<span style="font-family:monospace;font-size:11.5px;color:var(--text-muted);margin-right:6px;">${ctx.escapeHtml(s.ipa)}</span>` : ''}
                                  ${ctx.escapeHtml(s.meaning)}
                                </div>
                                ${sIdx > 0 ? `<button type="button" class="vocab-sense-del-btn" data-remove-sense="${item.id}" data-sense-idx="${sIdx - 1}" title="Xóa nghĩa (${ctx.escapeHtml(s.pos)}) này">✕</button>` : ''}
                              </div>
                              ${s.example ? `<div class="en-text" style="font-size:12px;font-style:italic;color:var(--text-secondary);">"${ctx.escapeHtml(s.example)}"</div>` : ''}
                              ${s.exampleVi ? `<div style="font-size:12px;font-weight:700;color:var(--indigo-text);">→ ${ctx.escapeHtml(s.exampleVi)}</div>` : ''}
                              ${s.tip ? `<div style="font-size:12px;color:var(--text-muted);">💡 ${ctx.escapeHtml(s.tip)}</div>` : ''}
                            </div>
                          `).join('')}
                        </div>
                      ` : `
                        <div style="font-weight:800;">${ctx.escapeHtml(item.meaning)}</div>
                        ${item.example ? `<div class="en-text" style="font-size:12px;font-style:italic;color:var(--text-secondary);">"${ctx.escapeHtml(item.example)}"</div>` : ''}
                        ${item.exampleVi ? `<div style="font-size:12px;font-weight:700;color:var(--indigo-text);margin-top:1px;">→ ${ctx.escapeHtml(item.exampleVi)}</div>` : ''}
                        ${item.tip ? `<div style="font-size:12px;color:var(--text-muted);margin-top:2px;">💡 ${ctx.escapeHtml(item.tip)}</div>` : ''}
                      `}
                    </td>
                    <td>
                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                        <button type="button" class="btn-3d btn-white btn-sm" style="padding:5px 9px;font-size:11.5px;" data-cycle-status="${item.id}">
                          ${st === 'mastered' ? '✓ Đã thuộc' : st === 'learning' ? '◐ Đang nhớ' : '○ Chưa thuộc'}
                        </button>
                        <button type="button" class="btn-3d btn-white btn-sm" style="padding:4px 8px;font-size:11px;color:var(--indigo-text);" data-add-pos-word="${item.id}" title="Bổ sung thêm nghĩa / loại từ khác cho từ này">+ Nghĩa</button>
                        <button type="button" class="icon-btn" style="width:30px;height:30px;" data-edit-word="${item.id}" title="Chỉnh sửa từ này">
                          <i data-lucide="pencil" width="14" height="14"></i>
                        </button>
                        <button type="button" class="icon-btn" style="width:30px;height:30px;color:var(--rose);" data-delete-word="${item.id}" title="Đã thuộc · Xóa khỏi danh sách ôn tập">
                          <i data-lucide="trash-2" width="14" height="14"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function shuffleArr(arr) {
    const c = [...arr];
    for (let i = c.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [c[i], c[j]] = [c[j], c[i]];
    }
    return c;
  }

  function getPracticePool() {
    return ctx.expandVocabToSenseItems(getAllVocab());
  }

  function pickFairPracticeWords(baseCount) {
    const pool = getPracticePool();
    if (!pool.length) return [];

    if (!ctx.ui.practiceFairShuffle) ctx.ui.practiceFairShuffle = { seenIds: [], cycleShuffles: 0 };
    const validIds = new Set(pool.map(v => v.id));
    let seenSet = new Set((ctx.ui.practiceFairShuffle.seenIds || []).filter(id => validIds.has(id)));
    let cycleShuffles = ctx.ui.practiceFairShuffle.cycleShuffles || 0;

    let unseen = pool.filter(v => !seenSet.has(v.id));
    if (unseen.length === 0 || cycleShuffles >= 10) {
      seenSet = new Set();
      cycleShuffles = 0;
      unseen = [...pool];
    }

    const shufflesLeft = Math.max(1, 10 - cycleShuffles);
    const minUnseenNeeded = Math.ceil(unseen.length / shufflesLeft);
    const roundSize = Math.min(pool.length, Math.max(baseCount, minUnseenNeeded));

    const pickedUnseen = shuffleArr(unseen).slice(0, Math.min(unseen.length, roundSize));
    const pickedIds = new Set(pickedUnseen.map(v => v.id));
    const remainingSlots = roundSize - pickedUnseen.length;
    const filler = remainingSlots > 0
      ? shuffleArr(pool.filter(v => !pickedIds.has(v.id))).slice(0, remainingSlots)
      : [];

    const finalPicked = shuffleArr([...pickedUnseen, ...filler]);
    finalPicked.forEach(v => seenSet.add(v.id));
    cycleShuffles += 1;

    ctx.ui.practiceFairShuffle = {
      seenIds: [...seenSet],
      cycleShuffles
    };
    return finalPicked;
  }

  function initQuizRound() {
    const picked = pickFairPracticeWords(8);
    const all = getPracticePool();
    ctx.ui.quizRound = {
      questions: picked.map(item => {
        const distractors = shuffleArr(all.filter(v => v.parentId !== item.parentId)).slice(0, 3);
        return {
          item,
          options: shuffleArr([item, ...distractors]).map(v => ({ id: String(v.id), meaning: v.meaning }))
        };
      }),
      index: 0, score: 0, combo: 0, bestCombo: 0, selectedId: null, finished: false
    };
  }

  function initWriteRound() {
    const picked = pickFairPracticeWords(8);
    ctx.ui.writeRound = { items: picked, index: 0, score: 0, revealCount: 1, feedback: null, finished: false };
  }

  function initMatchRound() {
    const picked = pickFairPracticeWords(7);
    ctx.ui.matchRound = {
      left: shuffleArr(picked.map(v => ({
        id: String(v.id),
        text: v.word,
        pos: v.pos,
        cue: v.isMultiSense ? v.cueShort : ''
      }))),
      right: shuffleArr(picked.map(v => ({
        id: String(v.id),
        text: v.meaning,
        cue: v.isMultiSense ? `(${v.pos})` : ''
      }))),
      matchedIds: [], selectedLeft: null, selectedRight: null, wrongPair: null, mistakes: 0, startedAt: Date.now(), elapsedSec: 0, finished: false
    };
  }

  function renderPractice() {
    const isArcade = ['meteor', 'snake', 'memory'].includes(ctx.ui.practiceMode);
    if (!isArcade) {
      if (ctx.ui.practiceMode === 'quiz' && !ctx.ui.quizRound) initQuizRound();
      if (ctx.ui.practiceMode === 'write' && !ctx.ui.writeRound) initWriteRound();
      if (ctx.ui.practiceMode === 'match' && !ctx.ui.matchRound) initMatchRound();
    }

    const totalPool = getPracticePool().length;
    const seenCount = (ctx.ui.practiceFairShuffle?.seenIds || []).length;
    const shuffleStep = ctx.ui.practiceFairShuffle?.cycleShuffles || 1;

    return `
      <div class="stack-lg fade-in">
        ${ctx.renderTabHeroBanner({
          character: 'spark',
          theme: 'violet',
          eyebrow: '🎮 SPARK · KHU GIẢI TRÍ VỪA HỌC VỪA CHƠI',
          title: 'Game Thực Tế & Đấu Trường Phản Xạ Từ Vựng',
          desc: 'Chơi Bắn Thiên Thạch, Rắn Săn Từ, Lật Bài 3D bằng chính kho từ của bạn (tự cập nhật từ mới thêm vào), hoặc luyện nhanh 3 chế độ xáo phủ 100%!'
        })}
        <section class="card card-compact stack-md">
          <div class="toolbar-row">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="badge badge-green" style="font-size:11.5px;">🎮 GAME THỰC TẾ</span>
              <div class="segmented">
                <button type="button" class="seg-btn ${ctx.ui.practiceMode === 'meteor' ? 'active' : ''}" data-practice-mode="meteor">🚀 Bắn Thiên Thạch</button>
                <button type="button" class="seg-btn ${ctx.ui.practiceMode === 'snake' ? 'active' : ''}" data-practice-mode="snake">🐍 Rắn Săn Từ</button>
                <button type="button" class="seg-btn ${ctx.ui.practiceMode === 'memory' ? 'active' : ''}" data-practice-mode="memory">🃏 Lật Bài 3D</button>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="badge badge-indigo" style="font-size:11.5px;">⚡ LUYỆN NHANH</span>
              <div class="segmented">
                <button type="button" class="seg-btn ${ctx.ui.practiceMode === 'quiz' ? 'active' : ''}" data-practice-mode="quiz">🎯 Trắc nghiệm</button>
                <button type="button" class="seg-btn ${ctx.ui.practiceMode === 'write' ? 'active' : ''}" data-practice-mode="write">⌨️ Gõ đáp án</button>
                <button type="button" class="seg-btn ${ctx.ui.practiceMode === 'match' ? 'active' : ''}" data-practice-mode="match">🧩 Nối cặp</button>
              </div>
            </div>
          </div>
          ${!isArcade ? `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding-top:6px;border-top:1.5px dashed var(--border);">
              <span class="badge badge-indigo" title="Mọi từ trong kho đều chắc chắn xuất hiện ít nhất 1 lần trong tối đa 10 lần xáo">
                📊 Đã phủ ${Math.min(seenCount, totalPool)}/${totalPool} từ · Lần xáo ${shuffleStep}/10
              </span>
              <button type="button" id="practice-restart-btn" class="btn-3d btn-amber btn-sm">🔀 Xáo từ lại</button>
            </div>
          ` : ''}
        </section>
        <div class="game-arena">
          ${isArcade
            ? `<div id="arcade-game-stage"></div>`
            : (ctx.ui.practiceMode === 'quiz' ? renderQuizGame() : ctx.ui.practiceMode === 'write' ? renderWriteGame() : renderMatchGame())}
        </div>
      </div>
    `;
  }

  function renderQuizGame() {
    const r = ctx.ui.quizRound;
    if (r.finished) {
      return `<div class="card animate-pop" style="text-align:center;padding:34px 20px;"><div style="font-size:48px;">🏆</div><h2>Hoàn thành: ${r.score}/${r.questions.length} câu!</h2><button type="button" id="practice-restart-btn-2" class="btn-3d btn-green">Chơi vòng mới</button></div>`;
    }
    const cur = r.questions[r.index];
    const answered = r.selectedId !== null;
    const isRight = answered && String(r.selectedId) === String(cur.item.id);
    return `
      <div class="card stack-md">
        <div style="display:flex;justify-content:space-between;font-weight:800;font-size:13px;"><span>Câu ${r.index + 1}/${r.questions.length}</span><span class="badge badge-green">Đúng: ${r.score}</span></div>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <div style="font-family:'Be Vietnam Pro',sans-serif;font-size:32px;font-weight:900;">${ctx.escapeHtml(cur.item.word)}</div>
          <span class="game-pos-cue">${ctx.escapeHtml(cur.item.cue || `(${cur.item.pos})`)}</span>
          <button type="button" class="btn-3d btn-sky btn-sm" data-speak="${ctx.escapeHtml(cur.item.word)}" data-speak-ipa="${ctx.escapeHtml(cur.item.ipa || '')}" data-speak-pos="${ctx.escapeHtml(cur.item.pos || '')}">🔊 Nghe</button>
        </div>
        ${cur.item.exampleHint ? `<div class="en-text" style="font-size:12.5px;color:var(--text-muted);font-style:italic;">💡 Ngữ cảnh: "${ctx.escapeHtml(cur.item.exampleHint)}"</div>` : ''}
        <div class="stack-md" style="gap:10px;">
          ${cur.options.map((opt, idx) => {
            let cls = 'quiz-option';
            if (answered) { if (String(opt.id) === String(cur.item.id)) cls += ' correct'; else if (String(opt.id) === String(r.selectedId)) cls += ' wrong'; }
            return `<button type="button" class="${cls}" data-quiz-choice="${ctx.escapeHtml(opt.id)}" ${answered ? 'disabled' : ''}><span class="opt-key">${idx + 1}</span><span>${ctx.escapeHtml(opt.meaning)}</span></button>`;
          }).join('')}
        </div>
        ${answered ? `<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;padding:12px;border-radius:14px;background:${isRight ? 'var(--green-soft)' : 'var(--rose-soft)'};"><strong style="color:${isRight ? 'var(--green-text)' : 'var(--rose-text)'};">${isRight ? '🎉 Chính xác! +10 XP' : `✗ Đáp án: ${ctx.escapeHtml(cur.item.meaning)}`}</strong><button type="button" id="quiz-next-btn" class="btn-3d ${isRight ? 'btn-green' : 'btn-rose'} btn-sm">Tiếp theo →</button></div>` : ''}
      </div>
    `;
  }

  function renderWriteGame() {
    const r = ctx.ui.writeRound;
    if (r.finished) {
      return `<div class="card animate-pop" style="text-align:center;padding:34px 20px;"><div style="font-size:48px;">⌨️</div><h2>Hoàn thành: ${r.score}/${r.items.length} từ!</h2><button type="button" id="practice-restart-btn-2" class="btn-3d btn-green">Chơi vòng mới</button></div>`;
    }
    const item = r.items[r.index];
    const clean = item.word.split('=')[0].split('/')[0].trim();
    let shown = 0;
    const hint = clean.split('').map(ch => ch === ' ' ? ' ' : (shown++ < r.revealCount ? ch : '_')).join('');
    return `
      <div class="card stack-md">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;font-weight:800;font-size:13px;">
          <span>Từ ${r.index + 1}/${r.items.length} <span class="game-pos-cue" style="margin-left:6px;">${ctx.escapeHtml(item.cue || `(${item.pos})`)}</span></span>
          <span class="badge badge-green">Đúng: ${r.score}</span>
        </div>
        <div style="font-family:'Be Vietnam Pro',sans-serif;font-size:23px;font-weight:900;">${ctx.escapeHtml(item.meaning)}</div>
        ${item.exampleHint ? `<div class="en-text" style="font-size:12.5px;color:var(--text-muted);font-style:italic;">💡 Ngữ cảnh: "${ctx.escapeHtml(item.exampleHint)}"</div>` : ''}
        <div style="display:flex;gap:8px;align-items:center;"><code class="wb-hint-chip">${ctx.escapeHtml(hint)}</code>${!r.feedback ? '<button type="button" id="write-hint-btn" class="btn-3d btn-white btn-sm" style="padding:4px 9px;font-size:11px;">💡 Mở 1 chữ</button>' : ''}</div>
        <form id="write-check-form" style="display:flex;gap:8px;flex-wrap:wrap;">
          <input id="write-answer-input" class="input-field" style="flex:1;" autocomplete="off" placeholder="Nhập từ tiếng Anh..." value="${ctx.escapeHtml(r.answer || '')}" ${r.feedback ? 'disabled' : ''}>
          ${!r.feedback ? '<button type="submit" class="btn-3d btn-indigo">Kiểm tra</button>' : ''}
        </form>
        ${r.feedback ? `<div style="display:flex;justify-content:space-between;align-items:center;padding:12px;border-radius:14px;background:${r.feedback.ok ? 'var(--green-soft)' : 'var(--rose-soft)'};"><strong>${r.feedback.ok ? '🎉 Chuẩn xác! +15 XP' : `✗ Đáp án: ${ctx.escapeHtml(item.word)} ${ctx.escapeHtml(item.cue || '')}`}</strong><button type="button" id="write-next-btn" class="btn-3d ${r.feedback.ok ? 'btn-green' : 'btn-rose'} btn-sm">Tiếp theo →</button></div>` : ''}
      </div>
    `;
  }

  function renderMatchGame() {
    const r = ctx.ui.matchRound;
    if (r.finished) {
      return `<div class="card animate-pop" style="text-align:center;padding:34px 20px;"><div style="font-size:48px;">⚡</div><h2>Nối sạch ${r.left.length} cặp trong ${r.elapsedSec}s! (+25 XP)</h2><button type="button" id="practice-restart-btn-2" class="btn-3d btn-green">Chơi vòng mới</button></div>`;
    }
    return `
      <div class="card stack-md">
        <div style="display:flex;justify-content:space-between;font-weight:800;"><span>🧩 Nối từ tiếng Anh với nghĩa đúng</span><span class="badge badge-indigo">${r.matchedIds.length}/${r.left.length}</span></div>
        <div class="match-grid">
          <div class="stack-md" style="gap:8px;">${r.left.map(c => `<button type="button" class="match-card ${r.matchedIds.includes(c.id) ? 'matched' : ''} ${r.selectedLeft === c.id ? 'selected' : ''} ${r.wrongPair?.left === c.id ? 'wrong-flash' : ''}" data-match-left="${ctx.escapeHtml(c.id)}" ${r.matchedIds.includes(c.id) ? 'disabled' : ''}><span>${ctx.escapeHtml(c.text)}</span>${c.cue ? `<span class="match-sub-cue">${ctx.escapeHtml(c.cue)}</span>` : ''}</button>`).join('')}</div>
          <div class="stack-md" style="gap:8px;">${r.right.map(c => `<button type="button" class="match-card ${r.matchedIds.includes(c.id) ? 'matched' : ''} ${r.selectedRight === c.id ? 'selected' : ''} ${r.wrongPair?.right === c.id ? 'wrong-flash' : ''}" data-match-right="${ctx.escapeHtml(c.id)}" ${r.matchedIds.includes(c.id) ? 'disabled' : ''}><span>${ctx.escapeHtml(c.text)}</span>${c.cue ? `<span class="match-sub-cue">${ctx.escapeHtml(c.cue)}</span>` : ''}</button>`).join('')}</div>
        </div>
      </div>
    `;
  }

  function renderErrors() {
    const unresolvedCount = ctx.state.errors.filter(e => !e.resolved).length;
    const list = ctx.state.errors.filter(e => ctx.ui.errorFilter === 'open' ? !e.resolved : ctx.ui.errorFilter === 'resolved' ? e.resolved : true);

    return `
      <div class="stack-lg fade-in">
        ${ctx.renderTabHeroBanner({
          character: 'docfix',
          theme: 'rose',
          eyebrow: '🔍 DOC FIX · BÁC SĨ SỬA LỖI & SAO LƯU TIẾN ĐỘ',
          title: `Sổ Tay Lỗi Sai (${unresolvedCount} lỗi đang chờ vá)`,
          desc: 'Ghi lại mọi lỗi hay nhầm (ngữ pháp, giới từ, chia thì, phân biệt chữ I tiếng Anh...) để không bao giờ lặp lại lần hai!'
        })}
        <div class="errors-grid">
        <section class="card stack-md">
          <h2 style="margin:0;font-size:18px;font-weight:900;" class="capy-heading-row">${ctx.capyMini('study')} Ghi lỗi sai mới</h2>
          <form id="add-error-form" class="stack-md" style="gap:9px;">
            <input id="err-unit" class="input-field" required placeholder="Unit / Trang sách (VD: Unit 10 - Tr. 43)">
            <input id="err-wrong" class="input-field" required placeholder="Chỗ làm sai">
            <input id="err-correct" class="input-field" required placeholder="Đáp án đúng">
            <input id="err-note" class="input-field" placeholder="Ghi chú ngắn (tùy chọn)">
            <button type="submit" class="btn-3d btn-indigo" style="width:100%;">+ Lưu vào Sổ lỗi</button>
          </form>
          <div style="padding-top:12px;border-top:2px dashed var(--border);" class="stack-md">
            <div style="font-size:13px;font-weight:900;">☁️ Đồng bộ tiến độ theo tài khoản</div>
            <div style="font-size:12.5px;color:var(--text-secondary);line-height:1.5;">
              ${ctx.activeAccount
                ? `Đang tự động sao lưu vào tài khoản <strong>@${ctx.escapeHtml(ctx.activeAccount.username)}</strong> (chạm Capybara ở góc dưới để đồng bộ ngay).`
                : 'Đăng nhập hoặc tạo tài khoản ở góc trên để tự động lưu & đồng bộ tiến độ trên mọi thiết bị.'}
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn-3d btn-white btn-sm" data-export-json="1" style="flex:1;">💾 Xuất JSON sao lưu</button>
              <button type="button" class="btn-3d btn-white btn-sm" data-import-json="1" style="flex:1;">📥 Nhập JSON khôi phục</button>
            </div>
            <button type="button" id="reset-progress-btn" class="btn-3d btn-white btn-sm" style="width:100%;color:var(--rose-text);">Đặt lại toàn bộ tiến độ</button>
          </div>
        </section>

        <section class="card stack-md">
          <div class="toolbar-row">
            <h2 style="margin:0;font-size:18px;font-weight:900;">Danh sách lỗi cần vá (${unresolvedCount} chưa xử lý)</h2>
            <div class="segmented">
              <button type="button" class="seg-btn ${ctx.ui.errorFilter === 'all' ? 'active' : ''}" data-err-filter="all">Tất cả (${ctx.state.errors.length})</button>
              <button type="button" class="seg-btn ${ctx.ui.errorFilter === 'open' ? 'active' : ''}" data-err-filter="open">Chưa xử lý</button>
              <button type="button" class="seg-btn ${ctx.ui.errorFilter === 'resolved' ? 'active' : ''}" data-err-filter="resolved">Đã nhớ</button>
            </div>
          </div>
          <div class="stack-md">
            ${list.length === 0 ? '<div style="text-align:center;padding:30px;color:var(--text-muted);font-weight:700;">🎉 Không có lỗi nào trong mục này!</div>' : list.map(err => `
              <div class="error-card ${err.resolved ? 'resolved' : ''}">
                <div style="min-width:0;flex:1;">
                  <span class="badge badge-indigo" style="margin-bottom:4px;">${ctx.escapeHtml(err.unit)}</span>
                  <div style="font-size:14px;"><span style="color:var(--rose-text);text-decoration:line-through;font-weight:700;">${ctx.escapeHtml(err.wrong)}</span> → <strong style="color:var(--green-text);">${ctx.escapeHtml(err.correct)}</strong></div>
                  ${err.note ? `<div style="font-size:12px;color:var(--text-muted);margin-top:3px;">${ctx.escapeHtml(err.note)}</div>` : ''}
                </div>
                <div style="display:flex;gap:6px;flex-shrink:0;">
                  <button type="button" class="btn-3d ${err.resolved ? 'btn-white' : 'btn-green'} btn-sm" data-toggle-error="${err.id}">${err.resolved ? 'Mở lại' : '✓ Đã nhớ'}</button>
                  <button type="button" class="icon-btn" style="color:var(--rose);" data-del-error="${err.id}"><i data-lucide="trash-2" width="16" height="16"></i></button>
                </div>
              </div>
            `).join('')}
          </div>
        </section>
        </div>
      </div>
    `;
  }

  function normalizeAnswer(str) {
    return String(str || '').trim().toLowerCase().replace(/[’‘`]/g, "'").replace(/[.!?]+$/g, '').replace(/\s+/g, ' ');
  }

  function expandContractions(norm) {
    const pairs = [
      [/\bcan\'t\b/g, 'cannot'], [/\bcan not\b/g, 'cannot'], [/\bwon't\b/g, 'will not'],
      [/\bdon't\b/g, 'do not'], [/\bdoesn't\b/g, 'does not'], [/\bdidn't\b/g, 'did not'],
      [/\bisn't\b/g, 'is not'], [/\baren't\b/g, 'are not'], [/\bwasn't\b/g, 'was not'], [/\bweren't\b/g, 'were not'],
      [/\bhaven't\b/g, 'have not'], [/\bhasn't\b/g, 'has not'], [/\bhadn't\b/g, 'had not'],
      [/\bcouldn't\b/g, 'could not'], [/\bshouldn't\b/g, 'should not'], [/\bwouldn't\b/g, 'would not'], [/\bmustn't\b/g, 'must not'],
      [/\bi'm\b/g, 'i am'], [/\byou're\b/g, 'you are'], [/\bwe're\b/g, 'we are'], [/\bthey're\b/g, 'they are'],
      [/\bi've\b/g, 'i have'], [/\byou've\b/g, 'you have'], [/\bwe've\b/g, 'we have'], [/\bthey've\b/g, 'they have'],
      [/\bi'll\b/g, 'i will'], [/\byou'll\b/g, 'you will'], [/\bhe'll\b/g, 'he will'], [/\bshe'll\b/g, 'she will'], [/\bwe'll\b/g, 'we will'], [/\bthey'll\b/g, 'they will']
    ];
    let out = norm;
    for (const [re, rep] of pairs) out = out.replace(re, rep);
    return out;
  }

  function expandOptionalParens(str) {
    if (!str.includes('(')) return [str];
    return [
      str.replace(/\(([^)]+)\)/g, '$1').replace(/\s+/g, ' ').trim(),
      str.replace(/\([^)]+\)/g, '').replace(/\s+/g, ' ').trim()
    ];
  }

  function matchBookAnswer(rawUserVal, canonicalKey) {
    const normUser = normalizeAnswer(rawUserVal);
    if (!normUser) return false;
    const expUser = expandContractions(normUser);
    const rawKey = String(canonicalKey || '').trim();

    if (rawKey === '✓') return ['✓', 'v', 'ok', 'tick', 'correct', 'right', 'đúng', 'dung'].includes(normUser);
    if (rawKey === '✗') return ['✗', 'x', 'cross', 'wrong', 'sai'].includes(normUser);
    if (rawKey === '-') return ['-', 'x', 'none', 'zero', 'no article', 'không'].includes(normUser);

    const candidates = new Set();
    const addVariants = s => {
      for (const v of expandOptionalParens(s)) {
        const n = normalizeAnswer(v);
        if (n) { candidates.add(n); candidates.add(expandContractions(n)); }
      }
    };
    addVariants(rawKey);
    if (rawKey.includes('/')) {
      rawKey.split('/').forEach(part => addVariants(part));
      const tokens = rawKey.split(/\s+/);
      if (tokens.some(t => t.includes('/'))) {
        let combos = [''];
        for (const tok of tokens) {
          const opts = tok.includes('/') ? tok.split('/') : [tok];
          const next = [];
          for (const c of combos) for (const o of opts) next.push((c ? c + ' ' : '') + o);
          combos = next.slice(0, 16);
        }
        combos.forEach(c => addVariants(c));
      }
    }
    return candidates.has(normUser) || candidates.has(expUser);
  }

  function hasLowercaseEnglishPronounI(rawUserVal, canonicalKey) {
    const raw = String(rawUserVal || '');
    const key = String(canonicalKey || '');
    const keyHasCapI = /\bI(?:'(?:m|ve|ll|d))?\b/.test(key);
    const userHasLowerI = /\bi(?:'(?:m|ve|ll|d))?\b/.test(raw);
    return keyHasCapI && userHasLowerI;
  }

  function gradeExercisePage(unitId, pageNum, anchorEl = null) {
    const bk = ctx.BOOK_KEYS[unitId];
    if (!bk) return;
    const partsOnPage = bk.parts.filter(p => p.page === pageNum);
    const draft = (ctx.state.bookDrafts || {})[unitId] || {};
    let score = 0, total = 0;
    const details = {};

    partsOnPage.forEach(p => {
      p.items.forEach(it => {
        total++;
        const key = `${p.letter}:${it.q}`;
        const rawVal = draft[key] || '';
        const iCaseWarn = hasLowercaseEnglishPronounI(rawVal, it.answer);
        const ok = matchBookAnswer(rawVal, it.answer) && !iCaseWarn;
        if (ok) score++;
        details[key] = { ok, iCaseWarn };
      });
    });

    const pct = Math.round((score / Math.max(1, total)) * 100);
    ctx.ui.pageGraded[pageNum] = { score, total, pct, details };

    if (!ctx.state.pageScores) ctx.state.pageScores = {};
    const prev = ctx.state.pageScores[pageNum];
    if (!prev || pct >= prev.pct) {
      ctx.state.pageScores[pageNum] = { score, total, pct };
      ctx.saveState();
    }

    if (pct >= 80) {
      ctx.playSound('levelup', ctx.state.soundEnabled);
      ctx.launchConfetti();
      ctx.awardXp(20, anchorEl);
    } else {
      ctx.playSound('correct', ctx.state.soundEnabled);
    }
    ctx.render();
  }

  return {
    upsertVocabWordWithSenses,
    upsertVocabWordOrSense,
    removeExtraSenseFromWord,
    getAllVocab,
    getTipDom,
    syncNwPrimaryBadge,
    renderNwExtraSensePanels,
    renderPosChips,
    setTipSubmitBusy,
    flashFilledField,
    runAiTipSuggestion,
    runReverseViToEnSuggestion,
    scheduleReverseViToEnSuggestion,
    runRegenerateTipOnly,
    scheduleAiTipSuggestion,
    pickNextGhostSuggestion,
    applyGhostPlaceholders,
    nwLevenshtein,
    findDuplicateVocabMatches,
    renderNwDupSidePanel,
    openCaptureConfirmModal,
    openWordModal,
    getFilteredVocab,
    statusBadgeHtml,
    getFlashcardDeck,
    persistAutoExampleViToCustomVocab,
    hydrateScrambleQuestionVi,
    buildScrambleQuestion,
    buildEssayQuestion,
    makeExamQuestion,
    makeErrorQuestion,
    normalizeExText,
    buildClozeSentence,
    renderClozeBlankSlots,
    formatClozeLengthMeta,
    renderClozeSentenceHtml,
    renderExamPromptHtml,
    getVocabMasteryStat,
    setVocabMasteryStat,
    markWordManuallyMastered,
    dedupeMasteredVocab,
    resetWordBothSidesOnWrong,
    getAdaptiveVocabWeight,
    pickWeightedUniqueVocab,
    renderFlashcardInnerHtml,
    updateFlashcardInPlace,
    renderFlashcardStage,
    renderVocabTable,
    shuffleArr,
    getPracticePool,
    pickFairPracticeWords,
    initQuizRound,
    initWriteRound,
    initMatchRound,
    renderPractice,
    renderQuizGame,
    renderWriteGame,
    renderMatchGame,
    renderErrors,
    normalizeAnswer,
    expandContractions,
    expandOptionalParens,
    matchBookAnswer,
    hasLowercaseEnglishPronounI,
    gradeExercisePage
  };
}
