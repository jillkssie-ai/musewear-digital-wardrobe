/**
 * Utilities for image compression and fallback illustration generation.
 * Compresses uploaded images to lightweight data URLs for smooth IndexedDB persistence.
 */

export function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function compressImage(file, maxWidth = 800, quality = 0.85) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#FAF8F5';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve(compressedDataUrl);
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Generates an elegant SVG illustration data URL for clothing items when no custom photo is provided.
 */
export function generateClothingIllustration(category = 'Tops', colorHex = '#FAF8F5', accentHex = '#82917E') {
  const cat = category.toLowerCase();
  let pathD = '';
  let detailPath = '';

  // Tailored editorial silhouette shapes per category
  if (cat.includes('top') || cat.includes('shirt') || cat.includes('blouse')) {
    pathD = 'M35 25 L50 32 L46 50 L38 46 L38 75 L12 75 L12 46 L4 50 L0 32 L15 25 C18 30 32 30 35 25 Z';
    detailPath = 'M25 28 L25 50 M19 36 L31 36';
  } else if (cat.includes('dress')) {
    pathD = 'M18 20 L22 35 L12 80 L38 80 L28 35 L32 20 C28 23 22 23 18 20 Z';
    detailPath = 'M20 20 L20 12 M30 20 L30 12 M18 42 C25 46 32 42 32 42';
  } else if (cat.includes('bottom') || cat.includes('trouser') || cat.includes('pant') || cat.includes('jean')) {
    pathD = 'M14 20 L36 20 L38 80 L27 80 L25 45 L23 80 L12 80 Z';
    detailPath = 'M14 26 L36 26 M25 20 L25 38';
  } else if (cat.includes('outerwear') || cat.includes('coat') || cat.includes('jacket')) {
    pathD = 'M35 18 L50 26 L45 78 L37 76 L37 82 L13 82 L13 76 L5 78 L0 26 L15 18 C18 24 32 24 35 18 Z';
    detailPath = 'M25 24 L25 82 M18 36 L21 36 M18 52 L21 52';
  } else if (cat.includes('knit') || cat.includes('sweater') || cat.includes('cardigan')) {
    pathD = 'M34 22 L48 30 L43 56 L36 52 L36 76 L14 76 L14 52 L7 56 L2 30 L16 22 C19 28 31 28 34 22 Z';
    detailPath = 'M25 26 L25 76 M18 40 L32 40';
  } else if (cat.includes('shoe') || cat.includes('boot') || cat.includes('heel')) {
    pathD = 'M8 50 C12 36 20 26 26 26 C32 26 34 35 34 44 L44 56 C46 59 42 66 38 66 L8 66 C5 66 5 56 8 50 Z';
    detailPath = 'M26 26 L26 40 M10 60 L38 60';
  } else if (cat.includes('bag') || cat.includes('tote')) {
    pathD = 'M14 38 L36 38 L38 72 L12 72 Z';
    detailPath = 'M19 38 C19 22 31 22 31 38';
  } else {
    // Accessories / Hat
    pathD = 'M6 55 C12 50 38 50 44 55 C46 57 44 60 40 60 L10 60 C6 60 4 57 6 55 Z M16 52 C16 35 34 35 34 52 Z';
    detailPath = 'M16 50 L34 50';
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
    <rect width="100" height="100" rx="12" fill="#FBF9F6"/>
    <circle cx="50" cy="50" r="38" fill="${colorHex}" fill-opacity="0.25"/>
    <g transform="translate(25, 10)">
      <path d="${pathD}" fill="${colorHex}" stroke="${accentHex}" stroke-width="1.5" stroke-linejoin="round"/>
      ${detailPath ? `<path d="${detailPath}" stroke="${accentHex}" stroke-width="1.2" stroke-linecap="round"/>` : ''}
    </g>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
