/**
 * Musewear Sample Wardrobe Data (19 Curated High-Fashion Editorial Pieces)
 * Color Palette:
 * - Warm Cream (#FAF8F5)
 * - Soft Beige (#E9DED2)
 * - Sage Green (#82917E)
 * - Dark Brown (#403A34)
 */

// Elegant SVG illustrations for each garment
function createEditorialSvg({ bg, garment, stroke = '#403A34', type = 'top', shadow = 'rgba(64,58,52,0.08)' }) {
  let illustration = '';

  if (type === 'blazer') {
    illustration = `
      <!-- Tailored Oversized Wool Blazer -->
      <path d="M125 90 L168 115 L155 315 L135 310 L135 340 L65 340 L65 310 L45 315 L32 115 L75 90 Z" fill="${garment}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- Peak Lapels -->
      <path d="M75 90 L98 175 L80 185 L100 240 L100 340" fill="none" stroke="${stroke}" stroke-width="2"/>
      <path d="M125 90 L102 175 L120 185 L100 240" fill="none" stroke="${stroke}" stroke-width="2"/>
      <!-- Breast welt pocket -->
      <line x1="72" y1="170" x2="88" y2="168" stroke="${stroke}" stroke-width="2"/>
      <!-- Flap hip pockets -->
      <rect x="66" y="270" width="28" height="10" rx="1.5" fill="#FAF8F5" fill-opacity="0.2" stroke="${stroke}" stroke-width="1.8"/>
      <rect x="106" y="270" width="28" height="10" rx="1.5" fill="#FAF8F5" fill-opacity="0.2" stroke="${stroke}" stroke-width="1.8"/>
      <!-- Horn buttons -->
      <circle cx="100" cy="250" r="3" fill="#D3C3B1" stroke="${stroke}" stroke-width="1.5"/>
      <circle cx="100" cy="275" r="3" fill="#D3C3B1" stroke="${stroke}" stroke-width="1.5"/>
      <!-- Sleeve button details -->
      <circle cx="48" cy="305" r="1.5" fill="${stroke}"/>
      <circle cx="50" cy="310" r="1.5" fill="${stroke}"/>
      <circle cx="152" cy="305" r="1.5" fill="${stroke}"/>
      <circle cx="150" cy="310" r="1.5" fill="${stroke}"/>
    `;
  } else if (type === 'trench') {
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
  } else if (type === 'tee') {
    illustration = `
      <!-- Luxury Boxy Crewneck Tee -->
      <path d="M124 110 L162 130 L150 185 L132 180 L132 270 L68 270 L68 180 L50 185 L38 130 L76 110 C86 122 114 122 124 110 Z" fill="${garment}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- Ribbed Crewneck Collar -->
      <path d="M76 110 C86 124 114 124 124 110" fill="none" stroke="${stroke}" stroke-width="2.5"/>
      <path d="M78 114 C87 127 113 127 122 114" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-opacity="0.5"/>
      <!-- Sleeve hem topstitch -->
      <line x1="40" y1="175" x2="48" y2="182" stroke="${stroke}" stroke-width="1.2" stroke-dasharray="2,1"/>
      <line x1="160" y1="175" x2="152" y2="182" stroke="${stroke}" stroke-width="1.2" stroke-dasharray="2,1"/>
      <!-- Bottom hem -->
      <line x1="68" y1="262" x2="132" y2="262" stroke="${stroke}" stroke-width="1.2" stroke-dasharray="3,1"/>
    `;
  } else if (type === 'sweater') {
    illustration = `
      <!-- Brushed Alpaca Boxy Crewneck -->
      <path d="M125 105 L168 128 L152 215 L134 208 L134 275 L66 275 L66 208 L48 215 L32 128 L75 105 Z" fill="${garment}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- Chunky Crew Collar -->
      <rect x="78" y="98" width="44" height="15" rx="5" fill="${garment}" stroke="${stroke}" stroke-width="2.2"/>
      <!-- Raglan seams -->
      <line x1="75" y1="105" x2="66" y2="160" stroke="${stroke}" stroke-width="1.5" stroke-dasharray="2,2"/>
      <line x1="125" y1="105" x2="134" y2="160" stroke="${stroke}" stroke-width="1.5" stroke-dasharray="2,2"/>
      <!-- Ribbed cuffs & hem -->
      <line x1="66" y1="266" x2="134" y2="266" stroke="${stroke}" stroke-width="1.8" stroke-opacity="0.6"/>
      <line x1="48" y1="208" x2="55" y2="215" stroke="${stroke}" stroke-width="1.5"/>
      <line x1="152" y1="208" x2="145" y2="215" stroke="${stroke}" stroke-width="1.5"/>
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
  } else if (type === 'skirt') {
    illustration = `
      <!-- Accordion Pleated Silk Midi Skirt -->
      <path d="M76 100 L124 100 L146 315 L54 315 Z" fill="${garment}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- Smooth waistband -->
      <rect x="76" y="100" width="48" height="12" rx="2" fill="#D3C3B1" stroke="${stroke}" stroke-width="2"/>
      <!-- Vertical accordion knife pleats -->
      <line x1="82" y1="112" x2="66" y2="315" stroke="${stroke}" stroke-width="1.2" stroke-opacity="0.4"/>
      <line x1="88" y1="112" x2="78" y2="315" stroke="${stroke}" stroke-width="1.2" stroke-opacity="0.4"/>
      <line x1="94" y1="112" x2="90" y2="315" stroke="${stroke}" stroke-width="1.2" stroke-opacity="0.4"/>
      <line x1="100" y1="112" x2="100" y2="315" stroke="${stroke}" stroke-width="1.2" stroke-opacity="0.4"/>
      <line x1="106" y1="112" x2="110" y2="315" stroke="${stroke}" stroke-width="1.2" stroke-opacity="0.4"/>
      <line x1="112" y1="112" x2="122" y2="315" stroke="${stroke}" stroke-width="1.2" stroke-opacity="0.4"/>
      <line x1="118" y1="112" x2="134" y2="315" stroke="${stroke}" stroke-width="1.2" stroke-opacity="0.4"/>
      <!-- Fluted Hem Wave -->
      <path d="M54 315 Q100 322 146 315" fill="none" stroke="${stroke}" stroke-width="2"/>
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
      <g transform="translate(48, 130)">
        <path d="M12 30 L22 30 L25 70 C28 85 45 92 52 102 C55 106 50 118 45 120 L8 120 C4 120 2 110 4 95 L12 30 Z" fill="${garment}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <polygon points="17,35 23,35 21,70 15,68" fill="#24201D" stroke="${stroke}" stroke-width="1.5"/>
        <rect x="4" y="118" width="46" height="12" rx="2" fill="#24201D" stroke="${stroke}" stroke-width="2"/>
        <rect x="4" y="118" width="16" height="18" rx="2" fill="#24201D" stroke="${stroke}" stroke-width="2"/>
        <path d="M17 30 C17 24 23 24 23 30" fill="none" stroke="${stroke}" stroke-width="2"/>
      </g>
    `;
  } else if (type === 'loafers') {
    illustration = `
      <!-- Almond-Toe Calfskin Bit Loafers -->
      <g transform="translate(38, 150)">
        <!-- Shoe upper -->
        <path d="M18 50 C26 30 52 28 85 45 C105 55 118 68 122 84 L14 84 C10 80 12 65 18 50 Z" fill="${garment}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Vamp tongue -->
        <path d="M48 38 C60 42 75 42 85 45" fill="none" stroke="${stroke}" stroke-width="2"/>
        <!-- Gold Horsebit hardware -->
        <rect x="58" y="44" width="28" height="6" rx="2" fill="#C69C6D" stroke="#9E7749" stroke-width="1"/>
        <circle cx="58" cy="47" r="3.5" fill="none" stroke="#C69C6D" stroke-width="1.8"/>
        <circle cx="86" cy="47" r="3.5" fill="none" stroke="#C69C6D" stroke-width="1.8"/>
        <!-- Leather sole & low stacked heel -->
        <rect x="12" y="84" width="112" height="10" rx="2" fill="#2A2521" stroke="${stroke}" stroke-width="2"/>
        <rect x="12" y="84" width="28" height="16" rx="2" fill="#2A2521" stroke="${stroke}" stroke-width="2"/>
      </g>
    `;
  } else if (type === 'heels') {
    illustration = `
      <!-- Minimalist Strappy Kitten Heels -->
      <g transform="translate(42, 140)">
        <!-- Insole contour -->
        <path d="M14 80 C26 78 52 72 82 85 L116 85 C118 90 114 96 108 96 L22 96 Z" fill="${garment}" stroke="${stroke}" stroke-width="2"/>
        <!-- Architectural 45mm kitten heel -->
        <path d="M22 96 L24 130 C25 133 21 135 18 135 L16 96 Z" fill="#403A34" stroke="${stroke}" stroke-width="1.8"/>
        <ellipse cx="20" cy="135" rx="4" ry="2" fill="#403A34"/>
        <!-- Delicate barely-there crossover straps -->
        <path d="M88 85 C92 70 106 68 114 85" fill="none" stroke="${stroke}" stroke-width="2"/>
        <path d="M30 80 C36 50 48 45 52 80" fill="none" stroke="${stroke}" stroke-width="2"/>
        <line x1="52" y1="52" x2="40" y2="46" stroke="${stroke}" stroke-width="1.5"/>
        <circle cx="40" cy="46" r="2" fill="#C69C6D"/>
      </g>
    `;
  } else if (type === 'bag_crescent') {
    illustration = `
      <!-- Curved Crescent Shoulder Bag -->
      <g transform="translate(45, 120)">
        <!-- Shoulder Strap -->
        <path d="M15 65 C15 5 95 5 95 65" fill="none" stroke="#403A34" stroke-width="4" stroke-linecap="round"/>
        <!-- Crescent Body -->
        <path d="M10 65 C10 120 100 120 100 65 C85 85 25 85 10 65 Z" fill="${garment}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
        <!-- Top zipper arch -->
        <path d="M12 66 Q55 86 98 66" fill="none" stroke="#C69C6D" stroke-width="2"/>
        <!-- Brass strap buckle rings -->
        <circle cx="15" cy="65" r="4.5" fill="none" stroke="#C69C6D" stroke-width="2"/>
        <circle cx="95" cy="65" r="4.5" fill="none" stroke="#C69C6D" stroke-width="2"/>
      </g>
    `;
  } else if (type === 'jewelry') {
    illustration = `
      <!-- Chunky Ribbed Gold Hoops & Snake Chain -->
      <g transform="translate(40, 130)">
        <!-- Fluid Snake Chain Loop -->
        <path d="M25 40 C35 95 85 95 95 40" fill="none" stroke="#C69C6D" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M25 40 C35 95 85 95 95 40" fill="none" stroke="#FAF8F5" stroke-width="1.2" stroke-dasharray="3,2"/>
        <!-- Left Ribbed Chunky Hoop -->
        <ellipse cx="42" cy="42" rx="14" ry="18" fill="none" stroke="#C69C6D" stroke-width="6"/>
        <ellipse cx="42" cy="42" rx="14" ry="18" fill="none" stroke="#403A34" stroke-width="1" stroke-opacity="0.3"/>
        <!-- Right Ribbed Chunky Hoop -->
        <ellipse cx="78" cy="42" rx="14" ry="18" fill="none" stroke="#C69C6D" stroke-width="6"/>
        <ellipse cx="78" cy="42" rx="14" ry="18" fill="none" stroke="#403A34" stroke-width="1" stroke-opacity="0.3"/>
      </g>
    `;
  } else if (type === 'scarf') {
    illustration = `
      <!-- Silk Twill Carré Neck Scarf -->
      <g transform="translate(48, 140)">
        <polygon points="12,20 92,20 52,95" fill="${garment}" stroke="${stroke}" stroke-width="2.2"/>
        <!-- Contrast framed border -->
        <polygon points="20,26 84,26 52,82" fill="none" stroke="#FAF8F5" stroke-width="1.8"/>
        <!-- Knotted drape tie -->
        <path d="M48 20 C48 10 56 10 56 20 L52 35 Z" fill="#D3C3B1" stroke="${stroke}" stroke-width="1.5"/>
        <line x1="46" y1="35" x2="42" y2="52" stroke="${stroke}" stroke-width="2"/>
        <line x1="58" y1="35" x2="62" y2="52" stroke="${stroke}" stroke-width="2"/>
      </g>
    `;
  } else if (type === 'tote') {
    illustration = `
      <!-- Leather & Canvas Tote -->
      <path d="M82 150 C82 95 118 95 118 150" fill="none" stroke="#403A34" stroke-width="4.5" stroke-linecap="round"/>
      <rect x="62" y="150" width="76" height="96" rx="4" fill="${garment}" stroke="${stroke}" stroke-width="2.5"/>
      <rect x="62" y="218" width="76" height="28" rx="2" fill="#D3C3B1" stroke="${stroke}" stroke-width="2"/>
      <line x1="82" y1="150" x2="82" y2="180" stroke="#403A34" stroke-width="3"/>
      <line x1="118" y1="150" x2="118" y2="180" stroke="#403A34" stroke-width="3"/>
      <circle cx="82" cy="180" r="2.5" fill="#FAF8F5"/>
      <circle cx="118" cy="180" r="2.5" fill="#FAF8F5"/>
    `;
  } else if (type === 'cardigan') {
    illustration = `
      <!-- Sage Chunky Cardigan -->
      <path d="M125 110 L165 130 L150 215 L132 208 L132 265 L68 265 L68 208 L50 215 L35 130 L75 110 Z" fill="${garment}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M75 110 L100 170 L125 110" fill="#FAF8F5" stroke="${stroke}" stroke-width="2.2"/>
      <line x1="100" y1="170" x2="100" y2="265" stroke="${stroke}" stroke-width="2"/>
      <circle cx="100" cy="190" r="3.5" fill="#403A34"/>
      <circle cx="100" cy="220" r="3.5" fill="#403A34"/>
      <circle cx="100" cy="250" r="3.5" fill="#403A34"/>
      <line x1="68" y1="258" x2="132" y2="258" stroke="${stroke}" stroke-width="1.5" stroke-opacity="0.5"/>
    `;
  } else if (type === 'denim') {
    illustration = `
      <!-- Ecru Wide-Leg Denim -->
      <path d="M72 100 L128 100 L136 320 L106 320 L100 175 L94 320 L64 320 Z" fill="${garment}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
      <rect x="72" y="100" width="56" height="14" fill="#EFE8DE" stroke="${stroke}" stroke-width="2"/>
      <circle cx="100" cy="107" r="2.5" fill="#B4A493" stroke="${stroke}" stroke-width="1"/>
      <path d="M100 114 L100 148 C100 152 105 155 105 155" fill="none" stroke="${stroke}" stroke-width="1.5"/>
      <path d="M72 114 C82 114 86 126 86 134" fill="none" stroke="${stroke}" stroke-width="1.5"/>
      <path d="M128 114 C118 114 114 126 114 134" fill="none" stroke="${stroke}" stroke-width="1.5"/>
    `;
  } else {
    // Hat
    illustration = `
      <!-- Raffia Hat with Dark Ribbon -->
      <path d="M80 170 C78 120 122 120 120 170 Z" fill="${garment}" stroke="${stroke}" stroke-width="2.2"/>
      <rect x="79" y="160" width="42" height="10" fill="#403A34" rx="1"/>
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
  // --- NEW HIGH-FASHION PIECES ---
  {
    id: 'item_sample_11',
    name: 'Oversized Tailored Wool Blazer',
    category: 'Outerwear',
    color: 'Dark Brown',
    colorHex: '#403A34',
    occasion: 'Work',
    season: 'All Seasons',
    brand: 'The Row',
    material: '100% Virgin Wool',
    notes: 'Architectural peaked lapels, softly padded shoulders, and horn buttons. The definitive tailoring anchor.',
    image: createEditorialSvg({ bg: '#FBF9F6', garment: '#403A34', stroke: '#2A2521', type: 'blazer' }),
    createdAt: new Date('2026-11-01T10:00:00Z').toISOString(),
    isFavorite: true,
  },
  {
    id: 'item_sample_12',
    name: 'Accordion Pleated Silk Midi Skirt',
    category: 'Bottoms',
    color: 'Soft Beige',
    colorHex: '#E9DED2',
    occasion: 'Work',
    season: 'Spring',
    brand: 'Khaite',
    material: '100% Silk Georgette',
    notes: 'Sharp accordion knife pleats with fluid kinetic drape. Moves beautifully whether styled with knitwear or tees.',
    image: createEditorialSvg({ bg: '#FDFBF7', garment: '#E9DED2', stroke: '#403A34', type: 'skirt' }),
    createdAt: new Date('2026-11-02T11:15:00Z').toISOString(),
    isFavorite: true,
  },
  {
    id: 'item_sample_13',
    name: 'Almond-Toe Calfskin Bit Loafers',
    category: 'Shoes',
    color: 'Dark Brown',
    colorHex: '#403A34',
    occasion: 'Work',
    season: 'All Seasons',
    brand: 'Gucci 1953',
    material: 'Burnished Italian Calfskin',
    notes: 'Iconic understated equestrian brass horsebit and hand-stitched apron. Unsurpassed daily comfort.',
    image: createEditorialSvg({ bg: '#F6F3EE', garment: '#403A34', stroke: '#25211D', type: 'loafers' }),
    createdAt: new Date('2026-11-03T14:20:00Z').toISOString(),
    isFavorite: true,
  },
  {
    id: 'item_sample_14',
    name: 'Barely-There Strappy Kitten Heels',
    category: 'Shoes',
    color: 'Warm Cream',
    colorHex: '#FAF8F5',
    occasion: 'Evening',
    season: 'Summer',
    brand: 'Totême',
    material: 'Supple Lambskin Leather',
    notes: 'Slender crisscross vamp straps and a sculptural 45mm heel. Understated elegance from dinner to gallery opening.',
    image: createEditorialSvg({ bg: '#FAF8F5', garment: '#FAF8F5', stroke: '#403A34', type: 'heels' }),
    createdAt: new Date('2026-11-04T16:00:00Z').toISOString(),
    isFavorite: true,
  },
  {
    id: 'item_sample_15',
    name: 'Curved Crescent Leather Shoulder Bag',
    category: 'Bags',
    color: 'Sage Green',
    colorHex: '#82917E',
    occasion: 'Weekend',
    season: 'All Seasons',
    brand: 'Staud',
    material: 'Semi-Gloss Smooth Calfskin',
    notes: 'Sculptural curved crescent arc that tucks seamlessly under the shoulder. Solid brass custom hardware.',
    image: createEditorialSvg({ bg: '#F5F7F4', garment: '#82917E', stroke: '#2F362E', type: 'bag_crescent' }),
    createdAt: new Date('2026-11-05T09:45:00Z').toISOString(),
    isFavorite: true,
  },
  {
    id: 'item_sample_16',
    name: 'Chunky Ribbed Gold Hoops & Chain',
    category: 'Accessories',
    color: 'Caramel Tan',
    colorHex: '#C69C6D',
    occasion: 'All',
    season: 'All Seasons',
    brand: 'Mejuri',
    material: '18k Heavy Gold Vermeil',
    notes: 'Textured ribbed hollow hoops paired with a sleek liquid herringbone chain. Instantly polishes any minimal look.',
    image: createEditorialSvg({ bg: '#FDFBF7', garment: '#C69C6D', stroke: '#362E25', type: 'jewelry' }),
    createdAt: new Date('2026-11-06T12:00:00Z').toISOString(),
    isFavorite: true,
  },
  {
    id: 'item_sample_17',
    name: 'Silk Twill Heritage Neck Scarf',
    category: 'Accessories',
    color: 'Sage Green',
    colorHex: '#82917E',
    occasion: 'Weekend',
    season: 'Spring',
    brand: 'Hermès',
    material: '100% Silk Twill',
    notes: 'Hand-rolled edges with subtle botanical monogram geometry. Knot around the collar or tote handle.',
    image: createEditorialSvg({ bg: '#F5F7F4', garment: '#82917E', stroke: '#2F362E', type: 'scarf' }),
    createdAt: new Date('2026-11-06T15:30:00Z').toISOString(),
    isFavorite: false,
  },
  {
    id: 'item_sample_18',
    name: 'Brushed Alpaca Crewneck Sweater',
    category: 'Knitwear',
    color: 'Warm Cream',
    colorHex: '#FAF8F5',
    occasion: 'Casual',
    season: 'Winter',
    brand: 'COS',
    material: 'Baby Alpaca & Merino Blend',
    notes: 'Cloud-soft brushed surface with dropped shoulders and thick ribbed hem. Incomparable cozy warmth.',
    image: createEditorialSvg({ bg: '#FAF8F5', garment: '#FAF8F5', stroke: '#403A34', type: 'sweater' }),
    createdAt: new Date('2026-11-07T10:15:00Z').toISOString(),
    isFavorite: false,
  },
  {
    id: 'item_sample_19',
    name: 'Heavyweight Boxy Organic Cotton Tee',
    category: 'Tops',
    color: 'Crisp White',
    colorHex: '#FFFFFF',
    occasion: 'Casual',
    season: 'All Seasons',
    brand: 'Arket',
    material: '220gsm Organic Combed Cotton',
    notes: 'The essential luxury staple. Dense, structured drape with ribbed crew collar and clean side slits.',
    image: createEditorialSvg({ bg: '#FFFFFF', garment: '#FFFFFF', stroke: '#403A34', type: 'tee' }),
    createdAt: new Date('2026-11-07T14:00:00Z').toISOString(),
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
    title: 'Tailored Wool Blazer',
    category: 'Outerwear',
    color: 'Dark Brown',
    colorHex: '#403A34',
    type: 'blazer',
    brand: 'The Row',
    occasion: 'Work',
    season: 'All Seasons',
  },
  {
    title: 'Silk Slip Dress',
    category: 'Dresses',
    color: 'Soft Beige',
    colorHex: '#E9DED2',
    type: 'dress',
    brand: 'Reformation',
    occasion: 'Evening',
    season: 'Summer',
  },
  {
    title: 'Pleated Midi Skirt',
    category: 'Bottoms',
    color: 'Soft Beige',
    colorHex: '#E9DED2',
    type: 'skirt',
    brand: 'Khaite',
    occasion: 'Work',
    season: 'Spring',
  },
  {
    title: 'Calfskin Bit Loafers',
    category: 'Shoes',
    color: 'Dark Brown',
    colorHex: '#403A34',
    type: 'loafers',
    brand: 'Gucci',
    occasion: 'Work',
    season: 'All Seasons',
  },
  {
    title: 'Strappy Kitten Heels',
    category: 'Shoes',
    color: 'Warm Cream',
    colorHex: '#FAF8F5',
    type: 'heels',
    brand: 'Totême',
    occasion: 'Evening',
    season: 'Summer',
  },
  {
    title: 'Crescent Shoulder Bag',
    category: 'Bags',
    color: 'Sage Green',
    colorHex: '#82917E',
    type: 'bag_crescent',
    brand: 'Staud',
    occasion: 'Weekend',
    season: 'All Seasons',
  },
];

export const SAMPLE_OUTFITS = [
  {
    id: 'outfit_sample_1',
    name: 'The Parisian Tailored Blazer',
    topId: 'item_sample_1', // Silk Charmeuse Blouse
    bottomId: 'item_sample_4', // Pleated Wide-Leg Wool Trousers
    dressId: null,
    outerwearId: 'item_sample_11', // Oversized Tailored Wool Blazer
    shoesId: 'item_sample_13', // Calfskin Bit Loafers
    bagId: 'item_sample_15', // Curved Crescent Leather Shoulder Bag
    accessoryId: 'item_sample_16', // Chunky Ribbed Gold Hoops & Chain
    occasion: 'Work',
    season: 'Autumn',
    isFavorite: true,
    notes: 'Sharp masculine tailoring balanced with fluid silk and luminous gold accents. Modern boardroom authority.',
    createdAt: new Date('2026-10-25T10:00:00Z').toISOString(),
    updatedAt: new Date('2026-10-25T10:00:00Z').toISOString(),
  },
  {
    id: 'outfit_sample_2',
    name: 'Champagne Silk & Trench Gala',
    topId: null,
    bottomId: null,
    dressId: 'item_sample_5', // Bias-Cut Silk Slip Dress
    outerwearId: 'item_sample_2', // Tailored Double-Breasted Trench
    shoesId: 'item_sample_14', // Barely-There Strappy Kitten Heels
    bagId: 'item_sample_15', // Crescent Shoulder Bag
    accessoryId: 'item_sample_16', // Gold Hoops & Chain
    occasion: 'Evening',
    season: 'All Seasons',
    isFavorite: true,
    notes: 'The definitive high-low evening silhouette: a bias-cut champagne silk slip crowned by an architectural trench.',
    createdAt: new Date('2026-10-27T14:30:00Z').toISOString(),
    updatedAt: new Date('2026-10-27T14:30:00Z').toISOString(),
  },
  {
    id: 'outfit_sample_3',
    name: 'Sage Linen & Pleated Midi Grace',
    topId: 'item_sample_3', // Sage Linen Shirt
    bottomId: 'item_sample_12', // Accordion Pleated Silk Midi Skirt
    dressId: null,
    outerwearId: 'item_sample_8', // Sage Chunky Knit Cardigan
    shoesId: 'item_sample_14', // Strappy Kitten Heels
    bagId: 'item_sample_7', // Canvas & Leather Tote
    accessoryId: 'item_sample_17', // Silk Twill Neck Scarf
    occasion: 'Weekend',
    season: 'Spring',
    isFavorite: true,
    notes: 'Rhythmic accordion pleats meet crinkled French linen in a serene monochromatic sage and almond palette.',
    createdAt: new Date('2026-10-29T19:00:00Z').toISOString(),
    updatedAt: new Date('2026-10-29T19:00:00Z').toISOString(),
  },
  {
    id: 'outfit_sample_4',
    name: 'Elevated Weekend Alpaca & Denim',
    topId: 'item_sample_18', // Brushed Alpaca Crewneck Sweater
    bottomId: 'item_sample_9', // High-Rise Ecru Straight Denim
    dressId: null,
    outerwearId: null,
    shoesId: 'item_sample_6', // Leather Chelsea Boots
    bagId: 'item_sample_7', // Canvas & Leather Tote
    accessoryId: 'item_sample_10', // Woven Raffia Sun Hat
    occasion: 'Casual',
    season: 'Autumn',
    isFavorite: false,
    notes: 'Monochromatic warm ivory texture play pairing unbleached rigid denim with cloud-soft baby alpaca.',
    createdAt: new Date('2026-10-30T11:00:00Z').toISOString(),
    updatedAt: new Date('2026-10-30T11:00:00Z').toISOString(),
  },
  {
    id: 'outfit_sample_5',
    name: 'The Minimalist Suited Uniform',
    topId: 'item_sample_19', // Heavyweight Boxy Cotton Tee
    bottomId: 'item_sample_4', // Pleated Wool Trousers
    dressId: null,
    outerwearId: 'item_sample_11', // Tailored Wool Blazer
    shoesId: 'item_sample_13', // Calfskin Bit Loafers
    bagId: 'item_sample_7', // Structured Tote
    accessoryId: 'item_sample_16', // Gold Hoops & Chain
    occasion: 'Work',
    season: 'All Seasons',
    isFavorite: true,
    notes: 'The quintessential fashion editor signature: crisp 220gsm white tee beneath structured espresso wool tailoring.',
    createdAt: new Date('2026-11-01T09:00:00Z').toISOString(),
    updatedAt: new Date('2026-11-01T09:00:00Z').toISOString(),
  },
  {
    id: 'outfit_sample_6',
    name: 'Riviera Sunlit Breeze',
    topId: 'item_sample_3', // Sage Linen Shirt
    bottomId: 'item_sample_9', // Ecru Denim
    dressId: null,
    outerwearId: null,
    shoesId: 'item_sample_14', // Strappy Kitten Heels
    bagId: 'item_sample_15', // Crescent Shoulder Bag
    accessoryId: 'item_sample_10', // Raffia Sun Hat
    occasion: 'Vacation',
    season: 'Summer',
    isFavorite: false,
    notes: 'Coastal French charm with rolled sleeves, architectural sandals, and sun-shielding natural raffia.',
    createdAt: new Date('2026-11-02T13:45:00Z').toISOString(),
    updatedAt: new Date('2026-11-02T13:45:00Z').toISOString(),
  },
];

export function getSampleSchedules() {
  const now = new Date();
  const format = (d) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const today = new Date(now);
  const tomorrow = new Date(now);
  tomorrow.setDate(today.getDate() + 2);
  const pastDay = new Date(now);
  pastDay.setDate(today.getDate() - 3);
  const nextWeek = new Date(now);
  nextWeek.setDate(today.getDate() + 5);

  return [
    {
      date: format(today),
      outfitId: 'outfit_sample_1',
      notes: 'Creative studio review & client dinner',
      createdAt: new Date().toISOString(),
    },
    {
      date: format(tomorrow),
      outfitId: 'outfit_sample_3',
      notes: 'Weekend brunch & modern art gallery tour',
      createdAt: new Date().toISOString(),
    },
    {
      date: format(pastDay),
      outfitId: 'outfit_sample_2',
      notes: 'Symphony evening & rooftop drinks',
      createdAt: new Date().toISOString(),
    },
    {
      date: format(nextWeek),
      outfitId: 'outfit_sample_5',
      notes: 'Executive presentation & coffee meeting',
      createdAt: new Date().toISOString(),
    },
  ];
}

export { createEditorialSvg };
