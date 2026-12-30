import { PDFDocument, degrees } from 'pdf-lib';
import { jsPDF } from 'jspdf';
import JSZip from 'jszip';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { sanitizeFilename } from './fileHelpers';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

export async function getPdfPageCount(file) {
  const bytes = await file.arrayBuffer();
  const pdf = await PDFDocument.load(bytes, { ignoreEncryption: true });
  return pdf.getPageCount();
}

export async function renderPdfThumbnails(file, maxPages = 24, scale = 0.35) {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const loadingTask = pdfjsLib.getDocument({ data: bytes });
  const pdf = await loadingTask.promise;
  const count = Math.min(pdf.numPages, maxPages);
  const thumbs = [];

  for (let i = 1; i <= count; i++) {
    const page = await pdf.getPage(i);
    const viewport = page.getViewport({ scale });
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.floor(viewport.width));
    canvas.height = Math.max(1, Math.floor(viewport.height));
    const ctx = canvas.getContext('2d');
    await page.render({ canvasContext: ctx, viewport }).promise;
    thumbs.push({
      pageNumber: i,
      url: canvas.toDataURL('image/jpeg', 0.75),
    });
  }

  return { totalPages: pdf.numPages, thumbs };
}

export async function mergePdfFiles(files, outputName = 'merged-document', onProgress = () => {}) {
  const merged = await PDFDocument.create();

  for (let i = 0; i < files.length; i++) {
    onProgress(Math.round(((i + 0.5) / files.length) * 90), `Merging ${files[i].name}...`);
    const bytes = await files[i].arrayBuffer();
    const doc = await PDFDocument.load(bytes);
    const copiedPages = await merged.copyPages(doc, doc.getPageIndices());
    copiedPages.forEach((p) => merged.addPage(p));
  }

  const outBytes = await merged.save();
  const blob = new Blob([outBytes], { type: 'application/pdf' });
  onProgress(100, 'Merged!');
  return {
    blob,
    url: URL.createObjectURL(blob),
    size: blob.size,
    pageCount: merged.getPageCount(),
    filename: `${sanitizeFilename(outputName, 'merged-document')}.pdf`,
  };
}

function parsePageRanges(rangeText, maxPages) {
  const pages = new Set();
  const parts = (rangeText || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  for (const part of parts) {
    if (part.includes('-')) {
      const [startStr, endStr] = part.split('-').map((n) => parseInt(n.trim(), 10));
      if (!Number.isNaN(startStr) && !Number.isNaN(endStr)) {
        const start = Math.max(1, Math.min(startStr, endStr));
        const end = Math.min(maxPages, Math.max(startStr, endStr));
        for (let p = start; p <= end; p++) pages.add(p);
      }
    } else {
      const num = parseInt(part, 10);
      if (!Number.isNaN(num) && num >= 1 && num <= maxPages) {
        pages.add(num);
      }
    }
  }

  return Array.from(pages).sort((a, b) => a - b);
}

export async function splitPdfFile(file, mode, rangeText, onProgress = () => {}) {
  const bytes = await file.arrayBuffer();
  const srcDoc = await PDFDocument.load(bytes);
  const total = srcDoc.getPageCount();
  const baseName = sanitizeFilename(file.name.replace(/\.pdf$/i, ''), 'split-pdf');

  if (mode === 'range') {
    const selected = parsePageRanges(rangeText, total);
    if (selected.length === 0) {
      throw new Error(`Please enter valid page numbers between 1 and ${total} (e.g. 1-3, 5).`);
    }
    onProgress(40, `Extracting ${selected.length} pages...`);
    const outDoc = await PDFDocument.create();
    const copied = await outDoc.copyPages(
      srcDoc,
      selected.map((p) => p - 1)
    );
    copied.forEach((p) => outDoc.addPage(p));
    const outBytes = await outDoc.save();
    const blob = new Blob([outBytes], { type: 'application/pdf' });
    onProgress(100, 'Done!');
    return {
      blob,
      url: URL.createObjectURL(blob),
      size: blob.size,
      pageCount: selected.length,
      filename: `${baseName}-pages-${selected[0]}-${selected[selected.length - 1]}.pdf`,
      isZip: false,
    };
  }

  // Split every page into separate PDFs + ZIP
  const zip = new JSZip();
  const individualFiles = [];
  for (let i = 0; i < total; i++) {
    onProgress(Math.round(((i + 1) / total) * 90), `Splitting page ${i + 1} of ${total}...`);
    const singleDoc = await PDFDocument.create();
    const [copied] = await singleDoc.copyPages(srcDoc, [i]);
    singleDoc.addPage(copied);
    const outBytes = await singleDoc.save();
    const blob = new Blob([outBytes], { type: 'application/pdf' });
    const filename = `${baseName}-page-${i + 1}.pdf`;
    zip.file(filename, blob);
    individualFiles.push({
      filename,
      blob,
      size: blob.size,
    });
  }

  const zipBlob = await zip.generateAsync({ type: 'blob' });
  onProgress(100, 'Done!');
  return {
    blob: zipBlob,
    url: URL.createObjectURL(zipBlob),
    size: zipBlob.size,
    pageCount: total,
    filename: `${baseName}-split-pages.zip`,
    isZip: true,
    individualFiles,
  };
}

export async function rotatePdfFile(file, rotationsMap, onProgress = () => {}) {
  onProgress(20, 'Loading PDF...');
  const bytes = await file.arrayBuffer();
  const pdfDoc = await PDFDocument.load(bytes);
  const pages = pdfDoc.getPages();

  pages.forEach((page, idx) => {
    const extra = rotationsMap[idx + 1] || 0;
    if (extra !== 0) {
      const current = page.getRotation().angle;
      page.setRotation(degrees((current + extra) % 360));
    }
  });

  onProgress(80, 'Saving rotated PDF...');
  const outBytes = await pdfDoc.save();
  const blob = new Blob([outBytes], { type: 'application/pdf' });
  const baseName = sanitizeFilename(file.name.replace(/\.pdf$/i, ''), 'rotated');
  onProgress(100, 'Done!');
  return {
    blob,
    url: URL.createObjectURL(blob),
    size: blob.size,
    pageCount: pages.length,
    filename: `${baseName}-rotated.pdf`,
  };
}

export async function compressPdfFile(file, level = 'medium', onProgress = () => {}) {
  const presets = {
    high: { scale: 1.0, quality: 0.45 },
    medium: { scale: 1.25, quality: 0.65 },
    low: { scale: 1.5, quality: 0.8 },
  };
  const { scale, quality } = presets[level] || presets.medium;

  const bytes = new Uint8Array(await file.arrayBuffer());
  const pdf = await pdfjsLib.getDocument({ data: bytes }).promise;
  const total = pdf.numPages;

  let doc = null;
  for (let i = 1; i <= total; i++) {
    onProgress(
      Math.round((i / total) * 90),
      `Optimizing page ${i} of ${total}...`
    );
    const page = await pdf.getPage(i);
    const viewport = page.getViewport({ scale });
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.floor(viewport.width));
    canvas.height = Math.max(1, Math.floor(viewport.height));
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport }).promise;

    const imgData = canvas.toDataURL('image/jpeg', quality);
    const widthMm = viewport.width * 0.264583 / scale;
    const heightMm = viewport.height * 0.264583 / scale;
    const orientation = widthMm > heightMm ? 'landscape' : 'portrait';

    if (!doc) {
      doc = new jsPDF({
        orientation,
        unit: 'mm',
        format: [widthMm, heightMm],
        compress: true,
      });
    } else {
      doc.addPage([widthMm, heightMm], orientation);
    }

    doc.addImage(imgData, 'JPEG', 0, 0, widthMm, heightMm, undefined, 'FAST');
  }

  const blob = doc.output('blob');
  const baseName = sanitizeFilename(file.name.replace(/\.pdf$/i, ''), 'compressed');
  onProgress(100, 'Compressed!');
  return {
    blob,
    url: URL.createObjectURL(blob),
    size: blob.size,
    originalSize: file.size,
    pageCount: total,
    filename: `${baseName}-compressed.pdf`,
  };
}

export async function pdfToImages(file, { format = 'image/jpeg', quality = 0.9, scale = 2 }, onProgress = () => {}) {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const pdf = await pdfjsLib.getDocument({ data: bytes }).promise;
  const total = pdf.numPages;
  const ext = format === 'image/png' ? 'png' : format === 'image/webp' ? 'webp' : 'jpg';
  const baseName = sanitizeFilename(file.name.replace(/\.pdf$/i, ''), 'page');

  const zip = new JSZip();
  const images = [];

  for (let i = 1; i <= total; i++) {
    onProgress(Math.round((i / total) * 90), `Rendering page ${i} of ${total}...`);
    const page = await pdf.getPage(i);
    const viewport = page.getViewport({ scale });
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.floor(viewport.width));
    canvas.height = Math.max(1, Math.floor(viewport.height));
    const ctx = canvas.getContext('2d');
    if (format === 'image/jpeg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    await page.render({ canvasContext: ctx, viewport }).promise;

    const blob = await new Promise((resolve) => canvas.toBlob(resolve, format, quality));
    const filename = `${baseName}-page-${i}.${ext}`;
    zip.file(filename, blob);
    images.push({
      pageNumber: i,
      filename,
      blob,
      url: URL.createObjectURL(blob),
      size: blob.size,
    });
  }

  const zipBlob = await zip.generateAsync({ type: 'blob' });
  onProgress(100, 'Done!');
  return {
    images,
    zipBlob,
    zipFilename: `${baseName}-images.zip`,
    zipSize: zipBlob.size,
  };
}

export async function protectPdfFile(file, password, onProgress = () => {}) {
  if (!password || !password.trim()) {
    throw new Error('Please enter a password to protect the PDF.');
  }
  const bytes = new Uint8Array(await file.arrayBuffer());
  const pdf = await pdfjsLib.getDocument({ data: bytes }).promise;
  const total = pdf.numPages;

  let doc = null;
  for (let i = 1; i <= total; i++) {
    onProgress(Math.round((i / total) * 90), `Encrypting page ${i} of ${total}...`);
    const page = await pdf.getPage(i);
    const viewport = page.getViewport({ scale: 1.5 });
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.floor(viewport.width));
    canvas.height = Math.max(1, Math.floor(viewport.height));
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport }).promise;

    const imgData = canvas.toDataURL('image/jpeg', 0.9);
    const widthMm = (viewport.width * 0.264583) / 1.5;
    const heightMm = (viewport.height * 0.264583) / 1.5;
    const orientation = widthMm > heightMm ? 'landscape' : 'portrait';

    if (!doc) {
      doc = new jsPDF({
        orientation,
        unit: 'mm',
        format: [widthMm, heightMm],
        compress: true,
        encryption: {
          userPassword: password.trim(),
          ownerPassword: password.trim(),
          userPermissions: ['print', 'copy'],
        },
      });
    } else {
      doc.addPage([widthMm, heightMm], orientation);
    }
    doc.addImage(imgData, 'JPEG', 0, 0, widthMm, heightMm, undefined, 'FAST');
  }

  const blob = doc.output('blob');
  const baseName = sanitizeFilename(file.name.replace(/\.pdf$/i, ''), 'protected');
  onProgress(100, 'Protected!');
  return {
    blob,
    url: URL.createObjectURL(blob),
    size: blob.size,
    pageCount: total,
    filename: `${baseName}-protected.pdf`,
  };
}

export async function unlockPdfFile(file, password, onProgress = () => {}) {
  if (!password) {
    throw new Error('Please enter the current PDF password to unlock it.');
  }
  const bytes = new Uint8Array(await file.arrayBuffer());
  let pdf;
  try {
    pdf = await pdfjsLib.getDocument({ data: bytes, password }).promise;
  } catch (err) {
    if (err?.name === 'PasswordException') {
      throw new Error('Incorrect password. Please verify the password and try again.');
    }
    throw err;
  }

  const total = pdf.numPages;
  let doc = null;
  for (let i = 1; i <= total; i++) {
    onProgress(Math.round((i / total) * 90), `Unlocking page ${i} of ${total}...`);
    const page = await pdf.getPage(i);
    const viewport = page.getViewport({ scale: 1.5 });
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.floor(viewport.width));
    canvas.height = Math.max(1, Math.floor(viewport.height));
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport }).promise;

    const imgData = canvas.toDataURL('image/jpeg', 0.92);
    const widthMm = (viewport.width * 0.264583) / 1.5;
    const heightMm = (viewport.height * 0.264583) / 1.5;
    const orientation = widthMm > heightMm ? 'landscape' : 'portrait';

    if (!doc) {
      doc = new jsPDF({
        orientation,
        unit: 'mm',
        format: [widthMm, heightMm],
        compress: true,
      });
    } else {
      doc.addPage([widthMm, heightMm], orientation);
    }
    doc.addImage(imgData, 'JPEG', 0, 0, widthMm, heightMm, undefined, 'FAST');
  }

  const blob = doc.output('blob');
  const baseName = sanitizeFilename(file.name.replace(/\.pdf$/i, ''), 'unlocked');
  onProgress(100, 'Unlocked!');
  return {
    blob,
    url: URL.createObjectURL(blob),
    size: blob.size,
    pageCount: total,
    filename: `${baseName}-unlocked.pdf`,
  };
}
