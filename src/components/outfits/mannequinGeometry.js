/**
 * Parametric Mannequin Geometry Engine
 * 
 * Dynamically computes architectural fashion croquis contours, anatomic landmarks,
 * and garment placement zones tailored to the user's personalized body profile.
 */

export const DEFAULT_MANNEQUIN_PROFILE = {
  isConfigured: false,
  height: 168, // cm (standard 5'6")
  weight: 58, // kg (optional)
  bodyShape: 'hourglass', // 'hourglass' | 'pear' | 'rectangle' | 'inverted-triangle' | 'round'
  preferredFit: 'regular', // 'slim' | 'regular' | 'oversized'
  bust: 88, // cm (optional)
  waist: 68, // cm (optional)
  hips: 94, // cm (optional)
  useDetailedMeasurements: false,
};

export const BODY_SHAPES = [
  {
    id: 'hourglass',
    label: 'Hourglass',
    description: 'Balanced shoulders & hips with a defined, slender waistline',
    tagline: 'Balanced Proportions',
  },
  {
    id: 'pear',
    label: 'Pear / Triangle',
    description: 'Delicate shoulders & chest with graceful, fuller hips & thighs',
    tagline: 'Graceful Hips',
  },
  {
    id: 'rectangle',
    label: 'Rectangle / Athletic',
    description: 'Athletic, streamlined silhouette with balanced shoulders and waist',
    tagline: 'Streamlined Frame',
  },
  {
    id: 'inverted-triangle',
    label: 'Inverted Triangle',
    description: 'Runway athletic shoulder span with tapered waist and hips',
    tagline: 'Sculpted Shoulders',
  },
  {
    id: 'round',
    label: 'Round / Apple',
    description: 'Gentle, soft waistline contour with balanced bust and leg line',
    tagline: 'Soft Silhouette',
  },
];

export const FIT_PREFERENCES = [
  { id: 'slim', label: 'Tailored Slim', description: 'Close-fitting silhouette with clean, sharp lines' },
  { id: 'regular', label: 'Classic Regular', description: 'Balanced drape following your natural contour' },
  { id: 'oversized', label: 'Editorial Relaxed', description: 'Effortless volume with generous proportions' },
];

export const BOTTOM_SUBTYPES = [
  { id: 'long-pants', label: 'Long Pants / Trousers / Jeans', default: true },
  { id: 'mini-skirt', label: 'Mini Skirt' },
  { id: 'midi-skirt', label: 'Midi Skirt' },
  { id: 'maxi-skirt', label: 'Maxi Skirt' },
  { id: 'shorts', label: 'Shorts' },
];

export const FOOTWEAR_SUBTYPES = [
  { id: 'high-boots', label: 'High / Knee Boots' },
  { id: 'ankle-boots', label: 'Ankle Boots' },
  { id: 'sneakers', label: 'Sneakers' },
  { id: 'flats', label: 'Flats & Loafers' },
  { id: 'heels', label: 'Heels & Pumps', default: true },
];

export const OUTERWEAR_SUBTYPES = [
  { id: 'open-front', label: 'Open Front (Blazer / Cardigan / Trench)', default: true },
  { id: 'closed', label: 'Closed / Buttoned Overcoat' },
];

/**
 * Infer the specific subtype of a bottom or shoe item for backward compatibility with existing items.
 */
export function inferGarmentSubtype(item) {
  if (!item) return null;
  if (item.subtype) return item.subtype;

  const name = (item.name || '').toLowerCase();
  const category = item.category || '';

  if (category === 'Bottoms') {
    if (name.includes('mini skirt') || name.includes('mini')) return 'mini-skirt';
    if (name.includes('midi skirt') || name.includes('pleated') || name.includes('midi')) return 'midi-skirt';
    if (name.includes('maxi skirt') || name.includes('maxi') || name.includes('long skirt')) return 'maxi-skirt';
    if (name.includes('skirt')) return 'midi-skirt';
    if (name.includes('short')) return 'shorts';
    return 'long-pants';
  }

  if (category === 'Shoes') {
    if (name.includes('sneaker') || name.includes('trainer') || name.includes('runner') || name.includes('sport')) return 'sneakers';
    if (name.includes('tall boot') || name.includes('knee boot') || name.includes('high boot') || name.includes('chelsea')) return 'high-boots';
    if (name.includes('ankle boot') || name.includes('bootie') || name.includes('boot')) return 'ankle-boots';
    if (name.includes('loafer') || name.includes('flat') || name.includes('mule') || name.includes('ballet') || name.includes('sandal')) return 'flats';
    if (name.includes('heel') || name.includes('pump') || name.includes('stiletto') || name.includes('kitten')) return 'heels';
    return 'heels';
  }

  if (category === 'Outerwear' || category === 'Knitwear') {
    if (name.includes('puffer') || name.includes('parka') || name.includes('zip') || name.includes('heavy coat')) return 'closed';
    return 'open-front';
  }

  return null;
}

/**
 * Computes parametric geometric coordinates for the personalized female mannequin.
 */
export function computeMannequinGeometry(profile = {}) {
  const p = { ...DEFAULT_MANNEQUIN_PROFILE, ...profile };
  const height = Math.max(140, Math.min(200, Number(p.height) || 168));
  const isConfigured = Boolean(p.isConfigured);

  // Height damping for fashion illustration (prevents canvas edge-clipping)
  // 168cm is reference 1.0; 140cm is 0.94; 200cm is 1.06
  const heightFactor = 1 + ((height - 168) / 168) * 0.35;

  // Anatomic vertical anchors (Total SVG height = 900)
  // Slightly shortened, elegant high-fashion neck
  const Y_head = 76;
  const Y_neck = 124;
  const Y_shoulder = 146;
  const Y_bust = 208;
  const Y_waist = 278;
  const Y_hip = 352;
  const Y_crotch = 414;
  const Y_knee = 548 + (heightFactor - 1) * 35;
  const Y_ankle = 768 + (heightFactor - 1) * 20;
  const Y_feet = 820 + (heightFactor - 1) * 15;

  // Refined narrower, elegant high-fashion baseline half-widths
  // Prevents mannequin shoulders from protruding past garment tops
  const baseShoulder = 62; // total span 124px (slender fashion croquis shoulder)
  const baseBust = 44; // total span 88px
  const baseWaist = 30; // total span 60px (defined slender waistline)
  const baseHip = 52; // total span 104px
  const baseThigh = 22;
  const baseCalf = 14;
  const baseAnkle = 8.5;

  // Body shape multipliers
  let shoulderMult = 1.0;
  let bustMult = 1.0;
  let waistMult = 1.0;
  let hipMult = 1.0;
  let thighMult = 1.0;

  if (isConfigured) {
    switch (p.bodyShape) {
      case 'hourglass':
        bustMult = 1.06;
        waistMult = 0.88; // defined cinched waist
        hipMult = 1.08;
        break;
      case 'pear':
        shoulderMult = 0.88;
        bustMult = 0.88;
        waistMult = 0.94;
        hipMult = 1.25; // fuller, graceful hips and thighs
        thighMult = 1.20;
        break;
      case 'rectangle':
        shoulderMult = 1.02;
        bustMult = 0.96;
        waistMult = 1.10; // athletic, straighter waistline
        hipMult = 0.96;
        break;
      case 'inverted-triangle':
        shoulderMult = 1.16; // broader runway shoulder line
        bustMult = 1.08;
        waistMult = 0.98;
        hipMult = 0.88; // tapered hips
        thighMult = 0.90;
        break;
      case 'round':
        shoulderMult = 0.98;
        bustMult = 1.06;
        waistMult = 1.18; // gentle, softer waist contour
        hipMult = 1.02;
        break;
      default:
        break;
    }

    // Optional detailed measurements fine-tuning
    if (p.useDetailedMeasurements && p.bust && p.waist && p.hips) {
      const bScale = Math.max(0.85, Math.min(1.25, Number(p.bust) / 88));
      const wScale = Math.max(0.85, Math.min(1.25, Number(p.waist) / 68));
      const hScale = Math.max(0.85, Math.min(1.25, Number(p.hips) / 94));

      bustMult = bustMult * 0.6 + bScale * 0.4;
      waistMult = waistMult * 0.6 + wScale * 0.4;
      hipMult = hipMult * 0.6 + hScale * 0.4;
    }
  }

  // Final calculated half-widths
  const shoulderHalfWidth = Math.round(baseShoulder * shoulderMult);
  const bustHalfWidth = Math.round(baseBust * bustMult);
  const waistHalfWidth = Math.round(baseWaist * waistMult);
  const hipHalfWidth = Math.round(baseHip * hipMult);
  const thighHalfWidth = Math.round(baseThigh * thighMult);
  const calfHalfWidth = Math.round(baseCalf * ((hipMult + 1) / 2));
  const ankleHalfWidth = baseAnkle;

  const neckHalfWidth = 14;

  // Generate smooth, elegant parametric torso path
  const torsoPath = `
    M ${200 - neckHalfWidth} ${Y_neck}
    C ${200 - neckHalfWidth - 10} ${Y_neck + 6} ${200 - shoulderHalfWidth * 0.7} ${Y_shoulder - 3} ${200 - shoulderHalfWidth} ${Y_shoulder}
    C ${200 - shoulderHalfWidth - 2} ${Y_shoulder + 12} ${200 - bustHalfWidth - 4} ${Y_bust - 14} ${200 - bustHalfWidth} ${Y_bust}
    C ${200 - bustHalfWidth + 4} ${Y_bust + 26} ${200 - waistHalfWidth - 2} ${Y_waist - 20} ${200 - waistHalfWidth} ${Y_waist}
    C ${200 - waistHalfWidth + 2} ${Y_waist + 22} ${200 - hipHalfWidth - 3} ${Y_hip - 24} ${200 - hipHalfWidth} ${Y_hip}
    C ${200 - hipHalfWidth + 2} ${Y_hip + 32} 168 ${Y_crotch - 2} 178 ${Y_crotch}
    C 186 ${Y_crotch - 12} 214 ${Y_crotch - 12} 222 ${Y_crotch}
    C 232 ${Y_crotch - 2} ${200 + hipHalfWidth - 2} ${Y_hip + 32} ${200 + hipHalfWidth} ${Y_hip}
    C ${200 + hipHalfWidth + 3} ${Y_hip - 24} ${200 + waistHalfWidth - 2} ${Y_waist + 22} ${200 + waistHalfWidth} ${Y_waist}
    C ${200 + waistHalfWidth + 2} ${Y_waist - 20} ${200 + bustHalfWidth - 4} ${Y_bust + 26} ${200 + bustHalfWidth} ${Y_bust}
    C ${200 + bustHalfWidth + 4} ${Y_bust - 14} ${200 + shoulderHalfWidth + 2} ${Y_shoulder + 12} ${200 + shoulderHalfWidth} ${Y_shoulder}
    C ${200 + shoulderHalfWidth * 0.7} ${Y_shoulder - 3} ${200 + neckHalfWidth + 10} ${Y_neck + 6} ${200 + neckHalfWidth} ${Y_neck}
    Z
  `.replace(/\s+/g, ' ').trim();

  // Natural, straighter left arm path hanging gracefully along the torso
  const leftArmPath = `
    M ${200 - shoulderHalfWidth - 2} ${Y_shoulder + 12}
    C ${200 - shoulderHalfWidth - 6} ${Y_shoulder + 35} ${200 - bustHalfWidth - 14} ${Y_bust + 30} ${200 - waistHalfWidth - 16} ${Y_waist + 10}
    C ${200 - waistHalfWidth - 16} ${Y_waist + 40} ${200 - hipHalfWidth - 12} ${Y_hip + 15} ${200 - hipHalfWidth - 10} 385
    C ${200 - hipHalfWidth - 8} 392 ${200 - hipHalfWidth - 3} 389 ${200 - hipHalfWidth - 4} 380
    C ${200 - hipHalfWidth - 6} 360 ${200 - waistHalfWidth - 8} ${Y_waist + 25} ${200 - waistHalfWidth - 8} ${Y_waist}
    C ${200 - waistHalfWidth - 8} ${Y_bust + 15} ${200 - bustHalfWidth - 6} ${Y_bust - 5} ${200 - shoulderHalfWidth + 6} ${Y_shoulder + 20}
    Z
  `.replace(/\s+/g, ' ').trim();

  // Natural, straighter right arm path hanging gracefully along the torso
  const rightArmPath = `
    M ${200 + shoulderHalfWidth + 2} ${Y_shoulder + 12}
    C ${200 + shoulderHalfWidth + 6} ${Y_shoulder + 35} ${200 + bustHalfWidth + 14} ${Y_bust + 30} ${200 + waistHalfWidth + 16} ${Y_waist + 10}
    C ${200 + waistHalfWidth + 16} ${Y_waist + 40} ${200 + hipHalfWidth + 12} ${Y_hip + 15} ${200 + hipHalfWidth + 10} 385
    C ${200 + hipHalfWidth + 8} 392 ${200 + hipHalfWidth + 3} 389 ${200 + hipHalfWidth + 4} 380
    C ${200 + hipHalfWidth + 6} 360 ${200 + waistHalfWidth + 8} ${Y_waist + 25} ${200 + waistHalfWidth + 8} ${Y_waist}
    C ${200 + waistHalfWidth + 8} ${Y_bust + 15} ${200 + bustHalfWidth + 6} ${Y_bust - 5} ${200 + shoulderHalfWidth - 6} ${Y_shoulder + 20}
    Z
  `.replace(/\s+/g, ' ').trim();

  // Left leg path
  const leftLegPath = `
    M 178 ${Y_crotch}
    C 174 ${Y_crotch + 40} 170 ${Y_knee - 50} 168 ${Y_knee}
    C 166 ${Y_knee + 50} 170 ${Y_ankle - 50} 172 ${Y_ankle}
    L 182 ${Y_ankle}
    C 182 ${Y_ankle - 50} 184 ${Y_knee + 50} 184 ${Y_knee}
    C 184 ${Y_knee - 50} 184 ${Y_crotch + 40} 189 ${Y_crotch}
    Z
  `.replace(/\s+/g, ' ').trim();

  // Right leg path
  const rightLegPath = `
    M 211 ${Y_crotch}
    C 216 ${Y_crotch + 40} 216 ${Y_knee - 50} 216 ${Y_knee}
    C 216 ${Y_knee + 50} 218 ${Y_ankle - 50} 218 ${Y_ankle}
    L 228 ${Y_ankle}
    C 230 ${Y_ankle - 50} 234 ${Y_knee + 50} 232 ${Y_knee}
    C 230 ${Y_knee - 50} 226 ${Y_crotch + 40} 222 ${Y_crotch}
    Z
  `.replace(/\s+/g, ' ').trim();

  // Explicit Shared Anatomic Body Anchors
  const anchors = {
    head: { x: 200, y: Y_head },
    neck: { x: 200, y: Y_neck },
    shoulderCenter: { x: 200, y: Y_shoulder },
    shoulderLeft: { x: 200 - shoulderHalfWidth, y: Y_shoulder },
    shoulderRight: { x: 200 + shoulderHalfWidth, y: Y_shoulder },
    shoulderSpan: shoulderHalfWidth * 2,
    bustCenter: { x: 200, y: Y_bust },
    bustSpan: bustHalfWidth * 2,
    waistCenter: { x: 200, y: Y_waist },
    waistSpan: waistHalfWidth * 2,
    hipCenter: { x: 200, y: Y_hip },
    hipSpan: hipHalfWidth * 2,
    crotch: { x: 200, y: Y_crotch },
    knee: { y: Y_knee },
    ankle: { y: Y_ankle },
    feet: { y: Y_feet },
  };

  return {
    Y_head,
    Y_neck,
    Y_shoulder,
    Y_bust,
    Y_waist,
    Y_hip,
    Y_crotch,
    Y_knee,
    Y_ankle,
    Y_feet,
    shoulderHalfWidth,
    bustHalfWidth,
    waistHalfWidth,
    hipHalfWidth,
    thighHalfWidth,
    calfHalfWidth,
    ankleHalfWidth,
    heightFactor,
    torsoPath,
    leftArmPath,
    rightArmPath,
    leftLegPath,
    rightLegPath,
    anchors,
  };
}

/**
 * Calculates adaptive placement coordinates for each clothing category
 * based on the dynamic mannequin geometry.
 */
export function getAdaptiveGarmentPlacement(item, geometry, profile = {}, options = {}) {
  if (!item) return null;

  const category = item.category || 'Tops';
  const name = (item.name || '').toLowerCase();
  const subtype = item.subtype || inferGarmentSubtype(item);
  const fitPref = profile.preferredFit || 'regular';

  const {
    Y_neck,
    Y_shoulder,
    Y_waist,
    Y_hip,
    Y_crotch,
    Y_knee,
    Y_ankle,
    Y_feet,
    shoulderHalfWidth,
    waistHalfWidth,
    hipHalfWidth,
  } = geometry;

  // Fit scale modifier (slim fits closer; oversized adds gentle volume)
  let fitScale = 1.0;
  if (fitPref === 'slim') fitScale = 0.96;
  if (fitPref === 'oversized') fitScale = 1.06;

  // 1. TOPS & KNITWEAR (Layered underneath waistband of bottoms for clean tucking)
  if (category === 'Tops' || category === 'Knitwear') {
    const isKnit = category === 'Knitwear' || name.includes('knit') || name.includes('sweater') || name.includes('cardigan');
    // Span ensures shoulders of tops drape slightly beyond mannequin shoulder points
    const span = shoulderHalfWidth * 2.30 * fitScale;
    const topPct = ((Y_neck - 4) / 900) * 100;
    const leftPct = ((200 - span / 2) / 400) * 100;
    const widthPct = (span / 400) * 100;
    const heightPct = isKnit
      ? ((Y_waist + 24 - (Y_neck - 4)) / 900) * 100
      : ((Y_waist + 16 - (Y_neck - 4)) / 900) * 100;

    return {
      slot: 'top',
      label: 'Upper Torso',
      top: `${topPct}%`,
      left: `${leftPct}%`,
      width: `${widthPct}%`,
      height: `${heightPct}%`,
      zIndex: 14,
      transformOrigin: 'top center',
      objectFit: 'contain',
    };
  }

  // 2. BOTTOMS (Supports: Long Pants, Mini Skirt, Midi Skirt, Maxi Skirt, Shorts)
  // Layered over top waistband to emulate natural high-fashion tuck
  if (category === 'Bottoms') {
    const waistSpan = Math.max(waistHalfWidth * 2.3, hipHalfWidth * 2.15) * fitScale;
    const topPct = ((Y_waist - 6) / 900) * 100;

    let heightPct;
    let customWidthPct = (waistSpan / 400) * 100;

    switch (subtype) {
      case 'mini-skirt':
        // Mid-thigh length
        heightPct = ((Y_hip + (Y_knee - Y_hip) * 0.35 - (Y_waist - 6)) / 900) * 100;
        customWidthPct = customWidthPct * 0.92;
        break;
      case 'shorts':
        // Upper thigh
        heightPct = ((Y_crotch + 28 - (Y_waist - 6)) / 900) * 100;
        customWidthPct = customWidthPct * 0.94;
        break;
      case 'midi-skirt':
        // Elegant A-line below knee
        heightPct = ((Y_knee + 38 - (Y_waist - 6)) / 900) * 100;
        customWidthPct = customWidthPct * 0.98;
        break;
      case 'maxi-skirt':
        // Ankle length
        heightPct = ((Y_ankle + 8 - (Y_waist - 6)) / 900) * 100;
        break;
      case 'long-pants':
      default:
        // Extends all the way down to feet level, naturally overlapping footwear with zero gap
        heightPct = ((Y_feet - 6 - (Y_waist - 6)) / 900) * 100;
        break;
    }

    const leftPct = (100 - customWidthPct) / 2;

    return {
      slot: 'bottom',
      label: 'Waist & Legs',
      top: `${topPct}%`,
      left: `${leftPct}%`,
      width: `${customWidthPct}%`,
      height: `${heightPct}%`,
      zIndex: 16,
      transformOrigin: 'top center',
      objectFit: 'contain',
      subtype,
    };
  }

  // 3. DRESSES (Full torso & legs, replaces top & bottom)
  if (category === 'Dresses') {
    const maxSpan = Math.max(shoulderHalfWidth, hipHalfWidth) * 2.25 * fitScale;
    const topPct = ((Y_neck - 4) / 900) * 100;
    const leftPct = ((200 - maxSpan / 2) / 400) * 100;
    const widthPct = (maxSpan / 400) * 100;
    const heightPct = ((Y_ankle - 10 - (Y_neck - 4)) / 900) * 100;

    return {
      slot: 'dress',
      label: 'Full Torso & Lower Body',
      top: `${topPct}%`,
      left: `${leftPct}%`,
      width: `${widthPct}%`,
      height: `${heightPct}%`,
      zIndex: 18,
      transformOrigin: 'top center',
      objectFit: 'contain',
    };
  }

  // 4. OUTERWEAR (Blazers, Trench Coats, Jackets)
  // Layered on top of tops and dresses
  if (category === 'Outerwear') {
    const span = shoulderHalfWidth * 2.50 * fitScale;
    const topPct = ((Y_shoulder - 16) / 900) * 100;
    const leftPct = ((200 - span / 2) / 400) * 100;
    const widthPct = (span / 400) * 100;
    const heightPct = ((Y_hip + 50 - (Y_shoulder - 16)) / 900) * 100;

    // Check outerwear view mode: 'original' vs 'open-lapel'
    const isOpenLapel = options.outerwearMode === 'open-lapel' ||
      (options.outerwearMode !== 'original' && (options.outerwearStyle === 'open-front' || subtype === 'open-front'));

    // Non-destructive Open-Lapel polygon mask that preserves sleeves, shoulders, and panels
    // while opening a natural V-lapel neckline in the center to reveal the inner top
    const openFrontClip = isOpenLapel
      ? 'polygon(0% 0%, 36% 0%, 42% 20%, 47% 55%, 50% 82%, 53% 55%, 58% 20%, 64% 0%, 100% 0%, 100% 100%, 0% 100%)'
      : 'none';

    return {
      slot: 'outerwear',
      label: 'Outer Layer (Over Torso/Dress)',
      top: `${topPct}%`,
      left: `${leftPct}%`,
      width: `${widthPct}%`,
      height: `${heightPct}%`,
      zIndex: 22,
      transformOrigin: 'top center',
      objectFit: 'contain',
      isOpenLapel,
      openFrontClip,
    };
  }

  // 5. SHOES & FOOTWEAR (High Boots, Ankle Boots, Sneakers, Flats, Heels)
  if (category === 'Shoes') {
    let topPct, heightPct, widthPct;

    switch (subtype) {
      case 'sneakers':
        // Reduced, compact sneaker dimensions perfectly aligned over feet & pedestal
        topPct = 84.6;
        heightPct = 10.5;
        widthPct = 32;
        break;
      case 'flats':
        topPct = 84.5;
        heightPct = 10.5;
        widthPct = 32;
        break;
      case 'high-boots':
        // Preserves tall, knee-high appearance
        topPct = 76.5;
        heightPct = 20.5;
        widthPct = 48;
        break;
      case 'ankle-boots':
        topPct = 80.8;
        heightPct = 14.8;
        widthPct = 38;
        break;
      case 'heels':
      default:
        topPct = 82.0;
        heightPct = 13.8;
        widthPct = 36;
        break;
    }

    const leftPct = (100 - widthPct) / 2;

    return {
      slot: 'shoes',
      label: 'Footwear',
      top: `${topPct}%`,
      left: `${leftPct}%`,
      width: `${widthPct}%`,
      height: `${heightPct}%`,
      zIndex: 26,
      transformOrigin: 'bottom center',
      objectFit: 'contain',
      subtype,
    };
  }

  // 6. BAGS (Draped beside right hip & arm)
  if (category === 'Bags') {
    const topPct = ((Y_waist + 12) / 900) * 100;
    const leftPct = ((200 + hipHalfWidth * 0.85) / 400) * 100;

    return {
      slot: 'bag',
      label: 'Beside Right Hip',
      top: `${topPct}%`,
      left: `${leftPct}%`,
      width: '28%',
      height: '27%',
      zIndex: 30,
      transformOrigin: 'center center',
      objectFit: 'contain',
    };
  }

  // 7. ACCESSORIES (Hats, Scarves, Fine Jewelry)
  if (category === 'Accessories') {
    const isHat = name.includes('hat') || name.includes('cap') || name.includes('beret');
    if (isHat) {
      return {
        slot: 'accessory',
        label: 'Hat / Headpiece',
        top: '1.2%',
        left: '26%',
        width: '48%',
        height: '14.5%',
        zIndex: 35,
        transformOrigin: 'bottom center',
        objectFit: 'contain',
      };
    }
    // Neck scarf / jewelry
    return {
      slot: 'accessory',
      label: 'Necklace / Scarf',
      top: '12.5%',
      left: '32%',
      width: '36%',
      height: '11.8%',
      zIndex: 35,
      transformOrigin: 'top center',
      objectFit: 'contain',
    };
  }

  return null;
}
