# Musewear — Your Wardrobe, Your Muse

> **A Minimalist, Elegant Digital Wardrobe & Styling Studio**  
> University Web Application Project • Final Submission (Week 2 & Week 3)

---

## ✦ Project Overview

**Musewear** is a minimalist, feminine, and modern digital wardrobe curation web application designed to help users catalog, organize, and mindfully style their personal clothing collection. Emphasizing a luxury fashion editorial aesthetic, Musewear combines warm organic tones, serene typography, and intuitive functionality with offline-first client-side data persistence.

### Key Brand Details:
- **Application Name**: Musewear
- **Tagline**: *Your Wardrobe, Your Muse.*
- **Design Philosophy**: Minimalist, elegant, feminine, and modern editorial styling inspired by publications like *Cereal*, *Kinfolk*, and *Vogue*.
- **Color Palette**:
  - **Warm Cream**: `#FAF8F5` (Base canvas and subtle highlights)
  - **Soft Beige**: `#E9DED2` (Borders, pill badges, and elevated surfaces)
  - **Sage Green**: `#82917E` (Accents, active indicators, and category tags)
  - **Dark Brown**: `#403A34` (Primary typography, buttons, and high-contrast elements)

---

## ✦ Milestone Features Breakdown

### Week 2 Milestone (Foundations & Wardrobe Catalog)

1. **Dashboard Overview**:
   - Welcome editorial header with personal styling philosophy quote.
   - Real-time wardrobe statistics (Total pieces, categories count, top category, occasion versatility).
   - Recently added pieces carousel/grid with instant detail inspection.
   - Category browse cards with item counters that navigate directly to filtered views.
   - Quick action to add new garments.

2. **My Wardrobe**:
   - Responsive clothing grid with card photos/illustrations, piece name, category badge, color dot, occasion tag, and season indicator.
   - View mode toggle between visual editorial cards and compact list view.
   - Real-time search across garment names, fabrics, brands, and styling notes.
   - Category filter pills (Tops, Bottoms, Dresses, Outerwear, Knitwear, Shoes, Bags, Accessories).
   - Color swatch filter (Warm Cream, Soft Beige, Sage Green, Dark Brown, White, Black, Caramel, Dusty Rose, etc.).
   - Occasion filter (Casual, Work, Evening, Formal, Weekend, Vacation) and sorting options (Newest, Oldest, A–Z, Z–A).
   - Item detail modal with high-resolution image, fabrication, care notes, and timestamps.
   - Graceful empty states with reset filters and starter guidance.

3. **Add & Edit Clothing Piece**:
   - Drag-and-drop or file upload with automatic client-side image compression.
   - Six 1-click quick presets with vector illustrations for rapid testing.
   - Form fields: Name, Category, Color Swatch + custom hex color picker, Occasion, Season, Brand, Material, and Notes.
   - Inline form validation and required field feedback.
   - Edit mode with pre-populated data.
   - Deletion with confirmation dialog modal displaying item preview before confirming.

---

### Week 3 Milestone (Styling Studio, Calendar & Intelligence)

1. **Outfit Creator (Styling Studio)**:
   - **Interactive Mannequin & Canvas**:
     - Visual arrangement of selected pieces (Outerwear, Top, Bottom, Dress, Shoes, Bag, Accessory).
     - Flexible silhouette mode toggle: **Separates** (Top + Bottom) vs. **One-Piece Dress**.
     - Each slot provides live visual preview, remove piece action, and active slot highlight.
   - **Integrated Closet Drawer**:
     - Automatically filters your real wardrobe pieces for the active slot category.
     - Search bar and category quick switch pills.
     - 1-click piece selection that instantly updates the styling canvas.
   - **Outfit Metadata & Lookbook Management**:
     - Outfit naming, occasion tagging, season selection, and custom styling notes.
     - Favorite toggle to mark signature looks.
     - Saves directly to IndexedDB.
   - **Saved Outfits Gallery**:
     - Grid of styled lookbooks with piece collages, piece count badges, and favorite indicators.
     - Search by outfit name or notes, filter by favorites, and filter by occasion.
     - Inspect full outfit breakdown in a modal, with clickable links back to individual garment details.
     - Edit mode (loads existing outfit back into the studio for modifications).
     - Delete outfit with confirmation dialog (and automatic cleanup of associated calendar schedules).
     - **Graceful Deletion Handling**: If a clothing item is deleted from the wardrobe, saved outfits referencing that piece will never crash; missing pieces are safely labeled as *"Archived Piece"*.

2. **Outfit Calendar (Wardrobe Planner)**:
   - **Monthly Calendar Grid**:
     - Full interactive monthly grid with previous/next month navigation and "Today" quick jump.
     - Highlights today's date with a warm sage border and indicator pill.
     - Displays miniature outfit previews, titles, and occasion dots on dates with scheduled looks.
   - **Date Inspection & Assignment Modal**:
     - Click any date to view planned outfit or assign a new one.
     - If an outfit is scheduled: displays the full piece collage, event notes (e.g., "Dinner with friends"), "Change Outfit" action, and "Remove from Date" action.
     - If no outfit is scheduled: displays user's saved outfits with a 1-click "Assign to Date" button and optional event notes.
   - **Upcoming Schedule Agenda**:
     - Chronological agenda strip below the calendar displaying the next planned outfits at a glance.
   - Full persistence in IndexedDB so schedules survive browser refresh.

3. **Wardrobe Insights (Analytics Dashboard)**:
   - **High-Level KPI Cards**:
     - Total Clothes count, Saved Outfits count, Favorited Outfits count, Scheduled Calendar dates count.
     - **Capsule Versatility Ratio**: Live multiplier of outfits styled per wardrobe piece (e.g. 1.2x).
   - **Clothing Categories Breakdown**:
     - Visual progress bars with piece counts and exact percentages of the wardrobe.
   - **Color Palette Distribution**:
     - Color swatch cards with hex values, item counts, and percentage share.
   - **Most Frequently Scheduled Clothing Items**:
     - Calculated live by aggregating all calendar dates, looking up the assigned outfits, and ranking the most rotated garments.
     - Ranked cards (#1, #2, etc.) with garment photo, category, and scheduled frequency.
   - **Occasion Versatility Chart**:
     - Distribution of styled outfits across lifestyle contexts (Casual, Work, Evening, Weekend, Vacation).
   - **Dynamic Capsule Recommendations**:
     - Thoughtful editorial advice on maintaining an intentional, versatile wardrobe.

---

## ✦ Technologies Used

- **Frontend Library**: React 19
- **Build Tool**: Vite 8 (Hot Module Replacement, fast bundling)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) with custom `@theme` color tokens
- **Icons**: Lucide React (`lucide-react`)
- **Typography**: Google Fonts (*Cormorant Garamond* for serif headers, *Plus Jakarta Sans* for UI elements)
- **Data Persistence**: Native Browser IndexedDB (`musewear_db` v2) with transparent `localStorage` fallback
- **Architecture**: Pure Single-Page Application (SPA) with zero external backend or paid APIs required

---

## ✦ Local Setup & Running Instructions

### Prerequisites
- Node.js (v18 or higher recommended, tested on Node.js v22 LTS)
- npm (v9 or higher)

### Setup Steps
1. Navigate to the project directory:
   ```bash
   cd /Users/jillkssie/Documents/Musewear
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Launch development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` (or `http://127.0.0.1:5173`) in your web browser.

4. Validate production build:
   ```bash
   npm run build
   ```

---

## ✦ Data Persistence & Seeding Architecture

- **Database**: IndexedDB named `musewear_db` with object stores:
  - `clothes`: Wardrobe items with category, color, occasion, and image data.
  - `outfits`: Styled outfits with piece IDs, occasion, notes, and favorite status.
  - `schedules`: Date-based schedule records (`YYYY-MM-DD` keyPath).
  - `settings`: Seeding flags and metadata.
- **Single-Seed Protection**:
  - Sample items, outfits, and calendar schedules are seeded only once on first launch.
  - When user deletes items or outfits, **they will never reappear after refreshing the browser**.
  - A dedicated "Reset Sample Collection" button is available in the desktop sidebar if the user explicitly wants to restore the original starter data.

---

## ✦ Known Limitations & Design Decisions

1. **Client-Side Storage Scope**:
   All data and compressed photos are stored locally in the user's browser via IndexedDB. Clearing browser site data or browsing in private/incognito mode will use temporary storage that does not persist across separate browser profiles.
2. **Device File Uploads**:
   Photos uploaded from local disk are converted and compressed to lightweight JPEG data URLs (max 800px) directly in the browser canvas to avoid exceeding IndexedDB storage quotas.
3. **Calendar Scope**:
   The calendar is designed for monthly look planning and wear tracking; recurring automated reminders (e.g., system push notifications) are not implemented as this is an offline client-side application.

---

## ✦ Academic Disclaimer
Developed as a university assignment project. All brand names referenced in sample items (e.g. Totême, Sézane, The Row, Polène) are for educational and illustrative purposes only.
