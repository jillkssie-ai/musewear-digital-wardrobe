/**
 * Musewear Sample Wardrobe Data (10 Curated Minimalist Pieces)
 * Color Palette:
 * - Warm Cream (#FAF8F5)
 * - Soft Beige (#E9DED2)
 * - Sage Green (#82917E)
 * - Dark Brown (#403A34)
 */

// Elegant SVG illustrations for each garment
function createEditorialSvg({ bg, garment, stroke = '#403A34', type = 'top', shadow = 'rgba(64,58,52,0.08)' }) {
  let illustration = '';

  if (type === 'trench') {
    illustration = `
      <defs>
        <linearGradient id="trenchGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${garment}" />
          <stop offset="100%" stop-color="#DDCFBF" />
        </linearGradient>
      </defs>
      <!-- Trench Coat Silhouette -->
      <path d="M110 90 L160 110 L150 320 L130 315 L130 350 L70 350 L70 315 L50 320 L40 110 L90 90 Z" fill="url(#trenchGrad)" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- Lapels & Belt -->
      <path d="M90 90 L100 160 L78 200 L100 200 L100 350" fill="none" stroke="${stroke}" stroke-width="2" />
      <path d="M110 90 L100 160 L122 200 L100 200" fill="none" stroke="${stroke}" stroke-width="2" />
      <rect x="68" y="196" width="64" height="12" rx="3" fill="#D3C3B1" stroke="${stroke}" stroke-width="2" />
      <rect x="94" y="192" width="12" height="20" rx="2" fill="none" stroke="${stroke}" stroke-width="2" />
      <!-- Double breasted buttons -->
      <circle cx="86" cy="150" r="3" fill="${stroke}"/>
      <circle cx="114" cy="150" r="3" fill="${stroke}"/>
      <circle cx="86" cy="175" r="3" fill="${stroke}"/>
      <circle cx="114" cy="175" r="3" fill="${stroke}"/>
      <!-- Storm flap detail -->
      <path d="M100 92 L140 125 L100 140" fill="none" stroke="${stroke}" stroke-width="1.5" stroke-dasharray="2,2"/>
    `;
  } else if (type === 'shirt') {
    illustration = `
      <!-- Oversized Blouse Silhouette -->
      <path d="M125 105 L165 125 L152 200 L132 195 L132 280 L68 280 L68 195 L48 200 L35 125 L75 105 C85 120 115 120 125 105 Z" fill="${garment}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- Collar -->
      <path d="M75 105 L100 128 L82 142 L72 120 Z" fill="#FBF9F6" stroke="${stroke}" stroke-width="2"/>
      <path d="M125 105 L100 128 L118 142 L128 120 Z" fill="#FBF9F6" stroke="${stroke}" stroke-width="2"/>
      <!-- Placket & Buttons -->
      <line x1="100" y1="128" x2="100" y2="280" stroke="${stroke}" stroke-width="1.8"/>
      <circle cx="100" cy="155" r="2.5" fill="${stroke}"/>
      <circle cx="100" cy="185" r="2.5" fill="${stroke}"/>
      <circle cx="100" cy="215" r="2.5" fill="${stroke}"/>
      <circle cx="100" cy="245" r="2.5" fill="${stroke}"/>
      <!-- Pocket -->
      <path d="M112 165 L128 165 L128 185 L120 192 L112 185 Z" fill="none" stroke="${stroke}" stroke-width="1.5"/>
    `;
  } else if (type === 'turtleneck') {
    illustration = `
      <!-- Knit Turtleneck -->
      <path d="M120 115 L160 135 L145 220 L130 215 L130 270 L70 270 L70 215 L55 220 L40 135 L80 115 Z" fill="${garment}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- High Collar -->
      <rect x="82" y="85" width="36" height="32" rx="4" fill="${garment}" stroke="${stroke}" stroke-width="2.2"/>
      <!-- Ribbed Texture Lines -->
      <line x1="88" y1="85" x2="88" y2="117" stroke="${stroke}" stroke-width="1.2" stroke-opacity="0.4"/>
      <line x1="94" y1="85" x2="94" y2="117" stroke="${stroke}" stroke-width="1.2" stroke-opacity="0.4"/>
      <line x1="100" y1="85" x2="100" y2="117" stroke="${stroke}" stroke-width="1.2" stroke-opacity="0.4"/>
      <line x1="106" y1="85" x2="106" y2="117" stroke="${stroke}" stroke-width="1.2" stroke-opacity="0.4"/>
      <line x1="112" y1="85" x2="112" y2="117" stroke="${stroke}" stroke-width="1.2" stroke-opacity="0.4"/>
      <!-- Knit cuffs -->
      <line x1="70" y1="262" x2="130" y2="262" stroke="${stroke}" stroke-width="1.5" stroke-opacity="0.4"/>
    `;
  } else if (type === 'trousers') {
    illustration = `
      <!-- Pleated Tailored Trousers -->
      <path d="M72 95 L128 95 L138 315 L108 315 L100 170 L92 315 L62 315 Z" fill="${garment}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- Waistband & loops -->
      <rect x="72" y="95" width="56" height="14" fill="#36312B" stroke="${stroke}" stroke-width="2"/>
      <line x1="82" y1="95" x2="82" y2="109" stroke="#E9DED2" stroke-width="1.5"/>
      <line x1="118" y1="95" x2="118" y2="109" stroke="#E9DED2" stroke-width="1.5"/>
      <!-- Pleats and creases -->
      <line x1="85" y1="109" x2="82" y2="310" stroke="#554D45" stroke-width="1.5"/>
      <line x1="115" y1="109" x2="118" y2="310" stroke="#554D45" stroke-width="1.5"/>
      <path d="M96 109 L96 145 C96 150 100 152 100 152" fill="none" stroke="${stroke}" stroke-width="1.5"/>
    `;
  } else if (type === 'dress') {
    illustration = `
      <!-- Slip Dress -->
      <!-- Delicate straps -->
      <line x1="85" y1="85" x2="85" y2="115" stroke="${stroke}" stroke-width="1.8"/>
      <line x1="115" y1="85" x2="115" y2="115" stroke="${stroke}" stroke-width="1.8"/>
      <!-- Body -->
      <path d="M80 115 C90 120 110 120 120 115 L128 160 C130 185 125 210 135 240 L146 325 C120 330 80 330 54 325 L65 240 C75 210 70 185 72 160 Z" fill="${garment}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- Bias drape folds -->
      <path d="M78 175 Q100 195 122 178" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-opacity="0.5"/>
      <path d="M72 230 Q100 250 128 235" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-opacity="0.5"/>
      <path d="M64 285 Q100 305 136 290" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-opacity="0.5"/>
    `;
  } else if (type === 'boots') {
    illustration = `
      <!-- Chelsea Boots Pair -->
      <!-- Left Boot -->
      <g transform="translate(48, 130)">
        <path d="M12 30 L22 30 L25 70 C28 85 45 92 52 102 C55 106 50 118 45 120 L8 120 C4 120 2 110 4 95 L12 30 Z" fill="${garment}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Elastic side gusset -->
        <polygon points="17,35 23,35 21,70 15,68" fill="#24201D" stroke="${stroke}" stroke-width="1.5"/>
        <!-- Chunky sole & heel -->
        <rect x="4" y="118" width="46" height="12" rx="2" fill="#24201D" stroke="${stroke}" stroke-width="2"/>
        <rect x="4" y="118" width="16" height="18" rx="2" fill="#24201D" stroke="${stroke}" stroke-width="2"/>
        <!-- Pull tab -->
        <path d="M17 30 C17 24 23 24 23 30" fill="none" stroke="${stroke}" stroke-width="2"/>
      </g>
    `;
  } else if (type === 'tote') {
    illustration = `
      <!-- Leather & Canvas Tote -->
      <!-- Leather Handles -->
      <path d="M82 150 C82 95 118 95 118 150" fill="none" stroke="#403A34" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Tote Body -->
      <rect x="62" y="150" width="76" height="96" rx="4" fill="${garment}" stroke="${stroke}" stroke-width="2.5"/>
      <!-- Leather Bottom & Edge Details -->
      <rect x="62" y="218" width="76" height="28" rx="2" fill="#D3C3B1" stroke="${stroke}" stroke-width="2"/>
      <!-- Handle Straps Attachment -->
      <line x1="82" y1="150" x2="82" y2="180" stroke="#403A34" stroke-width="3"/>
      <line x1="118" y1="150" x2="118" y2="180" stroke="#403A34" stroke-width="3"/>
      <circle cx="82" cy="180" r="2.5" fill="#FAF8F5"/>
      <circle cx="118" cy="180" r="2.5" fill="#FAF8F5"/>
    `;
  } else if (type === 'cardigan') {
    illustration = `
      <!-- Sage Chunky Cardigan -->
      <path d="M125 110 L165 130 L150 215 L132 208 L132 265 L68 265 L68 208 L50 215 L35 130 L75 110 Z" fill="${garment}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- V-Neck Neckline -->
      <path d="M75 110 L100 170 L125 110" fill="#FAF8F5" stroke="${stroke}" stroke-width="2.2"/>
      <!-- Placket & Horn buttons -->
      <line x1="100" y1="170" x2="100" y2="265" stroke="${stroke}" stroke-width="2"/>
      <circle cx="100" cy="190" r="3.5" fill="#403A34"/>
      <circle cx="100" cy="220" r="3.5" fill="#403A34"/>
      <circle cx="100" cy="250" r="3.5" fill="#403A34"/>
      <!-- Ribbed cuffs and hem -->
      <line x1="68" y1="258" x2="132" y2="258" stroke="${stroke}" stroke-width="1.5" stroke-opacity="0.5"/>
      <!-- Drop shoulder seam -->
      <line x1="60" y1="155" x2="68" y2="160" stroke="${stroke}" stroke-width="1.5" stroke-dasharray="2,2"/>
      <line x1="140" y1="155" x2="132" y2="160" stroke="${stroke}" stroke-width="1.5" stroke-dasharray="2,2"/>
    `;
  } else if (type === 'denim') {
    illustration = `
      <!-- Ecru Wide-Leg Denim -->
      <path d="M72 100 L128 100 L136 320 L106 320 L100 175 L94 320 L64 320 Z" fill="${garment}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- Waistband -->
      <rect x="72" y="100" width="56" height="14" fill="#EFE8DE" stroke="${stroke}" stroke-width="2"/>
      <!-- Metallic button & zip seam -->
      <circle cx="100" cy="107" r="2.5" fill="#B4A493" stroke="${stroke}" stroke-width="1"/>
      <path d="M100 114 L100 148 C100 152 105 155 105 155" fill="none" stroke="${stroke}" stroke-width="1.5"/>
      <!-- Curved denim scoop pockets -->
      <path d="M72 114 C82 114 86 126 86 134" fill="none" stroke="${stroke}" stroke-width="1.5"/>
      <path d="M128 114 C118 114 114 126 114 134" fill="none" stroke="${stroke}" stroke-width="1.5"/>
      <!-- Bottom hem topstitch -->
      <line x1="64" y1="312" x2="94" y2="312" stroke="${stroke}" stroke-width="1" stroke-dasharray="2,1"/>
      <line x1="106" y1="312" x2="136" y2="312" stroke="${stroke}" stroke-width="1" stroke-dasharray="2,1"/>
    `;
  } else {
    // Hat
    illustration = `
      <!-- Raffia Hat with Dark Ribbon -->
      <!-- Crown -->
      <path d="M80 170 C78 120 122 120 120 170 Z" fill="${garment}" stroke="${stroke}" stroke-width="2.2"/>
      <!-- Dark Brown Ribbon -->
      <rect x="79" y="160" width="42" height="10" fill="#403A34" rx="1"/>
      <!-- Wide Brim -->
      <ellipse cx="100" cy="178" rx="65" ry="18" fill="${garment}" stroke="${stroke}" stroke-width="2.5"/>
      <ellipse cx="100" cy="178" rx="60" ry="15" fill="none" stroke="#D3C3B1" stroke-width="1.2" stroke-dasharray="4,2"/>
    `;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 400" width="100%" height="100%">
    <rect width="200" height="400" fill="${bg}" />
    <!-- Soft aesthetic studio backdrop circle -->
    <circle cx="100" cy="200" r="88" fill="#F3ECE4" fill-opacity="0.75" />
    <!-- Pedestal shadow -->
    <ellipse cx="100" cy="365" rx="55" ry="8" fill="${shadow}" />
    <!-- Garment illustration -->
    <g transform="translate(0, 10)">
      ${illustration}
    </g>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const SAMPLE_WARDROBE_ITEMS = [
  {
    id: 'item_sample_1',
    name: 'Silk Charmeuse Oversized Blouse',
    category: 'Tops',
    color: 'Warm Cream',
    colorHex: '#FAF8F5',
    occasion: 'Work',
    season: 'All Seasons',
    brand: 'Totême',
    material: '100% Mulberry Silk',
    notes: 'Fluid silhouette with mother-of-pearl buttons. Ideal for boardroom meetings or tucked into high-rise denim.',
    image: createEditorialSvg({ bg: '#FAF8F5', garment: '#FAF8F5', stroke: '#403A34', type: 'shirt' }),
    createdAt: new Date('2026-10-15T09:30:00Z').toISOString(),
    isFavorite: true,
  },
  {
    id: 'item_sample_2',
    name: 'Tailored Double-Breasted Trench',
    category: 'Outerwear',
    color: 'Soft Beige',
    colorHex: '#E9DED2',
    occasion: 'Casual',
    season: 'Autumn',
    brand: 'Sézane',
    material: 'Water-resistant Cotton Gabardine',
    notes: 'A timeless wardrobe cornerstone. Storm flaps, waist-cinching belt, and horn buttons.',
    image: createEditorialSvg({ bg: '#F8F5F0', garment: '#E9DED2', stroke: '#403A34', type: 'trench' }),
    createdAt: new Date('2026-10-18T14:15:00Z').toISOString(),
    isFavorite: true,
  },
  {
    id: 'item_sample_3',
    name: 'Sage Linen Relaxed Button-Down',
    category: 'Tops',
    color: 'Sage Green',
    colorHex: '#82917E',
    occasion: 'Weekend',
    season: 'Summer',
    brand: 'COS',
    material: '100% French Linen',
    notes: 'Lightweight, breathable, and gracefully crinkled. Roll sleeves for effortless coastal styling.',
    image: createEditorialSvg({ bg: '#F5F7F4', garment: '#82917E', stroke: '#2F362E', type: 'shirt' }),
    createdAt: new Date('2026-10-20T11:00:00Z').toISOString(),
    isFavorite: false,
  },
  {
    id: 'item_sample_4',
    name: 'Pleated Wide-Leg Wool Trousers',
    category: 'Bottoms',
    color: 'Dark Brown',
    colorHex: '#403A34',
    occasion: 'Work',
    season: 'Autumn',
    brand: 'The Row',
    material: 'Virgin Wool Blend',
    notes: 'Impeccable drape with sharp front pressed pleats. Pairs beautifully with cream knitwear and loafers.',
    image: createEditorialSvg({ bg: '#FBF9F6', garment: '#403A34', stroke: '#2A2521', type: 'trousers' }),
    createdAt: new Date('2026-10-22T16:45:00Z').toISOString(),
    isFavorite: true,
  },
  {
    id: 'item_sample_5',
    name: 'Bias-Cut Silk Slip Dress',
    category: 'Dresses',
    color: 'Soft Beige',
    colorHex: '#E9DED2',
    occasion: 'Evening',
    season: 'All Seasons',
    brand: 'Reformation',
    material: '100% Silk Charmeuse',
    notes: 'Cut on the bias to skim the body naturally. Wear alone with heels for dinner or layered under an oversized blazer.',
    image: createEditorialSvg({ bg: '#FAF8F5', garment: '#E9DED2', stroke: '#403A34', type: 'dress' }),
    createdAt: new Date('2026-10-24T18:20:00Z').toISOString(),
    isFavorite: true,
  },
  {
    id: 'item_sample_6',
    name: 'Minimalist Leather Chelsea Boots',
    category: 'Shoes',
    color: 'Dark Brown',
    colorHex: '#403A34',
    occasion: 'Casual',
    season: 'Winter',
    brand: 'St. Agni',
    material: 'Supple Italian Calfskin',
    notes: 'Clean almond toe, tonal elastic side gussets, and sturdy stacked heel. Durable all-day comfort.',
    image: createEditorialSvg({ bg: '#F6F3EE', garment: '#403A34', stroke: '#25211D', type: 'boots' }),
    createdAt: new Date('2026-10-26T10:10:00Z').toISOString(),
    isFavorite: false,
  },
  {
    id: 'item_sample_7',
    name: 'Structured Canvas & Leather Tote',
    category: 'Bags',
    color: 'Warm Cream',
    colorHex: '#FAF8F5',
    occasion: 'Work',
    season: 'All Seasons',
    brand: 'Polène',
    material: 'Heavyweight Canvas & Grain Leather',
    notes: 'Spacious daily companion with dedicated laptop sleeve and interior brass key hook.',
    image: createEditorialSvg({ bg: '#FBF9F6', garment: '#FAF8F5', stroke: '#403A34', type: 'tote' }),
    createdAt: new Date('2026-10-27T13:30:00Z').toISOString(),
    isFavorite: false,
  },
  {
    id: 'item_sample_8',
    name: 'Sage Chunky Knit Cardigan',
    category: 'Knitwear',
    color: 'Sage Green',
    colorHex: '#82917E',
    occasion: 'Casual',
    season: 'Winter',
    brand: 'Khaite',
    material: 'Cashmere & Merino Wool',
    notes: 'Plush ribbed knit with deep tortoiseshell buttons. The ultimate cozy piece for crisp mornings.',
    image: createEditorialSvg({ bg: '#F4F7F3', garment: '#82917E', stroke: '#2B332A', type: 'cardigan' }),
    createdAt: new Date('2026-10-29T15:00:00Z').toISOString(),
    isFavorite: true,
  },
  {
    id: 'item_sample_9',
    name: 'High-Rise Ecru Straight Denim',
    category: 'Bottoms',
    color: 'Warm Cream',
    colorHex: '#FAF8F5',
    occasion: 'Casual',
    season: 'All Seasons',
    brand: 'Agolde',
    material: '100% Organic Rigid Denim',
    notes: 'Flattering high rise with ankle-grazing length. Unbleached ecru denim with subtle flecks.',
    image: createEditorialSvg({ bg: '#F8F6F2', garment: '#FAF8F5', stroke: '#403A34', type: 'denim' }),
    createdAt: new Date('2026-10-30T11:40:00Z').toISOString(),
    isFavorite: false,
  },
  {
    id: 'item_sample_10',
    name: 'Woven Raffia Sun Hat with Ribbon',
    category: 'Accessories',
    color: 'Soft Beige',
    colorHex: '#E9DED2',
    occasion: 'Vacation',
    season: 'Summer',
    brand: 'Lack of Color',
    material: '100% Natural Madagascar Raffia',
    notes: 'Handwoven brim offering UPF 50+ sun protection. Trimmed with a rich dark espresso grosgrain band.',
    image: createEditorialSvg({ bg: '#FDFBF7', garment: '#E9DED2', stroke: '#403A34', type: 'hat' }),
    createdAt: new Date('2026-10-31T09:15:00Z').toISOString(),
    isFavorite: false,
  },
];

export const PRESET_CATEGORIES = [
  'All',
  'Tops',
  'Bottoms',
  'Dresses',
  'Outerwear',
  'Knitwear',
  'Shoes',
  'Bags',
  'Accessories',
];

export const CLOTHING_CATEGORIES = [
  'Tops',
  'Bottoms',
  'Dresses',
  'Outerwear',
  'Knitwear',
  'Shoes',
  'Bags',
  'Accessories',
];

export const PRESET_OCCASIONS = [
  'All',
  'Casual',
  'Work',
  'Evening',
  'Formal',
  'Weekend',
  'Vacation',
];

export const CLOTHING_OCCASIONS = [
  'Casual',
  'Work',
  'Evening',
  'Formal',
  'Weekend',
  'Vacation',
];

export const CLOTHING_SEASONS = [
  'All Seasons',
  'Spring',
  'Summer',
  'Autumn',
  'Winter',
];

export const COLOR_PALETTE_PRESETS = [
  { name: 'Warm Cream', hex: '#FAF8F5', border: '#DCD4CA' },
  { name: 'Soft Beige', hex: '#E9DED2', border: '#CFC0B0' },
  { name: 'Sage Green', hex: '#82917E', border: '#687764' },
  { name: 'Dark Brown', hex: '#403A34', border: '#2C2722' },
  { name: 'Crisp White', hex: '#FFFFFF', border: '#E5E7EB' },
  { name: 'Onyx Black', hex: '#1C1917', border: '#000000' },
  { name: 'Caramel Tan', hex: '#C69C6D', border: '#A67F52' },
  { name: 'Dusty Rose', hex: '#D8A49B', border: '#BC8A81' },
  { name: 'Slate Blue', hex: '#7A8B99', border: '#5C6C7A' },
  { name: 'Olive Forest', hex: '#58624E', border: '#424A3B' },
];

// Curated preset templates for quick upload when user wants quick styling
export const QUICK_PRESETS = [
  {
    title: 'Silk Blouse',
    category: 'Tops',
    color: 'Warm Cream',
    colorHex: '#FAF8F5',
    type: 'shirt',
    brand: 'Totême',
    occasion: 'Work',
    season: 'All Seasons'
  },
  {
    title: 'Classic Trench',
    category: 'Outerwear',
    color: 'Soft Beige',
    colorHex: '#E9DED2',
    type: 'trench',
    brand: 'Sézane',
    occasion: 'Casual',
    season: 'Autumn'
  },
  {
    title: 'Linen Shirt',
    category: 'Tops',
    color: 'Sage Green',
    colorHex: '#82917E',
    type: 'shirt',
    brand: 'COS',
    occasion: 'Weekend',
    season: 'Summer'
  },
  {
    title: 'Pleated Trousers',
    category: 'Bottoms',
    color: 'Dark Brown',
    colorHex: '#403A34',
    type: 'trousers',
    brand: 'The Row',
    occasion: 'Work',
    season: 'All Seasons'
  },
  {
    title: 'Silk Slip Dress',
    category: 'Dresses',
    color: 'Soft Beige',
    colorHex: '#E9DED2',
    type: 'dress',
    brand: 'Reformation',
    occasion: 'Evening',
    season: 'Summer'
  },
  {
    title: 'Leather Boots',
    category: 'Shoes',
    color: 'Dark Brown',
    colorHex: '#403A34',
    type: 'boots',
    brand: 'St. Agni',
    occasion: 'Casual',
    season: 'Winter'
  },
];

export { createEditorialSvg };
