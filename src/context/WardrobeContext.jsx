import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import {
  initializeDatabase,
  getAllClothes,
  addClothingItem,
  updateClothingItem,
  deleteClothingItem,
  restoreSampleItems,
} from '../services/db';

const WardrobeContext = createContext(null);

export function WardrobeProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' | 'wardrobe' | 'add' | 'edit'
  const [editingItem, setEditingItem] = useState(null);
  const [detailItem, setDetailItem] = useState(null);
  const [deleteConfirmItem, setDeleteConfirmItem] = useState(null);
  const [toast, setToast] = useState(null);

  // Filter & Search states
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

  // Initial load
  const loadItems = useCallback(async () => {
    try {
      setLoading(true);
      await initializeDatabase();
      const loaded = await getAllClothes();
      setItems(loaded);
    } catch (err) {
      console.error('Failed to load wardrobe items:', err);
      showToast('Could not load wardrobe items from storage', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  // Navigation helper
  const navigate = useCallback((tab, payload = null) => {
    if (tab === 'edit' && payload) {
      setEditingItem(payload);
    } else if (tab === 'add') {
      setEditingItem(null);
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // CRUD Actions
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

  const handleRestoreSamples = async () => {
    try {
      setLoading(true);
      const restored = await restoreSampleItems();
      setItems(restored);
      showToast('Sample capsule collection restored', 'success');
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

  // Filtered and sorted items calculation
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
    };
  }, [items]);

  const value = {
    items,
    filteredItems,
    loading,
    activeTab,
    editingItem,
    detailItem,
    deleteConfirmItem,
    toast,
    searchTerm,
    selectedCategory,
    selectedColor,
    selectedOccasion,
    sortBy,
    viewMode,
    stats,
    // Actions
    navigate,
    setEditingItem,
    setDetailItem,
    setDeleteConfirmItem,
    setSearchTerm,
    setSelectedCategory,
    setSelectedColor,
    setSelectedOccasion,
    setSortBy,
    setViewMode,
    resetFilters,
    addItem: handleAddItem,
    updateItem: handleUpdateItem,
    deleteItem: handleDeleteItem,
    restoreSamples: handleRestoreSamples,
    showToast,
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
