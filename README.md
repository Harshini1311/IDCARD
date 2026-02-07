# ID Card Generator

A client-side web application for generating professional ID cards with a fixed layout and high-quality PDF export.

## Features
- **Live Preview**: See changes in real-time as you type.
- **Fixed CR80 Layout**: Standard ID card dimensions (85.6mm x 54mm).
- **Photo Upload**: Client-side image handling.
- **Barcode Generation**: Automatic barcode generation from ID Number.
- **PDF Export**: Print-ready 300 DPI PDF export.
- **Privacy Focused**: All data stays in your browser; no backend server.

## Tech Stack
- **Framework**: React + Vite
- **Styling**: Vanilla CSS (CSS Variables & Modern Layouts)
- **PDF Generation**: html2canvas + jsPDF
- **Icons**: Lucide React
- **Barcode**: react-barcode

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

## Usage
1. Fill in the details in the left panel.
2. Upload a profile photo (square aspect ratio recommended).
3. Check the preview on the right.
4. Toggle barcode visibility if needed.
5. Click **Export PDF** to download the print-ready file.

## Design Decisions
- **Typography**: Inter (Google Fonts) for clean readability.
- **Color Palette**: 
  - Primary: Slate 900 (`#0f172a`)
  - Accent: Indigo 500 (`#6366f1`)
- **Dimensions**: The internal card rendering uses a fixed pixel width (~1011px) corresponding to a high-DPI CR80 card to ensure print quality, while the UI scales it down for preview.
