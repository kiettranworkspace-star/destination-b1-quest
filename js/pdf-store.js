// Destination B1 Quest — IndexedDB Offline PDF Storage + PDF.js Page Renderer

const DB_NAME = 'DestinationB1QuestPDF';
const STORE_NAME = 'files';
const PDF_KEY = 'destination_b1_book';

let pdfjsLibPromise = null;
let cachedPdfDoc = null;
let cachedPdfMeta = null;

function openDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function savePdfToIndexedDB(file) {
  const buffer = await file.arrayBuffer();
  const payload = {
    name: file.name,
    size: file.size,
    savedAt: Date.now(),
    data: buffer
  };
  const db = await openDb();
  await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(payload, PDF_KEY);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  cachedPdfDoc = null;
  cachedPdfMeta = { name: file.name, size: file.size, savedAt: payload.savedAt };
  return cachedPdfMeta;
}

export async function loadPdfRecord() {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const req = tx.objectStore(STORE_NAME).get(PDF_KEY);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  });
}

export async function deletePdfFromIndexedDB() {
  const db = await openDb();
  await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(PDF_KEY);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  cachedPdfDoc = null;
  cachedPdfMeta = null;
}

export async function getPdfMeta() {
  if (cachedPdfMeta) return cachedPdfMeta;
  try {
    const rec = await loadPdfRecord();
    if (!rec) return null;
    cachedPdfMeta = { name: rec.name, size: rec.size, savedAt: rec.savedAt };
    return cachedPdfMeta;
  } catch (_) {
    return null;
  }
}

async function ensurePdfJs() {
  if (window.pdfjsLib) return window.pdfjsLib;
  if (!pdfjsLibPromise) {
    pdfjsLibPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
      script.onload = () => {
        if (window.pdfjsLib) {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc =
            'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
          resolve(window.pdfjsLib);
        } else {
          reject(new Error('PDF.js failed to load'));
        }
      };
      script.onerror = () => reject(new Error('Could not load PDF.js CDN'));
      document.head.appendChild(script);
    });
  }
  return pdfjsLibPromise;
}

export async function getPdfDocument() {
  if (cachedPdfDoc) return cachedPdfDoc;
  const rec = await loadPdfRecord();
  if (!rec || !rec.data) return null;

  const pdfjsLib = await ensurePdfJs();
  const loadingTask = pdfjsLib.getDocument({ data: rec.data.slice(0) });
  cachedPdfDoc = await loadingTask.promise;
  return cachedPdfDoc;
}

let activeRenderTask = null;

export async function renderPdfPageToCanvas(canvas, pageNum, zoomFactor = 1.0) {
  const doc = await getPdfDocument();
  if (!doc) return { rendered: false, totalPages: 0 };

  if (activeRenderTask) {
    try { activeRenderTask.cancel(); } catch (_) {}
    activeRenderTask = null;
  }

  const clampedPage = Math.max(1, Math.min(doc.numPages, pageNum));
  const page = await doc.getPage(clampedPage);
  const baseViewport = page.getViewport({ scale: 1 });

  // Measure the book frame container so 100% (zoomFactor = 1.0) ALWAYS fits the frame width cleanly
  const container = canvas.closest('.pdf-canvas-box') || canvas.parentElement;
  let availableWidth = 640;
  if (container) {
    const cs = window.getComputedStyle(container);
    const padX = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
    // Reserve ~18px for vertical scrollbar so 100% never triggers an unwanted horizontal scrollbar
    const inner = container.clientWidth - padX - 18;
    if (inner > 180) availableWidth = inner;
  }

  const fitScale = availableWidth / baseViewport.width;
  const safeZoom = Math.max(0.5, Math.min(2.5, Number(zoomFactor) || 1.0));
  const effectiveScale = fitScale * safeZoom;

  const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  const viewport = page.getViewport({ scale: effectiveScale });

  const cssW = Math.max(1, Math.floor(viewport.width));
  const cssH = Math.max(1, Math.floor(viewport.height));
  canvas.width = Math.max(1, Math.floor(cssW * dpr));
  canvas.height = Math.max(1, Math.floor(cssH * dpr));
  canvas.style.width = `${cssW}px`;
  canvas.style.height = `${cssH}px`;

  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const task = page.render({ canvasContext: ctx, viewport });
  activeRenderTask = task;
  try {
    await task.promise;
  } catch (err) {
    if (err?.name === 'RenderingCancelledException') {
      return { rendered: false, cancelled: true, pageNum: clampedPage, totalPages: doc.numPages };
    }
    throw err;
  } finally {
    if (activeRenderTask === task) activeRenderTask = null;
  }

  return { rendered: true, pageNum: clampedPage, totalPages: doc.numPages };
}
