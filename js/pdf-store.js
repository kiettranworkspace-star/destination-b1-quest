// Destination B1 Quest — Built-in 2-Part Book Auto-Loader + IndexedDB Offline Cache + PDF.js Renderer (v89)

const DB_NAME = 'DestinationB1QuestPDF';
const STORE_NAME = 'files';
const PDF_KEY = 'destination_b1_book';

export const BUILTIN_BOOK_META = {
  name: 'Destination B1 (Tích hợp sẵn · Khớp trang 100%)',
  size: 0,
  savedAt: 0,
  builtin: true,
  totalPages: 256
};

const BUILTIN_PARTS = [
  { key: 'builtin_dest_b1_part1_v89', url: './assets/books/destination-b1-part1.pdf', startPage: 1, endPage: 128 },
  { key: 'builtin_dest_b1_part2_v89', url: './assets/books/destination-b1-part2.pdf', startPage: 129, endPage: 256 }
];

let pdfjsLibPromise = null;
let cachedCustomDoc = null;
let cachedPdfMeta = null;
const cachedPartDocs = new Map();
const inflightPartPromises = new Map();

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

async function idbGet(key) {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  } catch (_) {
    return null;
  }
}

async function idbPut(key, value) {
  try {
    const db = await openDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(value, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch (_) {
    // Ignore quota / private-mode IndexedDB errors; RAM cache still works
  }
}

export async function savePdfToIndexedDB(file) {
  const buffer = await file.arrayBuffer();
  const payload = {
    name: file.name,
    size: file.size,
    savedAt: Date.now(),
    data: buffer
  };
  await idbPut(PDF_KEY, payload);
  cachedCustomDoc = null;
  cachedPdfMeta = { name: file.name, size: file.size, savedAt: payload.savedAt, builtin: false };
  return cachedPdfMeta;
}

export async function loadPdfRecord() {
  return idbGet(PDF_KEY);
}

export async function deletePdfFromIndexedDB() {
  try {
    const db = await openDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(PDF_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch (__e) { globalThis.__hinoDiag?.('pdf-store', __e); }
  cachedCustomDoc = null;
  cachedPdfMeta = { ...BUILTIN_BOOK_META };
}

export async function getPdfMeta() {
  if (cachedPdfMeta) return cachedPdfMeta;
  try {
    const rec = await loadPdfRecord();
    if (rec && rec.data) {
      cachedPdfMeta = { name: rec.name, size: rec.size, savedAt: rec.savedAt, builtin: false };
      return cachedPdfMeta;
    }
  } catch (__e) { globalThis.__hinoDiag?.('pdf-store', __e); }
  cachedPdfMeta = { ...BUILTIN_BOOK_META };
  return cachedPdfMeta;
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

async function getCustomPdfDocument() {
  if (cachedCustomDoc) return cachedCustomDoc;
  const rec = await loadPdfRecord();
  if (!rec || !rec.data) return null;
  const pdfjsLib = await ensurePdfJs();
  const loadingTask = pdfjsLib.getDocument({ data: rec.data.slice(0) });
  cachedCustomDoc = await loadingTask.promise;
  return cachedCustomDoc;
}

async function getBuiltinPartDocument(part) {
  if (cachedPartDocs.has(part.key)) return cachedPartDocs.get(part.key);
  if (inflightPartPromises.has(part.key)) return inflightPartPromises.get(part.key);

  const p = (async () => {
    const pdfjsLib = await ensurePdfJs();
    let buffer = null;

    const cached = await idbGet(part.key);
    if (cached && cached.data && cached.data.byteLength > 100000) {
      buffer = cached.data;
    } else {
      const res = await fetch(part.url, { cache: 'force-cache' });
      if (!res.ok) throw new Error(`HTTP ${res.status} loading ${part.url}`);
      buffer = await res.arrayBuffer();
      idbPut(part.key, { savedAt: Date.now(), data: buffer.slice(0) });
    }

    const loadingTask = pdfjsLib.getDocument({ data: buffer.slice(0) });
    const doc = await loadingTask.promise;
    cachedPartDocs.set(part.key, doc);
    return doc;
  })();

  inflightPartPromises.set(part.key, p);
  try {
    return await p;
  } finally {
    inflightPartPromises.delete(part.key);
  }
}

export async function getPdfDocument() {
  const custom = await getCustomPdfDocument();
  if (custom) return custom;
  return getBuiltinPartDocument(BUILTIN_PARTS[0]);
}

let activeRenderTask = null;

export async function renderPdfPageToCanvas(canvas, pageNum, zoomFactor = 1.0) {
  const meta = await getPdfMeta();
  let doc = null;
  let localPage = 1;
  let totalPages = 256;
  let isBuiltin = true;

  if (meta && !meta.builtin) {
    doc = await getCustomPdfDocument();
    if (doc) {
      isBuiltin = false;
      totalPages = doc.numPages;
      localPage = Math.max(1, Math.min(doc.numPages, pageNum));
    }
  }

  if (!doc) {
    const clampedBookPage = Math.max(1, Math.min(256, Number(pageNum) || 1));
    const part = BUILTIN_PARTS.find(p => clampedBookPage >= p.startPage && clampedBookPage <= p.endPage) || BUILTIN_PARTS[0];
    doc = await getBuiltinPartDocument(part);
    localPage = Math.max(1, Math.min(doc.numPages, clampedBookPage - part.startPage + 1));
    totalPages = 256;
    isBuiltin = true;
  }

  if (activeRenderTask) {
    try { activeRenderTask.cancel(); } catch (__e) { globalThis.__hinoDiag?.('pdf-store', __e); }
    activeRenderTask = null;
  }

  const page = await doc.getPage(localPage);
  const baseViewport = page.getViewport({ scale: 1 });

  const container = canvas.closest('.pdf-canvas-box') || canvas.parentElement;
  let availableWidth = 640;
  if (container) {
    const cs = window.getComputedStyle(container);
    const padX = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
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
  const pixelW = Math.max(1, Math.floor(cssW * dpr));
  const pixelH = Math.max(1, Math.floor(cssH * dpr));

  // v147: Render onto an offscreen buffer first so visible canvas NEVER flashes blank white while zooming
  const offscreen = document.createElement('canvas');
  offscreen.width = pixelW;
  offscreen.height = pixelH;
  const offCtx = offscreen.getContext('2d');
  offCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const task = page.render({ canvasContext: offCtx, viewport });
  activeRenderTask = task;
  try {
    await task.promise;
  } catch (err) {
    if (err?.name === 'RenderingCancelledException') {
      return { rendered: false, cancelled: true, pageNum, totalPages, builtin: isBuiltin };
    }
    throw err;
  } finally {
    if (activeRenderTask === task) activeRenderTask = null;
  }

  // Atomic swap onto visible canvas in one paint frame (zero flicker, zero preview snap-back)
  canvas.style.transform = '';
  canvas.width = pixelW;
  canvas.height = pixelH;
  canvas.style.width = `${cssW}px`;
  canvas.style.height = `${cssH}px`;
  const visCtx = canvas.getContext('2d');
  visCtx.setTransform(1, 0, 0, 1, 0, 0);
  visCtx.drawImage(offscreen, 0, 0);

  return { rendered: true, pageNum, totalPages, builtin: isBuiltin };
}
