export const SUPPORTED_IMAGE_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
];

export const SUPPORTED_IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp'];

export function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}

export function validateImageFile(file, allowedExts = SUPPORTED_IMAGE_EXTENSIONS) {
  if (!file) return { valid: false, error: 'No file provided.' };
  const name = file.name.toLowerCase();
  const hasAllowedExt = allowedExts.some((ext) => name.endsWith(ext));
  const hasAllowedMime = SUPPORTED_IMAGE_TYPES.includes(file.type.toLowerCase());

  if (!hasAllowedExt && !hasAllowedMime) {
    return {
      valid: false,
      error: `Unsupported file "${file.name}". Please upload ${allowedExts
        .join(', ')
        .toUpperCase()} images.`,
    };
  }

  if (file.size > 50 * 1024 * 1024) {
    return {
      valid: false,
      error: `"${file.name}" exceeds the 50 MB per-image browser limit.`,
    };
  }

  return { valid: true };
}

export function validatePdfFile(file) {
  if (!file) return { valid: false, error: 'No file provided.' };
  const isPdf =
    file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
  if (!isPdf) {
    return {
      valid: false,
      error: `"${file.name}" is not a valid PDF file.`,
    };
  }
  if (file.size > 150 * 1024 * 1024) {
    return {
      valid: false,
      error: `"${file.name}" exceeds the 150 MB browser memory limit.`,
    };
  }
  return { valid: true };
}

export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function sanitizeFilename(name, defaultName = 'photo2pdf-document') {
  const cleaned = (name || '')
    .trim()
    .replace(/[<>:"/\\|?*]+/g, '-')
    .replace(/\.pdf$/i, '');
  return cleaned || defaultName;
}

export function revokePhotoUrls(photos) {
  photos.forEach((p) => {
    if (p.previewUrl && p.previewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(p.previewUrl);
    }
    if (p.editedUrl && p.editedUrl.startsWith('blob:')) {
      URL.revokeObjectURL(p.editedUrl);
    }
  });
}
