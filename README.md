# Musewear — Your Wardrobe, Your Muse

> **A Minimalist, Elegant Digital Wardrobe Web Application**  
> University Project • Milestone 1 (Week 2 Progress)

---

## ✦ Overview

**Musewear** is a minimalist, feminine, and modern digital wardrobe curation web application designed to help users catalog, organize, and mindfully style their personal clothing collection. Emphasizing a luxury fashion editorial aesthetic, Musewear combines warm organic tones, serene typography, and intuitive functionality with offline-first client-side data persistence.

### Key Details:
- **Application Name**: Musewear
- **Tagline**: *Your Wardrobe, Your Muse.*
- **Design Philosophy**: Minimalist, elegant, feminine, and modern editorial styling.
- **Color Palette**:
  - **Warm Cream**: `#FAF8F5` (Base canvas and subtle highlights)
  - **Soft Beige**: `#E9DED2` (Borders, pill badges, and elevated surfaces)
  - **Sage Green**: `#82917E` (Accents, active indicators, and category tags)
  - **Dark Brown**: `#403A34` (Primary typography, buttons, and high-contrast elements)

---

## ✦ Milestone 1 Features (Week 2 Deliverable)

### 1. Dashboard
- **Welcome Editorial Header**: Inspiring greeting, project identity, and quick call-to-actions.
- **Wardrobe Insights Stats Cards**:
  - Total clothing items counter with capsule collection status.
  - Categories represented count across tops, bottoms, outerwear, dresses, and more.
  - Top category indicator with real-time piece breakdown.
  - Occasion versatility metric (Casual, Work, Evening, Vacation).
- **Recently Added Pieces**: Visual preview of the latest 4 additions with instant detail inspection.
- **Browse By Category**: Direct shortcut cards with item counts that jump straight to filtered closet views.
- **Quick Action**: Prominent "Add Clothing Item" button for cataloging.

### 2. My Wardrobe
- **Responsive Clothing Grid & List Views**:
  - Full editorial card view with photo/illustration, title, color swatch, category badge, occasion tag, and season indicator.
  - Compact list view for fast scanning on desktop and mobile.
- **Dynamic Search & Filtering**:
  - **Search**: Real-time keyword filter matching clothing names, fabrics, brands, and notes.
  - **Category Filter**: Filter by Tops, Bottoms, Dresses, Outerwear, Knitwear, Shoes, Bags, and Accessories.
  - **Color Filter**: Filter by curated palette swatches (Warm Cream, Soft Beige, Sage Green, Dark Brown, etc.).
  - **Occasion Filter**: Filter by Casual, Work, Evening, Formal, Weekend, or Vacation.
  - **Sorting**: Sort by Newest Added, Oldest, Name (A–Z), or Name (Z–A).
- **Item Detail Inspection Modal**:
  - High-resolution garment photo preview.
  - Detailed metadata (Category, Color, Occasion, Season, Brand, Fabric/Care, Date Added).
  - Personal styling notes and pairing ideas.
  - Quick access to Edit and Delete actions.
- **Graceful Empty States**: Helpful instructions, clear reset filters button, and starter prompts.

### 3. Add & Edit Clothing Piece
- **Image Upload & Fallback Generation**:
  - File picker and drag-and-drop support with client-side image compression.
  - **6 Quick Preset Templates**: 1-click presets with bespoke vector illustrations for instant testing.
  - **Intelligent Fallback**: Automatic SVG fashion silhouette generation if no custom photo is supplied.
- **Form Fields & Validation**:
  - Piece Name (with required field validation and minimum character checks).
  - Category (dropdown selection).
  - Color Swatch Selector + custom color picker and hex input.
  - Occasion (Casual, Work, Evening, Formal, Weekend, Vacation).
  - Season (All Seasons, Spring, Summer, Autumn, Winter).
  - Brand / Designer & Fabric/Care guidelines (optional).
  - Styling Notes & Thoughts (optional).
- **Edit & Update Flow**: Pre-populates all existing data and updates records in storage.
- **Delete with Confirmation Dialog**: Modal safeguards to confirm deletion before removing items.

---

## ✦ Data Persistence & Architecture

### Offline-First IndexedDB
- All clothing items and uploaded images (compressed base64 data URLs) are stored in browser **IndexedDB** (`musewear_db`, object stores: `clothes` and `settings`).
- **Data Persistence**: Changes persist across page refreshes, tab closures, and browser restarts.
- **Single-Seed Protection**: An initialization flag (`musewear_has_seeded`) ensures the 10 starter items are only loaded on the very first launch. **Deleted items will never reappear upon refreshing**.
- **Sample Reset**: A dedicated "Reset to Sample Collection" button is available in the sidebar if the user intentionally wants to restore the starter items.
- **Graceful Fallback**: Transparently falls back to `localStorage` in case browser privacy settings restrict IndexedDB access.

---

## ✦ Tech Stack

- **Framework**: React 19
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) + Custom CSS Variables
- **Icons**: Lucide React (`lucide-react`)
- **Typography**: Google Fonts (*Cormorant Garamond* & *Plus Jakarta Sans*)
- **Storage**: Browser IndexedDB API
- **Deployment / Backend**: Pure client-side SPA (No backend or paid APIs required)

---

## ✦ Getting Started & Setup

### Prerequisites
- Node.js (v18 or higher recommended, tested on Node.js v22 LTS)
- npm (v9 or higher)

### Installation
1. Clone or navigate to the project directory:
   ```bash
   cd /path/to/Musewear
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Launch development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

4. Build for production:
   ```bash
   npm run build
   ```

---

## ✦ Week 2 Progress Report

- [x] Initialized Vite + React + Tailwind CSS project with modern layout.
- [x] Implemented luxury minimalist fashion editorial design system (Warm Cream `#FAF8F5`, Soft Beige `#E9DED2`, Sage Green `#82917E`, Dark Brown `#403A34`).
- [x] Developed Dashboard with welcome header, stats cards, recently added pieces, and category navigation.
- [x] Developed My Wardrobe page with responsive grid/list views, search bar, category filter, color filter, occasion filter, and sorting.
- [x] Implemented Add & Edit Clothing form with live image preview, compression, quick presets, and validation.
- [x] Implemented accessible deletion confirmation modal dialog.
- [x] Implemented IndexedDB storage for metadata and image persistence.
- [x] Seeded 10 starter items with prevention against automatic re-population upon deletion.
- [x] Desktop sidebar and mobile responsive navigation bar and bottom sheet tabs.
- [x] Responsive testing across mobile, tablet, and desktop viewports.

---

## ✦ Week 3 Roadmap (Upcoming Milestone)

The following advanced capabilities are scheduled for the next milestone:
- **Outfit Creator**: Interactive canvas to drag-and-drop tops, bottoms, shoes, and accessories into saved outfits.
- **Outfit Calendar / Wear Log**: Daily calendar to log what was worn and plan weekly outfits.
- **Wardrobe Analytics**: Cost-per-wear breakdown, most/least worn garments, and color distribution charts.

---

## ✦ License & Academic Disclaimer
Developed as an educational university assignment project. All trademarks and brand names referenced in sample data (e.g. Totême, Sézane, The Row) are for illustrative educational demonstration purposes only.
