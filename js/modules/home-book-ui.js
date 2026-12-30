// HiNo English — Home Daily Path, Quests, Shortcuts, 360 World Map & Smart Book Studio UI Module (v222)
// Extracted from js/app.js with live context bridge for 0% UI/UX regression.

export function createHomeBookUi(ctx) {
  function capyMini(type = 'laptop') {
    return `<img class="capy-mini-sticker" src="${ctx.CAPY_STICKERS[type] || ctx.CAPY_STICKERS.laptop}" alt="" aria-hidden="true">`;
  }

  function renderDailyQuestsCard() {
    const today = ctx.todayKey();
    const quests = [
      { icon: '⚡', tone: 'amber', label: 'Kiếm 30 XP', value: ctx.state.dailyXp || 0, goal: 30, unit: 'XP' },
      { icon: '🃏', tone: 'indigo', label: 'Ôn / thêm từ', value: ctx.state.todayVocabActions || 0, goal: 3, unit: 'từ' },
      { icon: '📘', tone: 'sky', label: 'Bài / nói', value: ctx.state.todayStudyActions || 0, goal: 1, unit: 'lượt' }
    ];
    const questsDone = quests.filter(({ value, goal }) => value >= goal).length;
    const claimedToday = ctx.state.chestClaimedDate === today;
    const canClaim = questsDone > 0 && !claimedToday;
    const unlocked = new Set(ctx.state.unlockedStickers || []);
    const totalBadges = ctx.COLLECTIBLE_STICKERS.length;
    const unlockedCount = ctx.COLLECTIBLE_STICKERS.filter(s => unlocked.has(s.id)).length;
    const badgePct = Math.round((unlockedCount / Math.max(1, totalBadges)) * 100);
    const nextBadge = ctx.COLLECTIBLE_STICKERS.find(s => !unlocked.has(s.id)) || null;
    const previewBadges = [
      ...ctx.COLLECTIBLE_STICKERS.filter(s => unlocked.has(s.id)).slice(-2),
      ...ctx.COLLECTIBLE_STICKERS.filter(s => !unlocked.has(s.id)).slice(0, 2)
    ].slice(0, 4);

    return `
      <section class="home-quests" aria-labelledby="home-quests-title">
        <div class="home-section-head home-skills-head home-quests-head">
          <div class="home-section-head-left">
            <span class="section-emoji-badge is-emerald"><i data-lucide="award" width="17" height="17" aria-hidden="true"></i></span>
            <div class="home-section-head-titles">
              <h2 id="home-quests-title">Huy hiệu &amp; Target ngày</h2>
              <span class="home-quests-kicker">Tích điểm mở khóa rương kho báu</span>
            </div>
          </div>
          <span class="section-pill is-emerald">${questsDone}/${quests.length} target</span>
        </div>
        <div class="card home-quest-panel is-compact-quests">
          <div class="home-badge-vault" aria-label="Bộ sưu tập huy hiệu thành tích">
            <i class="vault-wm" data-lucide="gem" width="64" height="64" aria-hidden="true"></i>
            <div class="vault-head">
              <span class="vault-title">🎖️ TỦ HUY HIỆU</span>
              <div class="vault-head-right">
                <span class="vault-count-pill">${unlockedCount}/${totalBadges}</span>
                <button type="button" class="vault-preview-btn" id="toggle-badge-vault-btn" aria-expanded="${ctx.ui.homeStickersOpen ? 'true' : 'false'}" title="Xem trước toàn bộ ${totalBadges} huy hiệu có thể sưu tầm">
                  <span>${ctx.ui.homeStickersOpen ? 'Thu gọn ▴' : `${totalBadges} huy hiệu ▾`}</span>
                </button>
              </div>
            </div>
            <div class="vault-showcase is-medal-rack" aria-label="4 huy hiệu thành tựu nổi bật">
              ${previewBadges.map(st => {
                const isOwn = unlocked.has(st.id);
                const isNext = nextBadge && nextBadge.id === st.id;
                const cls = isOwn ? 'is-owned' : isNext ? 'is-next' : 'is-locked';
                const statusIcon = isOwn ? '✓' : '🔒';
                return `
                  <div class="vault-medal ${cls}" title="${ctx.escapeHtml(st.name)} — ${ctx.escapeHtml(st.desc)}">
                    <span class="vault-medal-emblem" aria-hidden="true">
                      <span class="vault-medal-ribbon"></span>
                      <span class="vault-medal-coin">
                        <img class="vault-medal-img" src="${st.img || 'assets/ranks/rank-trophy.webp?v=fix-225'}" alt="${ctx.escapeHtml(st.name)}" loading="lazy" decoding="async" />
                      </span>
                      <span class="vault-medal-state">${statusIcon}</span>
                    </span>
                    <span class="vault-medal-nm">${ctx.escapeHtml(st.name)}</span>
                  </div>`;
              }).join('')}
            </div>
            <div class="vault-bar-wrap">
              <div class="vault-bar"><i style="width:${Math.max(unlockedCount ? 6 : 0, badgePct)}%;"></i></div>
              <div class="vault-meta">
                <span>${nextBadge ? `Sắp mở: <strong>${nextBadge.icon} ${ctx.escapeHtml(nextBadge.name)}</strong>` : '✨ Đã sưu tầm đủ toàn bộ huy hiệu!'}</span>
                <span><strong>${badgePct}%</strong></span>
              </div>
            </div>
            <div class="vault-drawer is-floating-popover ${ctx.ui.homeStickersOpen ? 'is-open' : ''}" id="badge-vault-drawer" role="dialog" aria-label="Bộ sưu tập 20 huy hiệu thành tích" ${ctx.ui.homeStickersOpen ? '' : 'hidden'}>
              <div class="pop-head">
                <div>
                  <strong>Tủ 20 Huy Hiệu Thành Tích 3D</strong>
                  <small>Sưu tầm ${unlockedCount}/${totalBadges} huy hiệu qua bài học &amp; rương kho báu</small>
                </div>
                <button type="button" class="pop-close" id="close-badge-vault-btn" aria-label="Đóng tủ huy hiệu">✕</button>
              </div>
              <div class="vault-drawer-list">
                ${ctx.COLLECTIBLE_STICKERS.map((st, idx) => {
                  const isOwn = unlocked.has(st.id);
                  const isNext = nextBadge && nextBadge.id === st.id;
                  const rowCls = isOwn ? 'is-owned' : isNext ? 'is-next' : 'is-locked';
                  const statusTxt = isOwn ? '✅ Đã sở hữu' : isNext ? '🎁 Rương kế tiếp' : '🔒 Chưa mở';
                  return `
                    <div class="vault-row ${rowCls}">
                      <span class="vault-row-ic is-3d"><img class="vault-row-3d-img" src="${st.img || 'assets/ranks/rank-trophy.webp?v=fix-225'}" alt="" loading="lazy" decoding="async" /></span>
                      <div class="vault-row-body">
                        <div class="vault-row-top">
                          <strong>#${idx + 1} ${ctx.escapeHtml(st.name)}</strong>
                          <span class="vault-tier">${ctx.escapeHtml(st.tier || 'Khởi đầu')}</span>
                        </div>
                        <div class="vault-row-sub">
                          <span>${ctx.escapeHtml(st.desc)}</span>
                          <span class="vault-row-st">${statusTxt}</span>
                        </div>
                      </div>
                    </div>`;
                }).join('')}
              </div>
            </div>
          </div>

          <div class="compact-daily-block">
            <button type="button" id="claim-daily-chest-btn" class="home-chest-mini ${canClaim ? 'is-ready' : ''} ${claimedToday ? 'is-claimed' : ''}" ${!canClaim ? 'disabled' : ''}>
              <span class="chest-mini-left">
                <span class="chest-mini-ic is-3d-chest" aria-hidden="true"><img src="assets/big-update/quest-chest-3d.webp?v=fix-225" alt="Rương Kho Báu 3D" /></span>
                <span>
                  <strong>Rương kho báu</strong>
                  <small>+50 XP &amp; 1 huy hiệu mới</small>
                </span>
              </span>
              <span class="badge ${claimedToday ? 'badge-green' : canClaim ? 'badge-amber' : 'badge-indigo'}">
                ${claimedToday ? 'Đã nhận' : canClaim ? 'Mở ngay' : 'Cần 1 target'}
              </span>
            </button>

            <ul class="home-quest-list is-slim">
              ${quests.map(({ icon, tone, label, value, goal, unit }) => `
                <li class="quest-row home-quest-row is-slim ${value >= goal ? 'done' : ''}">
                  <span class="badge badge-${value >= goal ? 'green' : tone} home-quest-icon" aria-hidden="true">${value >= goal ? '✓' : icon}</span>
                  <div class="home-quest-task">
                    <div><span>${label}</span><strong class="badge ${value >= goal ? 'badge-green' : 'badge-slate'}">${Math.min(value, goal)}/${goal} ${unit}</strong></div>
                    <progress value="${Math.min(value, goal)}" max="${goal}" aria-label="Tiến độ ${label}"></progress>
                  </div>
                </li>`).join('')}
            </ul>
          </div>
        </div>
      </section>`;
  }

  function renderWeeklyProgressChart() {
    const days = [];
    const goal = Math.max(10, Number(ctx.state.dailyGoal) || 100);
    const hist = (ctx.state.dailyHistory && typeof ctx.state.dailyHistory === 'object') ? ctx.state.dailyHistory : {};
    const now = new Date();
    const wk = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
    let maxXp = goal;
    let total7Xp = 0;
    let total7Ex = 0;
    const tKey = ctx.todayKey();

    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const entry = hist[key] || {};
      const xpVal = key === tKey
        ? Math.max(Number(entry.xp) || 0, Number(ctx.state.dailyXp) || 0)
        : (Number(entry.xp) || 0);
      const exVal = Number(entry.exercises) || 0;
      if (xpVal > maxXp) maxXp = xpVal;
      total7Xp += xpVal;
      total7Ex += exVal;
      days.push({
        key,
        label: wk[d.getDay()],
        dateLabel: `${d.getDate()}/${d.getMonth() + 1}`,
        xp: xpVal,
        exercises: exVal,
        isToday: key === tKey,
        hitGoal: xpVal >= goal
      });
    }

    return `
      <div class="home-week-chart" aria-label="Biểu đồ tiến độ 7 ngày gần nhất">
        <div class="home-week-head">
          <span>7 ngày gần đây</span>
          <strong>${total7Xp.toLocaleString('vi-VN')} XP · ${total7Ex} câu</strong>
        </div>
        <div class="home-week-bars">
          ${days.map(d => {
            const pct = d.xp > 0 ? Math.max(10, Math.round((d.xp / maxXp) * 100)) : 4;
            const cls = `home-week-bar-fill${d.hitGoal ? ' is-goal' : ''}${d.isToday ? ' is-today' : ''}`;
            return `
              <div class="home-week-col" title="${d.dateLabel}: ${d.xp} XP · ${d.exercises} câu bài tập">
                <span class="home-week-val">${d.xp > 0 ? d.xp : ''}</span>
                <div class="home-week-track">
                  <div class="${cls}" style="height:${pct}%"></div>
                </div>
                <span class="home-week-lbl${d.isToday ? ' is-today' : ''}">${d.label}</span>
              </div>`;
          }).join('')}
        </div>
      </div>`;
  }

  function renderHonorShieldSvg(level, isTarget = false) {
    const src = ctx.RANK_3D_ASSETS[level] || ctx.RANK_3D_ASSETS[6];
    return `
      <span class="honor-3d-stage ${isTarget ? 'is-target-3d' : 'is-current-3d'}">
        <span class="honor-3d-aura" aria-hidden="true"></span>
        <img class="honor-3d-img" src="${src}" alt="Huy hiệu cấp ${level}" loading="lazy" decoding="async" />
        <span class="honor-3d-pedestal" aria-hidden="true"></span>
        <span class="honor-3d-lv">LV.${level}</span>
      </span>`;
  }

  function renderHomeShortcuts(vocabCount) {
    const allVocab = ctx.getAllVocab();
    const masteredVocab = allVocab.filter(v => ctx.getVocabStatus(v.id) === 'mastered').length;
    const vocabPct = vocabCount ? Math.round((masteredVocab / vocabCount) * 100) : 0;

    const commDone = (ctx.state.completedComm || []).length;
    const commTotal = ctx.ALL_COMM_LESSONS.length || 1;
    const commPct = Math.round((commDone / commTotal) * 100);

    const curriculumDays = ctx.DAILY_PLAN.filter(d => d.kind === 'curriculum');
    const completedSet = new Set(ctx.state.completedDays || []);
    const bookDone = curriculumDays.filter(d => completedSet.has(d.id)).length;
    const bookPct = curriculumDays.length ? Math.round((bookDone / curriculumDays.length) * 100) : 0;

    const idiomDone = (ctx.state.rememberedIdiomIds || []).length;
    const idiomTotal = ctx.IDIOMS_100.length || 1;
    const idiomPct = Math.round((idiomDone / idiomTotal) * 100);

    const coreSkills = [
      {
        id: 'pdfstudy',
        corner: 'tl',
        theme: 'indigo',
        title: 'Trang sách B1',
        stat: '256 trang',
        detail: 'Lý thuyết & bài tập tự chấm',
        cta: 'Mở sách',
        progText: `${bookPct}%`,
        pct: bookPct
      },
      {
        id: 'comm',
        corner: 'tr',
        theme: 'sky',
        title: 'Giao tiếp thực chiến',
        stat: `${ctx.ALL_COMM_LESSONS.length} bài`,
        detail: 'Đời sống, Văn phòng & Shadowing',
        cta: 'Luyện nói',
        progText: `${commDone}/${ctx.ALL_COMM_LESSONS.length}`,
        pct: commPct
      },
      {
        id: 'flashcards',
        corner: 'bl',
        theme: 'amber',
        title: 'Từ vựng SRS 3D',
        stat: `${vocabCount} thẻ`,
        detail: 'Lật thẻ 3D & nhắc ôn hay quên',
        cta: 'Ôn thẻ',
        progText: `${masteredVocab}/${vocabCount}`,
        pct: vocabPct
      },
      {
        id: 'idioms',
        corner: 'br',
        theme: 'green',
        title: 'Thành ngữ bản xứ',
        stat: `${ctx.IDIOMS_100.length} cụm`,
        detail: 'Nói tự nhiên như người bản xứ',
        cta: 'Xem cụm',
        progText: `${idiomDone}/${ctx.IDIOMS_100.length}`,
        pct: idiomPct
      }
    ];

    return `
      <section class="home-shortcuts" aria-labelledby="home-shortcuts-title">
        <div class="skill-quad-card is-unified" role="group" aria-label="Học theo kỹ năng">
          <div class="skill-quad-header">
            <div class="skill-quad-header-left">
              <span class="skill-quad-badge-icon"><i data-lucide="compass" width="17" height="17" aria-hidden="true"></i></span>
              <div class="skill-quad-header-text">
                <h2 id="home-shortcuts-title">Học theo kỹ năng</h2>
                <span class="skill-quad-kicker">Chọn 1 trong 4 chế độ để bắt đầu ngay</span>
              </div>
            </div>
            <span class="skill-quad-pill">4 chế độ cốt lõi</span>
          </div>
          <div class="skill-quad-grid">
            ${coreSkills.map(s => `
              <button class="skill-quad-cell is-${s.corner} theme-${s.theme}" type="button" data-tab="${s.id}">
                <span class="quad-corner-glow" aria-hidden="true"></span>
                <span class="quad-wm" aria-hidden="true">${ctx.SKILL_WM_SVGS[s.id]}</span>
                <span class="quad-top">
                  <span class="quad-icon-box">${ctx.SKILL_LUXE_SVGS[s.id]}</span>
                  <span class="quad-stat-pill">${s.stat}</span>
                </span>
                <span class="quad-body">
                  <strong class="quad-title">${s.title}</strong>
                  <span class="quad-sub">${s.detail}</span>
                </span>
                <span class="quad-foot">
                  <span class="quad-prog">
                    <span class="quad-prog-head"><span>Tiến độ</span><strong>${s.progText}</strong></span>
                    <span class="quad-prog-track"><i style="width:${Math.max(0, Math.min(100, s.pct))}%;"></i></span>
                  </span>
                  <span class="quad-action">${s.cta} <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span>
                </span>
              </button>`).join('')}
          </div>
        </div>
      </section>`;
  }

  function renderHomeVipBannerRow(vocabCount) {
    return `
      <section class="home-vip-row" aria-label="Khu vực luyện tập đặc biệt">
        <button class="skill-card-ex is-vip-card" type="button" data-tab="exercises">
          <div class="ex-vip-top">
            <div class="ex-title-row">
              <span class="ex-badge-hot">⚡ 8 DẠNG BÀI</span>
              <span class="ex-badge">${ctx.IELTS_TOEIC_DRILLS.length} IELTS/TOEIC</span>
              <span class="ex-badge">${ctx.ERROR_SPOT_DRILLS.length} Sửa lỗi</span>
            </div>
            <strong class="ex-title">Bài tập phản xạ &amp; IELTS / TOEIC</strong>
            <p class="ex-desc">Trắc nghiệm, điền từ, nghe chọn, sửa lỗi sai &amp; đề bẫy thi thật.</p>
          </div>
          <div class="ex-vip-foot">
            <span class="ex-cta">Làm bài tập ngay <i data-lucide="arrow-right" width="15" height="15" aria-hidden="true"></i></span>
          </div>
          <img class="ex-capy-corner" src="assets/capy-study-nobg.webp" alt="" aria-hidden="true" />
        </button>

        <div class="skill-hero-wrap is-vip-card">
          <button class="skill-hero" type="button" data-tab="situations">
            <span class="skill-hero-circuits" aria-hidden="true">
              <svg viewBox="0 0 760 150" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <filter id="hinoNeonGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="2.2" result="blur"/>
                    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                  </filter>
                  <linearGradient id="hinoTraceGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.9"/>
                    <stop offset="50%" stop-color="#38bdf8" stop-opacity="0.65"/>
                    <stop offset="100%" stop-color="#818cf8" stop-opacity="0.95"/>
                  </linearGradient>
                </defs>
                <g fill="none" stroke="url(#hinoTraceGrad)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" filter="url(#hinoNeonGlow)">
                  <path d="M0 32 H95 L118 55 H255 L278 32 H390"/>
                  <path d="M0 118 H140 L166 92 H320 L342 114 H485 L510 88 H620"/>
                  <path d="M210 0 V24 L232 46 H360 L386 20 H530"/>
                  <path d="M440 150 V126 L466 100 H595 L622 126 H760"/>
                  <path d="M560 0 V28 L586 54 H710 L735 30 H760"/>
                </g>
                <g fill="#67e8f9" filter="url(#hinoNeonGlow)">
                  <circle cx="95" cy="32" r="3"/><circle cx="255" cy="55" r="3.2"/><circle cx="390" cy="32" r="3.5"/>
                  <circle cx="166" cy="92" r="3"/><circle cx="342" cy="114" r="3.2"/><circle cx="510" cy="88" r="3.5"/>
                  <circle cx="530" cy="20" r="3"/><circle cx="595" cy="100" r="3.2"/><circle cx="710" cy="54" r="3.5"/>
                </g>
              </svg>
            </span>
            <span class="skill-hero-left">
              <span class="skill-hero-pills">
                <span class="hero-tag-hot">
                  <img class="capy-robo-peek" src="assets/capy-robo-peek.png?v=1" alt="" aria-hidden="true" />
                  ⚡ AI TƯƠNG TÁC
                </span>
                <span class="hero-tag-glass">${ctx.SITUATIONS.length} tình huống</span>
                <span class="hero-tag-glass">6 lượt</span>
              </span>
              <strong class="skill-hero-title">Phản xạ Tình huống 1-1 với AI</strong>
              <span class="skill-hero-desc">Nói micro hoặc nhập câu — AI đối thoại tự nhiên &amp; chấm điểm.</span>
            </span>
            <span class="skill-hero-right">
              <span class="hero-cta-btn">🎙️ Bắt đầu đối thoại <i data-lucide="arrow-right" width="15" height="15" aria-hidden="true"></i></span>
            </span>
          </button>
        </div>
      </section>`;
  }

  function renderHomeChapter(chapter, days, current, completedDays, bounds, defaultOpenChapter) {
    const { first, last, done } = bounds;
    const count = last.day - first.day + 1;
    const chapterOpen = ctx.ui.pathChapterOpen.get(chapter) ?? chapter === defaultOpenChapter;
    const range = count === 1 ? `Ngày ${first.day}` : `Ngày ${first.day}–${last.day}`;
    const topic = first.code === last.code ? first.code : `${first.code} → ${last.code}`;

    return `
      <details class="home-chapter" data-path-chapter="${chapter}" ${chapterOpen ? 'open' : ''}>
        <summary class="chapter-banner chapter-tone-${(chapter - 1) % 5}">
          <span class="home-chapter-title"><small>Chặng ${chapter} · ${range}</small><strong>${ctx.escapeHtml(topic)}</strong></span>
          <span class="home-chapter-end"><span class="hero-pill home-chapter-count" aria-label="${done} trên ${count} ngày đã hoàn thành">${done}/${count} ngày xong</span>
            <i class="home-chapter-chevron" data-lucide="chevron-down" aria-hidden="true"></i></span>
        </summary>
        <ol class="home-days duo-path-wrap">
          ${days.map((day, offset) => {
            const isDone = completedDays.has(day.id);
            const isCurrent = day.id === current.id && !isDone;
            const kind = day.kind === 'curriculum' ? day.unitType : day.code;
            const tone = day.kind === 'comm' ? (day.category === 'office' ? 'sky' : 'amber')
              : day.kind === 'comm-review' ? 'indigo' : ({ Vocabulary: 'green', Review: 'amber', 'Progress Test': 'rose' }[kind] || 'indigo');
            const node = isDone ? 'done' : isCurrent ? 'current'
              : day.kind === 'comm-review' ? 'comm-review' : day.kind === 'comm' ? (day.category === 'office' ? 'comm-office' : 'comm') : 'upcoming';
            const icon = isDone ? '✓' : day.kind === 'comm-review' ? '🔁' : day.icon || `N${day.day}`;
            return `
              <li id="path-node-${day.id}" class="duo-node-row duo-offset-${offset % 4}">
                <button type="button" class="home-day" data-open-day="${day.id}" ${isCurrent ? 'aria-current="step"' : ''}>
                  <span class="duo-node-btn node-${node}">
                    ${isCurrent ? '<span class="duo-start-tag">BẮT ĐẦU</span>' : ''}
                    <span class="home-day-mark" aria-hidden="true">${icon}</span><span class="home-day-label">Ngày ${day.day}</span>
                  </span>
                  <span class="duo-node-card ${isDone ? 'is-done' : isCurrent ? 'is-current' : ''}">
                    <span class="home-day-meta">
                      <span class="badge badge-${tone}">${ctx.escapeHtml(kind)}</span>
                      <span class="badge badge-slate">${ctx.escapeHtml(day.pageRangeLabel)}</span>
                      ${isDone ? '<span class="badge badge-green home-day-status">✓ Đã xong</span>' : ''}
                    </span>
                    <strong>${ctx.escapeHtml(day.title)}</strong>
                    <span class="home-day-description">${ctx.escapeHtml(day.subtitle)}</span>
                  </span>
                </button>
              </li>`;
          }).join('')}
        </ol>
      </details>`;
  }

  function renderDailyPath() {
    if (ctx.ui.heroCapySrc === ctx.getCornerCapySrc()) ctx.ui.heroCapySrc = ctx.pickNextDistinctHeroCapy(ctx.ui.heroCapySrc);
    const curDay = ctx.getCurrentDayObj();
    const completedDays = new Set(ctx.state.completedDays);
    const rank = ctx.getRankInfo(ctx.state.xp);
    const allVocab = ctx.getAllVocab();
    const masteredVocab = allVocab.filter(v => ctx.getVocabStatus(v.id) === 'mastered').length;
    const dailyXp = ctx.state.dailyXp || 0;
    const finished = completedDays.size === ctx.DAILY_PLAN.length;
    const greeting = ctx.state.userName.trim() ? `Chào ${ctx.escapeHtml(ctx.state.userName.trim())}!` : 'Chào mừng bạn!';
    const filters = [
      { id: 'all', label: `Tất cả (${ctx.DAILY_PLAN.length})` },
      { id: 'curriculum', label: 'Giáo trình' },
      { id: 'comm', label: 'Giao tiếp' },
      { id: 'comm-review', label: 'Ôn giao tiếp' },
      { id: 'todo', label: 'Chưa học' }
    ];
    const chapterBounds = new Map();
    const chapters = new Map();
    for (const day of ctx.DAILY_PLAN) {
      if (!chapterBounds.has(day.chapter)) chapterBounds.set(day.chapter, { first: day, done: 0 });
      const bounds = chapterBounds.get(day.chapter);
      bounds.last = day;
      if (completedDays.has(day.id)) bounds.done += 1;
      const matches = ctx.ui.pathFilter === 'all' || ctx.ui.pathFilter === day.kind
        || (ctx.ui.pathFilter === 'todo' && !completedDays.has(day.id));
      if (!matches) continue;
      if (!chapters.has(day.chapter)) chapters.set(day.chapter, []);
      chapters.get(day.chapter).push(day);
    }
    const defaultOpenChapter = chapters.has(curDay.chapter) ? curDay.chapter : chapters.keys().next().value;

    return `
      <div class="hino-home">
        <div class="home-overview">
          <section class="home-hero hero-banner hero-flagship hero-bright-v53" id="bright-hero-stage" aria-labelledby="home-title">
            <div class="hero-bg-art" id="hero-bg-parallax" aria-hidden="true"></div>
            <div class="hero-bg-scrim" aria-hidden="true"></div>

            <div class="hero-bento-stage">
              <div class="hero-left-col">
                <div class="hero-masthead">
                  <div class="mast-left">
                    <h1 id="home-title">Học tiếng Anh <span class="hero-title-accent">mỗi ngày.</span></h1>
                  </div>
                </div>
                <div class="day-ticket">
                  <div class="ticket-top">
                    <div class="day-num-badge">
                      <small>NGÀY</small>
                      <strong>${curDay.day}</strong>
                    </div>
                    <div class="ticket-copy">
                      <div class="ticket-kicker">
                        <span>NHIỆM VỤ HÔM NAY · DESTINATION B1</span>
                        <span class="ticket-pct">${Math.round((completedDays.size / Math.max(1, ctx.DAILY_PLAN.length)) * 100)}% · ${completedDays.size}/${ctx.DAILY_PLAN.length}</span>
                      </div>
                      <h2>${ctx.escapeHtml(curDay.title)}</h2>
                      <p>${ctx.escapeHtml(curDay.kind === 'curriculum' ? curDay.subtitle : curDay.pageRangeLabel)}</p>
                    </div>
                  </div>

                  <div class="seg-track" aria-hidden="true">
                    ${(() => {
                      const filled = Math.max(1, Math.min(12, Math.round((completedDays.size / Math.max(1, ctx.DAILY_PLAN.length)) * 12)));
                      return Array.from({ length: 12 }, (_, idx) => `<i class="${idx < filled ? 'is-on' : ''}"></i>`).join('');
                    })()}
                  </div>

                  <div class="ticket-actions">
                    <button class="btn-launch home-cta" type="button" data-open-day="${curDay.id}">
                      <span aria-hidden="true">▶</span> ${finished ? 'Ôn lại' : 'Bắt đầu'} Ngày ${curDay.day}
                    </button>
                    <button class="btn-drill hero-quick-btn" type="button" data-tab="exercises">
                      ⚡ Luyện bài tập
                    </button>
                  </div>
                </div>
              </div>

              <div class="home-hero-art hero-mascot-open ${ctx.isUserAvatarSrc(ctx.ui.heroCapySrc) ? 'is-showing-user-avatar' : ''}">
                <div class="streak-strip is-v192-top" title="${finished ? 'Đã hoàn thành lộ trình B1!' : greeting}">
                  <button type="button" class="streak-fire" data-open-streak-popover="1" data-streak-tier="${ctx.getStreakTier(ctx.state.streak || 0).id}" title="Bấm xem các dạng tiến hóa chuỗi Streak">${ctx.renderStreakFlameSvg(ctx.getStreakTier(ctx.state.streak || 0), 20)}<span>${ctx.state.streak || 0} ngày</span><span class="streak-caret" aria-hidden="true">▾</span></button>
                  <div class="streak-days" aria-label="Nhịp học 7 ngày trong tuần">
                    ${(() => {
                      const labels = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
                      const todayIdx = (new Date().getDay() + 6) % 7;
                      const sCount = Math.min(7, Math.max(0, ctx.state.streak || 0));
                      return labels.map((lb, i) => {
                        const cls = i === todayIdx
                          ? 'is-today'
                          : (i < todayIdx && (todayIdx - i) <= sCount ? 'is-done' : '');
                        return `<span class="sday ${cls}">${lb}</span>`;
                      }).join('');
                    })()}
                  </div>
                </div>
                <button type="button" id="owl-mascot-btn" aria-label="Đổi tạo dáng HiNo Capybara">
                  <span class="capy-stage-shell ${ctx.isUserAvatarSrc(ctx.ui.heroCapySrc) ? 'is-showing-user-avatar' : ''}" data-capy-placement="hero">
                    <img class="mascot-capy-photo hero-mascot-img ${ctx.isUserAvatarSrc(ctx.ui.heroCapySrc) ? 'is-user-avatar-mode' : ''}" id="hero-capy-parallax" src="${ctx.ui.heroCapySrc}" alt="HiNo Capybara">
                    ${ctx.renderCapyAccessories(ctx.getActiveVietnamTheme().id, ctx.ui.heroCapySrc, 'hero')}
                  </span>
                </button>
                <span class="capy-xp-pill">⚡ +${dailyXp} / ${ctx.state.dailyGoal} XP</span>
              </div>
            </div>
          </section>

          <section class="card hino-world-map-card" aria-label="Bản đồ Thế giới 360 độ Destination B1">
            ${(() => {
              const chIds = Array.from(chapterBounds.keys()).sort((a, b) => a - b);
              const unlockedCh = Math.max(1, curDay.chapter || 1);
              const curChapBounds = chapterBounds.get(unlockedCh);
              const curChapRange = curChapBounds ? `Ngày ${curChapBounds.first.day}–${curChapBounds.last.day}` : `Ngày ${curDay.day}`;
              return `
                <div class="hino-wm-viewport" id="hino-world-map-viewport" data-unlocked-ch="${unlockedCh}" data-cur-day-id="${curDay.id}">
                  <div class="hino-wm-topbar">
                    <div class="hino-wm-title-pill">
                      <strong>Bản đồ Thế giới 360° · Destination B1</strong>
                      <span id="hino-wm-sub">Đang ở Chặng ${unlockedCh}/${Math.max(12, chIds.length)} (${curChapRange}) · Kéo 360° khám phá</span>
                    </div>
                    <div class="hino-wm-controls">
                      <button type="button" id="hino-wm-zoom-in" class="hino-wm-ctrl-btn" title="Phóng to">+</button>
                      <button type="button" id="hino-wm-zoom-out" class="hino-wm-ctrl-btn" title="Thu nhỏ">−</button>
                      <button type="button" id="hino-wm-reset" class="hino-wm-ctrl-btn" title="Về chặng đang học">🎯</button>
                    </div>
                  </div>
                  <div class="hino-wm-stage" id="hino-world-map-stage">
                    <img src="assets/big-update/world-map-4realms.webp?v=fix-225" alt="Bản đồ vùng chưa khám phá" class="hino-wm-img is-gray" draggable="false" />
                    <svg class="hino-wm-color-svg" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">
                      <defs>
                        <radialGradient id="hinoFogBrush">
                          <stop offset="0%" stop-color="white" stop-opacity="1"/>
                          <stop offset="68%" stop-color="white" stop-opacity="0.98"/>
                          <stop offset="86%" stop-color="white" stop-opacity="0.45"/>
                          <stop offset="100%" stop-color="white" stop-opacity="0"/>
                        </radialGradient>
                        <mask id="hinoFogMask">
                          <rect width="1600" height="900" fill="black"/>
                          <g id="hino-wm-fog-circles"></g>
                        </mask>
                      </defs>
                      <image href="assets/big-update/world-map-4realms.webp?v=fix-225" width="1600" height="900" mask="url(#hinoFogMask)" preserveAspectRatio="none" />
                    </svg>
                    <svg class="hino-wm-trail-svg" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">
                      <defs>
                        <linearGradient id="hinoTrailGoldGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                          <stop offset="0%" stop-color="#34d399"/>
                          <stop offset="48%" stop-color="#fde047"/>
                          <stop offset="100%" stop-color="#f97316"/>
                        </linearGradient>
                      </defs>
                      <path id="hino-wm-trail-locked-bg" fill="none" stroke="rgba(15,23,42,0.34)" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" />
                      <path id="hino-wm-trail-locked" fill="none" stroke="rgba(241,245,249,0.88)" stroke-width="5.5" stroke-dasharray="10 14" stroke-linecap="round" stroke-linejoin="round" />
                      <path id="hino-wm-trail-unlocked-glow" fill="none" stroke="rgba(250,204,21,0.44)" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" />
                      <path id="hino-wm-trail-unlocked" fill="none" stroke="url(#hinoTrailGoldGrad)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
                      <path id="hino-wm-trail-unlocked-spark" class="hino-wm-trail-spark" fill="none" stroke="rgba(255,255,255,0.92)" stroke-width="3.5" stroke-dasharray="8 22" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                    <div id="hino-wm-nodes" class="hino-wm-nodes"></div>
                  </div>
                  <div class="hino-wm-bottombar">
                    <div class="hino-wm-legend">
                      <span><i class="dot-done"></i>Đã mở màu</span>
                      <span><i class="dot-cur"></i>Đang học</span>
                      <span><i class="dot-lock"></i>Chưa khám phá</span>
                    </div>
                    <span class="hino-wm-hint">✋ Kéo 360° · Cuộn để Zoom</span>
                  </div>
                </div>
                <div class="hino-wm-actionbar">
                  <div class="hino-wm-action-info">
                    <span class="hino-wm-star">★</span>
                    <div>
                      <strong id="hino-wm-detail-title">Chặng ${unlockedCh} · Ngày ${curDay.day}: ${ctx.escapeHtml(curDay.title)}</strong>
                      <small id="hino-wm-detail-desc">Hoàn thành chặng để tan sương mù mở khóa vùng đất tiếp theo!</small>
                    </div>
                  </div>
                  <button type="button" class="btn-launch home-cta hino-wm-go-btn" data-open-day="${curDay.id}">Vào học ngay →</button>
                </div>
              `;
            })()}
          </section>

          <section class="card home-progress" aria-labelledby="home-progress-title">
            <div class="home-honor-board is-featured" aria-label="Bảng vàng thành tích và mục tiêu danh hiệu">
              <i class="honor-wm" data-lucide="award" width="72" height="72" aria-hidden="true"></i>
              <div class="honor-head">
                <span class="honor-title">
                  <img class="honor-title-3d-ico" src="assets/ranks/rank-trophy.webp?v=fix-225" alt="" aria-hidden="true" />
                  BẢNG VÀNG DANH HIỆU
                </span>
                <div class="honor-head-right">
                  <span class="honor-level-pill">Cấp ${rank.level}/${rank.totalLevels}</span>
                  <button type="button" class="honor-roadmap-btn" id="toggle-honor-roadmap-btn" aria-expanded="${ctx.ui.honorRoadmapOpen ? 'true' : 'false'}" title="Xem trước toàn bộ 14 danh hiệu & mốc XP target">
                    <span>${ctx.ui.honorRoadmapOpen ? 'Thu gọn ▴' : '14 mốc ▾'}</span>
                  </button>
                </div>
              </div>
              <div class="honor-crest-stage is-luxe-shields" aria-label="Huy hiệu danh hiệu hiện tại và mục tiêu kế tiếp">
                <div class="honor-crest is-current">
                  <span class="honor-shield-wrap">${renderHonorShieldSvg(rank.level, false)}</span>
                  <span class="honor-rank-kicker">ĐANG GIỮ</span>
                  <strong class="honor-crest-name">${ctx.escapeHtml(rank.current.title)}</strong>
                </div>
                ${rank.next ? `
                  <div class="honor-crest-bridge" aria-hidden="true">
                    <span class="honor-bridge-line"></span>
                    <span class="honor-bridge-arrow">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m13 17 5-5-5-5"/><path d="m6 17 5-5-5-5"/></svg>
                    </span>
                    <span class="honor-bridge-line"></span>
                  </div>
                  <div class="honor-crest is-target">
                    <span class="honor-shield-wrap">${renderHonorShieldSvg(rank.level + 1, true)}</span>
                    <span class="honor-rank-kicker is-next">MỤC TIÊU</span>
                    <strong class="honor-crest-name">${ctx.escapeHtml(rank.next.title)}</strong>
                  </div>` : `
                  <div class="honor-max-pill">ĐỈNH CAO TỐI THƯỢNG</div>`}
              </div>
              <div class="honor-bar-wrap">
                <div class="honor-bar"><i style="width:${rank.pct}%;"></i></div>
                <div class="honor-meta">
                  <span>${rank.next ? `Còn <strong>${(rank.next.min - ctx.state.xp).toLocaleString('vi-VN')} XP</strong> thăng hạng` : 'Đã chinh phục toàn bộ 14 danh hiệu!'}</span>
                  <span><strong>${ctx.state.xp.toLocaleString('vi-VN')}</strong>${rank.next ? ` / ${rank.next.min.toLocaleString('vi-VN')} XP` : ' XP'}</span>
                </div>
              </div>
              ${rank.upcoming ? `<div class="honor-upcoming"><span>Mốc kế tiếp: <strong>${rank.upcoming.icon} ${rank.upcoming.title}</strong> · ${rank.upcoming.min.toLocaleString('vi-VN')} XP</span></div>` : ''}
              <div class="honor-roadmap-panel is-floating-popover ${ctx.ui.honorRoadmapOpen ? 'is-open' : ''}" id="honor-roadmap-panel" role="dialog" aria-label="Lộ trình 14 danh hiệu" ${ctx.ui.honorRoadmapOpen ? '' : 'hidden'}>
                <div class="pop-head">
                  <div>
                    <strong>Lộ trình 14 danh hiệu</strong>
                    <small>Destination B1 → Đỉnh cao IELTS 5.0 (24.000 XP)</small>
                  </div>
                  <button type="button" class="pop-close" id="close-honor-roadmap-btn" aria-label="Đóng bảng lộ trình">✕</button>
                </div>
                <div class="pop-list honor-roadmap-list">
                  ${ctx.RANKS.map((r, idx) => {
                    const lv = idx + 1;
                    const isCurrent = idx === (rank.level - 1);
                    const isDone = idx < (rank.level - 1);
                    const isNextTarget = idx === rank.level;
                    const diffXp = Math.max(0, r.min - ctx.state.xp);
                    const rowCls = isCurrent ? 'is-current' : isDone ? 'is-done' : isNextTarget ? 'is-next' : 'is-locked';
                    const statusLabel = isDone
                      ? '✅ Đã đạt'
                      : isCurrent
                        ? '⭐ Đang giữ'
                        : `🎯 +${diffXp.toLocaleString('vi-VN')} XP`;
                    const iconSrc = ctx.RANK_3D_ASSETS[lv] || ctx.RANK_3D_ASSETS[1];
                    return `
                      <div class="pop-row ${rowCls}">
                        <span class="pop-ico"><img src="${iconSrc}" alt="LV.${lv}" loading="lazy" decoding="async" /></span>
                        <div class="pop-info">
                          <strong>LV.${lv} · ${ctx.escapeHtml(r.title)}</strong>
                          <span class="pop-status">${statusLabel}</span>
                        </div>
                        <span class="pop-xp">${r.min.toLocaleString('vi-VN')} XP</span>
                      </div>`;
                  }).join('')}
                </div>
              </div>
            </div>

            <div class="home-panel-head home-panel-head-sub">
              <h2 id="home-progress-title">Tiến độ của bạn</h2>
            </div>
            <div class="home-goal">
              <div class="home-metric-text"><span>Mục tiêu hôm nay</span><strong>${dailyXp}<small> / ${ctx.state.dailyGoal} XP</small></strong></div>
              <progress value="${Math.min(dailyXp, ctx.state.dailyGoal)}" max="${ctx.state.dailyGoal}" aria-label="Mục tiêu XP hôm nay"></progress>
            </div>
            ${renderWeeklyProgressChart()}
            <details class="home-settings" ${ctx.ui.homeSettingsOpen ? 'open' : ''}>
              <summary><i data-lucide="sliders-horizontal" aria-hidden="true"></i> Tùy chỉnh &amp; Sao lưu <i data-lucide="chevron-down" aria-hidden="true"></i></summary>
              <div class="home-settings-fields">
                <span class="home-rank-next">${rank.next ? `Còn ${rank.next.min - ctx.state.xp} XP lên hạng ${rank.next.title}` : 'Đã đạt hạng tối đa'}<progress value="${rank.pct}" max="100" aria-label="Tiến độ lên hạng"></progress></span>
                <label for="dash-name-input">Tên hiển thị</label>
                <input id="dash-name-input" class="input-field" placeholder="Tên của bạn" value="${ctx.escapeHtml(ctx.state.userName)}">
                <label for="dash-goal-select">Mục tiêu XP mỗi ngày</label>
                <select id="dash-goal-select" class="select-field">
                  ${[30, 60, 100].map(goal => `<option value="${goal}" ${ctx.state.dailyGoal === goal ? 'selected' : ''}>${goal} XP/ngày</option>`).join('')}
                </select>
                <div class="home-backup-row">
                  <button type="button" class="btn-3d btn-white btn-sm" data-export-json="1" title="Tải file JSON sao lưu toàn bộ tiến độ học">💾 Xuất JSON</button>
                  <button type="button" class="btn-3d btn-white btn-sm" data-import-json="1" title="Khôi phục tiến độ từ file JSON đã sao lưu">📥 Nhập JSON</button>
                </div>
              </div>
            </details>
          </section>
        </div>

        <div class="home-discover is-v189-balanced">
          <section class="card hino-v190-realm-deck" aria-label="Lộ trình 121 ngày và 4 Vùng Đất Chinh Phục">
            ${(() => {
              const totalDays = Math.max(1, ctx.DAILY_PLAN.length);
              const doneCount = completedDays.size;
              const pct = Math.round((doneCount / totalDays) * 100);
              const ringCirc = 157.1;
              const ringOffset = (ringCirc * (1 - Math.min(1, doneCount / totalDays))).toFixed(1);
              const fc = ctx.computePaceForecast(doneCount, totalDays, ctx.state.dailyHistory || {});
              const dotColor = { all: '#0f172a', curriculum: '#4f46e5', comm: '#0ea5e9', 'comm-review': '#10b981', todo: '#f59e0b' };
              const realms = [
                { id: 1, icon: '🌿', name: 'Thung Lũng A2+', sub: 'Chặng 1–3 · Nền tảng', chs: [1,2,3], tone: 'emerald' },
                { id: 2, icon: '🌸', name: 'Cao Nguyên B1', sub: 'Chặng 4–8 · Tăng tốc', chs: [4,5,6,7,8], tone: 'amber' },
                { id: 3, icon: '❄️', name: 'Đỉnh Tuyết B1+', sub: 'Chặng 9–12 · Bứt phá', chs: [9,10,11,12], tone: 'sky' },
                { id: 4, icon: '🏰', name: 'Thành Trì 5.0', sub: 'Về đích IELTS 5.0', chs: [12], tone: 'violet', isGoal: true }
              ];
              return `
                <div class="v190-rd-hero">
                  <div class="v190-rd-hero-left">
                    <div class="v190-rd-ring">
                      <svg viewBox="0 0 62 62"><circle cx="31" cy="31" r="25" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="5.5"/><circle cx="31" cy="31" r="25" fill="none" stroke="#34d399" stroke-width="5.5" stroke-linecap="round" stroke-dasharray="${ringCirc}" stroke-dashoffset="${ringOffset}"/></svg>
                      <div class="v190-rd-ring-lbl"><strong>${pct}%</strong><span>${doneCount}/${totalDays}</span></div>
                    </div>
                    <div>
                      <span class="v190-rd-kicker">DESTINATION B1 · 4 VÙNG ĐẤT CHINH PHỤC</span>
                      <h3 id="home-path-title" class="v190-rd-title">Lộ trình ${totalDays} ngày · ${ctx.escapeHtml(fc.etaLabel)}</h3>
                    </div>
                  </div>
                  <button class="v190-rd-cta" type="button" id="jump-current-day-btn">🚀 Tiếp tục Ngày ${curDay.day} →</button>
                </div>

                <div class="v190-rd-filters" role="group" aria-label="Lọc lộ trình" data-scroll-preserve="path-filters">
                  ${filters.map(({ id, label }) => `<button type="button" class="hino-v58-ftab ${ctx.ui.pathFilter === id ? 'active' : ''}" data-path-filter="${id}" aria-pressed="${ctx.ui.pathFilter === id}">${id !== 'all' ? `<i class="fdot" style="background:${dotColor[id] || '#64748b'}"></i>` : ''}${label}</button>`).join('')}
                </div>

                <div class="v190-rd-grid">
                  ${realms.map(rm => {
                    let rDone = 0, rTot = 0;
                    rm.chs.forEach(c => {
                      const b = chapterBounds.get(c);
                      if (b) { rDone += (b.done || 0); rTot += (b.last.day - b.first.day + 1); }
                    });
                    const rPct = rTot ? Math.round((rDone / rTot) * 100) : 0;
                    return `
                      <div class="v190-biome-card is-${rm.tone}">
                        <div class="v190-biome-top">
                          <div class="v190-biome-title">
                            <span class="v190-biome-ico">${rm.icon}</span>
                            <div>
                              <strong>${rm.name}</strong>
                              <small>${rm.sub}</small>
                            </div>
                          </div>
                          <span class="v190-biome-pct">${rPct}%</span>
                        </div>
                        <div class="v190-biome-bar"><i style="width:${Math.max(rPct > 0 ? 8 : 0, rPct)}%;"></i></div>
                        <div class="v190-biome-pills">
                          ${rm.chs.map(c => {
                            const b = chapterBounds.get(c);
                            const cnt = b ? (b.last.day - b.first.day + 1) : 10;
                            const d = b ? (b.done || 0) : 0;
                            const stCls = d >= cnt && cnt > 0 ? 'is-done' : c === curDay.chapter ? 'is-cur' : '';
                            return `<button type="button" class="v190-ch-pill ${stCls}" data-jump-chapter="${c}" title="Chặng ${c} (${d}/${cnt} ngày)">${rm.isGoal ? '🏆 5.0' : 'C' + c}</button>`;
                          }).join('')}
                        </div>
                      </div>`;
                  }).join('')}
                </div>
              `;
            })()}
          </section>
          ${renderDailyQuestsCard()}
        </div>

        <section class="home-path" aria-labelledby="home-path-title">
          <div class="home-chapters">
            ${Array.from(chapters, ([chapter, days]) => renderHomeChapter(chapter, days, curDay, completedDays, chapterBounds.get(chapter), defaultOpenChapter)).join('')
              || '<p class="card">Bạn đã hoàn thành tất cả các ngày trong lộ trình.</p>'}
          </div>
        </section>
      </div>
    `;
  }

  function renderTabHeroBanner() {
    // Unified into the persistent color-morphing #hino-unified-header so switching tabs never jumps!
    return '';
  }

  function renderPdfStudy() {
    return ctx.renderPdfStudyView({
      ui: ctx.ui, state: ctx.state, CURRICULUM: ctx.CURRICULUM, REFERENCE_APPENDIX: ctx.REFERENCE_APPENDIX, getBookPageMeta: ctx.getBookPageMeta, getDayById: ctx.getDayById,
      renderTabHeroBanner, escapeHtml: ctx.escapeHtml, renderTheoryPagePanel, renderExercisePagePanel,
      renderNotesPanel, renderQuickCapturePanel
    });
  }

  function splitOutsideParens(str, splitChars) {
    const out = [];
    let cur = '';
    let depth = 0;
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (ch === '(') depth++;
      else if (ch === ')' && depth > 0) depth--;
      if (depth === 0 && splitChars.includes(ch)) {
        if (cur.trim()) out.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }

  function splitSentencesOutsideParens(str) {
    const out = [];
    let cur = '';
    let depth = 0;
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (ch === '(') depth++;
      else if (ch === ')' && depth > 0) depth--;
      const next = str[i + 1] || '';
      const isSentenceEnd = depth === 0 && (
        ch === ';' ||
        ch === '·' ||
        (ch === '.' && (next === ' ' || next === ''))
      );
      if (isSentenceEnd) {
        if (ch === '.') cur += ch;
        if (cur.trim()) out.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }

  function renderTheoryCardBody(title, body) {
    const cleanBody = String(body || '').trim();
    if (!cleanBody) return '';

    const isVocabListTitle = /vocabulary|phrasal|prepositional|pattern|word formation|collocation|từ vựng|cụm động từ|giới từ|cấu tạo từ/i.test(String(title || ''));
    const commaParts = splitOutsideParens(cleanBody.replace(/\.$/, ''), [',', ';']);
    const looksLikeVocabList = isVocabListTitle || (
      commaParts.length >= 3 &&
      commaParts.filter(p => /^[A-Za-z'/\-\s+]+(?:\([^)]+\))?$/.test(p)).length >= Math.ceil(commaParts.length * 0.6)
    );

    if (looksLikeVocabList && commaParts.length >= 2) {
      return `
        <div class="theory-row-list">
          ${commaParts.map(raw => {
            const item = raw.replace(/\.$/, '').trim();
            const m = item.match(/^(.+?)\s*\(([^)]+)\)\s*$/);
            const term = m ? m[1].trim() : item;
            const meaning = m ? m[2].trim() : '';
            const speakText = term.replace(/\b(sb|sth)\b/gi, '').replace(/\+\s*V-ing|\+\s*to V/gi, '').trim();
            return `
              <div class="theory-item-row">
                <div class="theory-item-main">
                  <span style="color:var(--indigo);font-weight:900;">•</span>
                  <span class="theory-item-term en-text">${ctx.escapeHtml(term)}</span>
                  ${meaning ? `<span class="theory-item-meaning">— ${ctx.escapeHtml(meaning)}</span>` : ''}
                </div>
                ${/[A-Za-z]{2,}/.test(speakText) ? `<button type="button" class="icon-btn" style="width:26px;height:26px;border-radius:8px;flex-shrink:0;" data-speak="${ctx.escapeHtml(speakText)}" title="Nghe phát âm">🔊</button>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    const lines = splitSentencesOutsideParens(cleanBody);
    if (lines.length >= 2) {
      return `
        <div class="theory-row-list">
          ${lines.map(line => `
            <div class="theory-bullet-row">
              <span style="color:var(--indigo);font-weight:900;flex-shrink:0;">▸</span>
              <span>${ctx.escapeHtml(line)}</span>
            </div>
          `).join('')}
        </div>
      `;
    }

    return `<div style="font-size:13px;line-height:1.55;">${ctx.escapeHtml(cleanBody)}</div>`;
  }

  function renderTheoryPagePanel(unit, pageNum) {
    const lesson = ctx.INTERACTIVE_LESSONS[unit.id];
    const examples = ctx.THEORY_REAL_EXAMPLES[unit.id] || [];
    const nextExPage = pageNum + 1;

    return `
      <div class="stack-md" data-scroll-preserve="theory-panel" style="max-height:640px;overflow-y:auto;padding-right:6px;">
        <!-- Grammar / Vocab Explanation Cards -->
        ${lesson ? `
          <div class="stack-md" style="gap:10px;">
            <div style="font-weight:900;font-size:14px;color:var(--indigo-text);" class="capy-heading-row">${capyMini('study')} Giải thích trọng tâm bằng tiếng Việt</div>
            ${lesson.cards.map(c => `
              <div class="lesson-box tone-${c.tone}" style="padding:12px 14px;">
                <div style="font-weight:900;font-size:13.5px;margin-bottom:4px;">${ctx.escapeHtml(c.title)}</div>
                ${renderTheoryCardBody(c.title, c.body)}
              </div>
            `).join('')}
          </div>
        ` : ''}

        <!-- Real-Life Practical Examples with Vietnamese Translation -->
        ${examples.length > 0 ? `
          <div class="stack-md" style="gap:10px;padding-top:6px;border-top:2px dashed var(--border);">
            <div style="font-weight:900;font-size:14px;color:var(--green-text);" class="capy-heading-row">${capyMini('camera')} Ví dụ thực tế dễ hình dung (${examples.length} tình huống)</div>
            ${examples.map(ex => `
              <div style="padding:12px 14px;border-radius:16px;background:var(--surface-subtle);border:2px solid var(--border);" class="stack-md">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                  <span class="badge badge-sky">${ctx.escapeHtml(ex.situation)}</span>
                  <button type="button" class="btn-3d btn-white btn-sm" style="padding:3px 9px;font-size:11px;" data-speak="${ctx.escapeHtml(ex.en)}">🔊 Nghe</button>
                </div>
                <div style="font-weight:800;font-size:14px;color:var(--text-primary);">"${ctx.escapeHtml(ex.en)}"</div>
                <div style="font-size:13px;color:var(--indigo-text);font-weight:700;">→ ${ctx.escapeHtml(ex.vi)}</div>
                <div style="font-size:12px;color:var(--text-secondary);">💡 ${ctx.escapeHtml(ex.note)}</div>
              </div>
            `).join('')}
          </div>
        ` : ''}

        <!-- 3-Question Quick Check -->
        ${lesson?.quiz ? `
          <div class="stack-md" style="gap:10px;padding-top:6px;border-top:2px dashed var(--border);">
            <div style="font-weight:900;font-size:14px;">⚡ Hiểu bài chưa? Kiểm tra nhanh 3 câu (+10 XP/câu)</div>
            ${lesson.quiz.map((qObj, qi) => {
              const key = `${lesson.id}-${qi}`;
              const picked = ctx.ui.lessonQuizAnswers[key];
              const hasPicked = picked !== undefined;
              const isOk = picked === qObj.answer;
              return `
                <div style="padding:12px 14px;border-radius:14px;background:var(--surface-subtle);border:2px solid ${hasPicked ? (isOk ? 'var(--green)' : 'var(--rose)') : 'var(--border)'};">
                  <div style="font-weight:800;font-size:13px;margin-bottom:8px;">${ctx.escapeHtml(qObj.q)}</div>
                  <div style="display:flex;flex-wrap:wrap;gap:6px;">
                    ${qObj.options.map((opt, oi) => {
                      let cls = 'btn-white';
                      if (hasPicked) {
                        if (oi === qObj.answer) cls = 'btn-green';
                        else if (oi === picked) cls = 'btn-rose';
                      }
                      return `<button type="button" class="btn-3d ${cls} btn-sm" data-lesson-quiz="${lesson.id}" data-qi="${qi}" data-oi="${oi}" ${hasPicked ? 'disabled' : ''}>${ctx.escapeHtml(opt)}</button>`;
                    }).join('')}
                  </div>
                  ${hasPicked ? `<div style="margin-top:6px;font-size:12px;font-weight:700;color:${isOk ? 'var(--green-text)' : 'var(--rose-text)'};">${isOk ? '✓ Đúng! ' : '✗ Chưa đúng! '}${ctx.escapeHtml(qObj.explain)}</div>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        ` : ''}

        <div style="padding-top:8px;border-top:2px solid var(--border);display:flex;justify-content:flex-end;">
          <button type="button" class="btn-3d btn-green btn-sm" data-goto-page="${nextExPage}">
            Sang trang bài tập (Tr. ${nextExPage}) →
          </button>
        </div>
      </div>
    `;
  }

  function renderExercisePagePanel(unit, pageNum) {
    const bk = ctx.BOOK_KEYS[unit.id];
    const partsOnPage = bk ? bk.parts.filter(p => p.page === pageNum) : [];
    const draft = (ctx.state.bookDrafts || {})[unit.id] || {};
    const grade = ctx.ui.pageGraded[pageNum] || null;
    const savedBest = (ctx.state.pageScores || {})[pageNum] || null;

    const totalOnPage = partsOnPage.reduce((s, p) => s + p.items.length, 0);
    const filledOnPage = partsOnPage.reduce((s, p) => s + p.items.filter(it => (draft[`${p.letter}:${it.q}`] || '').trim()).length, 0);

    return `
      <div class="stack-md">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div style="font-size:12.5px;color:var(--text-secondary);font-weight:700;">
            Đối chiếu đề bài bên trang sách <strong>Tr. ${pageNum}</strong> và gõ đáp án vào ô tương ứng (nhấn <kbd style="padding:1px 5px;border:1px solid var(--border-strong);border-radius:5px;">Enter</kbd> sang ô tiếp).
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <span class="badge badge-indigo" id="page-filled-badge">Đã điền ${filledOnPage}/${totalOnPage}</span>
            ${savedBest ? `<span class="badge ${savedBest.pct >= 80 ? 'badge-green' : 'badge-amber'}">🏆 ${savedBest.score}/${savedBest.total} (${savedBest.pct}%)</span>` : ''}
          </div>
        </div>

        ${grade ? `
          <div class="animate-pop" style="padding:12px 14px;border-radius:16px;background:${grade.pct >= 80 ? 'var(--green-soft)' : 'var(--amber-soft)'};border:2px solid ${grade.pct >= 80 ? 'var(--green)' : 'var(--amber)'};font-weight:900;font-size:13.5px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;">
            <span>📊 Trang ${pageNum}: ${grade.score} / ${grade.total} câu đúng (${grade.pct}%) ${grade.pct >= 80 ? '— Tuyệt vời! (+20 XP) 🎉' : '— Xem phần sửa lỗi màu đỏ bên dưới!'}</span>
          </div>
        ` : ''}

        <div class="stack-md" data-scroll-preserve="exercise-panel" style="max-height:68vh;min-height:460px;overflow-y:auto;padding-right:6px;">
          ${partsOnPage.map(part => {
            const isLongPart = part.items.some(it => String(it.answer || '').length >= 24);
            return `
            <div class="stack-md" style="gap:8px;">
              <div class="wb-part-header">
                <span>${ctx.escapeHtml(part.title)}</span>
                <span class="badge badge-slate" style="font-size:11px;">${part.items.length} ô</span>
              </div>

              <div class="ans-only-grid ${isLongPart ? 'is-long-ans' : ''}">
                ${part.items.map(it => {
                  const key = `${part.letter}:${it.q}`;
                  const val = draft[key] || '';
                  const res = grade ? grade.details[key] : null;
                  return `
                    <div class="ans-cell ${res ? (res.ok ? 'correct' : 'wrong') : ''}">
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;">
                        <span class="badge ${res ? (res.ok ? 'badge-green' : 'badge-rose') : 'badge-indigo'}">${ctx.escapeHtml(part.letter)}${ctx.escapeHtml(it.q)}</span>
                      </div>
                      <textarea rows="1" class="input-field wb-field bk-field bk-auto-grow en-text"
                        data-bk-unit="${unit.id}" data-bk-key="${key}" data-bk-page="${pageNum}"
                        placeholder="Câu ${ctx.escapeHtml(it.q)}..." autocomplete="off">${ctx.escapeHtml(val)}</textarea>
                      ${res ? (res.ok
                        ? `<div style="font-size:11.5px;font-weight:900;color:var(--green-text);">✓ Đúng!</div>`
                        : `<div style="font-size:11.5px;font-weight:900;color:var(--rose-text);line-height:1.35;">✗ Sửa: <span class="en-text" style="text-decoration:underline;">${ctx.escapeHtml(it.answer)}</span></div>`
                      ) : ''}
                      ${res?.iCaseWarn ? `<div class="i-case-warn">⚠️ Chữ "I" (tôi) tiếng Anh luôn viết HOA (khác "i" ngắn tiếng Việt)!</div>` : ''}
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          `;
          }).join('')}
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:8px;border-top:2px solid var(--border);">
          <button type="button" class="btn-3d btn-green btn-sm" data-grade-page="${pageNum}" data-grade-unit="${unit.id}">
            ✓ Chấm đáp án trang Tr. ${pageNum} (${totalOnPage} câu)
          </button>
          <button type="button" class="btn-3d btn-white btn-sm" data-reset-page="${pageNum}" data-reset-unit="${unit.id}">🔄 Làm lại trang này</button>
          ${pageNum < 256 ? `<button type="button" class="btn-3d btn-indigo btn-sm" style="margin-left:auto;" data-goto-page="${pageNum + 1}">Trang sau (Tr. ${pageNum + 1}) →</button>` : ''}
        </div>
      </div>
    `;
  }

  function renderNotesPanel(unit) {
    const note = ctx.state.unitNotes[unit.id] || '';
    return `
      <div class="stack-md">
        <div style="font-weight:800;font-size:13.5px;">Ghi chú cần nhớ cho ${ctx.escapeHtml(unit.code)}:</div>
        <textarea id="unit-note-textarea" data-note-unit="${unit.id}" class="textarea-field" placeholder="Ghi công thức, mẫu câu hay quên của ${ctx.escapeHtml(unit.code)}...">${ctx.escapeHtml(note)}</textarea>
        <div style="font-size:12px;color:var(--green-text);font-weight:700;">✓ Tự động lưu ngay khi gõ</div>
      </div>
    `;
  }

  function renderQuickCapturePanel(unit, sourceLabel = '') {
    const label = sourceLabel || unit?.code || `Tr. ${ctx.ui.currentPage}`;
    return `
      <form id="pdf-capture-form" data-cap-source="${ctx.escapeHtml(label)}" class="stack-md">
        <div style="font-size:13px;color:var(--text-secondary);">Gặp từ mới trong <strong>${ctx.escapeHtml(label)}</strong>? Gõ từ tiếng Anh để AI tự điền đủ 5 mục & bắt ngay vào Kho Từ Vựng:</div>
        <div style="display:grid;grid-template-columns:1fr 125px;gap:8px;">
          <input id="cap-word" class="input-field en-text" required placeholder="Từ / cụm từ tiếng Anh *">
          <select id="cap-pos" class="select-field" style="width:100%;" title="Loại từ">
            <option value="v">v (động từ)</option>
            <option value="n">n (danh từ)</option>
            <option value="adj">adj (tính từ)</option>
            <option value="adv">adv (trạng từ)</option>
            <option value="phr v">phr v</option>
            <option value="phr">phr (cụm)</option>
            <option value="prep">prep</option>
            <option value="conj">conj</option>
            <option value="idiom">idiom</option>
          </select>
        </div>
        <div id="cap-pos-chips" class="pos-suggest-chips hidden"></div>
        <div style="display:grid;grid-template-columns:1fr 140px;gap:8px;">
          <input id="cap-meaning" class="input-field" required placeholder="Nghĩa tiếng Việt (AI tự điền)">
          <input id="cap-ipa" class="input-field" placeholder="IPA (AI tự điền)">
        </div>
        <input id="cap-example" class="input-field en-text" placeholder="Câu ví dụ tiếng Anh (AI tự điền trong 1–3s...)">
        <input id="cap-example-vi" class="input-field" style="font-size:12.5px;" placeholder="→ Dịch nghĩa câu ví dụ (AI tự điền)">
        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:4px;flex-wrap:wrap;">
            <label style="font-size:11.5px;font-weight:800;color:var(--text-secondary);">Mẹo nhớ / Giới từ đi kèm (tùy chọn)</label>
            <div style="display:flex;align-items:center;gap:6px;">
              <span id="cap-tip-ai-status" style="font-size:11px;font-weight:800;color:var(--indigo-text);"></span>
              <button type="button" id="cap-tip-regen-btn" class="btn-3d btn-white btn-sm" style="padding:2px 7px;font-size:10.5px;">✨ AI gợi ý</button>
            </div>
          </div>
          <input id="cap-tip" class="input-field" style="width:100%;" placeholder="Nhập từ ở trên, AI sẽ tự điền Loại từ, IPA, Ví dụ & Mẹo trong 1–3s...">
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" id="cap-clear-btn" class="btn-3d btn-white btn-sm" title="Hủy / Xóa từ đang nhập">✕ Thoát</button>
          <button type="submit" id="pdf-capture-submit-btn" class="btn-3d btn-green" style="flex:1;">+ Lưu vào Kho Từ Vựng (+10 XP)</button>
        </div>
      </form>
    `;
  }

  function getAiSession(commId) {
    if (!ctx.ui.aiSessions[commId]) {
      ctx.ui.aiSessions[commId] = {
        started: false,
        draftText: '',
        turnIdx: 0,
        maxTurns: 4,
        messages: [],
        listening: false,
        interimText: '',
        pendingVoice: null, // { text, confidence } waiting for user confirmation before sending
        evaluating: false,
        finished: false,
        sessionSummary: '',
        errorMsg: '',
        showKeyConfig: false,
        testingKey: false
      };
    }
    return ctx.ui.aiSessions[commId];
  }

  function initHomeWorldMap360() {
    const vp = document.getElementById('hino-world-map-viewport');
    const stage = document.getElementById('hino-world-map-stage');
    const nodesWrap = document.getElementById('hino-wm-nodes');
    const fogGroup = document.getElementById('hino-wm-fog-circles');
    const trailUnlocked = document.getElementById('hino-wm-trail-unlocked');
    const trailUnlockedGlow = document.getElementById('hino-wm-trail-unlocked-glow');
    const trailUnlockedSpark = document.getElementById('hino-wm-trail-unlocked-spark');
    const trailLocked = document.getElementById('hino-wm-trail-locked');
    const trailLockedBg = document.getElementById('hino-wm-trail-locked-bg');
    if (!vp || !stage || !nodesWrap || !fogGroup) return;

    const W = 1600, H = 900;
    const unlockedCh = Math.max(1, parseInt(vp.dataset.unlockedCh || '1', 10));
    const NODES = [
      { ch: 1,  label: 'C1',  realm: 'Vùng 1 · Thung lũng Xanh A2+',     x: 224,  y: 780, r: 235 },
      { ch: 2,  label: 'C2',  realm: 'Vùng 1 · Thung lũng Xanh A2+',     x: 542,  y: 584, r: 235 },
      { ch: 3,  label: 'C3',  realm: 'Vùng 1 · Thung lũng Xanh A2+',     x: 706,  y: 642, r: 235 },
      { ch: 4,  label: 'C4',  realm: 'Vùng 2 · Cao nguyên Hoa Đào B1',   x: 822,  y: 732, r: 240 },
      { ch: 5,  label: 'C5',  realm: 'Vùng 2 · Cao nguyên Hoa Đào B1',   x: 1000, y: 776, r: 240 },
      { ch: 6,  label: 'C6',  realm: 'Vùng 2 · Cao nguyên Hoa Đào B1',   x: 1374, y: 598, r: 240 },
      { ch: 7,  label: 'C7',  realm: 'Vùng 2 · Cao nguyên Hoa Đào B1',   x: 1192, y: 496, r: 240 },
      { ch: 8,  label: 'C8',  realm: 'Vùng 2 · Cao nguyên Hoa Đào B1',   x: 1016, y: 498, r: 240 },
      { ch: 9,  label: 'C9',  realm: 'Vùng 3 · Đỉnh Núi Tuyết B1+',      x: 738,  y: 416, r: 245 },
      { ch: 10, label: 'C10', realm: 'Vùng 3 · Đỉnh Núi Tuyết B1+',      x: 560,  y: 300, r: 245 },
      { ch: 11, label: 'C11', realm: 'Vùng 3 · Đỉnh Núi Tuyết B1+',      x: 768,  y: 198, r: 245 },
      { ch: 12, label: 'C12', realm: 'Vùng 3 · Đỉnh Núi Tuyết B1+',      x: 920,  y: 254, r: 245 },
      { ch: 13, label: '5.0', realm: 'Vùng 4 · Thành Trì Hoàng Kim 5.0', x: 1166, y: 364, r: 265, isGoal: true }
    ];

    // Exact cobblestone road centerline waypoints for smooth Catmull-Rom Cubic Bezier curves
    const ROAD_SEGMENTS = {
      1:  [[224,780],[282,742],[322,686],[382,628],[446,596],[496,586],[542,584]],
      2:  [[542,584],[608,592],[662,616],[706,642]],
      3:  [[706,642],[762,688],[822,732]],
      4:  [[822,732],[906,766],[1000,776]],
      5:  [[1000,776],[1100,766],[1186,734],[1248,684],[1338,650],[1370,626],[1374,598]],
      6:  [[1374,598],[1350,544],[1290,514],[1192,496]],
      7:  [[1192,496],[1104,498],[1016,498]],
      8:  [[1016,498],[924,486],[840,460],[738,416]],
      9:  [[738,416],[646,380],[582,342],[560,300]],
      10: [[560,300],[576,250],[648,214],[768,198]],
      11: [[768,198],[858,214],[920,254]],
      12: [[920,254],[992,306],[1076,348],[1166,364]]
    };

    const buildRoadPts = (maxCh) => {
      const pts = [];
      for (let ch = 1; ch < maxCh; ch++) {
        const seg = ROAD_SEGMENTS[ch];
        if (!seg) continue;
        if (pts.length) pts.push(...seg.slice(1));
        else pts.push(...seg);
      }
      return pts;
    };
    const catmullRomToSvg = (pts) => {
      if (pts.length < 2) return '';
      let d = `M ${pts[0][0]} ${pts[0][1]}`;
      for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[Math.max(0, i - 1)];
        const p1 = pts[i];
        const p2 = pts[i + 1];
        const p3 = pts[Math.min(pts.length - 1, i + 2)];
        const c1x = +(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1);
        const c1y = +(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1);
        const c2x = +(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1);
        const c2y = +(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1);
        d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2[0]} ${p2[1]}`;
      }
      return d;
    };

    fogGroup.innerHTML = NODES.filter(n => n.ch <= unlockedCh).map(n =>
      `<circle cx="${n.x}" cy="${n.y}" r="${n.r}" fill="url(#hinoFogBrush)" />`
    ).join('');

    const lockedD = catmullRomToSvg(buildRoadPts(13));
    const unlockedD = catmullRomToSvg(buildRoadPts(Math.min(13, unlockedCh)));
    if (trailLockedBg) trailLockedBg.setAttribute('d', lockedD);
    if (trailLocked) trailLocked.setAttribute('d', lockedD);
    if (trailUnlockedGlow) trailUnlockedGlow.setAttribute('d', unlockedD);
    if (trailUnlocked) trailUnlocked.setAttribute('d', unlockedD);
    if (trailUnlockedSpark) trailUnlockedSpark.setAttribute('d', unlockedD);

    nodesWrap.innerHTML = NODES.map(n => {
      const isDone = n.ch < unlockedCh;
      const isCur = n.ch === unlockedCh;
      const cls = isDone ? 'is-done' : isCur ? 'is-cur' : 'is-lock';
      const icon = n.isGoal ? '🏆' : isDone ? '✓' : isCur ? '★' : '🔒';
      return `
        <button type="button" class="hino-wm-node ${cls}" data-wm-ch="${n.ch}" data-jump-chapter="${Math.min(12, n.ch)}" style="left:${(n.x / W) * 100}%;top:${(n.y / H) * 100}%;" title="${n.label} · ${n.realm}">
          <span class="hino-wm-tile">${icon}</span>
          <span class="hino-wm-lbl">${n.label}</span>
        </button>
      `;
    }).join('');

    const getFitScale = () => {
      const vw = vp.clientWidth || 760;
      const vh = vp.clientHeight || 428;
      return Math.min(vw / W, vh / H);
    };
    let scale = getFitScale();
    let tx = 0, ty = 0;
    const focusNode = NODES.find(n => n.ch === unlockedCh) || NODES[0];
    const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

    const applyTransform = () => {
      const vw = vp.clientWidth || 760;
      const vh = vp.clientHeight || 428;
      const minScale = getFitScale();
      scale = clamp(scale, minScale, 1.85);
      const sw = W * scale;
      const sh = H * scale;
      if (sw <= vw) {
        tx = (vw - sw) / 2;
      } else {
        tx = clamp(tx, vw - sw, 0);
      }
      if (sh <= vh) {
        ty = (vh - sh) / 2;
      } else {
        ty = clamp(ty, vh - sh, 0);
      }
      stage.style.transformOrigin = '0 0';
      stage.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`;
    };

    const zoomAtCenter = (delta) => {
      const vw = vp.clientWidth || 760;
      const vh = vp.clientHeight || 428;
      const oldScale = scale;
      const nextScale = clamp(oldScale + delta, getFitScale(), 1.85);
      if (nextScale === oldScale) return;
      const cx = (vw / 2 - tx) / oldScale;
      const cy = (vh / 2 - ty) / oldScale;
      scale = nextScale;
      tx = vw / 2 - cx * scale;
      ty = vh / 2 - cy * scale;
      applyTransform();
    };

    const focusCurrentStage = () => {
      scale = Math.min(1.85, Math.max(getFitScale() * 1.55, 0.78));
      const vw = vp.clientWidth || 760;
      const vh = vp.clientHeight || 428;
      tx = vw / 2 - focusNode.x * scale;
      ty = vh / 2 - focusNode.y * scale;
      applyTransform();
    };
    focusCurrentStage();

    let dragging = false, activePtr = null, sx = 0, sy = 0, stx = 0, sty = 0;
    const onPointerDown = (e) => {
      if (e.target.closest('button')) return;
      e.preventDefault();
      dragging = true;
      activePtr = e.pointerId;
      sx = e.clientX; sy = e.clientY; stx = tx; sty = ty;
      vp.classList.add('is-dragging');
      try { vp.setPointerCapture(e.pointerId); } catch (_) {}
    };
    const onPointerMove = (e) => {
      if (!dragging || e.pointerId !== activePtr) return;
      e.preventDefault();
      tx = stx + (e.clientX - sx);
      ty = sty + (e.clientY - sy);
      applyTransform();
    };
    const onPointerUp = (e) => {
      if (e.pointerId !== activePtr) return;
      dragging = false;
      activePtr = null;
      vp.classList.remove('is-dragging');
      try { vp.releasePointerCapture(e.pointerId); } catch (_) {}
    };

    if (window._hinoWmAbort) window._hinoWmAbort.abort();
    const ac = new AbortController();
    window._hinoWmAbort = ac;
    const sig = ac.signal;
    vp.addEventListener('pointerdown', onPointerDown, { signal: sig });
    vp.addEventListener('pointermove', onPointerMove, { signal: sig });
    vp.addEventListener('pointerup', onPointerUp, { signal: sig });
    vp.addEventListener('pointercancel', onPointerUp, { signal: sig });
    vp.addEventListener('wheel', (e) => {
      e.preventDefault();
      zoomAtCenter(e.deltaY < 0 ? 0.14 : -0.14);
    }, { passive: false, signal: sig });
    window.addEventListener('resize', () => applyTransform(), { signal: sig });

    document.getElementById('hino-wm-zoom-in')?.addEventListener('click', () => zoomAtCenter(0.18), { signal: sig });
    document.getElementById('hino-wm-zoom-out')?.addEventListener('click', () => zoomAtCenter(-0.18), { signal: sig });
    document.getElementById('hino-wm-reset')?.addEventListener('click', () => focusCurrentStage(), { signal: sig });
  }

  return {
    capyMini,
    renderDailyQuestsCard,
    renderWeeklyProgressChart,
    renderHonorShieldSvg,
    renderHomeShortcuts,
    renderHomeVipBannerRow,
    renderHomeChapter,
    renderDailyPath,
    renderTabHeroBanner,
    renderPdfStudy,
    splitOutsideParens,
    splitSentencesOutsideParens,
    renderTheoryCardBody,
    renderTheoryPagePanel,
    renderExercisePagePanel,
    renderNotesPanel,
    renderQuickCapturePanel,
    getAiSession,
    initHomeWorldMap360
  };
}
