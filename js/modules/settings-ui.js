// HiNo English — Settings & Backup Hub, Account Auth Modal, Onboarding & Streak Popover UI Module (v222)
// Extracted from js/app.js with live context bridge for 0% UI/UX regression.

export function createSettingsUi(ctx) {
  function renderAccountAuthModal({ prefillUsername = '' } = {}) {
    const body = document.getElementById('account-auth-body');
    if (!body) return;

    if (ctx.activeAccount) {
      const initial = (ctx.activeAccount.displayName || ctx.activeAccount.username || 'U').trim().charAt(0).toUpperCase();
      const modeBadge = ctx.activeAccount.mode === 'cloud'
        ? '<span class="badge badge-indigo">☁️ Đồng bộ Cloud đa thiết bị</span>'
        : '<span class="badge badge-green">💻 Lưu tự động theo tài khoản</span>';
      const syncBadge = (ctx.activeAccount.mode === 'cloud' && !ctx.lastCloudSyncOk)
        ? `<span class="badge badge-amber" title="${ctx.escapeHtml(ctx.lastCloudSyncError)}">⚠️ Chỉ mới lưu trên máy (chưa lên Cloud)</span>`
        : ctx.hasUnsavedChanges
          ? '<span class="badge badge-amber">🟡 Đang đồng bộ thay đổi...</span>'
          : `<span class="badge badge-green">${ctx.activeAccount.mode === 'cloud' ? '☁️ Đã đồng bộ Cloud' : '✓ Đã lưu'} ${ctx.escapeHtml(ctx.formatTimeShort(ctx.lastCommittedAt) || 'vừa xong')}</span>`;
      const vocabMastered = Object.values(ctx.state.vocabStatus || {}).filter(v => v === 'mastered').length;
      const errorHtml = ctx.authModalError ? `<div class="auth-error-box">⚠️ ${ctx.escapeHtml(ctx.authModalError)}</div>` : '';
      const unlockedIds = Array.isArray(ctx.state.unlockedStickers) ? ctx.state.unlockedStickers : [];
      const unlockedSet = new Set(unlockedIds);
      if (!ctx.state.stickerUnlockedAt || typeof ctx.state.stickerUnlockedAt !== 'object') {
        ctx.state.stickerUnlockedAt = {};
      }
      const nowIso = new Date().toISOString();
      let tsAdded = false;
      for (const id of unlockedIds) {
        if (!ctx.state.stickerUnlockedAt[id]) {
          ctx.state.stickerUnlockedAt[id] = nowIso;
          tsAdded = true;
        }
      }
      if (tsAdded) {
        try { ctx.saveState(); } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
      }
      const unlockedBadges = ctx.COLLECTIBLE_STICKERS.filter(s => unlockedSet.has(s.id));
      const lockedBadges = ctx.COLLECTIBLE_STICKERS.filter(s => !unlockedSet.has(s.id));
      const formatBadgeTime = (iso) => {
        if (!iso) return 'Đã mở khóa';
        try {
          const d = new Date(iso);
          if (Number.isNaN(d.getTime())) return 'Đã mở khóa';
          const dd = String(d.getDate()).padStart(2, '0');
          const mm = String(d.getMonth() + 1).padStart(2, '0');
          const yyyy = d.getFullYear();
          const hh = String(d.getHours()).padStart(2, '0');
          const mi = String(d.getMinutes()).padStart(2, '0');
          return `${dd}/${mm}/${yyyy} · ${hh}:${mi}`;
        } catch (_) { return 'Đã mở khóa'; }
      };
      const streakTierNow = ctx.getStreakTier(ctx.state.streak || 0);
      const curRankNow = ctx.getRankInfo(ctx.state.xp || 0);
      const activeProfileTab = window.__hinoProfileModalTab || 'profile';
      const activeCollTab = window.__hinoCollSubTab || 'badges';
      if (!ctx.state.rankUnlockedAt || typeof ctx.state.rankUnlockedAt !== 'object') {
        ctx.state.rankUnlockedAt = {};
      }
      let rankTsAdded = false;
      const curXpNum = Number(ctx.state.xp || 0);
      ctx.RANKS.forEach((rk, i) => {
        const lv = i + 1;
        if (curXpNum >= rk.min && !ctx.state.rankUnlockedAt[lv]) {
          ctx.state.rankUnlockedAt[lv] = nowIso;
          rankTsAdded = true;
        }
      });
      if (rankTsAdded) {
        try { ctx.saveState(); } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
      }
      const unlockedRanksCount = ctx.RANKS.filter(rk => curXpNum >= rk.min).length;
      const renderStageCard = ({ src, alt, kicker, title, desc, timeText, stateCls, pillHtml }) => `
        <div class="hst-card ${stateCls}">
          <div class="hst-beam" aria-hidden="true"></div>
          <div class="hst-pedestal-wrap">
            <img class="hst-trophy-img" src="${src}" alt="${ctx.escapeHtml(alt)}" loading="lazy" decoding="async" />
            <div class="hst-pedestal" aria-hidden="true"></div>
          </div>
          <div class="hst-info">
            <div class="hst-kicker">${ctx.escapeHtml(kicker)}</div>
            <div class="hst-title">${ctx.escapeHtml(title)}</div>
            <div class="hst-desc">${desc}</div>
            ${timeText ? `<div class="hst-time">🕒 ${ctx.escapeHtml(timeText)}</div>` : ''}
            <div class="hst-pill-row">${pillHtml}</div>
          </div>
        </div>`;

      const rankStageItems = ctx.RANKS.map((rk, i) => {
        const lv = i + 1;
        const isCurrent = lv === curRankNow.level;
        const isUnlocked = curXpNum >= rk.min;
        const src = (typeof ctx.RANK_3D_ASSETS !== 'undefined' && ctx.RANK_3D_ASSETS[lv]) ? ctx.RANK_3D_ASSETS[lv] : 'assets/ranks/rank-trophy.webp?v=fix-225';
        return renderStageCard({
          src,
          alt: rk.title,
          kicker: `LV.${lv} / ${ctx.RANKS.length}`,
          title: rk.title,
          desc: `Mốc: <strong>${rk.min.toLocaleString('vi-VN')} XP</strong>`,
          timeText: isUnlocked ? formatBadgeTime(ctx.state.rankUnlockedAt[lv]) : '',
          stateCls: isCurrent ? 'is-current' : isUnlocked ? 'is-unlocked' : 'is-locked',
          pillHtml: isCurrent
            ? '<span class="hst-pill is-cur">👑 Đang giữ</span>'
            : isUnlocked
              ? '<span class="hst-pill is-ok">✓ Đã đạt</span>'
              : `<span class="hst-pill is-lock">🔒 +${(rk.min - curXpNum).toLocaleString('vi-VN')} XP</span>`
        });
      }).join('');
      // Duplicate track once for seamless infinite slow marquee loop
      const badgeStageItems = [...unlockedBadges, ...lockedBadges].map(b => {
        const isOwn = unlockedSet.has(b.id);
        return renderStageCard({
          src: b.img || 'assets/ranks/rank-trophy.webp?v=fix-225',
          alt: b.name || '',
          kicker: b.tier || 'Thành tựu',
          title: b.name || b.title || b.id,
          desc: ctx.escapeHtml(b.desc || b.requirement || 'Thành tựu HiNo English'),
          timeText: isOwn ? formatBadgeTime(ctx.state.stickerUnlockedAt[b.id]) : '',
          stateCls: isOwn ? 'is-unlocked' : 'is-locked',
          pillHtml: isOwn
            ? '<span class="hst-pill is-ok">✓ Đã mở</span>'
            : '<span class="hst-pill is-lock">🔒 Chưa mở</span>'
        });
      }).join('');
      const badgesStageHtml = `
        <div class="hst-stage" aria-label="Sân khấu 20 huy hiệu">
          <div class="hst-stage-glow" aria-hidden="true"></div>
          <div class="hst-viewport">
            <div class="hst-track is-badges-track">${badgeStageItems}${badgeStageItems}</div>
          </div>
          <div class="hst-hint">✨ Tự cuộn chậm · Rê chuột để dừng xem chi tiết huy hiệu</div>
        </div>`;
      const ranksListHtml = `
        <div class="hst-stage" aria-label="Sân khấu 14 danh hiệu">
          <div class="hst-stage-glow" aria-hidden="true"></div>
          <div class="hst-viewport">
            <div class="hst-track is-ranks-track">${rankStageItems}${rankStageItems}</div>
          </div>
          <div class="hst-hint">✨ Tự cuộn chậm · Rê chuột để dừng ngắm từng danh hiệu</div>
        </div>`;
      const streakDaysNum = Math.max(0, Number(ctx.state.streak || 0));
      const bestStreakNum = Math.max(streakDaysNum, Number(ctx.state.bestStreak || streakDaysNum));
      const unlockedStreaksCount = ctx.STREAK_EVOLUTION_TIERS.filter(t => bestStreakNum >= t.min).length;
      const streakStageItems = ctx.STREAK_EVOLUTION_TIERS.map(t => {
        const isCurrent = t.id === streakTierNow.id;
        const isUnlocked = bestStreakNum >= t.min;
        return renderStageCard({
          src: `assets/streaks/${t.id}.webp?v=fix-225`,
          alt: t.name,
          kicker: t.badge,
          title: t.name,
          desc: ctx.escapeHtml(t.desc),
          timeText: isCurrent ? `Hiện tại: ${streakDaysNum} ngày` : isUnlocked ? `Đã vượt mốc ${t.min} ngày` : '',
          stateCls: isCurrent ? 'is-current' : isUnlocked ? 'is-unlocked' : 'is-locked',
          pillHtml: isCurrent
            ? '<span class="hst-pill is-cur">🔥 Đang giữ</span>'
            : isUnlocked
              ? '<span class="hst-pill is-ok">✓ Đã đạt</span>'
              : `<span class="hst-pill is-lock">🔒 Cần ${t.min} ngày</span>`
        });
      }).join('');
      const streaksStageHtml = `
        <div class="hst-stage" aria-label="Sân khấu 8 ngọn lửa Streak 3D">
          <div class="hst-stage-glow" aria-hidden="true"></div>
          <div class="hst-viewport">
            <div class="hst-track is-streaks-track">${streakStageItems}${streakStageItems}</div>
          </div>
          <div class="hst-hint">✨ Tự cuộn chậm · Rê chuột để dừng ngắm 8 ngọn lửa 3D</div>
        </div>`;
      const badgesListHtml = unlockedBadges.length
        ? unlockedBadges.map(b => `
            <div class="auth-badge-item is-unlocked">
              <div class="auth-badge-ico is-real-medal"><img src="${b.img || 'assets/ranks/rank-trophy.webp?v=fix-225'}" alt="${ctx.escapeHtml(b.name || '')}" loading="lazy" decoding="async" /></div>
              <div class="auth-badge-copy">
                <div class="auth-badge-name">${ctx.escapeHtml(b.name || b.title || b.id)}</div>
                <div class="auth-badge-desc">${ctx.escapeHtml(b.desc || b.requirement || 'Thành tựu học tập HiNo English')}</div>
                <div class="auth-badge-time">🕒 Đạt được: <strong>${ctx.escapeHtml(formatBadgeTime(ctx.state.stickerUnlockedAt[b.id]))}</strong></div>
              </div>
              <span class="auth-badge-pill">Đã mở</span>
            </div>`).join('')
        : `<div class="auth-badge-empty">Chưa có huy hiệu nào được mở khóa. Hoàn thành 1 mục tiêu ngày hôm nay để nhận huy hiệu đầu tiên nhé!</div>`;
      const lockedListHtml = lockedBadges.length
        ? `<details class="auth-locked-details">
             <summary>🔒 Chưa mở khóa (${lockedBadges.length} huy hiệu)</summary>
             <div class="auth-badge-list is-locked-list">
               ${lockedBadges.map(b => `
                 <div class="auth-badge-item is-locked">
                   <div class="auth-badge-ico is-real-medal is-locked-medal"><img src="${b.img || 'assets/ranks/rank-trophy.webp?v=fix-225'}" alt="${ctx.escapeHtml(b.name || '')}" loading="lazy" decoding="async" /></div>
                   <div class="auth-badge-copy">
                     <div class="auth-badge-name">${ctx.escapeHtml(b.name || b.title || b.id)}</div>
                     <div class="auth-badge-desc">${ctx.escapeHtml(b.desc || b.requirement || 'Tiếp tục học để mở khóa')}</div>
                   </div>
                 </div>`).join('')}
             </div>
           </details>`
        : '';

      document.querySelector('#account-auth-modal .modal-box')?.classList.toggle('is-stage-wide', activeProfileTab === 'badges');
      body.innerHTML = `
        <div class="auth-mini-tabs" role="tablist">
          <button type="button" class="auth-mini-tab ${activeProfileTab === 'profile' ? 'is-active' : ''}" data-profile-subtab="profile">👤 Hồ sơ</button>
          <button type="button" class="auth-mini-tab ${activeProfileTab === 'badges' ? 'is-active' : ''}" data-profile-subtab="badges">🎖️ Huy hiệu &amp; Thành tựu <span>${unlockedBadges.length}/${ctx.COLLECTIBLE_STICKERS.length}</span></button>
        </div>

        <div class="auth-subpane" data-profile-pane="badges" style="${activeProfileTab === 'badges' ? '' : 'display:none;'}">
          <div class="auth-badge-summary">
            <div class="auth-bs-chip"><span>🎖️ Đã thu thập</span><strong>${unlockedBadges.length} / ${ctx.COLLECTIBLE_STICKERS.length}</strong></div>
            <div class="auth-bs-chip"><span>🏆 Danh hiệu V1</span><strong>${ctx.escapeHtml(curRankNow?.current?.title || 'Cấp ' + (curRankNow?.level || 1))}</strong></div>
            <div class="auth-bs-chip"><span>🔥 Dạng Streak</span><strong style="display:inline-flex;align-items:center;gap:4px;">${renderStreakFlameSvg(streakTierNow, 15)}${ctx.escapeHtml(streakTierNow.name)}</strong></div>
          </div>
          <div class="auth-coll-pills is-triple" role="tablist">
            <button type="button" class="auth-coll-pill ${activeCollTab === 'badges' ? 'is-active' : ''}" data-coll-subtab="badges">🎖️ Huy hiệu (${unlockedBadges.length}/${ctx.COLLECTIBLE_STICKERS.length})</button>
            <button type="button" class="auth-coll-pill ${activeCollTab === 'ranks' ? 'is-active' : ''}" data-coll-subtab="ranks">🏆 Danh hiệu (${unlockedRanksCount}/${ctx.RANKS.length})</button>
            <button type="button" class="auth-coll-pill ${activeCollTab === 'streaks' ? 'is-active' : ''}" data-coll-subtab="streaks">🔥 BST Streak (${unlockedStreaksCount}/${ctx.STREAK_EVOLUTION_TIERS.length})</button>
          </div>
          <div data-coll-pane="badges" style="${activeCollTab === 'badges' ? '' : 'display:none;'}">
            ${badgesStageHtml}
          </div>
          <div data-coll-pane="ranks" style="${activeCollTab === 'ranks' ? '' : 'display:none;'}">
            ${ranksListHtml}
          </div>
          <div data-coll-pane="streaks" style="${activeCollTab === 'streaks' ? '' : 'display:none;'}">
            ${streaksStageHtml}
          </div>
        </div>

        <div class="auth-subpane" data-profile-pane="profile" style="${activeProfileTab === 'profile' ? '' : 'display:none;'}">
        <div class="auth-account-card">
          <div class="auth-avatar-upload-wrap" id="account-avatar-trigger" title="Bấm để tải ảnh đại diện của bạn">
            <div class="auth-avatar-circle">
              ${ctx.getDisplayUserAvatarSrc() ? `<img src="${ctx.getDisplayUserAvatarSrc()}" alt="Avatar" />` : ctx.escapeHtml(initial)}
            </div>
            <span class="auth-avatar-cam-badge" aria-hidden="true">📷</span>
            <input type="file" id="account-avatar-file-input" accept="image/*" hidden />
          </div>
          <div style="min-width:0;flex:1;">
            <div style="font-weight:900;font-size:15.5px;color:var(--text-primary);">${ctx.escapeHtml(ctx.activeAccount.displayName || ctx.activeAccount.username)}</div>
            <div style="font-size:12.5px;color:var(--indigo-text);font-weight:800;word-break:break-all;">@${ctx.escapeHtml(ctx.activeAccount.username)}</div>
            <div class="auth-pro-meta-row">
              ${syncBadge || modeBadge}
            </div>
            <div class="auth-avatar-actions is-compact">
              <button type="button" id="account-avatar-upload-btn" class="auth-avt-btn">📷 Đổi ảnh</button>
              ${ctx.state.userAvatar ? '<button type="button" id="account-avatar-remove-btn" class="auth-avt-btn is-remove">🗑️ Xóa</button>' : ''}
            </div>
          </div>
        </div>

        <div class="auth-stats-grid is-kpi-pro">
          <div class="auth-kpi-tile is-kpi-route">
            <span class="auth-kpi-ico" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="6.5" cy="17.5" r="2.5" fill="currentColor" opacity=".24" stroke="currentColor" stroke-width="1.9"/><circle cx="17.5" cy="6.5" r="2.5" fill="currentColor" opacity=".24" stroke="currentColor" stroke-width="1.9"/><path d="M9 17.5h3.5a3.5 3.5 0 0 0 0-7H11a3.5 3.5 0 0 1 0-7h4" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg></span>
            <div class="auth-kpi-meta"><span class="auth-kpi-lbl">LỘ TRÌNH</span><strong class="auth-kpi-val">${(ctx.state.completedDays || []).length}/${ctx.DAILY_PLAN.length} ngày</strong></div>
          </div>
          <div class="auth-kpi-tile is-kpi-xp">
            <span class="auth-kpi-ico" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 3l2.4 5.2 5.6.7-4.1 3.9 1 5.7L12 15.8l-4.9 2.7 1-5.7-4.1-3.9 5.6-.7z" fill="currentColor" opacity=".24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg></span>
            <div class="auth-kpi-meta"><span class="auth-kpi-lbl">KINH NGHIỆM</span><strong class="auth-kpi-val">${(ctx.state.xp || 0).toLocaleString('vi-VN')} XP</strong></div>
          </div>
          <div class="auth-kpi-tile is-kpi-streak">
            <span class="auth-kpi-ico" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12.5 3.2c.6 2.8-.6 4.7-2 6.2-1.2 1.2-2.5 2.5-2.5 4.8a5.5 5.5 0 0 0 11 0c0-3.2-2-5.4-3.3-6.8-.3 1.5-1.1 2.3-2 2.6.5-2.2.3-4.8-1.2-6.8z" fill="currentColor" opacity=".24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg></span>
            <div class="auth-kpi-meta"><span class="auth-kpi-lbl">STREAK</span><strong class="auth-kpi-val">${ctx.state.streak || 1} ngày</strong></div>
          </div>
          <div class="auth-kpi-tile is-kpi-vocab">
            <span class="auth-kpi-ico" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4.5 6.5A2.5 2.5 0 0 1 7 4h11.5v15H7a2.5 2.5 0 0 0-2.5 2.5z" fill="currentColor" opacity=".18" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9.5 11.2l1.8 1.8 3.6-3.8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
            <div class="auth-kpi-meta"><span class="auth-kpi-lbl">ĐÃ THUỘC</span><strong class="auth-kpi-val">${vocabMastered} từ</strong></div>
          </div>
        </div>

        <div class="auth-pro-sync-note"><span class="auth-sync-vico" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M7.5 18h9.8a4.2 4.2 0 0 0 .7-8.3A5.8 5.8 0 0 0 6.8 8.2 4.5 4.5 0 0 0 7.5 18z" fill="currentColor" opacity=".2" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9.8 13.2l1.6 1.6 3.2-3.4" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg></span> Tự động lưu &amp; đồng bộ cho <strong>@${ctx.escapeHtml(ctx.activeAccount.username)}</strong></div>

        ${errorHtml}

        <div class="auth-pro-actions">
          <button type="button" id="account-save-now-btn" class="btn-3d btn-green btn-sm" style="flex:1;">💾 Lưu ngay</button>
          <button type="button" id="account-signout-btn" class="btn-3d btn-amber btn-sm" style="flex:1;">🚪 Đăng xuất</button>
        </div>

        <button type="button" id="account-open-onboarding-btn" class="auth-guide-reopen-btn is-compact">
          <span>📖</span>
          <span><strong>Hướng dẫn thiết lập</strong><small>API Key, sách PDF &amp; lưu ý nhanh</small></span>
          <span aria-hidden="true">→</span>
        </button>

        <details class="auth-pro-pass-box">
          <summary>🔐 Đổi mật khẩu</summary>
          <form id="account-change-pass-form" class="stack-sm" style="margin-top:10px;">
            <div>
              <label style="display:block;font-size:12px;font-weight:800;margin-bottom:4px;">Mật khẩu hiện tại</label>
              <div class="auth-pass-wrap">
                <input id="auth-cur-pass" type="password" class="input-field" required minlength="6" autocomplete="current-password" placeholder="Nhập mật khẩu hiện tại">
                <button type="button" class="auth-pass-toggle" data-toggle-pass="auth-cur-pass" aria-label="Hiện/ẩn mật khẩu">👁️</button>
              </div>
            </div>
            <div>
              <label style="display:block;font-size:12px;font-weight:800;margin-bottom:4px;">Mật khẩu mới (ít nhất 6 ký tự)</label>
              <div class="auth-pass-wrap">
                <input id="auth-new-pass" type="password" class="input-field" required minlength="6" autocomplete="new-password" placeholder="Nhập mật khẩu mới">
                <button type="button" class="auth-pass-toggle" data-toggle-pass="auth-new-pass" aria-label="Hiện/ẩn mật khẩu">👁️</button>
              </div>
            </div>
            <button type="submit" class="btn-3d btn-sky btn-sm" style="width:100%;">Cập nhật mật khẩu</button>
          </form>
        </details>
        </div>
      `;
      body.querySelectorAll('[data-profile-subtab]').forEach(btn => {
        btn.addEventListener('click', () => {
          const tab = btn.dataset.profileSubtab;
          window.__hinoProfileModalTab = tab;
          body.querySelectorAll('[data-profile-subtab]').forEach(b => b.classList.toggle('is-active', b.dataset.profileSubtab === tab));
          body.querySelectorAll('[data-profile-pane]').forEach(p => { p.style.display = p.dataset.profilePane === tab ? '' : 'none'; });
          document.querySelector('#account-auth-modal .modal-box')?.classList.toggle('is-stage-wide', tab === 'badges');
        });
      });
      body.querySelectorAll('[data-coll-subtab]').forEach(btn => {
        btn.addEventListener('click', () => {
          const sub = btn.dataset.collSubtab;
          window.__hinoCollSubTab = sub;
          body.querySelectorAll('[data-coll-subtab]').forEach(b => b.classList.toggle('is-active', b.dataset.collSubtab === sub));
          body.querySelectorAll('[data-coll-pane]').forEach(p => { p.style.display = p.dataset.collPane === sub ? '' : 'none'; });
        });
      });
      return;
    }

    document.querySelector('#account-auth-modal .modal-box')?.classList.remove('is-stage-wide');
    const knownAccounts = ctx.listKnownDeviceAccounts();
    const hasGuestData = ctx.hasMeaningfulProgress(ctx.state);
    const errorHtml = ctx.authModalError ? `<div class="auth-error-box">⚠️ ${ctx.escapeHtml(ctx.authModalError)}</div>` : '';

    const tabsHtml = `
      <div class="auth-tabs" role="tablist">
        <button type="button" role="tab" aria-selected="${ctx.authModalTab === 'login'}" class="auth-tab-btn ${ctx.authModalTab === 'login' ? 'is-active' : ''}" data-auth-tab="login">
          🔑 Đăng nhập
        </button>
        <button type="button" role="tab" aria-selected="${ctx.authModalTab === 'register'}" class="auth-tab-btn ${ctx.authModalTab === 'register' ? 'is-active' : ''}" data-auth-tab="register">
          ✨ Tạo tài khoản mới
        </button>
      </div>
    `;

    if (ctx.authModalTab === 'register') {
      const preserveBanner = hasGuestData ? `
        <div class="auth-preserve-banner">
          🎉 <strong>Giữ nguyên tiến độ hiện tại trên thiết bị!</strong><br>
          Thiết bị này đang có <strong>${(ctx.state.completedDays || []).length} ngày hoàn thành · ${ctx.state.xp || 0} XP</strong>. Khi bạn tạo tài khoản mới ngay bây giờ, toàn bộ tiến độ này sẽ được chuyển nguyên vẹn vào tài khoản của bạn!
        </div>
      ` : `
        <div style="padding:10px 12px;border-radius:12px;background:var(--indigo-soft);border:1.5px solid #a5b4fc;font-size:12.5px;line-height:1.55;color:var(--indigo-text);font-weight:700;">
          ✨ Tạo tài khoản web bằng <strong>Tên đăng nhập + Mật khẩu</strong> (không cần Gmail). Mọi tiến độ học tập sẽ được lưu riêng cho tài khoản của bạn!
        </div>
      `;

      body.innerHTML = `
        ${tabsHtml}
        ${preserveBanner}
        ${errorHtml}
        <form id="account-register-form" class="stack-sm">
          <div>
            <label style="display:block;font-size:12px;font-weight:800;margin-bottom:4px;">Tên đăng nhập *</label>
            <input id="auth-reg-username" type="text" class="input-field" style="width:100%;" required minlength="3" maxlength="32" autocomplete="username" placeholder="VD: kiettran, minh_anh01 (không dấu, không cách)">
          </div>
          <div>
            <label style="display:block;font-size:12px;font-weight:800;margin-bottom:4px;">Tên hiển thị (tùy chọn)</label>
            <input id="auth-reg-name" type="text" class="input-field" style="width:100%;" maxlength="40" value="${ctx.escapeHtml(ctx.state.userName || '')}" placeholder="VD: Kiệt Trần">
          </div>
          <div>
            <label style="display:block;font-size:12px;font-weight:800;margin-bottom:4px;">Mật khẩu * (tối thiểu 6 ký tự)</label>
            <div class="auth-pass-wrap">
              <input id="auth-reg-password" type="password" class="input-field" required minlength="6" maxlength="128" autocomplete="new-password" placeholder="Nhập mật khẩu">
              <button type="button" class="auth-pass-toggle" data-toggle-pass="auth-reg-password" aria-label="Hiện/ẩn mật khẩu">👁️</button>
            </div>
          </div>
          <div>
            <label style="display:block;font-size:12px;font-weight:800;margin-bottom:4px;">Nhập lại mật khẩu *</label>
            <div class="auth-pass-wrap">
              <input id="auth-reg-password2" type="password" class="input-field" required minlength="6" maxlength="128" autocomplete="new-password" placeholder="Nhập lại mật khẩu để xác nhận">
              <button type="button" class="auth-pass-toggle" data-toggle-pass="auth-reg-password2" aria-label="Hiện/ẩn mật khẩu">👁️</button>
            </div>
          </div>
          <button type="submit" id="auth-register-submit" class="btn-3d btn-green" style="width:100%;" ${ctx.authModalBusy ? 'disabled' : ''}>
            ${ctx.authModalBusy ? '⏳ Đang tạo tài khoản...' : (hasGuestData ? '✨ Tạo tài khoản & Giữ nguyên tiến độ' : '✨ Tạo tài khoản mới')}
          </button>
        </form>
      `;
      return;
    }

    const knownListHtml = knownAccounts.length ? `
      <div class="stack-sm">
        <div style="font-size:12px;font-weight:800;color:var(--text-secondary);">Tài khoản đã đăng nhập trên thiết bị này (chọn để điền nhanh tên đăng nhập):</div>
        ${knownAccounts.map(acc => `
          <div class="auth-saved-item">
            <div style="min-width:0;">
              <div style="font-weight:800;color:var(--text-primary);word-break:break-all;">👤 @${ctx.escapeHtml(acc.username)} ${acc.displayName && acc.displayName !== acc.username ? `<span style="font-weight:600;color:var(--text-muted);">(${ctx.escapeHtml(acc.displayName)})</span>` : ''}</div>
              <div style="font-size:11.5px;color:var(--text-muted);">${acc.daysDone} ngày · ${acc.xp} XP${acc.savedAt ? ` · lưu ${ctx.formatTimeShort(acc.savedAt)}` : ''}</div>
            </div>
            <button type="button" class="btn-3d btn-white btn-sm" data-prefill-username="${ctx.escapeHtml(acc.username)}">Chọn</button>
          </div>
        `).join('')}
      </div>
    ` : '';

      body.innerHTML = `
      ${tabsHtml}
      <div style="padding:10px 12px;border-radius:12px;background:var(--indigo-soft);border:1.5px solid #a5b4fc;font-size:12.5px;line-height:1.55;color:var(--indigo-text);font-weight:700;">
        🔑 Chỉ cần nhập đúng <strong>Tên đăng nhập</strong> và <strong>Mật khẩu</strong> — hệ thống sẽ tự mở đúng tiến độ học của tài khoản đó (không cần Gmail)!
      </div>
      ${errorHtml}
      <form id="account-login-form" class="stack-sm">
        <div>
          <label style="display:block;font-size:12px;font-weight:800;margin-bottom:4px;">Tên đăng nhập *</label>
          <input id="auth-login-username" type="text" class="input-field" style="width:100%;" required autocomplete="username" value="${ctx.escapeHtml(prefillUsername)}" placeholder="Nhập tên đăng nhập của bạn">
        </div>
        <div>
          <label style="display:block;font-size:12px;font-weight:800;margin-bottom:4px;">Mật khẩu *</label>
          <div class="auth-pass-wrap">
            <input id="auth-login-password" type="password" class="input-field" required minlength="6" autocomplete="current-password" placeholder="Nhập mật khẩu">
            <button type="button" class="auth-pass-toggle" data-toggle-pass="auth-login-password" aria-label="Hiện/ẩn mật khẩu">👁️</button>
          </div>
        </div>
        <button type="submit" id="auth-login-submit" class="btn-3d btn-green" style="width:100%;" ${ctx.authModalBusy ? 'disabled' : ''}>
          ${ctx.authModalBusy ? '⏳ Đang kiểm tra...' : '🔑 Đăng nhập & Học đúng tiến độ'}
        </button>
      </form>
      ${knownListHtml}
    `;
  }

  function renderStreakFlameSvg(tier, size = 20) {
    const s = Math.max(16, Math.round(size * 1.15));
    return `<span class="hino-streak-svg is-tier-${tier.id}" style="width:${s}px;height:${s}px;" aria-hidden="true"><img class="hino-streak-3d-img" src="assets/streaks/${tier.id}.webp?v=fix-225" alt="" loading="lazy" decoding="async" /></span>`;
  }

  function closeStreakEvolutionPopover() {
    const existing = document.getElementById('hino-streak-popover');
    if (existing) existing.remove();
  }

  function openStreakEvolutionPopover(anchorEl) {
    const existing = document.getElementById('hino-streak-popover');
    if (existing) {
      const sameAnchor = existing.dataset.anchorId && anchorEl && existing.dataset.anchorId === (anchorEl.id || anchorEl.className);
      existing.remove();
      if (sameAnchor) return;
    }

    const days = Math.max(0, Number(ctx.state.streak || 0));
    const best = Math.max(days, Number(ctx.state.bestStreak || days));
    const curIdx = ctx.STREAK_EVOLUTION_TIERS.reduce((acc, t, idx) => (days >= t.min ? idx : acc), 0);
    const curTier = ctx.STREAK_EVOLUTION_TIERS[curIdx];
    const nextTier = ctx.STREAK_EVOLUTION_TIERS[curIdx + 1] || null;
    const pctToNext = nextTier
      ? Math.max(6, Math.min(100, Math.round(((days - curTier.min) / Math.max(1, nextTier.min - curTier.min)) * 100)))
      : 100;

    const labels = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
    const todayIdx = (new Date().getDay() + 6) % 7;
    const activeCount = Math.min(days, todayIdx + 1);
    const weekHtml = labels.map((lb, i) => {
      const isToday = i === todayIdx;
      const isDone = i <= todayIdx && i > todayIdx - activeCount;
      return `<div class="stp-day ${isDone ? 'is-done' : ''} ${isToday ? 'is-today' : ''}">
        <span class="stp-day-dot">${isDone ? renderStreakFlameSvg(curTier, 15) : '·'}</span>
        <span class="stp-day-lbl">${lb}</span>
      </div>`;
    }).join('');

    const tiersHtml = ctx.STREAK_EVOLUTION_TIERS.map((t, idx) => {
      const isCurrent = idx === curIdx;
      const isUnlocked = days >= t.min;
      return `
        <div class="stp-tier-card ${isCurrent ? 'is-current' : isUnlocked ? 'is-unlocked' : 'is-locked'}">
          <div class="stp-tier-ico">${renderStreakFlameSvg(t, 30)}</div>
          <div class="stp-tier-info">
            <div class="stp-tier-name">${t.name}</div>
            <div class="stp-tier-req">${t.badge} · ${isCurrent ? 'Đang giữ' : isUnlocked ? 'Đã mở' : `Cần ${t.min} ngày`}</div>
          </div>
        </div>`;
    }).join('');

    const pop = document.createElement('div');
    pop.id = 'hino-streak-popover';
    pop.className = 'hino-streak-popover';
    pop.dataset.anchorId = anchorEl ? (anchorEl.id || anchorEl.className) : 'global';
    pop.innerHTML = `
      <div class="stp-head">
        <div class="stp-hero-ico">${renderStreakFlameSvg(curTier, 44)}</div>
        <div class="stp-hero-copy">
          <div class="stp-kicker">TIẾN HÓA CHUỖI STREAK · CẤP ${curIdx + 1}/8</div>
          <div class="stp-title">${curTier.name} <span>${days} ngày</span></div>
          <div class="stp-sub">${curTier.desc}</div>
        </div>
        <button type="button" class="stp-close" aria-label="Đóng">✕</button>
      </div>

      <div class="stp-progress-box">
        <div class="stp-prog-row">
          <span>${nextTier ? `Còn <strong>${Math.max(1, nextTier.min - days)} ngày</strong> lên <strong>${nextTier.name}</strong>` : '🏆 Bạn đã đạt dạng ngọn lửa tối thượng!'}</span>
          <span>Kỷ lục: <strong>${best} ngày</strong></span>
        </div>
        <div class="stp-prog-track"><div class="stp-prog-fill" style="width:${pctToNext}%"></div></div>
        <div class="stp-week-row">${weekHtml}</div>
      </div>

      <div class="stp-gallery-title">8 hình dạng lửa tiến hóa theo số ngày liên tiếp</div>
      <div class="stp-gallery-grid">${tiersHtml}</div>
    `;

    document.body.appendChild(pop);

    // Position smartly below anchor without overflowing viewport
    if (anchorEl && anchorEl.getBoundingClientRect) {
      const rect = anchorEl.getBoundingClientRect();
      const popW = Math.min(430, window.innerWidth - 20);
      let left = rect.left + rect.width / 2 - popW / 2;
      left = Math.max(10, Math.min(window.innerWidth - popW - 10, left));
      let top = rect.bottom + 10;
      const estH = pop.offsetHeight || 480;
      if (top + estH > window.innerHeight - 12 && rect.top > estH + 20) {
        top = rect.top - estH - 10;
      }
      pop.style.width = `${popW}px`;
      pop.style.left = `${left}px`;
      pop.style.top = `${Math.max(12, top)}px`;
    }

    pop.querySelector('.stp-close')?.addEventListener('click', closeStreakEvolutionPopover);
  }

  function stopLiveAiExamTimer() {
    if (ctx.liveAiExamState.timerId) {
      clearInterval(ctx.liveAiExamState.timerId);
      ctx.liveAiExamState.timerId = null;
    }
  }

  function formatCountdownMMSS(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const mm = String(Math.floor(s / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  }

  function startLiveAiExamTimer() {
    // v79: Đã bỏ giới hạn 2 phút — chỉ đếm giờ làm bài tham khảo, không tự động nộp bài
    stopLiveAiExamTimer();
    ctx.liveAiExamState.elapsedSec = 0;
    ctx.liveAiExamState.timerId = setInterval(() => {
      if (!ctx.liveAiExamState.exam || ctx.liveAiExamState.finished || ctx.ui.fcExerciseMode !== 'ai_exam') {
        stopLiveAiExamTimer();
        return;
      }
      ctx.liveAiExamState.elapsedSec = (ctx.liveAiExamState.elapsedSec || 0) + 1;
      const badge = document.getElementById('ai-exam-live-timer');
      if (badge) {
        badge.textContent = `⏱️ ${formatCountdownMMSS(ctx.liveAiExamState.elapsedSec)}`;
      }
    }, 1000);
  }

  function openOnboardingGuideModal({ isFirstTime = false, username = '' } = {}) {
    document.getElementById('hino-onboarding-modal')?.remove();
    const hasApiKey = typeof ctx.getSavedGeminiKey === 'function' && !!ctx.getSavedGeminiKey();
    const who = username || ctx.activeAccount?.username || '';

    const overlay = document.createElement('div');
    overlay.id = 'hino-onboarding-modal';
    overlay.className = 'hino-ob-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'hino-ob-title');
    overlay.innerHTML = `
      <div class="hino-ob-card">
        <div class="hino-ob-head">
          <div>
            <div class="hino-ob-kicker">${isFirstTime ? '🎉 CHÀO MỪNG THIẾT BỊ MỚI' : '📖 HƯỚNG DẪN THIẾT LẬP'}</div>
            <h2 id="hino-ob-title">${who ? `Bắt đầu chuẩn chỉnh cùng @${ctx.escapeHtml(who)}` : 'Hướng dẫn chuẩn bị trước khi học'}</h2>
            <p class="hino-ob-sub">Hoàn tất 3 bước nhanh dưới đây để mở khóa đầy đủ giọng AI bản xứ, đề thi AI Live và sách Destination B1 trên thiết bị này.</p>
          </div>
          <button type="button" class="hino-ob-close" id="hino-ob-close-btn" aria-label="Đóng hướng dẫn">✕</button>
        </div>

        <div class="hino-ob-body">
          <div class="hino-ob-step ${hasApiKey ? 'is-done' : ''}">
            <div class="hino-ob-num">${hasApiKey ? '✓' : '1'}</div>
            <div class="hino-ob-copy">
              <div class="hino-ob-step-title">
                🔑 Gắn Gemini API Key <span class="hino-ob-pill ${hasApiKey ? 'is-ok' : 'is-warn'}">${hasApiKey ? 'Đã có trên máy' : 'Chưa cài'}</span>
              </div>
              <p>Dùng cho <strong>giọng đọc AI chuẩn bản xứ</strong> (không độ trễ), <strong>Luyện phản xạ tình huống 1-1</strong> và <strong>Đề thi AI IELTS / TOEIC Live</strong>. API Key chỉ lưu riêng trên trình duyệt máy này để bảo mật.</p>
              <button type="button" class="hino-ob-action" data-ob-goto="situations">Mở mục Tình huống để nhập API →</button>
            </div>
          </div>

          <div class="hino-ob-step is-done">
            <div class="hino-ob-num">✓</div>
            <div class="hino-ob-copy">
              <div class="hino-ob-step-title">
                📕 Sách Destination B1 (256 trang) <span class="hino-ob-pill is-ok">Tích hợp sẵn · Khớp 100%</span>
              </div>
              <p>Toàn bộ 256 trang giáo trình <strong>Destination B1</strong> đã được tích hợp sẵn và căn khớp chính xác 1:1 với bài tập điện tử bên phải — chọn Unit nào sách tự nhảy đúng trang đó, lưu cache tự động để học siêu mượt không cần nạp file.</p>
              <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:4px;">
                <button type="button" class="hino-ob-action" data-ob-goto="pdfstudy">Mở Học trang sách ngay →</button>
                <a href="https://drive.google.com/file/d/1hyYOeFPIHIADPxD0dpZ34u9awn9z5QO-/view?usp=sharing" target="_blank" rel="noopener noreferrer" class="hino-ob-action" style="background:#f8fafc;color:#1e293b;border:1.5px solid #cbd5e1;text-decoration:none;display:inline-flex;align-items:center;gap:5px;">📥 Tải bản PDF về máy ↗</a>
              </div>
            </div>
          </div>

          <div class="hino-ob-step">
            <div class="hino-ob-num">3</div>
            <div class="hino-ob-copy">
              <div class="hino-ob-step-title">🎧 Lưu ý quan trọng trước khi học</div>
              <ul class="hino-ob-list">
                <li><strong>Nhịp vàng 121 ngày:</strong> 2 ngày giáo trình (2–3 trang/ngày) + 1 ngày giao tiếp thực chiến, hướng tới <strong>Destination B1 · IELTS 5.0</strong>.</li>
                <li><strong>Âm thanh &amp; tốc độ:</strong> Bấm nút tốc độ ở góc trên để chỉnh nhịp nghe, giữ chuột lên nút loa để tải trước âm thanh mượt hơn.</li>
                <li><strong>Đồng bộ &amp; sao lưu:</strong> Tiến độ XP, Streak, từ vựng và huy hiệu tự lưu theo tài khoản; sếp có thể mở lại hướng dẫn này bất cứ lúc nào trong <strong>Tài khoản → Hướng dẫn thiết lập ban đầu</strong>.</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="hino-ob-foot">
          <button type="button" class="btn-3d btn-white btn-sm" id="hino-ob-later-btn">Để sau</button>
          <button type="button" class="btn-3d btn-green" id="hino-ob-start-btn">✅ Đã hiểu, bắt đầu học ngay!</button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    overlay.querySelector('#hino-ob-close-btn')?.addEventListener('click', () => ctx.closeOnboardingGuideModal(true));
    overlay.querySelector('#hino-ob-later-btn')?.addEventListener('click', () => ctx.closeOnboardingGuideModal(true));
    overlay.querySelector('#hino-ob-start-btn')?.addEventListener('click', () => {
      ctx.playSound('click', ctx.state.soundEnabled);
      ctx.closeOnboardingGuideModal(true);
    });
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) ctx.closeOnboardingGuideModal(true);
    });
    overlay.querySelectorAll('[data-ob-goto]').forEach(btn => {
      btn.addEventListener('click', () => {
        const dest = btn.dataset.obGoto;
        ctx.closeOnboardingGuideModal(true);
        if (dest) {
          ctx.ui.tab = dest;
          ctx.render({ scrollToTop: true });
        }
      });
    });
  }

  function getLastBackupTimestamp() {
    try {
      const lsTs = Date.parse(localStorage.getItem(ctx.LAST_BACKUP_KEY) || '') || 0;
      const stTs = Date.parse(ctx.state?.lastBackupAt || '') || 0;
      return Math.max(lsTs, stTs);
    } catch (_) {
      return 0;
    }
  }

  function updateSettingsBackupUi() {
    const dot = document.getElementById('settings-backup-dot');
    const statusEl = document.getElementById('settings-backup-status');
    const lastTs = getLastBackupTimestamp();
    const daysAgo = lastTs ? Math.floor((Date.now() - lastTs) / (24 * 60 * 60 * 1000)) : null;
    const overdue = !lastTs || (Date.now() - lastTs >= ctx.SEVEN_DAYS_MS);
    if (dot) dot.classList.toggle('hidden', !overdue);
    if (statusEl) {
      if (!lastTs) {
        statusEl.className = 'settings-backup-banner is-warn';
        statusEl.textContent = '⏰ Chưa có bản sao lưu JSON nào — nên xuất 1 bản dự phòng mỗi 7 ngày để an toàn tuyệt đối.';
      } else if (overdue) {
        statusEl.className = 'settings-backup-banner is-warn';
        statusEl.textContent = `⏰ Đã ${daysAgo} ngày chưa sao lưu JSON (lần cuối: ${new Date(lastTs).toLocaleDateString('vi-VN')}). Sếp xuất thêm 1 bản mới nhé!`;
      } else {
        statusEl.className = 'settings-backup-banner is-ok';
        statusEl.textContent = `✅ Đã sao lưu gần nhất: ${new Date(lastTs).toLocaleDateString('vi-VN')} (${daysAgo === 0 ? 'hôm nay' : daysAgo + ' ngày trước'}).`;
      }
    }
  }

  function updateGeminiModelQuickNote(modelId) {
    const noteEl = document.getElementById('settings-gemini-model-note');
    if (!noteEl) return;
    const item = ctx.cachedGeminiModelCatalog.find(m => m.id === modelId);
    if (item) {
      noteEl.textContent = `${item.badge} · ${item.desc || 'Model Gemini khả dụng'}`;
    } else {
      noteEl.textContent = `⚙️ Tùy chỉnh · Đang dùng mã model: ${modelId || ctx.DEFAULT_GEMINI_MODEL}`;
    }
  }

  function populateModelsForTier(tierKey, preferModelId = '') {
    const modelSel = document.getElementById('settings-gemini-model-select');
    const inp = document.getElementById('settings-gemini-model');
    if (!modelSel) return;
    const filtered = ctx.cachedGeminiModelCatalog.filter(m => (m.tier || 'legacy') === tierKey);
    const items = filtered.length ? filtered : ctx.cachedGeminiModelCatalog;
    modelSel.innerHTML = items.map(m => `<option value="${ctx.escapeHtml(m.id)}">${ctx.escapeHtml(m.id)}</option>`).join('');
    const chosen = (preferModelId && items.some(m => m.id === preferModelId))
      ? preferModelId
      : (items[0]?.id || ctx.DEFAULT_GEMINI_MODEL);
    modelSel.value = chosen;
    if (inp) inp.value = chosen;
    updateGeminiModelQuickNote(chosen);
  }

  function renderGeminiModelOptions(models, selectedModel) {
    const tierSel = document.getElementById('settings-gemini-tier-select');
    const dl = document.getElementById('settings-gemini-model-list');
    const baseList = Array.isArray(models) && models.length ? models : ctx.PRESET_GEMINI_MODELS;
    const current = String(selectedModel || ctx.getSavedGeminiModel() || ctx.DEFAULT_GEMINI_MODEL).trim();
    const hasCurrent = baseList.some(m => m.id === current);
    ctx.cachedGeminiModelCatalog = hasCurrent
      ? [...baseList]
      : [{ id: current, tier: 'recommended', badge: '⚙️ Đang dùng', desc: 'Model tùy chỉnh hiện tại' }, ...baseList];

    if (tierSel) {
      const activeTiers = ctx.GEMINI_TIER_ORDER
        .map(t => ({ ...t, count: ctx.cachedGeminiModelCatalog.filter(m => (m.tier || 'legacy') === t.key).length }))
        .filter(t => t.count > 0);
      tierSel.innerHTML = activeTiers
        .map(t => `<option value="${t.key}">${t.label} (${t.count})</option>`)
        .join('');
      const curItem = ctx.cachedGeminiModelCatalog.find(m => m.id === current);
      const curTier = curItem?.tier || activeTiers[0]?.key || 'recommended';
      tierSel.value = curTier;
      populateModelsForTier(curTier, current);
    }
    if (dl) {
      dl.innerHTML = ctx.cachedGeminiModelCatalog.map(m => `<option value="${ctx.escapeHtml(m.id)}"></option>`).join('');
    }
  }

  async function refreshRealtimeGeminiModels({ silent = false } = {}) {
    const st = document.getElementById('settings-model-status');
    const btn = document.getElementById('settings-refresh-models-btn');
    const keyInp = document.getElementById('settings-gemini-key');
    const apiKey = (keyInp?.value || ctx.getSavedGeminiKey() || '').trim();
    if (btn) btn.disabled = true;
    if (st && !silent) st.textContent = '⏳ Đang tải danh sách model mới nhất từ Google Gemini API...';
    try {
      const res = await ctx.fetchRealtimeGeminiModels(apiKey);
      const modelInp = document.getElementById('settings-gemini-model');
      const targetModel = (res.live && res.highestModel)
        ? res.highestModel
        : (modelInp?.value || ctx.getSavedGeminiModel() || ctx.DEFAULT_GEMINI_MODEL).trim();
      if (modelInp && targetModel) modelInp.value = targetModel;
      renderGeminiModelOptions(res.models, targetModel);
      if (st) st.textContent = res.note;
      if (!silent && res.live) ctx.showToast(`🔄 Đã tự khóa model cao nhất: ${targetModel} (${res.liveCount} model khả dụng)!`);
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  function openSettingsHubModal() {
    const modal = document.getElementById('settings-hub-modal');
    if (!modal) return;
    const keyInp = document.getElementById('settings-gemini-key');
    const modelInp = document.getElementById('settings-gemini-model');
    const keySt = document.getElementById('settings-key-status');
    const pwaBtn = document.getElementById('settings-pwa-install-btn');
    if (keyInp) {
      keyInp.type = 'password';
      keyInp.value = ctx.getSavedGeminiKey() || '';
    }
    const curModel = ctx.getSavedGeminiModel() || ctx.DEFAULT_GEMINI_MODEL;
    if (modelInp) modelInp.value = curModel;
    renderGeminiModelOptions(ctx.PRESET_GEMINI_MODELS, curModel);
    if (keySt) {
      keySt.textContent = ctx.getSavedGeminiKey()
        ? '✅ Đang có Gemini API Key (lưu cục bộ bảo mật trên trình duyệt này).'
        : 'ℹ️ Chưa nhập Key — nhập Key để mở Capy Coach & tải danh sách model live.';
    }
    if (pwaBtn) pwaBtn.classList.toggle('hidden', !ctx.deferredPwaPrompt);
    updateSettingsBackupUi();
    modal.classList.remove('hidden');
    if (ctx.getSavedGeminiKey()) refreshRealtimeGeminiModels({ silent: true });
  }

  function closeSettingsHubModal() {
    document.getElementById('settings-hub-modal')?.classList.add('hidden');
  }

  function syncUnitDropdownTitle() {
    const sel = document.getElementById('pdf-section-select');
    if (sel && sel.options && sel.selectedIndex >= 0) {
      sel.title = sel.options[sel.selectedIndex].textContent || '';
      for (const opt of sel.options) {
        if (!opt.title) opt.title = opt.textContent || '';
      }
    }
  }

  function triggerTextFileDownload(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function triggerAccountCloudPull(force = false) {
    if (!ctx.activeAccount || ctx.activeAccount.mode !== 'cloud') return;
    const now = Date.now();
    if (!force && now - ctx.lastCloudFocusPullAt < 30000) return;
    ctx.lastCloudFocusPullAt = now;
    try {
      if (ctx.hasUnsavedChanges) {
        await ctx.commitActiveAccountNow({ silent: true, forcePull: false });
        return;
      }
      const pulled = await ctx.pullLatestCloudProgress(ctx.activeAccount, ctx.state);
      if (pulled?.changed && pulled.mergedProgress) {
        ctx.isHydratingAccount = true;
        ctx.state = ctx.normalizeLoadedState(pulled.mergedProgress);
        ctx.isHydratingAccount = false;
        ctx.applyStateAiConfigToLocal(ctx.state);
        ctx.updateHeaderStats();
        ctx.renderNav();
        ctx.refreshMarginVocabCards(false);
        const activeTag = (document.activeElement?.tagName || '').toUpperCase();
        const isTyping = activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT' || !!document.activeElement?.isContentEditable;
        if (ctx.ui.tab !== 'pdfstudy' && ctx.ui.tab !== 'exercises' && ctx.ui.tab !== 'flashcards' && ctx.ui.tab !== 'situations' && ctx.ui.tab !== 'comm' && !isTyping) {
          ctx.render();
        }
      }
    } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
  }

  function syncCompactHeaderState() {
    ctx.compactHeaderRaf = 0;
    const hdr = document.getElementById('hino-unified-header');
    if (!hdr) return;
    const now = performance.now();
    if (now < ctx.compactHeaderLockUntil) return;
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    // v154: Only compact header when page actually has >= 160px scrollable room (prevents sticky-header height reflow from clamping scrollY back to 0 and causing infinite 60fps jitter!)
    if (!ctx.compactHeaderActive && y > 72 && maxScroll >= 160) {
      ctx.compactHeaderActive = true;
      ctx.compactHeaderLockUntil = now + 260;
      hdr.classList.add('is-compact-header');
    } else if (ctx.compactHeaderActive && y <= 4) {
      ctx.compactHeaderActive = false;
      ctx.compactHeaderLockUntil = now + 260;
      hdr.classList.remove('is-compact-header');
    }
  }

  function cancelExampleAutoTranslate(srcEl) {
    if (!srcEl) return;
    const st = ctx.exampleAutoTranslateState.get(srcEl);
    if (!st) return;
    if (st.timer) { clearTimeout(st.timer); st.timer = null; }
    st.seq = (st.seq || 0) + 1;
  }

  async function translateEnglishSentenceToVi(enText) {
    const clean = String(enText || '').replace(/\s+/g, ' ').trim();
    if (!clean) return '';
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 4000) : null;
    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=vi&dt=t&q=${encodeURIComponent(clean)}`;
      const res = await fetch(url, { signal: ctrl?.signal });
      if (timer) clearTimeout(timer);
      if (!res.ok) return '';
      const data = await res.json();
      if (!Array.isArray(data?.[0])) return '';
      const translated = data[0].map(seg => (Array.isArray(seg) ? String(seg[0] || '') : '')).join('').trim();
      return translated;
    } catch (_) {
      if (timer) clearTimeout(timer);
      return '';
    }
  }

  function scheduleExampleAutoTranslate(srcEl, targetViEl, kind = '') {
    if (!srcEl || !targetViEl) return;
    let st = ctx.exampleAutoTranslateState.get(srcEl);
    if (!st) {
      st = { timer: null, seq: 0, lastTranslatedSrc: '' };
      ctx.exampleAutoTranslateState.set(srcEl, st);
    }
    if (st.timer) { clearTimeout(st.timer); st.timer = null; }
    st.seq += 1;
    const mySeq = st.seq;

    const rawText = String(srcEl.value || '').trim();
    if (!rawText) {
      targetViEl.value = '';
      st.lastTranslatedSrc = '';
      if (targetViEl.dataset.nwExtraField === 'exampleVi') {
        targetViEl.dispatchEvent(new Event('input', { bubbles: true }));
      }
      return;
    }

    // Wait 420ms after user stops typing before translating
    st.timer = setTimeout(async () => {
      st.timer = null;
      const latestText = String(srcEl.value || '').trim();
      if (!latestText || latestText.length < 2) return;
      if (latestText === st.lastTranslatedSrc && String(targetViEl.value || '').trim()) return;

      const prevPlaceholder = targetViEl.placeholder;
      if (!String(targetViEl.value || '').trim()) {
        targetViEl.placeholder = 'Đang tự dịch nghĩa câu ví dụ...';
      }
      const vi = await translateEnglishSentenceToVi(latestText);
      if (!String(targetViEl.value || '').trim()) {
        targetViEl.placeholder = prevPlaceholder;
      }

      // Abort if user kept typing or manually edited the Vietnamese field in the meantime
      if (st.seq !== mySeq) return;
      if (kind === 'nw' && ctx.aiTipState?.nw?.manualExampleVi) return;
      if (kind === 'cap' && ctx.aiTipState?.cap?.manualExampleVi) return;
      if (!vi) return;

      st.lastTranslatedSrc = latestText;
      targetViEl.value = vi;
      if (targetViEl.dataset.nwExtraField === 'exampleVi') {
        // Sync extra sense state silently without triggering cancel
        targetViEl.dataset.autoUpdating = '1';
        targetViEl.dispatchEvent(new Event('input', { bubbles: true }));
        delete targetViEl.dataset.autoUpdating;
      }
    }, 420);
  }

  function autoGrowMobileTextarea(el) {
    if (!el || el.tagName !== 'TEXTAREA') return;
    if (typeof window !== 'undefined' && window.innerWidth > 768) return;
    el.style.height = 'auto';
    const nextH = Math.min(180, Math.max(42, el.scrollHeight));
    el.style.height = `${nextH}px`;
    el.style.overflowY = el.scrollHeight > 180 ? 'auto' : 'hidden';
  }

  function hinoDiag(scope, err) {
    const entry = { ts: new Date().toISOString(), scope, msg: String(err?.message || err || 'unknown') };
    ctx.__hinoDiagLog.push(entry);
    if (ctx.__hinoDiagLog.length > 30) ctx.__hinoDiagLog.shift();
    try {
      if (localStorage.getItem('hino_debug') === '1') console.warn('[HiNo:' + scope + ']', err);
    } catch (_) {}
  }

  function stopMiniB1Timer() {
    if (ctx.buState.miniB1.timerId) {
      clearInterval(ctx.buState.miniB1.timerId);
      ctx.buState.miniB1.timerId = null;
    }
  }

  return {
    renderAccountAuthModal,
    renderStreakFlameSvg,
    closeStreakEvolutionPopover,
    openStreakEvolutionPopover,
    stopLiveAiExamTimer,
    formatCountdownMMSS,
    startLiveAiExamTimer,
    openOnboardingGuideModal,
    getLastBackupTimestamp,
    updateSettingsBackupUi,
    updateGeminiModelQuickNote,
    populateModelsForTier,
    renderGeminiModelOptions,
    refreshRealtimeGeminiModels,
    openSettingsHubModal,
    closeSettingsHubModal,
    syncUnitDropdownTitle,
    triggerTextFileDownload,
    triggerAccountCloudPull,
    syncCompactHeaderState,
    cancelExampleAutoTranslate,
    translateEnglishSentenceToVi,
    scheduleExampleAutoTranslate,
    autoGrowMobileTextarea,
    hinoDiag,
    stopMiniB1Timer
  };
}
