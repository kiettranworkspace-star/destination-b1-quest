// HiNo English — PDF Book Viewer Hand Drag-to-Pan & Gentle Mouse-Wheel Zoom (v219)

export function initPdfHandPanAndWheelZoom({ getZoom, setZoom, onZoomCommit } = {}) {
  let panBox = null;
  let startX = 0;
  let startY = 0;
  let startScrollLeft = 0;
  let startScrollTop = 0;

  document.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    const box = e.target.closest('.pdf-canvas-box.has-pdf');
    if (!box) return;
    const rect = box.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    if (relX < 0 || relY < 0 || relX > box.clientWidth || relY > box.clientHeight) return;
    panBox = box;
    startX = e.clientX;
    startY = e.clientY;
    startScrollLeft = box.scrollLeft;
    startScrollTop = box.scrollTop;
    box.classList.add('is-panning');
    e.preventDefault();
  });

  function stopPan() {
    if (!panBox) return;
    panBox.classList.remove('is-panning');
    panBox = null;
  }

  window.addEventListener('mousemove', (e) => {
    if (!panBox) return;
    if ((e.buttons & 1) === 0) {
      stopPan();
      return;
    }
    panBox.scrollLeft = startScrollLeft - (e.clientX - startX);
    panBox.scrollTop = startScrollTop - (e.clientY - startY);
  });

  window.addEventListener('mouseup', stopPan);
  window.addEventListener('blur', stopPan);

  let wheelZoomTimer = null;
  let baseRenderedZoom = null;
  let anchorScrollLeft = 0;
  let anchorScrollTop = 0;
  let anchorRelX = 0;
  let anchorRelY = 0;

  document.addEventListener('wheel', (e) => {
    const box = e.target.closest('.pdf-canvas-box.has-pdf');
    if (!box) return;
    e.preventDefault();

    const curZoom = Number(getZoom?.() || 1.0);
    if (baseRenderedZoom === null) {
      baseRenderedZoom = curZoom;
      anchorScrollLeft = box.scrollLeft;
      anchorScrollTop = box.scrollTop;
      const rect = box.getBoundingClientRect();
      anchorRelX = Math.max(0, Math.min(box.clientWidth, e.clientX - rect.left));
      anchorRelY = Math.max(0, Math.min(box.clientHeight, e.clientY - rect.top));
    }
    const dir = e.deltaY < 0 ? 1 : -1;
    const step = 0.08;
    const nextZoom = Math.max(0.6, Math.min(2.5, Number((curZoom + dir * step).toFixed(2))));
    if (nextZoom === curZoom) return;

    setZoom?.(nextZoom);
    const lbl = document.getElementById('pdf-zoom-label');
    if (lbl) lbl.textContent = `${Math.round(nextZoom * 100)}%`;

    const canvas = document.getElementById('pdf-render-canvas');
    if (canvas && baseRenderedZoom > 0) {
      const previewScale = nextZoom / baseRenderedZoom;
      canvas.style.transform = `scale(${previewScale.toFixed(4)})`;
    }

    if (wheelZoomTimer) clearTimeout(wheelZoomTimer);
    wheelZoomTimer = setTimeout(async () => {
      const ratio = baseRenderedZoom > 0 ? (Number(getZoom?.() || 1.0) / baseRenderedZoom) : 1;
      const sLeft = anchorScrollLeft;
      const sTop = anchorScrollTop;
      const rX = anchorRelX;
      const rY = anchorRelY;
      baseRenderedZoom = null;
      await onZoomCommit?.();
      const freshBox = document.querySelector('.pdf-canvas-box.has-pdf');
      if (freshBox && ratio !== 1) {
        freshBox.scrollLeft = Math.max(0, (sLeft + rX) * ratio - rX);
        freshBox.scrollTop = Math.max(0, (sTop + rY) * ratio - rY);
      }
    }, 220);
  }, { passive: false });
}
