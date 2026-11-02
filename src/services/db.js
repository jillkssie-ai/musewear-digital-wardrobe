import { SAMPLE_WARDROBE_ITEMS } from './sampleData';

const DB_NAME = 'musewear_db';
const DB_VERSION = 1;
const STORE_CLOTHES = 'clothes';
const STORE_SETTINGS = 'settings';
const SEEDED_KEY = 'musewear_has_seeded';

/**
 * Open or initialize IndexedDB instance
 */
function openDB() {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB is not supported in this environment'));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;

      // Clothes store with index on category, color, occasion
      if (!db.objectStoreNames.contains(STORE_CLOTHES)) {
        const clothesStore = db.createObjectStore(STORE_CLOTHES, { keyPath: 'id' });
        clothesStore.createIndex('category', 'category', { unique: false });
        clothesStore.createIndex('color', 'color', { unique: false });
        clothesStore.createIndex('occasion', 'occasion', { unique: false });
        clothesStore.createIndex('createdAt', 'createdAt', { unique: false });
      }

      // Settings store to persist metadata like seeding status
      if (!db.objectStoreNames.contains(STORE_SETTINGS)) {
        db.createObjectStore(STORE_SETTINGS, { keyPath: 'key' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Initialize database and seed sample items ONLY ONCE on first launch.
 * If user deletes items, sample items will NOT reappear on refresh.
 */
export async function initializeDatabase() {
  try {
    const db = await openDB();

    // Check if seeding has already been performed
    const hasSeeded = await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_SETTINGS, 'readonly');
      const store = tx.objectStore(STORE_SETTINGS);
      const req = store.get(SEEDED_KEY);
      req.onsuccess = () => resolve(!!req.result?.value);
      req.onerror = () => reject(req.error);
    });

    if (!hasSeeded) {
      // First time launch: seed the 10 initial sample items
      const tx = db.transaction([STORE_CLOTHES, STORE_SETTINGS], 'readwrite');
      const clothesStore = tx.objectStore(STORE_CLOTHES);
      const settingsStore = tx.objectStore(STORE_SETTINGS);

      for (const item of SAMPLE_WARDROBE_ITEMS) {
        clothesStore.put(item);
      }

      settingsStore.put({ key: SEEDED_KEY, value: true, seededAt: new Date().toISOString() });

      await new Promise((resolve, reject) => {
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => reject(tx.error);
      });
    }

    db.close();
    return true;
  } catch (error) {
    console.warn('IndexedDB init fallback to localStorage:', error);
    initLocalStorageFallback();
    return false;
  }
}

/**
 * Retrieve all clothing items
 */
export async function getAllClothes() {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_CLOTHES, 'readonly');
      const store = tx.objectStore(STORE_CLOTHES);
      const req = store.getAll();

      req.onsuccess = () => {
        db.close();
        // Return sorted by newest created by default
        const items = req.result || [];
        items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        resolve(items);
      };
      req.onerror = () => {
        db.close();
        reject(req.error);
      };
    });
  } catch {
    return getLocalStorageClothes();
  }
}

/**
 * Get single item by ID
 */
export async function getClothingById(id) {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_CLOTHES, 'readonly');
      const store = tx.objectStore(STORE_CLOTHES);
      const req = store.get(id);

      req.onsuccess = () => {
        db.close();
        resolve(req.result || null);
      };
      req.onerror = () => {
        db.close();
        reject(req.error);
      };
    });
  } catch {
    const items = getLocalStorageClothes();
    return items.find((i) => i.id === id) || null;
  }
}

/**
 * Add a new clothing item
 */
export async function addClothingItem(item) {
  const newItem = {
    ...item,
    id: item.id || `mw_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    createdAt: item.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_CLOTHES, 'readwrite');
      const store = tx.objectStore(STORE_CLOTHES);
      const req = store.add(newItem);

      req.onsuccess = () => {
        db.close();
        resolve(newItem);
      };
      req.onerror = () => {
        db.close();
        reject(req.error);
      };
    });
  } catch {
    const items = getLocalStorageClothes();
    items.unshift(newItem);
    setLocalStorageClothes(items);
    return newItem;
  }
}

/**
 * Update an existing clothing item
 */
export async function updateClothingItem(item) {
  const updatedItem = {
    ...item,
    updatedAt: new Date().toISOString(),
  };

  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_CLOTHES, 'readwrite');
      const store = tx.objectStore(STORE_CLOTHES);
      const req = store.put(updatedItem);

      req.onsuccess = () => {
        db.close();
        resolve(updatedItem);
      };
      req.onerror = () => {
        db.close();
        reject(req.error);
      };
    });
  } catch {
    const items = getLocalStorageClothes();
    const index = items.findIndex((i) => i.id === item.id);
    if (index !== -1) {
      items[index] = updatedItem;
      setLocalStorageClothes(items);
    }
    return updatedItem;
  }
}

/**
 * Delete a clothing item by ID.
 * Note: Deleted items will NEVER be restored automatically on page refresh.
 */
export async function deleteClothingItem(id) {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_CLOTHES, 'readwrite');
      const store = tx.objectStore(STORE_CLOTHES);
      const req = store.delete(id);

      req.onsuccess = () => {
        db.close();
        resolve(true);
      };
      req.onerror = () => {
        db.close();
        reject(req.error);
      };
    });
  } catch {
    const items = getLocalStorageClothes().filter((i) => i.id !== id);
    setLocalStorageClothes(items);
    return true;
  }
}

/**
 * Manually restore sample items (only when user explicitly requests it)
 */
export async function restoreSampleItems() {
  try {
    const db = await openDB();
    const tx = db.transaction([STORE_CLOTHES, STORE_SETTINGS], 'readwrite');
    const clothesStore = tx.objectStore(STORE_CLOTHES);
    const settingsStore = tx.objectStore(STORE_SETTINGS);

    // Clear existing
    clothesStore.clear();

    // Re-insert sample items
    for (const item of SAMPLE_WARDROBE_ITEMS) {
      clothesStore.put(item);
    }

    settingsStore.put({ key: SEEDED_KEY, value: true, restoredAt: new Date().toISOString() });

    return new Promise((resolve, reject) => {
      tx.oncomplete = () => {
        db.close();
        resolve(SAMPLE_WARDROBE_ITEMS);
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
    });
  } catch {
    setLocalStorageClothes(SAMPLE_WARDROBE_ITEMS);
    localStorage.setItem(SEEDED_KEY, 'true');
    return SAMPLE_WARDROBE_ITEMS;
  }
}

/* ==========================================================
 * LocalStorage Fallback Helpers for environments where IDB is unavailable
 * ========================================================== */
const LS_CLOTHES_KEY = 'musewear_clothes_fallback';

function initLocalStorageFallback() {
  if (typeof window === 'undefined') return;
  const seeded = localStorage.getItem(SEEDED_KEY);
  if (!seeded) {
    localStorage.setItem(LS_CLOTHES_KEY, JSON.stringify(SAMPLE_WARDROBE_ITEMS));
    localStorage.setItem(SEEDED_KEY, 'true');
  }
}

function getLocalStorageClothes() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(LS_CLOTHES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function setLocalStorageClothes(items) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(LS_CLOTHES_KEY, JSON.stringify(items));
  } catch (e) {
    console.error('LocalStorage write failed:', e);
  }
}
