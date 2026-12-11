import { SAMPLE_WARDROBE_ITEMS, SAMPLE_OUTFITS, getSampleSchedules } from './sampleData';

const DB_NAME = 'musewear_db';
const DB_VERSION = 2;
const STORE_CLOTHES = 'clothes';
const STORE_OUTFITS = 'outfits';
const STORE_SCHEDULES = 'schedules';
const STORE_SETTINGS = 'settings';

const SEEDED_KEY = 'musewear_has_seeded';
const OUTFITS_SEEDED_KEY = 'musewear_outfits_seeded';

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

      // Outfits store
      if (!db.objectStoreNames.contains(STORE_OUTFITS)) {
        const outfitsStore = db.createObjectStore(STORE_OUTFITS, { keyPath: 'id' });
        outfitsStore.createIndex('isFavorite', 'isFavorite', { unique: false });
        outfitsStore.createIndex('createdAt', 'createdAt', { unique: false });
      }

      // Schedules store (keyPath: date 'YYYY-MM-DD')
      if (!db.objectStoreNames.contains(STORE_SCHEDULES)) {
        const schedulesStore = db.createObjectStore(STORE_SCHEDULES, { keyPath: 'date' });
        schedulesStore.createIndex('outfitId', 'outfitId', { unique: false });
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

    // Check if clothes seeding has already been performed
    const hasSeededClothes = await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_SETTINGS, 'readonly');
      const store = tx.objectStore(STORE_SETTINGS);
      const req = store.get(SEEDED_KEY);
      req.onsuccess = () => resolve(!!req.result?.value);
      req.onerror = () => reject(req.error);
    });

    if (!hasSeededClothes) {
      // First time launch: seed the 10 initial sample clothes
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

    // Check if outfits seeding has already been performed
    const hasSeededOutfits = await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_SETTINGS, 'readonly');
      const store = tx.objectStore(STORE_SETTINGS);
      const req = store.get(OUTFITS_SEEDED_KEY);
      req.onsuccess = () => resolve(!!req.result?.value);
      req.onerror = () => reject(req.error);
    });

    if (!hasSeededOutfits) {
      // First time launch for outfits: seed the initial sample outfits & calendar dates
      const tx = db.transaction([STORE_OUTFITS, STORE_SCHEDULES, STORE_SETTINGS], 'readwrite');
      const outfitsStore = tx.objectStore(STORE_OUTFITS);
      const schedulesStore = tx.objectStore(STORE_SCHEDULES);
      const settingsStore = tx.objectStore(STORE_SETTINGS);

      for (const outfit of SAMPLE_OUTFITS) {
        outfitsStore.put(outfit);
      }

      for (const sched of getSampleSchedules()) {
        schedulesStore.put(sched);
      }

      settingsStore.put({ key: OUTFITS_SEEDED_KEY, value: true, seededAt: new Date().toISOString() });

      await new Promise((resolve, reject) => {
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => reject(tx.error);
      });
    }

    // Check if V3 high-fashion curation seeding has been performed
    const V3_SEEDED_KEY = 'musewear_v3_curation_seeded';
    const hasSeededV3 = await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_SETTINGS, 'readonly');
      const store = tx.objectStore(STORE_SETTINGS);
      const req = store.get(V3_SEEDED_KEY);
      req.onsuccess = () => resolve(!!req.result?.value);
      req.onerror = () => reject(req.error);
    });

    if (!hasSeededV3) {
      // Enrich with the newly added high-fashion editorial pieces & lookbooks
      const tx = db.transaction([STORE_CLOTHES, STORE_OUTFITS, STORE_SETTINGS], 'readwrite');
      const clothesStore = tx.objectStore(STORE_CLOTHES);
      const outfitsStore = tx.objectStore(STORE_OUTFITS);
      const settingsStore = tx.objectStore(STORE_SETTINGS);

      for (const item of SAMPLE_WARDROBE_ITEMS) {
        clothesStore.put(item);
      }

      for (const outfit of SAMPLE_OUTFITS) {
        outfitsStore.put(outfit);
      }

      settingsStore.put({ key: V3_SEEDED_KEY, value: true, seededAt: new Date().toISOString() });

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

/* ==========================================================
 * CLOTHING CRUD OPERATIONS
 * ========================================================== */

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

/* ==========================================================
 * OUTFITS CRUD OPERATIONS
 * ========================================================== */

/**
 * Retrieve all saved outfits
 */
export async function getAllOutfits() {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_OUTFITS, 'readonly');
      const store = tx.objectStore(STORE_OUTFITS);
      const req = store.getAll();

      req.onsuccess = () => {
        db.close();
        const outfits = req.result || [];
        outfits.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        resolve(outfits);
      };
      req.onerror = () => {
        db.close();
        reject(req.error);
      };
    });
  } catch {
    return getLocalStorageOutfits();
  }
}

/**
 * Add a new outfit
 */
export async function addOutfit(outfit) {
  const newOutfit = {
    ...outfit,
    id: outfit.id || `outfit_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    isFavorite: !!outfit.isFavorite,
    createdAt: outfit.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_OUTFITS, 'readwrite');
      const store = tx.objectStore(STORE_OUTFITS);
      const req = store.add(newOutfit);

      req.onsuccess = () => {
        db.close();
        resolve(newOutfit);
      };
      req.onerror = () => {
        db.close();
        reject(req.error);
      };
    });
  } catch {
    const outfits = getLocalStorageOutfits();
    outfits.unshift(newOutfit);
    setLocalStorageOutfits(outfits);
    return newOutfit;
  }
}

/**
 * Update an existing outfit
 */
export async function updateOutfit(outfit) {
  const updatedOutfit = {
    ...outfit,
    updatedAt: new Date().toISOString(),
  };

  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_OUTFITS, 'readwrite');
      const store = tx.objectStore(STORE_OUTFITS);
      const req = store.put(updatedOutfit);

      req.onsuccess = () => {
        db.close();
        resolve(updatedOutfit);
      };
      req.onerror = () => {
        db.close();
        reject(req.error);
      };
    });
  } catch {
    const outfits = getLocalStorageOutfits();
    const index = outfits.findIndex((o) => o.id === outfit.id);
    if (index !== -1) {
      outfits[index] = updatedOutfit;
      setLocalStorageOutfits(outfits);
    }
    return updatedOutfit;
  }
}

/**
 * Delete an outfit by ID
 */
export async function deleteOutfit(id) {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction([STORE_OUTFITS, STORE_SCHEDULES], 'readwrite');
      const outfitsStore = tx.objectStore(STORE_OUTFITS);
      outfitsStore.delete(id);

      // Clean up calendar schedules referencing this deleted outfit
      const schedulesStore = tx.objectStore(STORE_SCHEDULES);
      const cursorReq = schedulesStore.openCursor();
      cursorReq.onsuccess = (e) => {
        const cursor = e.target.result;
        if (cursor) {
          if (cursor.value.outfitId === id) {
            cursor.delete();
          }
          cursor.continue();
        }
      };

      tx.oncomplete = () => {
        db.close();
        resolve(true);
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
    });
  } catch {
    const outfits = getLocalStorageOutfits().filter((o) => o.id !== id);
    setLocalStorageOutfits(outfits);
    const schedules = getLocalStorageSchedules().filter((s) => s.outfitId !== id);
    setLocalStorageSchedules(schedules);
    return true;
  }
}

/* ==========================================================
 * CALENDAR SCHEDULE OPERATIONS
 * ========================================================== */

/**
 * Retrieve all scheduled outfits
 */
export async function getAllSchedules() {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_SCHEDULES, 'readonly');
      const store = tx.objectStore(STORE_SCHEDULES);
      const req = store.getAll();

      req.onsuccess = () => {
        db.close();
        resolve(req.result || []);
      };
      req.onerror = () => {
        db.close();
        reject(req.error);
      };
    });
  } catch {
    return getLocalStorageSchedules();
  }
}

/**
 * Schedule an outfit for a specific date (YYYY-MM-DD)
 */
export async function setSchedule(dateStr, outfitId, notes = '') {
  const scheduleRecord = {
    date: dateStr,
    outfitId,
    notes: notes.trim(),
    updatedAt: new Date().toISOString(),
  };

  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_SCHEDULES, 'readwrite');
      const store = tx.objectStore(STORE_SCHEDULES);
      const req = store.put(scheduleRecord);

      req.onsuccess = () => {
        db.close();
        resolve(scheduleRecord);
      };
      req.onerror = () => {
        db.close();
        reject(req.error);
      };
    });
  } catch {
    const schedules = getLocalStorageSchedules();
    const existingIndex = schedules.findIndex((s) => s.date === dateStr);
    if (existingIndex !== -1) {
      schedules[existingIndex] = scheduleRecord;
    } else {
      schedules.push(scheduleRecord);
    }
    setLocalStorageSchedules(schedules);
    return scheduleRecord;
  }
}

/**
 * Remove an outfit schedule for a specific date (YYYY-MM-DD)
 */
export async function deleteSchedule(dateStr) {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_SCHEDULES, 'readwrite');
      const store = tx.objectStore(STORE_SCHEDULES);
      const req = store.delete(dateStr);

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
    const schedules = getLocalStorageSchedules().filter((s) => s.date !== dateStr);
    setLocalStorageSchedules(schedules);
    return true;
  }
}

/**
 * Manually restore sample items, outfits and schedules (only when user explicitly requests it)
 */
export async function restoreSampleItems() {
  try {
    const db = await openDB();
    const tx = db.transaction([STORE_CLOTHES, STORE_OUTFITS, STORE_SCHEDULES, STORE_SETTINGS], 'readwrite');
    const clothesStore = tx.objectStore(STORE_CLOTHES);
    const outfitsStore = tx.objectStore(STORE_OUTFITS);
    const schedulesStore = tx.objectStore(STORE_SCHEDULES);
    const settingsStore = tx.objectStore(STORE_SETTINGS);

    // Clear existing
    clothesStore.clear();
    outfitsStore.clear();
    schedulesStore.clear();

    // Re-insert sample clothes
    for (const item of SAMPLE_WARDROBE_ITEMS) {
      clothesStore.put(item);
    }

    // Re-insert sample outfits
    for (const outfit of SAMPLE_OUTFITS) {
      outfitsStore.put(outfit);
    }

    // Re-insert sample schedules
    for (const sched of getSampleSchedules()) {
      schedulesStore.put(sched);
    }

    settingsStore.put({ key: SEEDED_KEY, value: true, restoredAt: new Date().toISOString() });
    settingsStore.put({ key: OUTFITS_SEEDED_KEY, value: true, restoredAt: new Date().toISOString() });

    return new Promise((resolve, reject) => {
      tx.oncomplete = () => {
        db.close();
        resolve({
          clothes: SAMPLE_WARDROBE_ITEMS,
          outfits: SAMPLE_OUTFITS,
          schedules: getSampleSchedules(),
        });
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
    });
  } catch {
    setLocalStorageClothes(SAMPLE_WARDROBE_ITEMS);
    setLocalStorageOutfits(SAMPLE_OUTFITS);
    setLocalStorageSchedules(getSampleSchedules());
    localStorage.setItem(SEEDED_KEY, 'true');
    localStorage.setItem(OUTFITS_SEEDED_KEY, 'true');
    return {
      clothes: SAMPLE_WARDROBE_ITEMS,
      outfits: SAMPLE_OUTFITS,
      schedules: getSampleSchedules(),
    };
  }
}

/* ==========================================================
 * LocalStorage Fallback Helpers for environments where IDB is unavailable
 * ========================================================== */
const LS_CLOTHES_KEY = 'musewear_clothes_fallback';
const LS_OUTFITS_KEY = 'musewear_outfits_fallback';
const LS_SCHEDULES_KEY = 'musewear_schedules_fallback';

function initLocalStorageFallback() {
  if (typeof window === 'undefined') return;
  const seeded = localStorage.getItem(SEEDED_KEY);
  if (!seeded) {
    localStorage.setItem(LS_CLOTHES_KEY, JSON.stringify(SAMPLE_WARDROBE_ITEMS));
    localStorage.setItem(SEEDED_KEY, 'true');
  }
  const outfitsSeeded = localStorage.getItem(OUTFITS_SEEDED_KEY);
  if (!outfitsSeeded) {
    localStorage.setItem(LS_OUTFITS_KEY, JSON.stringify(SAMPLE_OUTFITS));
    localStorage.setItem(LS_SCHEDULES_KEY, JSON.stringify(getSampleSchedules()));
    localStorage.setItem(OUTFITS_SEEDED_KEY, 'true');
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

function getLocalStorageOutfits() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(LS_OUTFITS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function setLocalStorageOutfits(outfits) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(LS_OUTFITS_KEY, JSON.stringify(outfits));
  } catch (e) {
    console.error('LocalStorage outfits write failed:', e);
  }
}

function getLocalStorageSchedules() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(LS_SCHEDULES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function setLocalStorageSchedules(schedules) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(LS_SCHEDULES_KEY, JSON.stringify(schedules));
  } catch (e) {
    console.error('LocalStorage schedules write failed:', e);
  }
}

/* ==========================================================
 * User Profile & Mannequin Body Profile Settings (IndexedDB + LocalStorage fallback)
 * ========================================================== */
export const USER_PROFILE_KEY = 'musewear_user_profile';
export const MANNEQUIN_PROFILE_KEY = 'musewear_mannequin_profile';
export const MANNEQUIN_ONBOARDING_KEY = 'musewear_mannequin_onboarded';
export const GARMENT_FIT_ADJUSTMENTS_KEY = 'musewear_garment_fit_adjustments';

/**
 * Retrieve user profile from storage
 */
export async function getUserProfileSetting() {
  try {
    const db = await openDB();
    const result = await new Promise((resolve) => {
      const tx = db.transaction(STORE_SETTINGS, 'readonly');
      const store = tx.objectStore(STORE_SETTINGS);
      const req = store.get(USER_PROFILE_KEY);
      req.onsuccess = () => resolve(req.result?.value || null);
      req.onerror = () => resolve(null);
    });
    db.close();
    if (result) return result;
  } catch (err) {
    // Graceful fallback to localStorage
  }

  try {
    const raw = localStorage.getItem(USER_PROFILE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/**
 * Persist user profile
 */
export async function saveUserProfileSetting(profile) {
  try {
    localStorage.setItem(USER_PROFILE_KEY, JSON.stringify(profile));
  } catch {}

  try {
    const db = await openDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_SETTINGS, 'readwrite');
      const store = tx.objectStore(STORE_SETTINGS);
      const req = store.put({
        key: USER_PROFILE_KEY,
        value: profile,
        updatedAt: new Date().toISOString(),
      });
      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
    });
    db.close();
  } catch (err) {
    console.warn('IDB user profile setting save warning:', err);
  }

  return profile;
}

/**
 * Clear user profile (sign out)
 */
export async function resetUserProfileSetting() {
  try {
    localStorage.removeItem(USER_PROFILE_KEY);
  } catch {}

  try {
    const db = await openDB();
    await new Promise((resolve) => {
      const tx = db.transaction(STORE_SETTINGS, 'readwrite');
      const store = tx.objectStore(STORE_SETTINGS);
      const req = store.delete(USER_PROFILE_KEY);
      req.onsuccess = () => resolve(true);
      req.onerror = () => resolve(false);
    });
    db.close();
  } catch {}

  return null;
}

/**
 * Retrieve garment fit adjustments from storage
 */
export async function getGarmentFitAdjustments() {
  try {
    const raw = localStorage.getItem(GARMENT_FIT_ADJUSTMENTS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

/**
 * Save garment fit adjustments
 */
export async function saveGarmentFitAdjustments(adjustments) {
  try {
    localStorage.setItem(GARMENT_FIT_ADJUSTMENTS_KEY, JSON.stringify(adjustments));
  } catch {}
  return adjustments;
}

/**
 * Retrieve personalized mannequin profile from storage
 */
export async function getMannequinProfileSetting() {
  try {
    const db = await openDB();
    const result = await new Promise((resolve) => {
      const tx = db.transaction(STORE_SETTINGS, 'readonly');
      const store = tx.objectStore(STORE_SETTINGS);
      const req = store.get(MANNEQUIN_PROFILE_KEY);
      req.onsuccess = () => resolve(req.result?.value || null);
      req.onerror = () => resolve(null);
    });
    db.close();
    if (result) return result;
  } catch (err) {
    // Graceful fallback to localStorage
  }

  try {
    const raw = localStorage.getItem(MANNEQUIN_PROFILE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/**
 * Persist updated personalized mannequin profile
 */
export async function saveMannequinProfileSetting(profile) {
  try {
    localStorage.setItem(MANNEQUIN_PROFILE_KEY, JSON.stringify(profile));
    localStorage.setItem(MANNEQUIN_ONBOARDING_KEY, 'true');
  } catch {}

  try {
    const db = await openDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_SETTINGS, 'readwrite');
      const store = tx.objectStore(STORE_SETTINGS);
      const req = store.put({
        key: MANNEQUIN_PROFILE_KEY,
        value: profile,
        updatedAt: new Date().toISOString(),
      });
      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
    });
    db.close();
  } catch (err) {
    console.warn('IDB profile setting save warning:', err);
  }

  return profile;
}

/**
 * Reset mannequin profile back to standard default
 */
export async function resetMannequinProfileSetting() {
  try {
    localStorage.removeItem(MANNEQUIN_PROFILE_KEY);
  } catch {}

  try {
    const db = await openDB();
    await new Promise((resolve) => {
      const tx = db.transaction(STORE_SETTINGS, 'readwrite');
      const store = tx.objectStore(STORE_SETTINGS);
      const req = store.delete(MANNEQUIN_PROFILE_KEY);
      req.onsuccess = () => resolve(true);
      req.onerror = () => resolve(false);
    });
    db.close();
  } catch {}

  return null;
}
