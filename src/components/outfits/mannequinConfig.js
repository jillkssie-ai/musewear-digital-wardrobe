/**
 * Mannequin Configuration & Anatomic Placement Engine
 * 
 * Defines standard coordinate mapping, scaling ratios, and layering orders
 * for placing clothing cutouts on the standard female fashion mannequin.
 */

export const MANNEQUIN_VIEWBOX = {
  width: 400,
  height: 900,
  aspectRatio: 400 / 900,
};

/**
 * Anatomic placement zones on the standard female mannequin (0 to 100% relative coordinates)
 */
export const MANNEQUIN_PLACEMENTS = {
  Tops: {
    slot: 'top',
    label: 'Upper Torso',
    top: '16.5%',
    left: '18%',
    width: '64%',
    height: '24.5%',
    zIndex: 15,
    transformOrigin: 'top center',
    objectFit: 'contain',
    idealAspectRatio: 1.0, // typical square-ish top
  },
  Knitwear: {
    slot: 'top',
    label: 'Upper Torso & Arms',
    top: '15.8%',
    left: '17%',
    width: '66%',
    height: '25.5%',
    zIndex: 16,
    transformOrigin: 'top center',
    objectFit: 'contain',
    idealAspectRatio: 1.05,
  },
  Bottoms: {
    slot: 'bottom',
    label: 'Waist & Legs',
    top: '34%',
    left: '21%',
    width: '58%',
    height: '49%',
    zIndex: 12,
    transformOrigin: 'top center',
    objectFit: 'contain',
    idealAspectRatio: 0.65, // taller than wide (trousers / skirts)
  },
  Dresses: {
    slot: 'dress',
    label: 'Full Torso & Lower Body',
    top: '16.5%',
    left: '18%',
    width: '64%',
    height: '63%',
    zIndex: 18,
    transformOrigin: 'top center',
    objectFit: 'contain',
    idealAspectRatio: 0.6,
  },
  Outerwear: {
    slot: 'outerwear',
    label: 'Outer Layer (Over Torso/Dress)',
    top: '14.2%',
    left: '13%',
    width: '74%',
    height: '52%',
    zIndex: 22,
    transformOrigin: 'top center',
    objectFit: 'contain',
    idealAspectRatio: 0.8,
  },
  Shoes: {
    slot: 'shoes',
    label: 'Feet & Ankles',
    top: '81.5%',
    left: '26%',
    width: '48%',
    height: '15.5%',
    zIndex: 26,
    transformOrigin: 'bottom center',
    objectFit: 'contain',
    idealAspectRatio: 1.4,
  },
  Bags: {
    slot: 'bag',
    label: 'Beside Right Hip & Arm',
    top: '38%',
    left: '68%',
    width: '27%',
    height: '26%',
    zIndex: 30,
    transformOrigin: 'center center',
    objectFit: 'contain',
    idealAspectRatio: 1.0,
  },
  Accessories: {
    slot: 'accessory',
    label: 'Head / Neck / Collar',
    top: '2%',
    left: '28%',
    width: '44%',
    height: '14%',
    zIndex: 35,
    transformOrigin: 'bottom center',
    objectFit: 'contain',
    idealAspectRatio: 1.2,
  },
};

/**
 * Resolves placement styling based on category and optional item metadata (e.g. Hat vs Jewelry)
 */
export function getGarmentPlacement(item) {
  if (!item) return null;

  const category = item.category || 'Tops';
  const name = (item.name || '').toLowerCase();
  let basePlacement = MANNEQUIN_PLACEMENTS[category] || MANNEQUIN_PLACEMENTS.Tops;

  // Specific fine-tuning for accessories
  if (category === 'Accessories') {
    const isHat = name.includes('hat') || name.includes('cap') || name.includes('beret');
    const isScarf = name.includes('scarf') || name.includes('foulard') || name.includes('wrap');
    const isJewelry = name.includes('necklace') || name.includes('earring') || name.includes('chain') || name.includes('hoop');

    if (isHat) {
      basePlacement = {
        ...basePlacement,
        top: '1.2%',
        left: '26%',
        width: '48%',
        height: '14.5%',
        transformOrigin: 'bottom center',
      };
    } else if (isScarf || isJewelry) {
      basePlacement = {
        ...basePlacement,
        top: '12.8%',
        left: '32%',
        width: '36%',
        height: '11.5%',
        transformOrigin: 'top center',
      };
    }
  }

  // Specific fine-tuning for footwear (Boots vs Loafers/Heels)
  if (category === 'Shoes') {
    const isBoot = name.includes('boot') || name.includes('chelsea');
    if (isBoot) {
      basePlacement = {
        ...basePlacement,
        top: '78%',
        left: '26%',
        width: '48%',
        height: '19%',
      };
    }
  }

  // Specific fine-tuning for mini skirts vs long trousers
  if (category === 'Bottoms') {
    const isSkirt = name.includes('skirt') || name.includes('mini');
    const isShorts = name.includes('short');
    if (isSkirt || isShorts) {
      basePlacement = {
        ...basePlacement,
        height: '38%',
      };
    }
  }

  return basePlacement;
}

/**
 * Evaluates whether an item can be faithfully previewed on the mannequin.
 * Returns an advisory message if the item might only be partially visible.
 */
export function checkMannequinCompatibility(pieces = {}) {
  const notices = [];

  if (pieces.dress && (pieces.top || pieces.bottom)) {
    notices.push('The one-piece dress replaces the separate top and bottom on the mannequin.');
  }

  // Check for unusual combinations
  const activeCount = Object.values(pieces).filter(Boolean).length;
  if (activeCount === 1 && pieces.bag && !pieces.dress && !pieces.top && !pieces.bottom) {
    notices.push('This handbag is displayed beside the mannequin. Add clothing pieces to complete the look.');
  }

  return notices;
}
