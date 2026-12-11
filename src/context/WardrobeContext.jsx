import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import {
  initializeDatabase,
  getAllClothes,
  addClothingItem,
  updateClothingItem,
  deleteClothingItem,
  getAllOutfits,
  addOutfit,
  updateOutfit,
  deleteOutfit,
  getAllSchedules,
  setSchedule,
  deleteSchedule,
  restoreSampleItems,
  getMannequinProfileSetting,
  saveMannequinProfileSetting,
  resetMannequinProfileSetting,
  getUserProfileSetting,
  saveUserProfileSetting,
  resetUserProfileSetting,
  getGarmentFitAdjustments,
  saveGarmentFitAdjustments,
  MANNEQUIN_ONBOARDING_KEY,
  USER_PROFILE_KEY,
} from '../services/db';
import { DEFAULT_MANNEQUIN_PROFILE } from '../components/outfits/mannequinGeometry';

const WardrobeContext = createContext(null);

export function WardrobeProvider({ children }) {
  const [items, setItems] = useState([]);
  const [outfits, setOutfits] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);

  // User Local Profile State (Name, email, guest status)
  const [userProfile, setUserProfile] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const raw = localStorage.getItem('musewear_user_profile');
        if (raw) return JSON.parse(raw);
      } catch {}
    }
    return null;
  });

  // Personalized Mannequin Profile State
  const [mannequinProfile, setMannequinProfile] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const raw = localStorage.getItem('musewear_mannequin_profile');
        if (raw) return JSON.parse(raw);
      } catch {}
    }
    return DEFAULT_MANNEQUIN_PROFILE;
  });
  const [showOnboarding, setShowOnboarding] = useState(false);

  // Manual Garment Fit Adjustments per item: { [itemId]: { scale: 1.0, offsetX: 0, offsetY: 0 } }
  const [fitAdjustments, setFitAdjustments] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const raw = localStorage.getItem('musewear_garment_fit_adjustments');
        if (raw) return JSON.parse(raw);
      } catch {}
    }
    return {};
  });

  // Active navigation tab
  // 'dashboard' | 'wardrobe' | 'outfits' | 'calendar' | 'insights' | 'add' | 'edit' | 'profile'
  const [activeTab, setActiveTab] = useState('dashboard');

  // Clothing item modals / editing
  const [editingItem, setEditingItem] = useState(null);
  const [detailItem, setDetailItem] = useState(null);
  const [deleteConfirmItem, setDeleteConfirmItem] = useState(null);

  // Outfit modals / editing
  const [editingOutfit, setEditingOutfit] = useState(null);
  const [detailOutfit, setDetailOutfit] = useState(null);
  const [deleteConfirmOutfit, setDeleteConfirmOutfit] = useState(null);

  // Calendar state
  const [selectedCalendarDate, setSelectedCalendarDate] = useState(null);

  // Toast notifications
  const [toast, setToast] = useState(null);

  // Wardrobe filter & search states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedColor, setSelectedColor] = useState('All');
  const [selectedOccasion, setSelectedOccasion] = useState('All');
  const [sortBy, setSortBy] = useState('newest'); // 'newest' | 'oldest' | 'name-asc' | 'name-desc'
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'compact'

  const showToast = useCallback((message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  }, []);

  // Initial load from IndexedDB
  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      await initializeDatabase();
      const [
        loadedClothes,
        loadedOutfits,
        loadedSchedules,
        loadedProfile,
        loadedUser,
        loadedAdjustments,
      ] = await Promise.all([
        getAllClothes(),
        getAllOutfits(),
        getAllSchedules(),
        getMannequinProfileSetting(),
        getUserProfileSetting(),
        getGarmentFitAdjustments(),
      ]);
      setItems(loadedClothes);
      setOutfits(loadedOutfits);
      setSchedules(loadedSchedules);
      if (loadedProfile) {
        setMannequinProfile(loadedProfile);
      }
      if (loadedUser) {
        setUserProfile(loadedUser);
      }
      if (loadedAdjustments) {
        setFitAdjustments(loadedAdjustments);
      }
    } catch (err) {
      console.error('Failed to load wardrobe data:', err);
      showToast('Could not load data from storage', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const handleSaveUserProfile = useCallback(async (newProfile) => {
    try {
      const saved = await saveUserProfileSetting(newProfile);
      setUserProfile(saved);
      showToast(
        newProfile.isGuest ? 'Welcome, Guest Muse' : `Welcome, ${newProfile.name}!`,
        'success'
      );
      return saved;
    } catch (err) {
      console.error('Failed to save user profile:', err);
      showToast('Could not save profile', 'error');
    }
  }, [showToast]);

  const handleSignOut = useCallback(async () => {
    try {
      await resetUserProfileSetting();
      setUserProfile(null);
      showToast('Signed out of profile', 'info');
    } catch (err) {
      console.error('Failed to sign out:', err);
    }
  }, [showToast]);

  const handleUpdateMannequinProfile = useCallback(async (newProfile) => {
    try {
      const saved = await saveMannequinProfileSetting(newProfile);
      setMannequinProfile(saved);
      showToast('Personal muse mannequin updated', 'success');
      return saved;
    } catch (err) {
      console.error('Failed to save mannequin profile:', err);
      showToast('Failed to save mannequin profile', 'error');
    }
  }, [showToast]);

  const handleResetMannequinProfile = useCallback(async () => {
    try {
      await resetMannequinProfileSetting();
      setMannequinProfile(DEFAULT_MANNEQUIN_PROFILE);
      showToast('Reset to standard fashion mannequin', 'success');
    } catch (err) {
      console.error('Failed to reset mannequin profile:', err);
    }
  }, [showToast]);

  const handleUpdateFitAdjustment = useCallback((itemId, adjustments) => {
    setFitAdjustments((prev) => {
      const current = prev[itemId] || { scale: 1.0, offsetX: 0, offsetY: 0 };
      const next = {
        ...prev,
        [itemId]: {
          ...current,
          ...adjustments,
        },
      };
      saveGarmentFitAdjustments(next);
      return next;
    });
  }, []);

  const handleResetFitAdjustment = useCallback((itemId) => {
    setFitAdjustments((prev) => {
      const next = { ...prev };
      delete next[itemId];
      saveGarmentFitAdjustments(next);
      return next;
    });
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Fast map of clothing items by ID for safe outfit resolving
  const clothesMap = useMemo(() => {
    const map = new Map();
    items.forEach((item) => {
      map.set(item.id, item);
    });
    return map;
  }, [items]);

  /**
   * Safely resolve all clothing pieces for an outfit.
   * If a clothing item was deleted from the wardrobe, this will NOT throw an error,
   * but will instead return a graceful placeholder so saved outfits never crash.
   */
  const resolveOutfitPieces = useCallback(
    (outfit) => {
      if (!outfit) return {};

      const resolvePiece = (id, categoryFallback = 'Garment') => {
        if (!id) return null;
        const item = clothesMap.get(id);
        if (item) return item;
        // Graceful handling for deleted piece
        return {
          id,
          name: 'Archived Piece',
          category: categoryFallback,
          color: 'Neutral',
          colorHex: '#E9DED2',
          isMissing: true,
        };
      };

      return {
        top: resolvePiece(outfit.topId, 'Tops'),
        bottom: resolvePiece(outfit.bottomId, 'Bottoms'),
        dress: resolvePiece(outfit.dressId, 'Dresses'),
        shoes: resolvePiece(outfit.shoesId, 'Shoes'),
        bag: resolvePiece(outfit.bagId, 'Bags'),
        accessory: resolvePiece(outfit.accessoryId, 'Accessories'),
        outerwear: resolvePiece(outfit.outerwearId, 'Outerwear'),
      };
    },
    [clothesMap]
  );

  // Navigation helper
  const navigate = useCallback((tab, payload = null) => {
    if (tab === 'edit' && payload) {
      setEditingItem(payload);
    } else if (tab === 'add') {
      setEditingItem(null);
    } else if (tab === 'outfits' && payload) {
      setEditingOutfit(payload);
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  /* ==========================================================
   * CLOTHING ACTIONS
   * ========================================================== */

  const handleAddItem = async (itemData) => {
    try {
      const added = await addClothingItem(itemData);
      setItems((prev) => [added, ...prev]);
      showToast(`"${added.name}" added to your wardrobe`, 'success');
      navigate('wardrobe');
      return added;
    } catch (err) {
      console.error('Error adding item:', err);
      showToast('Failed to save item to wardrobe', 'error');
      throw err;
    }
  };

  const handleUpdateItem = async (itemData) => {
    try {
      const updated = await updateClothingItem(itemData);
      setItems((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
      if (detailItem && detailItem.id === updated.id) {
        setDetailItem(updated);
      }
      showToast(`Updated "${updated.name}" successfully`, 'success');
      setEditingItem(null);
      navigate('wardrobe');
      return updated;
    } catch (err) {
      console.error('Error updating item:', err);
      showToast('Failed to update wardrobe item', 'error');
      throw err;
    }
  };

  const handleDeleteItem = async (id) => {
    try {
      const itemToDelete = items.find((i) => i.id === id);
      await deleteClothingItem(id);
      setItems((prev) => prev.filter((item) => item.id !== id));
      if (detailItem && detailItem.id === id) {
        setDetailItem(null);
      }
      setDeleteConfirmItem(null);
      showToast(
        itemToDelete ? `"${itemToDelete.name}" removed from wardrobe` : 'Item deleted',
        'info'
      );
      return true;
    } catch (err) {
      console.error('Error deleting item:', err);
      showToast('Failed to delete item', 'error');
      throw err;
    }
  };

  /* ==========================================================
   * OUTFIT ACTIONS
   * ========================================================== */

  const handleSaveOutfit = async (outfitData) => {
    try {
      if (outfitData.id && outfits.some((o) => o.id === outfitData.id)) {
        // Update existing
        const updated = await updateOutfit(outfitData);
        setOutfits((prev) => prev.map((o) => (o.id === updated.id ? updated : o)));
        if (detailOutfit && detailOutfit.id === updated.id) {
          setDetailOutfit(updated);
        }
        showToast(`Outfit "${updated.name}" updated`, 'success');
        setEditingOutfit(null);
        return updated;
      } else {
        // Create new
        const added = await addOutfit(outfitData);
        setOutfits((prev) => [added, ...prev]);
        showToast(`Outfit "${added.name}" styled and saved`, 'success');
        return added;
      }
    } catch (err) {
      console.error('Error saving outfit:', err);
      showToast('Failed to save outfit', 'error');
      throw err;
    }
  };

  const handleDeleteOutfit = async (id) => {
    try {
      const outfitToDelete = outfits.find((o) => o.id === id);
      await deleteOutfit(id);
      setOutfits((prev) => prev.filter((o) => o.id !== id));
      // Remove any calendar schedules linked to this outfit
      setSchedules((prev) => prev.filter((s) => s.outfitId !== id));

      if (detailOutfit && detailOutfit.id === id) {
        setDetailOutfit(null);
      }
      setDeleteConfirmOutfit(null);
      showToast(
        outfitToDelete ? `"${outfitToDelete.name}" deleted` : 'Outfit removed',
        'info'
      );
      return true;
    } catch (err) {
      console.error('Error deleting outfit:', err);
      showToast('Failed to delete outfit', 'error');
      throw err;
    }
  };

  const handleToggleFavoriteOutfit = async (id) => {
    try {
      const target = outfits.find((o) => o.id === id);
      if (!target) return;
      const updated = { ...target, isFavorite: !target.isFavorite };
      await updateOutfit(updated);
      setOutfits((prev) => prev.map((o) => (o.id === id ? updated : o)));
      if (detailOutfit && detailOutfit.id === id) {
        setDetailOutfit(updated);
      }
      showToast(
        updated.isFavorite ? 'Saved to favorites' : 'Removed from favorites',
        'info'
      );
    } catch (err) {
      console.error('Error toggling favorite outfit:', err);
      showToast('Could not update favorite status', 'error');
    }
  };

  /* ==========================================================
   * CALENDAR ACTIONS
   * ========================================================== */

  const handleScheduleOutfit = async (dateStr, outfitId, notes = '') => {
    try {
      const record = await setSchedule(dateStr, outfitId, notes);
      setSchedules((prev) => {
        const filtered = prev.filter((s) => s.date !== dateStr);
        return [...filtered, record];
      });
      const targetOutfit = outfits.find((o) => o.id === outfitId);
      showToast(
        targetOutfit ? `Scheduled "${targetOutfit.name}" for ${dateStr}` : `Outfit scheduled for ${dateStr}`,
        'success'
      );
      return record;
    } catch (err) {
      console.error('Error scheduling outfit:', err);
      showToast('Failed to schedule outfit on calendar', 'error');
      throw err;
    }
  };

  const handleRemoveSchedule = async (dateStr) => {
    try {
      await deleteSchedule(dateStr);
      setSchedules((prev) => prev.filter((s) => s.date !== dateStr));
      showToast(`Removed scheduled outfit from ${dateStr}`, 'info');
      return true;
    } catch (err) {
      console.error('Error removing schedule:', err);
      showToast('Failed to remove outfit from date', 'error');
      throw err;
    }
  };

  const handleRestoreSamples = async () => {
    try {
      setLoading(true);
      const restored = await restoreSampleItems();
      setItems(restored.clothes || []);
      setOutfits(restored.outfits || []);
      setSchedules(restored.schedules || []);
      showToast('Sample capsule wardrobe and outfits restored', 'success');
    } catch (err) {
      console.error('Failed to restore samples:', err);
      showToast('Could not restore sample collection', 'error');
    } finally {
      setLoading(false);
    }
  };

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setSelectedColor('All');
    setSelectedOccasion('All');
    setSortBy('newest');
  };

  // Filtered and sorted items calculation for My Wardrobe
  const filteredItems = useMemo(() => {
    return items
      .filter((item) => {
        // Search term check
        if (searchTerm.trim()) {
          const query = searchTerm.toLowerCase();
          const matchName = item.name?.toLowerCase().includes(query);
          const matchBrand = item.brand?.toLowerCase().includes(query);
          const matchNotes = item.notes?.toLowerCase().includes(query);
          const matchColor = item.color?.toLowerCase().includes(query);
          const matchCat = item.category?.toLowerCase().includes(query);
          if (!matchName && !matchBrand && !matchNotes && !matchColor && !matchCat) {
            return false;
          }
        }

        // Category filter
        if (selectedCategory !== 'All' && item.category !== selectedCategory) {
          return false;
        }

        // Color filter
        if (selectedColor !== 'All') {
          const itemColor = (item.color || '').toLowerCase();
          const targetColor = selectedColor.toLowerCase();
          if (!itemColor.includes(targetColor) && targetColor !== itemColor) {
            return false;
          }
        }

        // Occasion filter
        if (selectedOccasion !== 'All' && item.occasion !== selectedOccasion) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'newest') {
          return new Date(b.createdAt) - new Date(a.createdAt);
        }
        if (sortBy === 'oldest') {
          return new Date(a.createdAt) - new Date(b.createdAt);
        }
        if (sortBy === 'name-asc') {
          return (a.name || '').localeCompare(b.name || '');
        }
        if (sortBy === 'name-desc') {
          return (b.name || '').localeCompare(a.name || '');
        }
        return 0;
      });
  }, [items, searchTerm, selectedCategory, selectedColor, selectedOccasion, sortBy]);

  // Statistics calculation for Dashboard
  const stats = useMemo(() => {
    const totalItems = items.length;
    const categoryCounts = {};
    const occasionCounts = {};
    const colorCounts = {};

    items.forEach((item) => {
      // Category
      categoryCounts[item.category] = (categoryCounts[item.category] || 0) + 1;
      // Occasion
      if (item.occasion) {
        occasionCounts[item.occasion] = (occasionCounts[item.occasion] || 0) + 1;
      }
      // Color
      if (item.color) {
        colorCounts[item.color] = (colorCounts[item.color] || 0) + 1;
      }
    });

    const totalCategories = Object.keys(categoryCounts).length;

    // Find top category
    let topCategory = '—';
    let topCategoryCount = 0;
    Object.entries(categoryCounts).forEach(([cat, count]) => {
      if (count > topCategoryCount) {
        topCategory = cat;
        topCategoryCount = count;
      }
    });

    // Recent items (last 4 added)
    const recentItems = [...items]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 4);

    return {
      totalItems,
      totalCategories,
      categoryCounts,
      occasionCounts,
      colorCounts,
      topCategory,
      topCategoryCount,
      recentItems,
      savedOutfitsCount: outfits.length,
      scheduledDatesCount: schedules.length,
    };
  }, [items, outfits, schedules]);

  // Deep Insights calculation for Wardrobe Insights page
  const insights = useMemo(() => {
    const totalClothes = items.length;
    const totalOutfits = outfits.length;
    const favoriteOutfitsCount = outfits.filter((o) => o.isFavorite).length;
    const scheduledDatesCount = schedules.length;

    // 1. Categories Breakdown
    const catMap = {};
    items.forEach((i) => {
      catMap[i.category] = (catMap[i.category] || 0) + 1;
    });
    const categoryBreakdown = Object.entries(catMap)
      .map(([cat, count]) => ({
        category: cat,
        count,
        percentage: totalClothes > 0 ? Math.round((count / totalClothes) * 100) : 0,
      }))
      .sort((a, b) => b.count - a.count);

    // 2. Most common clothing colors
    const colorMap = {};
    const colorHexMap = {};
    items.forEach((i) => {
      if (i.color) {
        colorMap[i.color] = (colorMap[i.color] || 0) + 1;
        if (i.colorHex) colorHexMap[i.color] = i.colorHex;
      }
    });
    const colorBreakdown = Object.entries(colorMap)
      .map(([col, count]) => ({
        color: col,
        colorHex: colorHexMap[col] || '#FAF8F5',
        count,
        percentage: totalClothes > 0 ? Math.round((count / totalClothes) * 100) : 0,
      }))
      .sort((a, b) => b.count - a.count);

    // 3. Most frequently scheduled clothing items
    // (Inspect each schedule -> find outfit -> tally each clothing piece)
    const itemScheduledCount = {};
    schedules.forEach((sched) => {
      const outfit = outfits.find((o) => o.id === sched.outfitId);
      if (outfit) {
        const pieceIds = [
          outfit.topId,
          outfit.bottomId,
          outfit.dressId,
          outfit.shoesId,
          outfit.bagId,
          outfit.accessoryId,
          outfit.outerwearId,
        ].filter(Boolean);

        pieceIds.forEach((pid) => {
          itemScheduledCount[pid] = (itemScheduledCount[pid] || 0) + 1;
        });
      }
    });

    const mostScheduledItems = Object.entries(itemScheduledCount)
      .map(([id, timesScheduled]) => {
        const item = clothesMap.get(id);
        if (!item) return null;
        return {
          item,
          timesScheduled,
        };
      })
      .filter(Boolean)
      .sort((a, b) => b.timesScheduled - a.timesScheduled)
      .slice(0, 6);

    // 4. Occasion distribution
    const occasionMap = {};
    outfits.forEach((o) => {
      if (o.occasion) {
        occasionMap[o.occasion] = (occasionMap[o.occasion] || 0) + 1;
      }
    });
    const outfitOccasions = Object.entries(occasionMap)
      .map(([occ, count]) => ({
        occasion: occ,
        count,
        percentage: totalOutfits > 0 ? Math.round((count / totalOutfits) * 100) : 0,
      }))
      .sort((a, b) => b.count - a.count);

    // Capsule Versatility Metric: ratio of outfits styled per piece
    const capsuleRatio =
      totalClothes > 0 ? (totalOutfits / totalClothes).toFixed(1) : '0.0';

    return {
      totalClothes,
      totalOutfits,
      favoriteOutfitsCount,
      scheduledDatesCount,
      categoryBreakdown,
      colorBreakdown,
      mostScheduledItems,
      outfitOccasions,
      capsuleRatio,
    };
  }, [items, outfits, schedules, clothesMap]);

  const value = {
    // Data
    items,
    outfits,
    schedules,
    clothesMap,
    filteredItems,
    loading,
    activeTab,
    stats,
    insights,

    // Clothing modals & state
    editingItem,
    detailItem,
    deleteConfirmItem,
    setEditingItem,
    setDetailItem,
    setDeleteConfirmItem,

    // Outfit modals & state
    editingOutfit,
    detailOutfit,
    deleteConfirmOutfit,
    setEditingOutfit,
    setDetailOutfit,
    setDeleteConfirmOutfit,

    // Calendar state
    selectedCalendarDate,
    setSelectedCalendarDate,

    // Filter & view states
    toast,
    searchTerm,
    selectedCategory,
    selectedColor,
    selectedOccasion,
    sortBy,
    viewMode,
    setSearchTerm,
    setSelectedCategory,
    setSelectedColor,
    setSelectedOccasion,
    setSortBy,
    setViewMode,
    resetFilters,

    // Navigation & Notifications
    navigate,
    showToast,

    // Clothing CRUD
    addItem: handleAddItem,
    updateItem: handleUpdateItem,
    deleteItem: handleDeleteItem,

    // Outfit CRUD
    saveOutfit: handleSaveOutfit,
    deleteOutfit: handleDeleteOutfit,
    toggleFavoriteOutfit: handleToggleFavoriteOutfit,
    resolveOutfitPieces,

    // Calendar CRUD
    scheduleOutfit: handleScheduleOutfit,
    removeSchedule: handleRemoveSchedule,

    // User Profile
    userProfile,
    setUserProfile,
    saveUserProfile: handleSaveUserProfile,
    signOut: handleSignOut,

    // Personalized Mannequin Profile
    mannequinProfile,
    setMannequinProfile,
    updateMannequinProfile: handleUpdateMannequinProfile,
    resetMannequinProfile: handleResetMannequinProfile,
    showOnboarding,
    setShowOnboarding,

    // Garment Fit Adjustments
    fitAdjustments,
    updateFitAdjustment: handleUpdateFitAdjustment,
    resetFitAdjustment: handleResetFitAdjustment,

    // System
    restoreSamples: handleRestoreSamples,
  };

  return <WardrobeContext.Provider value={value}>{children}</WardrobeContext.Provider>;
}

export function useWardrobe() {
  const context = useContext(WardrobeContext);
  if (!context) {
    throw new Error('useWardrobe must be used within a WardrobeProvider');
  }
  return context;
}
