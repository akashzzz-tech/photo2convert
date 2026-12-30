import { jsPDF } from 'jspdf';
import JSZip from 'jszip';
import { renderEditedImage } from './imageProcessor';
import { sanitizeFilename } from './fileHelpers';

const PAGE_FORMATS_MM = {
  a4: [210, 297],
  a3: [297, 420],
  letter: [215.9, 279.4],
};

const QUALITY_MAP = {
  high: 0.95,
  medium: 0.8,
  compressed: 0.55,
};

function hexToRgb(hex) {
  const clean = (hex || '#ffffff').replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0').slice(0, 6);
  const num = parseInt(full, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

function getPageDimensionsMm(settings, imgW, imgH) {
  if (settings.pageSize === 'fit') {
    // Convert pixels to mm at 96 DPI (1 px = 0.264583 mm)
    const wMm = Math.max(40, imgW * 0.264583);
    const hMm = Math.max(40, imgH * 0.264583);
    return [wMm, hMm];
  }

  let base = PAGE_FORMATS_MM[settings.pageSize] || PAGE_FORMATS_MM.a4;
  if (settings.pageSize === 'custom') {
    base = [
      Math.max(40, Number(settings.customWidth) || 210),
      Math.max(40, Number(settings.customHeight) || 297),
    ];
  }

  const [w, h] = base;
  let orientation = settings.orientation || 'portrait';
  if (orientation === 'auto') {
    orientation = imgW > imgH ? 'landscape' : 'portrait';
  }

  if (orientation === 'landscape') {
    return [Math.max(w, h), Math.min(w, h)];
  }
  return [Math.min(w, h), Math.max(w, h)];
}

function drawPageBackground(doc, pageW, pageH, backgroundColor) {
  if (!backgroundColor || backgroundColor.toLowerCase() === '#ffffff') return;
  const { r, g, b } = hexToRgb(backgroundColor);
  doc.setFillColor(r, g, b);
  doc.rect(0, 0, pageW, pageH, 'F');
}

function drawWatermark(doc, pageW, pageH, watermarkText) {
  if (!watermarkText || !watermarkText.trim()) return;
  doc.saveGraphicsState();
  doc.setGState(new doc.GState({ opacity: 0.18 }));
  doc.setTextColor(100, 116, 139);
  doc.setFontSize(34);
  doc.text(watermarkText.trim(), pageW / 2, pageH / 2, {
    align: 'center',
    baseline: 'middle',
    angle: 35,
  });
  doc.restoreGraphicsState();
}

function drawPageNumber(doc, pageW, pageH, pageNum, totalPages, bgHex) {
  const { r, g, b } = hexToRgb(bgHex);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  doc.setTextColor(brightness < 128 ? 226 : 71, brightness < 128 ? 232 : 85, brightness < 128 ? 240 : 105);
  doc.setFontSize(9);
  doc.text(`Page ${pageNum} of ${totalPages}`, pageW / 2, pageH - 6, {
    align: 'center',
  });
}

function placeImageInBox(doc, dataUrl, imgW, imgH, boxX, boxY, boxW, boxH, fitMode) {
  if (fitMode === 'stretch') {
    doc.addImage(dataUrl, 'JPEG', boxX, boxY, boxW, boxH, undefined, 'FAST');
    return;
  }

  const imgRatio = imgW / imgH;
  const boxRatio = boxW / boxH;
  let drawW = boxW;
  let drawH = boxH;

  if (fitMode === 'cover') {
    if (imgRatio > boxRatio) {
      drawH = boxH;
      drawW = boxH * imgRatio;
    } else {
      drawW = boxW;
      drawH = boxW / imgRatio;
    }
  } else {
    // contain (default)
    if (imgRatio > boxRatio) {
      drawW = boxW;
      drawH = boxW / imgRatio;
    } else {
      drawH = boxH;
      drawW = boxH * imgRatio;
    }
  }

  const drawX = boxX + (boxW - drawW) / 2;
  const drawY = boxY + (boxH - drawH) / 2;
  doc.addImage(dataUrl, 'JPEG', drawX, drawY, drawW, drawH, undefined, 'FAST');
}

function createJsPdfInstance(firstW, firstH, settings) {
  const opts = {
    orientation: firstW > firstH ? 'landscape' : 'portrait',
    unit: 'mm',
    format: [firstW, firstH],
    compress: settings.compress || settings.quality === 'compressed',
  };

  if (settings.password && settings.password.trim()) {
    opts.encryption = {
      userPassword: settings.password.trim(),
      ownerPassword: settings.password.trim(),
      userPermissions: ['print', 'copy'],
    };
  }

  return new jsPDF(opts);
}

/**
 * Converts an array of photo objects into either one combined PDF or
 * separate PDFs (returned individually + bundled as ZIP when > 1).
 */
export async function convertPhotosToPdf(photos, settings, onProgress = () => {}) {
  if (!photos || photos.length === 0) {
    throw new Error('Please add at least one photo before converting.');
  }

  const qualityVal = QUALITY_MAP[settings.quality] ?? 0.85;
  const margin = Math.max(0, Number(settings.margin) || 0);
  const perPage = Number(settings.layout) || 1;
  const baseFilename = sanitizeFilename(settings.filename, 'photo2pdf-document');

  // Step 1: Process all images with canvas edits
  const processed = [];
  for (let i = 0; i < photos.length; i++) {
    onProgress(
      Math.round(((i + 0.5) / photos.length) * 55),
      `Processing image ${i + 1} of ${photos.length}...`
    );
    const result = await renderEditedImage(photos[i], {
      quality: qualityVal,
      outputFormat: 'image/jpeg',
      backgroundColor: settings.backgroundColor || '#ffffff',
    });
    processed.push({
      ...result,
      name: photos[i].name,
    });
  }

  // Mode A: Separate PDF per photo
  if (settings.outputMode === 'separate') {
    const individualFiles = [];
    const zip = new JSZip();

    for (let i = 0; i < processed.length; i++) {
      onProgress(
        55 + Math.round(((i + 1) / processed.length) * 40),
        `Building PDF ${i + 1} of ${processed.length}...`
      );
      const item = processed[i];
      const [pageW, pageH] = getPageDimensionsMm(settings, item.width, item.height);
      const doc = createJsPdfInstance(pageW, pageH, settings);

      drawPageBackground(doc, pageW, pageH, settings.backgroundColor);
      const usableW = Math.max(10, pageW - margin * 2);
      const usableH = Math.max(10, pageH - margin * 2 - (settings.pageNumbers ? 8 : 0));
      placeImageInBox(
        doc,
        item.dataUrl,
        item.width,
        item.height,
        margin,
        margin,
        usableW,
        usableH,
        settings.fitMode || 'contain'
      );
      drawWatermark(doc, pageW, pageH, settings.watermark);
      if (settings.pageNumbers) {
        drawPageNumber(doc, pageW, pageH, 1, 1, settings.backgroundColor);
      }

      const pdfBlob = doc.output('blob');
      const itemName = `${sanitizeFilename(item.name.replace(/\.[^.]+$/, ''), `photo-${i + 1}`)}.pdf`;
      individualFiles.push({
        filename: itemName,
        blob: pdfBlob,
        url: URL.createObjectURL(pdfBlob),
        size: pdfBlob.size,
      });
      zip.file(itemName, pdfBlob);
    }

    if (individualFiles.length === 1) {
      onProgress(100, 'Done!');
      return {
        blob: individualFiles[0].blob,
        url: individualFiles[0].url,
        size: individualFiles[0].size,
        pageCount: 1,
        filename: individualFiles[0].filename,
        isZip: false,
      };
    }

    const zipBlob = await zip.generateAsync({ type: 'blob' });
    onProgress(100, 'Done!');
    return {
      blob: zipBlob,
      url: URL.createObjectURL(zipBlob),
      size: zipBlob.size,
      pageCount: individualFiles.length,
      filename: `${baseFilename}-pdfs.zip`,
      isZip: true,
      individualFiles,
    };
  }

  // Mode B: Combined single PDF (supports 1, 2, or 4 photos per page)
  const chunks = [];
  for (let i = 0; i < processed.length; i += perPage) {
    chunks.push(processed.slice(i, i + perPage));
  }

  const firstItem = chunks[0][0];
  const [firstW, firstH] = getPageDimensionsMm(settings, firstItem.width, firstItem.height);
  const doc = createJsPdfInstance(firstW, firstH, settings);
  const totalPages = chunks.length;

  for (let pageIdx = 0; pageIdx < totalPages; pageIdx++) {
    onProgress(
      55 + Math.round(((pageIdx + 1) / totalPages) * 40),
      `Assembling PDF page ${pageIdx + 1} of ${totalPages}...`
    );
    const group = chunks[pageIdx];
    const [pageW, pageH] = getPageDimensionsMm(settings, group[0].width, group[0].height);

    if (pageIdx > 0) {
      doc.addPage([pageW, pageH], pageW > pageH ? 'landscape' : 'portrait');
    }

    drawPageBackground(doc, pageW, pageH, settings.backgroundColor);

    const footerReserve = settings.pageNumbers ? 8 : 0;
    const usableW = Math.max(10, pageW - margin * 2);
    const usableH = Math.max(10, pageH - margin * 2 - footerReserve);
    const gap = 4;

    if (perPage === 1) {
      const item = group[0];
      placeImageInBox(
        doc,
        item.dataUrl,
        item.width,
        item.height,
        margin,
        margin,
        usableW,
        usableH,
        settings.fitMode || 'contain'
      );
    } else if (perPage === 2) {
      const cellH = (usableH - gap) / 2;
      group.forEach((item, idx) => {
        const boxY = margin + idx * (cellH + gap);
        placeImageInBox(
          doc,
          item.dataUrl,
          item.width,
          item.height,
          margin,
          boxY,
          usableW,
          cellH,
          settings.fitMode || 'contain'
        );
      });
    } else {
      // 4-up 2x2 grid
      const cellW = (usableW - gap) / 2;
      const cellH = (usableH - gap) / 2;
      group.forEach((item, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const boxX = margin + col * (cellW + gap);
        const boxY = margin + row * (cellH + gap);
        placeImageInBox(
          doc,
          item.dataUrl,
          item.width,
          item.height,
          boxX,
          boxY,
          cellW,
          cellH,
          settings.fitMode || 'contain'
        );
      });
    }

    drawWatermark(doc, pageW, pageH, settings.watermark);
    if (settings.pageNumbers) {
      drawPageNumber(doc, pageW, pageH, pageIdx + 1, totalPages, settings.backgroundColor);
    }
  }

  const pdfBlob = doc.output('blob');
  onProgress(100, 'PDF Ready!');
  return {
    blob: pdfBlob,
    url: URL.createObjectURL(pdfBlob),
    size: pdfBlob.size,
    pageCount: totalPages,
    filename: `${baseFilename}.pdf`,
    isZip: false,
  };
}
