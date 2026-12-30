# Photo2PDF — Free Client-Side Photo to PDF Converter & PDF Toolkit

A modern, responsive SaaS web application built with **React.js**, **Tailwind CSS**, **jsPDF**, **pdf-lib**, **PDF.js**, and **JSZip**. All image editing and PDF operations run 100% locally in the browser with zero server uploads and no registration required.

## Features
- **Photo to PDF Converter**: Upload multiple JPG, JPEG, PNG, and WEBP images via drag-and-drop or mobile gallery, reorder with drag-and-drop, crop, rotate, resize, adjust brightness/contrast, apply Document Scan filters, customize page size (A4, A3, Letter, Fit, Custom), margins, layout (1/2/4-up), background color, page numbers, watermark, password protection, and download as a single PDF or separate PDFs (ZIP).
- **Document Maker**: Automatic high-contrast B&W document scan filter for receipts, notes, and IDs.
- **Compress Image**: Reduce photo file size (KB/MB) with quality & max-width controls.
- **PDF Toolkit**: Merge PDF, Split PDF, Compress PDF, PDF to Image, Rotate PDF, Protect PDF, and Unlock PDF.
- **Dark Mode & Light Mode**: White light theme and Dark Navy (`#0B1120`) dark theme.

## Run in VS Code
1. Open the `photo2pdf` folder in **VS Code**.
2. Open the integrated terminal (`Ctrl + \``).
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open the local URL shown in the terminal (typically `http://localhost:5173`).

## Build & Deploy (Vercel / Netlify)
- Build production bundle:
  ```bash
  npm run build
  ```
- **Vercel**: Import the repository or run `npx vercel`. `vercel.json` is pre-configured for SPA routing.
- **Netlify**: Connect the repository or drag the `dist/` folder to Netlify Drop. `netlify.toml` is pre-configured for SPA routing.
