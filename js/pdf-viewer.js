// HiNo English — Modular PDF Viewer (Extracted from app.js in Big Update v184)
// Keeps 100% identical PC & Mobile UI while isolating 256-page PDF Study View & Canvas Auto-Fit

let pdfBoxResizeObserver = null;
let pdfResizeTimer = null;
let lastPdfBoxWidth = 0;

export function bindPdfBoxAutoFitCore(canvas, { isPdfStudyActive, onSilentRerender }) {
  const box = canvas?.closest('.pdf-canvas-box');
  if (!box || typeof ResizeObserver === 'undefined') return;
  if (pdfBoxResizeObserver) pdfBoxResizeObserver.disconnect();
  lastPdfBoxWidth = Math.round(box.clientWidth);
  pdfBoxResizeObserver = new ResizeObserver(() => {
    const curW = Math.round(box.clientWidth);
    // v147: Ignore 15-17px scrollbar appearance/disappearance during zoom so zoom NEVER triggers a reload loop
    if (!curW || Math.abs(curW - lastPdfBoxWidth) < 28) return;
    lastPdfBoxWidth = curW;
    if (pdfResizeTimer) clearTimeout(pdfResizeTimer);
    pdfResizeTimer = setTimeout(() => {
      if (isPdfStudyActive() && document.getElementById('pdf-render-canvas')) {
        onSilentRerender();
      }
    }, 180);
  });
  pdfBoxResizeObserver.observe(box);
}

export async function renderCurrentPdfCanvasCore({
  silent = false,
  ui,
  state,
  renderPdfPageToCanvas,
  showToast,
  onSilentRerender
}) {
  const canvas = document.getElementById('pdf-render-canvas');
  if (!canvas) return;
  const loader = document.getElementById('pdf-loading-badge');
  // v147: Never flash loading badge during silent zoom/resize — offscreen double-buffer swaps seamlessly
  if (loader && !silent) loader.style.display = 'inline-flex';
  bindPdfBoxAutoFitCore(canvas, {
    isPdfStudyActive: () => ui.tab === 'pdfstudy',
    onSilentRerender
  });
  const isBuiltin = !ui.pdfMeta || !!ui.pdfMeta.builtin;
  const target = isBuiltin ? Math.max(1, Math.min(256, ui.currentPage)) : Math.max(1, ui.currentPage + (state.pdfOffset || 0));
  try {
    const res = await renderPdfPageToCanvas(canvas, target, state.pdfZoom || 1.0);
    if (res.rendered && res.totalPages !== ui.pdfTotalPages) ui.pdfTotalPages = res.totalPages;
    if (loader && !res.cancelled) loader.style.display = 'none';
  } catch (err) {
    globalThis.__hinoDiag?.('pdf-viewer', err);
    if (loader) {
      loader.style.display = 'inline-flex';
      loader.textContent = '⚠️ Chưa tải được trang sách. Hãy đảm bảo đã upload 2 file trong assets/books/ hoặc bấm Nạp PDF riêng.';
    }
    showToast('⚠️ Không thể hiển thị trang PDF này.');
  }
}

export function renderPdfStudyView(ctx) {
  const {
    ui,
    state,
    CURRICULUM,
    REFERENCE_APPENDIX,
    getBookPageMeta,
    getDayById,
    renderTabHeroBanner,
    escapeHtml,
    renderTheoryPagePanel,
    renderExercisePagePanel,
    renderNotesPanel,
    renderQuickCapturePanel
  } = ctx;
  const pageNum = Math.max(1, Math.min(256, ui.currentPage || 6));
  ui.currentPage = pageNum;
  const meta = getBookPageMeta(pageNum, CURRICULUM);
  const activeDay = ui.activeDayId ? getDayById(ui.activeDayId) : null;
  const isDayOfThisPage = activeDay && activeDay.kind === 'curriculum' && activeDay.pages.includes(pageNum);
  const isDayDone = activeDay && state.completedDays.includes(activeDay.id);
  const hasPdf = !!ui.pdfMeta;
  const isBuiltinPdf = !ui.pdfMeta || !!ui.pdfMeta.builtin;
  const targetPdfPage = isBuiltinPdf ? pageNum : Math.max(1, pageNum + (state.pdfOffset || 0));

  const isDigitized = meta.kind === 'theory' || meta.kind === 'exercise';
  const kindBadge = meta.kind === 'theory'
    ? '<span class="badge badge-indigo">📘 Lý thuyết &amp; Ví dụ song ngữ</span>'
    : meta.kind === 'exercise'
      ? '<span class="badge badge-green">✍️ Bài tập điền trực tiếp &amp; Chấm tự động</span>'
      : '<span class="badge badge-slate">📄 Trang tham khảo &amp; Tra cứu</span>';

  return `
    <div class="stack-lg fade-in">
      ${renderTabHeroBanner({
        character: 'luna',
        theme: 'indigo',
        eyebrow: '📖 PHÒNG HỌC SÁCH 256 TRANG · LUNA ĐỒNG HÀNH',
        title: `Trang ${pageNum} / 256 — ${escapeHtml(meta.unit ? meta.unit.code + ': ' + meta.unit.title : meta.title)}`,
        desc: meta.kind === 'theory'
          ? 'Trang Lý thuyết: Luna đã tóm tắt ngữ pháp tiếng Việt + ví dụ thực tế dễ hiểu ngay bên cạnh trang sách.'
          : meta.kind === 'exercise'
            ? 'Trang Bài tập số hóa: Đối chiếu sách PDF, điền đáp án (lưu ý viết HOA đại từ "I" trong tiếng Anh) rồi bấm Chấm!'
            : 'Trang mục lục / tham khảo / đáp án: Hiển thị toàn màn hình để bạn đọc và tra cứu thoải mái.'
      })}
      <!-- Active Daily Study Banner (if studying a Day from the 111-Day Path) -->
      ${isDayOfThisPage ? `
        <section class="card card-compact" style="border-color:var(--indigo);background:var(--indigo-soft);">
          <div class="toolbar-row">
            <div>
              <div style="font-size:11.5px;font-weight:900;color:var(--indigo-text);text-transform:uppercase;">
                📅 ĐANG HỌC NGÀY ${activeDay.day} · ${escapeHtml(activeDay.pageRangeLabel)}
              </div>
              <div style="font-size:16px;font-weight:900;">${escapeHtml(activeDay.title)} — ${escapeHtml(activeDay.subtitle)}</div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              ${activeDay.pages.map(p => {
                const pm = getBookPageMeta(p, CURRICULUM);
                return `
                  <button type="button" class="btn-3d ${p === pageNum ? 'btn-indigo' : 'btn-white'} btn-sm" data-goto-page="${p}">
                    Tr. ${p} · ${pm.kind === 'theory' ? 'Lý thuyết' : 'Bài tập'}
                  </button>
                `;
              }).join('')}
              <button type="button" class="btn-3d ${isDayDone ? 'btn-white' : 'btn-green'} btn-sm" data-complete-day="${activeDay.id}">
                ${isDayDone ? '✓ Đã xong Ngày ' + activeDay.day : '✓ Hoàn thành Ngày ' + activeDay.day + ' (+30 XP)'}
              </button>
            </div>
          </div>
        </section>
      ` : ''}

      <!-- Top 256-Page Navigator & PDF Controls (Beginner-Friendly) -->
      <section class="card card-compact pdf-nav-card">
        <div class="pdf-nav-row">
          <div class="pdf-nav-group">
            <label class="btn-3d btn-white btn-sm" style="cursor:pointer;" title="Tùy chọn: Nạp bản PDF riêng từ máy">
              <i data-lucide="upload" width="14" height="14"></i>
              ${isBuiltinPdf ? 'Nạp PDF riêng' : 'Đổi PDF riêng'}
              <input id="pdf-upload-input" type="file" accept="application/pdf" class="sr-only">
            </label>

            <div class="pdf-page-stepper" title="Chuyển nhanh trang sách (1 đến 256)">
              <button type="button" id="page-prev-btn" class="icon-btn" style="width:30px;height:30px;" title="Trang trước">←</button>
              <span class="pdf-step-lbl">Trang</span>
              <input id="page-jump-input" type="number" min="1" max="256" value="${pageNum}" class="input-field" style="width:62px;padding:4px 6px;text-align:center;font-weight:900;">
              <span class="pdf-step-total">/ 256</span>
              <button type="button" id="page-next-btn" class="icon-btn" style="width:30px;height:30px;" title="Trang sau">→</button>
            </div>

            <select id="pdf-section-select" class="select-field pdf-unit-select" aria-label="Chọn bài học theo Unit" title="${escapeHtml(meta.unit ? `${meta.unit.code} (Tr. ${meta.unit.page}–${meta.unit.page + meta.unit.pages - 1}) — ${meta.unit.title}` : `Trang ${pageNum}`)}">
              <optgroup label="Đầu sách (Tr. 1–5)">
                <option value="1" ${pageNum <= 2 ? 'selected' : ''}>Tr. 1–2 — Bìa & Thông tin sách</option>
                <option value="3" ${pageNum >= 3 && pageNum <= 5 ? 'selected' : ''}>Tr. 3–5 — Mục lục (Contents)</option>
              </optgroup>
              <optgroup label="Giáo trình 42 Units + 14 Reviews + 2 Tests (Tr. 6–181)">
                ${CURRICULUM.map(c => `<option value="${c.page}" ${meta.unit?.id === c.id ? 'selected' : ''}>${escapeHtml(c.code)} (Tr. ${c.page}–${c.page + c.pages - 1}) — ${escapeHtml(c.title)}</option>`).join('')}
              </optgroup>
              <optgroup label="Phụ lục & Đáp án cuối sách (Tr. 182–256)">
                ${REFERENCE_APPENDIX.map(r => `<option value="${r.page}" ${pageNum >= r.page && pageNum < r.page + r.pages ? 'selected' : ''}>${escapeHtml(r.code)} — ${escapeHtml(r.title)}</option>`).join('')}
              </optgroup>
            </select>
          </div>

          <div class="pdf-nav-tools">
            ${!isBuiltinPdf ? `
              <div class="pdf-offset-pill" title="Nếu file PDF riêng của bạn bị lệch số trang, bấm - hoặc + để căn khớp">
                <span>Khớp trang PDF:</span>
                <button type="button" id="pdf-offset-minus" class="icon-btn" style="width:24px;height:24px;border-radius:7px;" title="Lùi 1 trang PDF">-</button>
                <strong style="min-width:20px;text-align:center;">${state.pdfOffset || 0}</strong>
                <button type="button" id="pdf-offset-plus" class="icon-btn" style="width:24px;height:24px;border-radius:7px;" title="Tăng 1 trang PDF">+</button>
              </div>
              <button type="button" id="pdf-clear-btn" class="icon-btn" style="color:var(--rose);" title="Quay về sách tích hợp sẵn"><i data-lucide="trash-2" width="16" height="16"></i></button>
            ` : `
              <a href="https://drive.google.com/file/d/1hyYOeFPIHIADPxD0dpZ34u9awn9z5QO-/view?usp=sharing" target="_blank" rel="noopener noreferrer" class="btn-3d btn-white btn-sm" style="text-decoration:none;font-size:12px;">📥 Tải PDF về máy ↗</a>
            `}
          </div>
        </div>
      </section>

      <!-- CASE 3: NON-DIGITIZED PAGES (Tr. 1-5 & Tr. 182-256) -> Full-width clean reader, NO digitization box! -->
      ${!isDigitized ? `
        <section class="card stack-md">
          <div class="toolbar-row">
            <div>
              ${kindBadge}
              <h2 style="margin:6px 0 2px;font-size:20px;font-weight:900;">Trang ${pageNum}: ${escapeHtml(meta.label)}</h2>
              <div style="font-size:13px;color:var(--text-secondary);">${escapeHtml(meta.desc)}</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn-3d btn-white btn-sm" data-goto-page="${Math.max(1, pageNum - 1)}">← Trang ${Math.max(1, pageNum - 1)}</button>
              <button type="button" class="btn-3d btn-indigo btn-sm" data-goto-page="${Math.min(256, pageNum + 1)}">Trang ${Math.min(256, pageNum + 1)} →</button>
              <button type="button" class="btn-3d btn-green btn-sm" data-goto-page="6">🚀 Tới Unit 1 (Tr. 6)</button>
            </div>
          </div>

          ${hasPdf ? `
            <div class="pdf-zoom-bar">
              <span style="font-size:12.5px;font-weight:900;color:var(--text-secondary);">🔍 Thu phóng riêng trang sách Tr. ${pageNum}</span>
              <div class="pdf-zoom-controls">
                <button type="button" id="pdf-zoom-out" class="btn-3d btn-white btn-sm" style="padding:5px 10px;" title="Thu nhỏ trang sách">🔍−</button>
                <span class="pdf-zoom-pct" id="pdf-zoom-label">${Math.round((state.pdfZoom || 1.0) * 100)}%</span>
                <button type="button" id="pdf-zoom-in" class="btn-3d btn-indigo btn-sm" style="padding:5px 10px;" title="Phóng to trang sách">🔍+</button>
                <button type="button" id="pdf-zoom-reset" class="btn-3d btn-white btn-sm" style="padding:5px 9px;font-size:11.5px;" title="Vừa khít khung sách (100%)">Vừa khung</button>
              </div>
            </div>
            <div class="pdf-canvas-box has-pdf" data-scroll-preserve="pdf-canvas-box" style="position:relative;">
              <div id="pdf-loading-badge" class="pdf-loading-badge">⏳ Đang tải trang sách Tr. ${pageNum}...</div>
              <canvas id="pdf-render-canvas"></canvas>
            </div>
          ` : `
            <div class="pdf-drive-bar">
              <span class="pdf-drive-status">📖 Sách Destination B1 tích hợp sẵn · Cuộn tới <strong>Tr. ${pageNum}</strong></span>
              <div class="pdf-drive-actions">
                <a href="https://drive.google.com/file/d/1hyYOeFPIHIADPxD0dpZ34u9awn9z5QO-/view?usp=sharing" target="_blank" rel="noopener noreferrer" class="btn-3d btn-white btn-sm" style="text-decoration:none;padding:5px 10px;font-size:11.5px;">↗ Mở toàn màn hình</a>
                <label class="btn-3d btn-indigo btn-sm" style="cursor:pointer;padding:5px 10px;font-size:11.5px;" title="Nạp file PDF từ máy để tự nhảy trang &amp; học offline">
                  ⚡ Nạp PDF tự nhảy trang
                  <input id="pdf-upload-input-2" type="file" accept="application/pdf" class="sr-only">
                </label>
              </div>
            </div>
            <div class="pdf-drive-frame-wrap">
              <iframe
                id="hino-drive-pdf-iframe"
                class="pdf-drive-iframe"
                src="https://drive.google.com/file/d/1hyYOeFPIHIADPxD0dpZ34u9awn9z5QO-/preview"
                title="Sách Destination B1 PDF tích hợp sẵn"
                allow="autoplay"
                loading="lazy"
              ></iframe>
            </div>
          `}
        </section>
      ` : `
        <!-- CASE 1 (THEORY) & CASE 2 (EXERCISE): Split Screen Book Page Left + Matched Smart Content Right -->
        <div class="pdf-split">
          <!-- Left: Book Page Viewer -->
          <section class="card stack-md">
            <div class="toolbar-row">
              <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
                ${kindBadge}
                ${meta.unit ? `<span class="badge badge-slate">Đáp án gốc: Tr. ${meta.unit.answerPage}</span>` : ''}
              </div>
              <div style="display:flex;gap:5px;">
                ${meta.unit ? Array.from({ length: meta.unit.pages }).map((_, idx) => {
                  const p = meta.unit.page + idx;
                  const pm = getBookPageMeta(p, CURRICULUM);
                  return `<button type="button" class="btn-3d ${p === pageNum ? 'btn-indigo' : 'btn-white'} btn-sm" style="padding:5px 10px;font-size:11.5px;" data-goto-page="${p}">${pm.kind === 'theory' ? '📘' : '✍️'} Tr. ${p} · ${pm.kind === 'theory' ? 'Lý thuyết' : 'Bài tập'}</button>`;
                }).join('') : ''}
              </div>
            </div>

            ${hasPdf ? `
              <div class="pdf-zoom-bar">
                <span style="font-size:12.5px;font-weight:900;color:var(--text-secondary);">🔍 Thu phóng trang sách Tr. ${pageNum}</span>
                <div class="pdf-zoom-controls">
                  <button type="button" id="pdf-zoom-out" class="btn-3d btn-white btn-sm" style="padding:5px 10px;" title="Thu nhỏ trang sách">🔍−</button>
                  <span class="pdf-zoom-pct" id="pdf-zoom-label">${Math.round((state.pdfZoom || 1.0) * 100)}%</span>
                  <button type="button" id="pdf-zoom-in" class="btn-3d btn-indigo btn-sm" style="padding:5px 10px;" title="Phóng to trang sách">🔍+</button>
                  <button type="button" id="pdf-zoom-reset" class="btn-3d btn-white btn-sm" style="padding:5px 9px;font-size:11.5px;" title="Vừa khít khung sách (100%)">Vừa khung</button>
                </div>
              </div>
              <div class="pdf-canvas-box has-pdf" style="position:relative;">
                <div id="pdf-loading-badge" class="pdf-loading-badge">⏳ Đang tải trang sách Tr. ${pageNum}...</div>
                <canvas id="pdf-render-canvas"></canvas>
              </div>
              <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-muted);font-weight:700;flex-wrap:wrap;gap:6px;">
                <span>📘 ${escapeHtml(ui.pdfMeta.name)}</span>
                <span>Trang sách ${pageNum} / 256 ${isBuiltinPdf ? '· Khớp 1:1' : `→ PDF #${targetPdfPage}`}</span>
              </div>
            ` : `
              <div class="pdf-drive-bar">
                <span class="pdf-drive-status">📖 Sách tích hợp sẵn · Xem <strong>Tr. ${pageNum}</strong></span>
                <div class="pdf-drive-actions">
                  <a href="https://drive.google.com/file/d/1hyYOeFPIHIADPxD0dpZ34u9awn9z5QO-/view?usp=sharing" target="_blank" rel="noopener noreferrer" class="btn-3d btn-white btn-sm" style="text-decoration:none;padding:5px 10px;font-size:11.5px;">↗ Toàn màn hình</a>
                  <label class="btn-3d btn-green btn-sm" style="cursor:pointer;padding:5px 10px;font-size:11.5px;" title="Tùy chọn: Nạp file PDF từ máy để tự động nhảy trang theo Unit">
                    ⚡ PDF tự nhảy trang
                    <input id="pdf-upload-input-2" type="file" accept="application/pdf" class="sr-only">
                  </label>
                </div>
              </div>
              <div class="pdf-drive-frame-wrap">
                <iframe
                  id="hino-drive-pdf-iframe"
                  class="pdf-drive-iframe"
                  src="https://drive.google.com/file/d/1hyYOeFPIHIADPxD0dpZ34u9awn9z5QO-/preview"
                  title="Sách Destination B1 PDF tích hợp sẵn"
                  allow="autoplay"
                  loading="lazy"
                ></iframe>
              </div>
              <div class="pdf-drive-tip">
                💡 Sách đã tích hợp sẵn không cần tải lên. Muốn tự động nhảy đúng trang theo từng Unit hoặc học offline, bấm <strong>⚡ PDF tự nhảy trang</strong>.
              </div>
            `}
          </section>

          <!-- Right: Case 1 (Theory Explanation + Real Examples) OR Case 2 (Answer-Only Digitized Sheet) -->
          <section class="card stack-md">
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;">
              <div>
                <div style="font-size:11.5px;font-weight:900;text-transform:uppercase;color:var(--indigo-text);">
                  TRANG SÁCH ${pageNum} · ${escapeHtml(meta.unit.code.toUpperCase())}
                </div>
                <h3 style="margin:2px 0 0;font-size:18px;font-weight:900;">${escapeHtml(meta.unit.title)}</h3>
              </div>
            </div>

            <div id="study-subtab-bar" class="segmented" style="width:100%;display:grid;grid-template-columns:repeat(3,1fr);">
              <button type="button" class="seg-btn ${ui.studySubTab === 'main' ? 'active' : ''}" data-study-subtab="main">
                ${meta.kind === 'theory' ? '📘 Lý thuyết' : '✍️ Nhập đáp án'}
              </button>
              <button type="button" class="seg-btn ${ui.studySubTab === 'notes' ? 'active' : ''}" data-study-subtab="notes">📝 Ghi chú</button>
              <button type="button" class="seg-btn ${ui.studySubTab === 'capture' ? 'active' : ''}" data-study-subtab="capture">⚡ Bắt từ</button>
            </div>

            <div id="study-subtab-host">
              ${ui.studySubTab === 'main'
                ? (meta.kind === 'theory' ? renderTheoryPagePanel(meta.unit, pageNum) : renderExercisePagePanel(meta.unit, pageNum))
                : ui.studySubTab === 'notes'
                  ? renderNotesPanel(meta.unit)
                  : renderQuickCapturePanel(meta.unit)}
            </div>
          </section>
        </div>
      `}
    </div>
  `;
}
