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

export async function renderPdfPageToCanvas(canvas, pageNum, zoomScale = 1.15) {
  const doc = await getPdfDocument();
  if (!doc) return { rendered: false, totalPages: 0 };

  const clampedPage = Math.max(1, Math.min(doc.numPages, pageNum));
  const page = await doc.getPage(clampedPage);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const viewport = page.getViewport({ scale: zoomScale });

  canvas.width = Math.floor(viewport.width * dpr);
  canvas.height = Math.floor(viewport.height * dpr);
  canvas.style.width = `${Math.floor(viewport.width)}px`;
  canvas.style.height = `${Math.floor(viewport.height)}px`;

  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  await page.render({ canvasContext: ctx, viewport }).promise;

  return { rendered: true, pageNum: clampedPage, totalPages: doc.numPages };
}
