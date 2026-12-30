export function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to load image data.'));
    img.src = src;
  });
}

export async function readImageDimensions(src) {
  const img = await loadImage(src);
  return { width: img.naturalWidth, height: img.naturalHeight };
}

/**
 * Applies crop (percent 0-100), rotation (0/90/180/270), resize, brightness,
 * contrast, and optional document/grayscale filter onto an HTML5 Canvas.
 */
export async function renderEditedImage(photo, options = {}) {
  const {
    quality = 0.92,
    outputFormat = 'image/jpeg',
    backgroundColor = '#ffffff',
  } = options;

  const img = await loadImage(photo.originalUrl);
  const srcW = img.naturalWidth;
  const srcH = img.naturalHeight;

  const crop = photo.crop || { x: 0, y: 0, width: 100, height: 100 };
  const sx = Math.round((crop.x / 100) * srcW);
  const sy = Math.round((crop.y / 100) * srcH);
  const sw = Math.max(1, Math.round((crop.width / 100) * srcW));
  const sh = Math.max(1, Math.round((crop.height / 100) * srcH));

  const rotation = ((photo.rotation || 0) % 360 + 360) % 360;
  const isRotated90 = rotation === 90 || rotation === 270;

  let outW = isRotated90 ? sh : sw;
  let outH = isRotated90 ? sw : sh;

  if (photo.resizeWidth && photo.resizeHeight) {
    outW = Math.max(16, Math.round(photo.resizeWidth));
    outH = Math.max(16, Math.round(photo.resizeHeight));
  }

  const canvas = document.createElement('canvas');
  canvas.width = outW;
  canvas.height = outH;
  const ctx = canvas.getContext('2d');

  // Fill background for JPEG or non-transparent output
  if (outputFormat === 'image/jpeg' && backgroundColor) {
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, outW, outH);
  }

  // Apply brightness, contrast & filters
  const brightness = 100 + (photo.brightness || 0);
  const contrast = 100 + (photo.contrast || 0);
  let filterStr = `brightness(${brightness}%) contrast(${contrast}%)`;

  if (photo.filter === 'grayscale') {
    filterStr += ' grayscale(100%)';
  } else if (photo.filter === 'document') {
    filterStr = `grayscale(100%) brightness(${Math.min(180, brightness + 15)}%) contrast(${Math.min(220, contrast + 45)}%)`;
  } else if (photo.filter === 'magic') {
    filterStr = `brightness(${Math.min(160, brightness + 8)}%) contrast(${Math.min(200, contrast + 25)}%) saturate(120%)`;
  }

  ctx.filter = filterStr;

  ctx.save();
  ctx.translate(outW / 2, outH / 2);
  ctx.rotate((rotation * Math.PI) / 180);

  const drawW = isRotated90 ? outH : outW;
  const drawH = isRotated90 ? outW : outH;
  ctx.drawImage(img, sx, sy, sw, sh, -drawW / 2, -drawH / 2, drawW, drawH);
  ctx.restore();

  const dataUrl = canvas.toDataURL(outputFormat, quality);
  return {
    dataUrl,
    width: outW,
    height: outH,
  };
}

/**
 * Compresses an image file to a target quality and optional max width.
 */
export async function compressImageFile(file, { quality = 0.75, maxWidth = 0, format = 'image/jpeg' }) {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await loadImage(objectUrl);
    let targetW = img.naturalWidth;
    let targetH = img.naturalHeight;

    if (maxWidth > 0 && targetW > maxWidth) {
      const ratio = maxWidth / targetW;
      targetW = Math.round(maxWidth);
      targetH = Math.round(targetH * ratio);
    }

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');

    if (format === 'image/jpeg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, targetW, targetH);
    }
    ctx.drawImage(img, 0, 0, targetW, targetH);

    const blob = await new Promise((resolve) =>
      canvas.toBlob((b) => resolve(b), format, quality)
    );

    if (!blob) {
      throw new Error(`Could not compress "${file.name}".`);
    }

    return {
      blob,
      url: URL.createObjectURL(blob),
      width: targetW,
      height: targetH,
      originalSize: file.size,
      compressedSize: blob.size,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
