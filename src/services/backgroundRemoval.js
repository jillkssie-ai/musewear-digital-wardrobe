/**
 * Musewear In-Browser Automatic Background Removal Engine
 * 
 * Performs client-side, zero-dependency background removal for clothing photos:
 * 1. Corner & Edge Background Color Sampling (adaptive palette detection)
 * 2. Connected-Component Border Flood Fill (removes outer backdrop while protecting internal garment colors)
 * 3. Color-Distance Alpha Matte with Edge Feathering (eliminates jagged pixel borders)
 * 4. Transparent Margin Auto-Trimming (tight bounding box calculation for perfect mannequin alignment)
 */

/**
 * Samples the 4 corners and perimeter of an image to determine the dominant background color.
 */
function sampleBackgroundColor(data, width, height) {
  const samples = [];
  const samplePoints = [
    // 4 corners (3x3 grid around each corner)
    ...getNeighborhood(0, 0, width, height, 4),
    ...getNeighborhood(width - 1, 0, width, height, 4),
    ...getNeighborhood(0, height - 1, width, height, 4),
    ...getNeighborhood(width - 1, height - 1, width, height, 4),
    // Midpoints of top, bottom, left, right edges
    ...getNeighborhood(Math.floor(width / 2), 0, width, height, 4),
    ...getNeighborhood(Math.floor(width / 2), height - 1, width, height, 4),
    ...getNeighborhood(0, Math.floor(height / 2), width, height, 4),
    ...getNeighborhood(width - 1, Math.floor(height / 2), width, height, 4),
  ];

  samplePoints.forEach(([x, y]) => {
    const idx = (y * width + x) * 4;
    samples.push({
      r: data[idx],
      g: data[idx + 1],
      b: data[idx + 2],
      a: data[idx + 3],
    });
  });

  // Calculate median / average background color
  let totalR = 0;
  let totalG = 0;
  let totalB = 0;
  let count = 0;

  samples.forEach((s) => {
    if (s.a > 10) {
      totalR += s.r;
      totalG += s.g;
      totalB += s.b;
      count++;
    }
  });

  if (count === 0) return { r: 255, g: 255, b: 255, a: 255 };

  return {
    r: Math.round(totalR / count),
    g: Math.round(totalG / count),
    b: Math.round(totalB / count),
    a: 255,
  };
}

function getNeighborhood(cx, cy, width, height, radius = 3) {
  const points = [];
  for (let dx = -radius; dx <= radius; dx++) {
    for (let dy = -radius; dy <= radius; dy++) {
      const x = cx + dx;
      const y = cy + dy;
      if (x >= 0 && x < width && y >= 0 && y < height) {
        points.push([x, y]);
      }
    }
  }
  return points;
}

/**
 * Calculates perceptual color distance between two RGB colors (weighted Euclidean).
 */
function colorDistance(r1, g1, b1, r2, g2, b2) {
  // Redmean color difference approximation for human vision perception
  const rmean = (r1 + r2) / 2;
  const dr = r1 - r2;
  const dg = g1 - g2;
  const db = b1 - b2;
  return Math.sqrt(
    (((512 + rmean) * dr * dr) >> 8) +
      4 * dg * dg +
      (((767 - rmean) * db * db) >> 8)
  );
}

/**
 * Automatic background removal function.
 * 
 * @param {HTMLImageElement|string|File|Blob} source - Image element, data URL, or file
 * @param {Object} options - Configuration options
 * @param {number} options.tolerance - Sensitivity threshold (10-100, default 32)
 * @param {number} options.featherRadius - Feathering radius in pixels (1-4, default 2)
 * @param {boolean} options.autoCrop - Whether to trim transparent edges (default true)
 * @param {number} options.maxWidth - Max processing dimension for speed (default 1000)
 * @returns {Promise<{
 *   cutoutDataUrl: string,
 *   originalDataUrl: string,
 *   bounds: { width: number, height: number, aspectRatio: number },
 *   bgColor: { r: number, g: number, b: number, hex: string },
 *   removedRatio: number,
 *   success: boolean
 * }>}
 */
export async function removeBackground(source, options = {}) {
  const {
    tolerance = 32,
    featherRadius = 2,
    autoCrop = true,
    maxWidth = 1000,
  } = options;

  // 1. Load image onto canvas
  const img = await loadImage(source);

  let width = img.naturalWidth || img.width;
  let height = img.naturalHeight || img.height;

  // Scale down if image is huge for smooth browser processing
  if (width > maxWidth || height > maxWidth) {
    if (width > height) {
      height = Math.round((height * maxWidth) / width);
      width = maxWidth;
    } else {
      width = Math.round((width * maxWidth) / height);
      height = maxWidth;
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  // Store clean original image
  ctx.drawImage(img, 0, 0, width, height);
  const originalDataUrl = canvas.toDataURL('image/png');

  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;

  // 2. Sample background color from border perimeter
  const bg = sampleBackgroundColor(data, width, height);
  const bgHex = `#${((1 << 24) + (bg.r << 16) + (bg.g << 8) + bg.b).toString(16).slice(1)}`;

  // Convert tolerance (0-100 scale) to distance scale (0-350)
  // At tolerance 32, distThreshold is approx 65
  const distThreshold = (tolerance / 100) * 220;
  const softThreshold = distThreshold * 1.35;

  // 3. Connected-Component Border Flood Fill Mask
  // We use a queue-based flood fill starting from all pixels along the top, bottom, left, and right borders.
  // This guarantees that any white/light details inside the clothing (like buttons or stripes) stay 100% intact!
  const mask = new Uint8Array(width * height); // 0 = clothing, 1 = background, 2 = soft border
  const visited = new Uint8Array(width * height);
  const queue = new Int32Array(width * height);
  let qHead = 0;
  let qTail = 0;

  function pushQueue(x, y) {
    const idx = y * width + x;
    if (!visited[idx]) {
      visited[idx] = 1;
      queue[qTail++] = idx;
    }
  }

  // Seed all perimeter pixels
  for (let x = 0; x < width; x++) {
    pushQueue(x, 0);
    pushQueue(x, height - 1);
  }
  for (let y = 1; y < height - 1; y++) {
    pushQueue(0, y);
    pushQueue(width - 1, y);
  }

  while (qHead < qTail) {
    const pIdx = queue[qHead++];
    const px = pIdx % width;
    const py = Math.floor(pIdx / width);
    const dIdx = pIdx * 4;

    const r = data[dIdx];
    const g = data[dIdx + 1];
    const b = data[dIdx + 2];
    const a = data[dIdx + 3];

    // Check if pixel matches background
    const dist = colorDistance(r, g, b, bg.r, bg.g, bg.b);

    if (a < 20 || dist <= distThreshold) {
      mask[pIdx] = 1; // Pure background

      // Spread to 4 neighbors
      if (px > 0 && !visited[pIdx - 1]) {
        visited[pIdx - 1] = 1;
        queue[qTail++] = pIdx - 1;
      }
      if (px < width - 1 && !visited[pIdx + 1]) {
        visited[pIdx + 1] = 1;
        queue[qTail++] = pIdx + 1;
      }
      if (py > 0 && !visited[pIdx - width]) {
        visited[pIdx - width] = 1;
        queue[qTail++] = pIdx - width;
      }
      if (py < height - 1 && !visited[pIdx + width]) {
        visited[pIdx + width] = 1;
        queue[qTail++] = pIdx + width;
      }
    } else if (dist <= softThreshold) {
      // Soft transition border
      mask[pIdx] = 2;
    }
  }

  // 4. Apply Alpha Mask & Feathering
  let transparentCount = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = y * width + x;
      const dIdx = idx * 4;

      if (mask[idx] === 1) {
        // Complete background pixel
        data[dIdx + 3] = 0;
        transparentCount++;
      } else if (mask[idx] === 2) {
        // Soft feather gradient
        const r = data[dIdx];
        const g = data[dIdx + 1];
        const b = data[dIdx + 2];
        const dist = colorDistance(r, g, b, bg.r, bg.g, bg.b);
        const factor = Math.max(0, Math.min(1, (dist - distThreshold) / (softThreshold - distThreshold)));
        data[dIdx + 3] = Math.round(factor * 255);
      }
    }
  }

  ctx.putImageData(imageData, 0, 0);

  // Calculate removed background percentage
  const totalPixels = width * height;
  const removedRatio = transparentCount / totalPixels;

  // 5. Auto-Crop / Trim Transparent Margins (vital for accurate mannequin alignment)
  let finalCanvas = canvas;
  let finalWidth = width;
  let finalHeight = height;

  if (autoCrop && transparentCount > 0) {
    const trimmed = trimTransparentCanvas(canvas, featherRadius);
    if (trimmed) {
      finalCanvas = trimmed.canvas;
      finalWidth = trimmed.width;
      finalHeight = trimmed.height;
    }
  }

  const cutoutDataUrl = finalCanvas.toDataURL('image/png');
  const aspectRatio = finalWidth / (finalHeight || 1);

  return {
    cutoutDataUrl,
    originalDataUrl,
    bounds: {
      width: finalWidth,
      height: finalHeight,
      aspectRatio,
    },
    bgColor: {
      r: bg.r,
      g: bg.g,
      b: bg.b,
      hex: bgHex,
    },
    removedRatio,
    success: removedRatio > 0.05, // Successfully removed at least 5% background
  };
}

/**
 * Trims transparent borders from a canvas and returns a tightly cropped canvas.
 */
export function trimTransparentCanvas(sourceCanvas, padding = 2) {
  const width = sourceCanvas.width;
  const height = sourceCanvas.height;
  const ctx = sourceCanvas.getContext('2d', { willReadFrequently: true });
  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;

  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const alpha = data[(y * width + x) * 4 + 3];
      if (alpha > 15) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  // If entirely transparent or invalid
  if (maxX < minX || maxY < minY) {
    return null;
  }

  // Add subtle padding
  minX = Math.max(0, minX - padding);
  minY = Math.max(0, minY - padding);
  maxX = Math.min(width - 1, maxX + padding);
  maxY = Math.min(height - 1, maxY + padding);

  const trimWidth = maxX - minX + 1;
  const trimHeight = maxY - minY + 1;

  const croppedCanvas = document.createElement('canvas');
  croppedCanvas.width = trimWidth;
  croppedCanvas.height = trimHeight;
  const croppedCtx = croppedCanvas.getContext('2d');

  croppedCtx.drawImage(
    sourceCanvas,
    minX,
    minY,
    trimWidth,
    trimHeight,
    0,
    0,
    trimWidth,
    trimHeight
  );

  return {
    canvas: croppedCanvas,
    width: trimWidth,
    height: trimHeight,
    minX,
    minY,
  };
}

/**
 * Helper to safely load an image from various input types.
 */
function loadImage(source) {
  return new Promise((resolve, reject) => {
    if (source instanceof HTMLImageElement && source.complete) {
      resolve(source);
      return;
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => resolve(img);
    img.onerror = (err) => reject(new Error('Failed to load image source: ' + err));

    if (typeof source === 'string') {
      img.src = source;
    } else if (source instanceof File || source instanceof Blob) {
      const reader = new FileReader();
      reader.onload = (e) => {
        img.src = e.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(source);
    } else {
      reject(new Error('Unsupported image source type'));
    }
  });
}

/**
 * Check if a data URL or image has transparent pixels.
 */
export async function isTransparentImage(source) {
  try {
    const img = await loadImage(source);
    const canvas = document.createElement('canvas');
    canvas.width = Math.min(img.width, 200);
    canvas.height = Math.min(img.height, 200);
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;

    for (let i = 3; i < data.length; i += 4) {
      if (data[i] < 200) {
        return true;
      }
    }
    return false;
  } catch {
    return false;
  }
}
