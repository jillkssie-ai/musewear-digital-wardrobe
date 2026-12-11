import React, { useState, useEffect, useMemo } from 'react';
import {
  Sparkles,
  Layers,
  Heart,
  Plus,
  X,
  Search,
  Check,
  RotateCcw,
  SlidersHorizontal,
  Bookmark,
  Calendar,
  AlertCircle,
  Eye,
  Shirt,
  Footprints,
  Briefcase,
  Gem,
  Palette,
} from 'lucide-react';
import { useWardrobe } from '../../context/WardrobeContext';
import {
  CLOTHING_OCCASIONS,
  CLOTHING_SEASONS,
} from '../../services/sampleData';
import OutfitCard from './OutfitCard';
import OutfitDetailModal from './OutfitDetailModal';
import OutfitVisualLook from './OutfitVisualLook';
import PersonalMuseOnboardingModal from './PersonalMuseOnboardingModal';
import ConfirmDialog from '../common/ConfirmDialog';

export default function OutfitCreatorView() {
  const {
    items,
    outfits,
    editingOutfit,
    setEditingOutfit,
    saveOutfit,
    deleteOutfit,
    navigate,
    setSelectedCalendarDate,
    mannequinProfile,
    showOnboarding,
    setShowOnboarding,
  } = useWardrobe();

  // Active view: 'creator' | 'gallery'
  const [activeSubTab, setActiveSubTab] = useState(editingOutfit ? 'creator' : 'creator');

  // Canvas Mode: 'visual' (Editorial lookbook preview) | 'slots' (Full slot cards)
  const [canvasMode, setCanvasMode] = useState('visual');

  // Outfit Builder Slots
  const [selectedTopId, setSelectedTopId] = useState(null);
  const [selectedBottomId, setSelectedBottomId] = useState(null);
  const [selectedDressId, setSelectedDressId] = useState(null);
  const [selectedOuterwearId, setSelectedOuterwearId] = useState(null);
  const [selectedShoesId, setSelectedShoesId] = useState(null);
  const [selectedBagId, setSelectedBagId] = useState(null);
  const [selectedAccessoryId, setSelectedAccessoryId] = useState(null);

  // Styling mode: 'separates' (Top + Bottom) or 'dress' (One-piece dress)
  const [styleMode, setStyleMode] = useState('separates');

  // Metadata
  const [outfitName, setOutfitName] = useState('');
  const [occasion, setOccasion] = useState('Casual');
  const [season, setSeason] = useState('All Seasons');
  const [notes, setNotes] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);
  const [errors, setErrors] = useState({});

  // Active slot for drawer selection: 'top' | 'bottom' | 'dress' | 'outerwear' | 'shoes' | 'bag' | 'accessory'
  const [activeSlot, setActiveSlot] = useState('top');
  const [drawerSearch, setDrawerSearch] = useState('');

  // Gallery view filters
  const [gallerySearch, setGallerySearch] = useState('');
  const [filterFavorite, setFilterFavorite] = useState(false);
  const [galleryOccasion, setGalleryOccasion] = useState('All');

  // Modals
  const [inspectOutfit, setInspectOutfit] = useState(null);
  const [deleteConfirmOutfit, setDeleteConfirmOutfit] = useState(null);

  // Sync editingOutfit when changed
  useEffect(() => {
    if (editingOutfit) {
      setOutfitName(editingOutfit.name || '');
      setSelectedTopId(editingOutfit.topId || null);
      setSelectedBottomId(editingOutfit.bottomId || null);
      setSelectedDressId(editingOutfit.dressId || null);
      setSelectedOuterwearId(editingOutfit.outerwearId || null);
      setSelectedShoesId(editingOutfit.shoesId || null);
      setSelectedBagId(editingOutfit.bagId || null);
      setSelectedAccessoryId(editingOutfit.accessoryId || null);
      setOccasion(editingOutfit.occasion || 'Casual');
      setSeason(editingOutfit.season || 'All Seasons');
      setNotes(editingOutfit.notes || '');
      setIsFavorite(!!editingOutfit.isFavorite);
      setStyleMode(editingOutfit.dressId ? 'dress' : 'separates');
      setActiveSubTab('creator');
    }
  }, [editingOutfit]);

  // Automatic onboarding trigger for first-time visitors entering Outfit Creator
  useEffect(() => {
    try {
      const alreadyOnboarded = localStorage.getItem('musewear_mannequin_onboarded');
      if (!alreadyOnboarded && !mannequinProfile?.isConfigured) {
        setShowOnboarding(true);
      }
    } catch (e) {
      // localStorage may fail in restricted sandboxes
    }
  }, [mannequinProfile?.isConfigured, setShowOnboarding]);

  // Reset creator canvas
  const handleClearCanvas = () => {
    setSelectedTopId(null);
    setSelectedBottomId(null);
    setSelectedDressId(null);
    setSelectedOuterwearId(null);
    setSelectedShoesId(null);
    setSelectedBagId(null);
    setSelectedAccessoryId(null);
    setOutfitName('');
    setNotes('');
    setIsFavorite(false);
    setErrors({});
    setEditingOutfit(null);
  };

  // Resolve item object from items list
  const getItem = (id) => items.find((i) => i.id === id) || null;

  const topItem = getItem(selectedTopId);
  const bottomItem = getItem(selectedBottomId);
  const dressItem = getItem(selectedDressId);
  const outerwearItem = getItem(selectedOuterwearId);
  const shoesItem = getItem(selectedShoesId);
  const bagItem = getItem(selectedBagId);
  const accessoryItem = getItem(selectedAccessoryId);

  // Available closet items for the active slot
  const drawerItems = useMemo(() => {
    let targetCategories = [];
    if (activeSlot === 'top') targetCategories = ['Tops', 'Knitwear'];
    else if (activeSlot === 'bottom') targetCategories = ['Bottoms'];
    else if (activeSlot === 'dress') targetCategories = ['Dresses'];
    else if (activeSlot === 'outerwear') targetCategories = ['Outerwear', 'Knitwear'];
    else if (activeSlot === 'shoes') targetCategories = ['Shoes'];
    else if (activeSlot === 'bag') targetCategories = ['Bags'];
    else if (activeSlot === 'accessory') targetCategories = ['Accessories'];

    return items.filter((item) => {
      const matchCat = targetCategories.length === 0 || targetCategories.includes(item.category);
      if (!matchCat) return false;
      if (drawerSearch.trim()) {
        const query = drawerSearch.toLowerCase();
        return (
          item.name?.toLowerCase().includes(query) ||
          item.color?.toLowerCase().includes(query) ||
          item.brand?.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [items, activeSlot, drawerSearch]);

  // Total pieces selected in canvas
  const selectedCount = [
    topItem,
    bottomItem,
    dressItem,
    outerwearItem,
    shoesItem,
    bagItem,
    accessoryItem,
  ].filter(Boolean).length;

  // Validation & Save
  const handleSave = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!outfitName.trim()) {
      newErrors.name = 'Please give your outfit a title';
    }

    if (styleMode === 'separates') {
      if (!selectedTopId && !selectedBottomId) {
        newErrors.pieces = 'Please select at least a top or bottom to style this outfit';
      }
    } else {
      if (!selectedDressId) {
        newErrors.pieces = 'Please select a dress for this outfit';
      }
    }

    if (!selectedShoesId) {
      newErrors.shoes = 'Please choose a pair of shoes to complete the look';
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    try {
      const payload = {
        ...(editingOutfit ? { id: editingOutfit.id, createdAt: editingOutfit.createdAt } : {}),
        name: outfitName.trim(),
        topId: styleMode === 'separates' ? selectedTopId : null,
        bottomId: styleMode === 'separates' ? selectedBottomId : null,
        dressId: styleMode === 'dress' ? selectedDressId : null,
        outerwearId: selectedOuterwearId,
        shoesId: selectedShoesId,
        bagId: selectedBagId,
        accessoryId: selectedAccessoryId,
        occasion,
        season,
        notes: notes.trim(),
        isFavorite,
      };

      await saveOutfit(payload);
      handleClearCanvas();
      setActiveSubTab('gallery');
    } catch (err) {
      console.error('Failed to save outfit:', err);
    }
  };

  // Filtered saved outfits for Gallery
  const filteredOutfits = useMemo(() => {
    return outfits.filter((outfit) => {
      if (filterFavorite && !outfit.isFavorite) return false;
      if (galleryOccasion !== 'All' && outfit.occasion !== galleryOccasion) return false;
      if (gallerySearch.trim()) {
        const query = gallerySearch.toLowerCase();
        return (
          outfit.name?.toLowerCase().includes(query) ||
          outfit.notes?.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [outfits, filterFavorite, galleryOccasion, gallerySearch]);

  return (
    <div className="space-y-8 animate-fade-in pb-20">
      {/* Editorial Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs text-[#82917E] uppercase tracking-wider font-semibold mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Fashion Styling Studio</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#403A34] tracking-tight">
            Outfit Creator
          </h1>
          <p className="text-xs sm:text-sm text-[#675F56] mt-0.5">
            Curate harmonized outfits from your wardrobe pieces and preview them together.
          </p>
        </div>

        {/* Sub-tab Navigation */}
        <div className="flex items-center p-1 bg-white rounded-full border border-[#E9DED2] self-start sm:self-auto shadow-xs">
          <button
            onClick={() => setActiveSubTab('creator')}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
              activeSubTab === 'creator'
                ? 'bg-[#403A34] text-white shadow-xs'
                : 'text-[#675F56] hover:text-[#403A34]'
            }`}
          >
            {editingOutfit ? 'Edit Outfit' : 'Styling Studio'}
          </button>
          <button
            onClick={() => setActiveSubTab('gallery')}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
              activeSubTab === 'gallery'
                ? 'bg-[#403A34] text-white shadow-xs'
                : 'text-[#675F56] hover:text-[#403A34]'
            }`}
          >
            <span>Saved Outfits</span>
            <span
              className={`text-[10px] px-2 py-0.2 rounded-full font-bold ${
                activeSubTab === 'gallery'
                  ? 'bg-white/25 text-white'
                  : 'bg-[#E9DED2] text-[#403A34]'
              }`}
            >
              {outfits.length}
            </span>
          </button>
        </div>
      </div>

      {/* ==========================================================
          TAB 1: STYLING STUDIO
          ========================================================== */}
      {activeSubTab === 'creator' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: Visual Mannequin & Outfit Canvas (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 md:p-8 rounded-3xl bg-white border border-[#E9DED2] shadow-xs space-y-6">
              {/* Studio Header controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E9DED2]/70">
                <div className="flex items-center gap-2">
                  <span className="text-xs uppercase tracking-wider font-semibold text-[#82917E]">
                    Silhouette:
                  </span>
                  <div className="flex rounded-full bg-[#FAF8F5] border border-[#E9DED2] p-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        setStyleMode('separates');
                        setSelectedDressId(null);
                      }}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
                        styleMode === 'separates'
                          ? 'bg-[#403A34] text-white'
                          : 'text-[#675F56] hover:text-[#403A34]'
                      }`}
                    >
                      Top & Bottom
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setStyleMode('dress');
                        setSelectedTopId(null);
                        setSelectedBottomId(null);
                        setActiveSlot('dress');
                      }}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
                        styleMode === 'dress'
                          ? 'bg-[#403A34] text-white'
                          : 'text-[#675F56] hover:text-[#403A34]'
                      }`}
                    >
                      One-Piece Dress
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex rounded-full bg-[#FAF8F5] border border-[#E9DED2] p-0.5">
                    <button
                      type="button"
                      onClick={() => setCanvasMode('visual')}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
                        canvasMode === 'visual'
                          ? 'bg-[#403A34] text-white shadow-2xs'
                          : 'text-[#675F56] hover:text-[#403A34]'
                      }`}
                    >
                      Mannequin Look
                    </button>
                    <button
                      type="button"
                      onClick={() => setCanvasMode('slots')}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
                        canvasMode === 'slots'
                          ? 'bg-[#403A34] text-white shadow-2xs'
                          : 'text-[#675F56] hover:text-[#403A34]'
                      }`}
                    >
                      Slot Breakdown
                    </button>
                  </div>

                  {/* Edit Muse Body Profile Trigger */}
                  <button
                    type="button"
                    onClick={() => setShowOnboarding(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF8F5] hover:bg-[#E9DED2] text-[#403A34] border border-[#E9DED2] text-xs font-medium transition-colors cursor-pointer"
                    title="Customize your personal mannequin body shape, height and measurements"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#82917E]" />
                    <span>{mannequinProfile?.isConfigured ? 'Edit Muse' : 'My Muse'}</span>
                  </button>

                  {selectedCount > 0 && (
                    <button
                      type="button"
                      onClick={handleClearCanvas}
                      className="text-xs text-[#675F56] hover:text-rose-600 flex items-center gap-1 transition-colors cursor-pointer pl-1"
                      title="Clear canvas"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Clear</span>
                    </button>
                  )}
                </div>
              </div>

              {errors.pieces && (
                <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errors.pieces}</span>
                </div>
              )}

              {/* Conditional Canvas: Visual Lookbook Preview vs Detailed Slot Breakdown */}
              {canvasMode === 'visual' ? (
                <div className="space-y-5">
                  {/* Visual Look Canvas (Flat-Lay or Atelier Silhouette) */}
                  <OutfitVisualLook
                    pieces={{
                      outerwear: outerwearItem,
                      top: topItem,
                      dress: dressItem,
                      bottom: bottomItem,
                      shoes: shoesItem,
                      bag: bagItem,
                      accessory: accessoryItem,
                    }}
                    initialMode="mannequin"
                    interactive={true}
                    onPieceClick={(piece) => {
                      if (!piece) return;
                      if (piece.category === 'Outerwear') setActiveSlot('outerwear');
                      else if (piece.category === 'Tops' || piece.category === 'Knitwear') setActiveSlot('top');
                      else if (piece.category === 'Bottoms') setActiveSlot('bottom');
                      else if (piece.category === 'Dresses') setActiveSlot('dress');
                      else if (piece.category === 'Shoes') setActiveSlot('shoes');
                      else if (piece.category === 'Bags') setActiveSlot('bag');
                      else if (piece.category === 'Accessories') setActiveSlot('accessory');
                    }}
                    aspectRatio="aspect-[4/5]"
                  />

                  {/* Quick Slot Selectors Grid */}
                  <div className="space-y-2.5 pt-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#82917E] uppercase tracking-wider">
                        Composed Garments
                      </span>
                      <span className="text-[#8E8478] text-[11px]">
                        Tap any slot to browse options in drawer
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      <QuickSlotCard
                        label="Outerwear"
                        slotKey="outerwear"
                        item={outerwearItem}
                        isActive={activeSlot === 'outerwear'}
                        onSelect={() => setActiveSlot('outerwear')}
                        onRemove={() => setSelectedOuterwearId(null)}
                      />

                      {styleMode === 'separates' ? (
                        <>
                          <QuickSlotCard
                            label="Top"
                            slotKey="top"
                            required
                            item={topItem}
                            error={errors.pieces && !topItem}
                            isActive={activeSlot === 'top'}
                            onSelect={() => setActiveSlot('top')}
                            onRemove={() => setSelectedTopId(null)}
                          />
                          <QuickSlotCard
                            label="Bottom"
                            slotKey="bottom"
                            required
                            item={bottomItem}
                            error={errors.pieces && !bottomItem}
                            isActive={activeSlot === 'bottom'}
                            onSelect={() => setActiveSlot('bottom')}
                            onRemove={() => setSelectedBottomId(null)}
                          />
                        </>
                      ) : (
                        <QuickSlotCard
                          label="Dress"
                          slotKey="dress"
                          required
                          item={dressItem}
                          error={errors.pieces && !dressItem}
                          isActive={activeSlot === 'dress'}
                          onSelect={() => setActiveSlot('dress')}
                          onRemove={() => setSelectedDressId(null)}
                        />
                      )}

                      <QuickSlotCard
                        label="Shoes"
                        slotKey="shoes"
                        required
                        item={shoesItem}
                        error={errors.shoes}
                        isActive={activeSlot === 'shoes'}
                        onSelect={() => setActiveSlot('shoes')}
                        onRemove={() => setSelectedShoesId(null)}
                      />

                      <QuickSlotCard
                        label="Handbag"
                        slotKey="bag"
                        item={bagItem}
                        isActive={activeSlot === 'bag'}
                        onSelect={() => setActiveSlot('bag')}
                        onRemove={() => setSelectedBagId(null)}
                      />

                      <QuickSlotCard
                        label="Accessory"
                        slotKey="accessory"
                        item={accessoryItem}
                        isActive={activeSlot === 'accessory'}
                        onSelect={() => setActiveSlot('accessory')}
                        onRemove={() => setSelectedAccessoryId(null)}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                /* Visual Lookbook Slots Layout (Traditional Breakdown) */
                <div className="space-y-4">
                  {/* 1. Outerwear Slot (Optional) */}
                  <SlotCard
                    label="Outerwear / Jacket"
                    optional={true}
                    item={outerwearItem}
                    isActive={activeSlot === 'outerwear'}
                    onActivate={() => setActiveSlot('outerwear')}
                    onRemove={() => setSelectedOuterwearId(null)}
                  />

                  {/* 2. Top OR Dress Slot */}
                  {styleMode === 'separates' ? (
                    <>
                      <SlotCard
                        label="Top / Blouse / Shirt"
                        required={true}
                        item={topItem}
                        isActive={activeSlot === 'top'}
                        onActivate={() => setActiveSlot('top')}
                        onRemove={() => setSelectedTopId(null)}
                      />
                      <SlotCard
                        label="Bottom / Trousers / Denim"
                        required={true}
                        item={bottomItem}
                        isActive={activeSlot === 'bottom'}
                        onActivate={() => setActiveSlot('bottom')}
                        onRemove={() => setSelectedBottomId(null)}
                      />
                    </>
                  ) : (
                    <SlotCard
                      label="Dress / Jumpsuit"
                      required={true}
                      item={dressItem}
                      isActive={activeSlot === 'dress'}
                      onActivate={() => setActiveSlot('dress')}
                      onRemove={() => setSelectedDressId(null)}
                    />
                  )}

                  {/* 3. Shoes Slot */}
                  <SlotCard
                    label="Shoes / Boots / Loafers"
                    required={true}
                    item={shoesItem}
                    error={errors.shoes}
                    isActive={activeSlot === 'shoes'}
                    onActivate={() => setActiveSlot('shoes')}
                    onRemove={() => setSelectedShoesId(null)}
                  />

                  {/* 4. Accessories & Bags Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <SlotCard
                      label="Bag / Handbag"
                      optional={true}
                      item={bagItem}
                      isActive={activeSlot === 'bag'}
                      onActivate={() => setActiveSlot('bag')}
                      onRemove={() => setSelectedBagId(null)}
                    />
                    <SlotCard
                      label="Accessory / Hat"
                      optional={true}
                      item={accessoryItem}
                      isActive={activeSlot === 'accessory'}
                      onActivate={() => setActiveSlot('accessory')}
                      onRemove={() => setSelectedAccessoryId(null)}
                    />
                  </div>
                </div>
              )}

              {/* Form Metadata: Name, Occasion, Season, Notes */}
              <div className="pt-6 border-t border-[#E9DED2] space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#403A34] mb-1.5">
                    Outfit Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={outfitName}
                    onChange={(e) => {
                      setOutfitName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: null }));
                    }}
                    placeholder="e.g., Parisian Sunday Afternoon, Silk & Denim Look"
                    className={`w-full px-4 py-3 rounded-2xl bg-[#FAF8F5] border text-sm text-[#403A34] placeholder:text-[#8E8478] focus:outline-none focus:border-[#82917E] transition-all ${
                      errors.name ? 'border-rose-400' : 'border-[#E9DED2]'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-xs text-rose-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-[#403A34] mb-1.5">
                      Occasion
                    </label>
                    <select
                      value={occasion}
                      onChange={(e) => setOccasion(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] text-xs font-medium text-[#403A34] focus:outline-none focus:border-[#82917E] cursor-pointer"
                    >
                      {CLOTHING_OCCASIONS.map((occ) => (
                        <option key={occ} value={occ}>
                          {occ}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-[#403A34] mb-1.5">
                      Season
                    </label>
                    <select
                      value={season}
                      onChange={(e) => setSeason(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] text-xs font-medium text-[#403A34] focus:outline-none focus:border-[#82917E] cursor-pointer"
                    >
                      {CLOTHING_SEASONS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#403A34] mb-1.5">
                    Styling Notes (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Layering ideas, jewelry pairing, perfume notes..."
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] text-xs text-[#403A34] placeholder:text-[#8E8478] focus:outline-none focus:border-[#82917E] resize-none"
                  />
                </div>

                {/* Favorite & Submit */}
                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setIsFavorite(!isFavorite)}
                    className="flex items-center gap-2 text-xs font-medium text-[#403A34] hover:text-rose-600 transition-colors cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isFavorite ? 'fill-rose-500 text-rose-500' : 'text-[#675F56]'
                      }`}
                    />
                    <span>{isFavorite ? 'Favorited Outfit' : 'Mark as Favorite'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSave}
                    className="px-8 py-3 rounded-full bg-[#403A34] text-white hover:bg-[#2A2521] text-xs sm:text-sm font-medium shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <Bookmark className="w-4 h-4" />
                    <span>{editingOutfit ? 'Update Outfit' : 'Save Outfit'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Closet Drawer / Item Picker for Active Slot (5 cols) */}
          <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-8">
            <div className="p-5 md:p-6 rounded-3xl bg-white border border-[#E9DED2] shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#403A34]">
                    Select {slotLabel(activeSlot)}
                  </h3>
                  <p className="text-xs text-[#675F56]">
                    Browse your wardrobe pieces for this slot
                  </p>
                </div>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#FAF8F5] border border-[#E9DED2] text-[#82917E] font-semibold">
                  {drawerItems.length} available
                </span>
              </div>

              {/* Slot Switcher Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                {styleMode === 'separates' ? (
                  <>
                    <SlotPill label="Top" slot="top" active={activeSlot} onClick={setActiveSlot} />
                    <SlotPill label="Bottom" slot="bottom" active={activeSlot} onClick={setActiveSlot} />
                  </>
                ) : (
                  <SlotPill label="Dress" slot="dress" active={activeSlot} onClick={setActiveSlot} />
                )}
                <SlotPill label="Shoes" slot="shoes" active={activeSlot} onClick={setActiveSlot} />
                <SlotPill label="Outerwear" slot="outerwear" active={activeSlot} onClick={setActiveSlot} />
                <SlotPill label="Bag" slot="bag" active={activeSlot} onClick={setActiveSlot} />
                <SlotPill label="Accessory" slot="accessory" active={activeSlot} onClick={setActiveSlot} />
              </div>

              {/* Search inside drawer */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#8E8478] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={drawerSearch}
                  onChange={(e) => setDrawerSearch(e.target.value)}
                  placeholder={`Search ${slotLabel(activeSlot).toLowerCase()}...`}
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E9DED2] text-xs text-[#403A34] placeholder:text-[#8E8478] focus:outline-none focus:border-[#82917E]"
                />
              </div>

              {/* Item Grid in Drawer */}
              <div className="max-h-[460px] overflow-y-auto space-y-2 pr-1">
                {drawerItems.length === 0 ? (
                  <div className="text-center py-10 px-4 bg-[#FAF8F5] rounded-2xl border border-dashed border-[#E9DED2]">
                    <p className="text-xs font-medium text-[#403A34]">
                      No {slotLabel(activeSlot).toLowerCase()} found in your closet.
                    </p>
                    <p className="text-[11px] text-[#8E8478] mt-1">
                      Add items under My Wardrobe to style with them here.
                    </p>
                    <button
                      onClick={() => navigate('add')}
                      className="mt-3 px-3 py-1.5 rounded-full bg-[#403A34] text-white text-[11px] font-medium hover:bg-[#2A2521] cursor-pointer"
                    >
                      Add Clothing Piece
                    </button>
                  </div>
                ) : (
                  drawerItems.map((item) => {
                    const isSelected =
                      item.id === selectedTopId ||
                      item.id === selectedBottomId ||
                      item.id === selectedDressId ||
                      item.id === selectedOuterwearId ||
                      item.id === selectedShoesId ||
                      item.id === selectedBagId ||
                      item.id === selectedAccessoryId;

                    return (
                      <div
                        key={item.id}
                        onClick={() => {
                          if (activeSlot === 'top') setSelectedTopId(item.id);
                          else if (activeSlot === 'bottom') setSelectedBottomId(item.id);
                          else if (activeSlot === 'dress') setSelectedDressId(item.id);
                          else if (activeSlot === 'outerwear') setSelectedOuterwearId(item.id);
                          else if (activeSlot === 'shoes') setSelectedShoesId(item.id);
                          else if (activeSlot === 'bag') setSelectedBagId(item.id);
                          else if (activeSlot === 'accessory') setSelectedAccessoryId(item.id);
                        }}
                        className={`flex items-center justify-between p-2.5 rounded-2xl border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#E9DED2]/40 border-[#82917E] shadow-xs'
                            : 'bg-[#FAF8F5] border-[#E9DED2]/70 hover:border-[#82917E] hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <div className="w-12 h-12 rounded-xl overflow-hidden bg-white border border-[#E9DED2]/60 shrink-0">
                            {item.image && (
                              <img
                                src={item.image}
                                alt={item.name}
                                className="w-full h-full object-cover"
                              />
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-serif text-xs font-semibold text-[#403A34] truncate">
                              {item.name}
                            </p>
                            <div className="flex items-center gap-1.5 text-[11px] text-[#675F56] mt-0.5">
                              <span
                                className="w-2 h-2 rounded-full border border-black/10 shrink-0"
                                style={{ backgroundColor: item.colorHex || '#FAF8F5' }}
                              />
                              <span className="truncate">{item.color}</span>
                              {item.brand && (
                                <span className="text-[#8E8478] truncate">• {item.brand}</span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="ml-2">
                          {isSelected ? (
                            <span className="w-6 h-6 rounded-full bg-[#82917E] text-white flex items-center justify-center text-xs shadow-xs">
                              <Check className="w-3.5 h-3.5" />
                            </span>
                          ) : (
                            <span className="text-xs px-2.5 py-1 rounded-full bg-white border border-[#E9DED2] text-[#403A34] hover:bg-[#403A34] hover:text-white transition-colors">
                              Select
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================================
          TAB 2: SAVED OUTFITS GALLERY
          ========================================================== */}
      {activeSubTab === 'gallery' && (
        <div className="space-y-6">
          {/* Gallery Filters Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#8E8478] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={gallerySearch}
                onChange={(e) => setGallerySearch(e.target.value)}
                placeholder="Search saved outfits by name or styling notes..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#E9DED2] text-xs text-[#403A34] placeholder:text-[#8E8478] focus:outline-none focus:border-[#82917E]"
              />
            </div>

            <div className="flex items-center gap-2.5">
              {/* Occasion filter */}
              <select
                value={galleryOccasion}
                onChange={(e) => setGalleryOccasion(e.target.value)}
                className="px-3.5 py-2 rounded-full bg-white border border-[#E9DED2] text-xs font-medium text-[#403A34] focus:outline-none focus:border-[#82917E] cursor-pointer"
              >
                <option value="All">All Occasions</option>
                {CLOTHING_OCCASIONS.map((occ) => (
                  <option key={occ} value={occ}>
                    {occ}
                  </option>
                ))}
              </select>

              {/* Favorite filter toggle */}
              <button
                type="button"
                onClick={() => setFilterFavorite(!filterFavorite)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                  filterFavorite
                    ? 'bg-rose-50 border border-rose-300 text-rose-700 font-semibold'
                    : 'bg-white border border-[#E9DED2] text-[#403A34] hover:bg-[#FAF8F5]'
                }`}
              >
                <Heart
                  className={`w-3.5 h-3.5 ${
                    filterFavorite ? 'fill-rose-500 text-rose-500' : 'text-[#675F56]'
                  }`}
                />
                <span>Favorites</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  handleClearCanvas();
                  setActiveSubTab('creator');
                }}
                className="px-4 py-2 rounded-full bg-[#403A34] text-white hover:bg-[#2A2521] text-xs font-medium shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>New Outfit</span>
              </button>
            </div>
          </div>

          {/* Outfits Grid or Empty State */}
          {filteredOutfits.length === 0 ? (
            <div className="text-center py-16 px-6 bg-white rounded-3xl border border-dashed border-[#E9DED2] max-w-lg mx-auto my-6">
              <Sparkles className="w-12 h-12 text-[#82917E] mx-auto mb-3 opacity-60" />
              <h3 className="font-serif text-xl font-bold text-[#403A34] mb-1">
                {outfits.length === 0 ? 'No Saved Outfits Yet' : 'No Outfits Match Filters'}
              </h3>
              <p className="text-xs text-[#675F56] max-w-sm mx-auto mb-5 leading-relaxed">
                {outfits.length === 0
                  ? 'Head to the Styling Studio to pair tops, bottoms, shoes, and accessories into saved lookbooks.'
                  : 'Try clearing your search term or filters to view all your styled outfits.'}
              </p>
              <button
                onClick={() => {
                  setGallerySearch('');
                  setFilterFavorite(false);
                  setGalleryOccasion('All');
                  setActiveSubTab('creator');
                }}
                className="px-5 py-2.5 rounded-full bg-[#403A34] text-white text-xs font-medium hover:bg-[#2A2521] shadow-md transition-all cursor-pointer"
              >
                {outfits.length === 0 ? 'Style First Outfit' : 'Reset Filters & Style'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {filteredOutfits.map((outfit) => (
                <OutfitCard
                  key={outfit.id}
                  outfit={outfit}
                  onView={(o) => setInspectOutfit(o)}
                  onEdit={(o) => {
                    setEditingOutfit(o);
                    setActiveSubTab('creator');
                  }}
                  onDelete={(o) => setDeleteConfirmOutfit(o)}
                  onSchedule={(o) => {
                    navigate('calendar');
                  }}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Outfit Detail Modal */}
      <OutfitDetailModal
        outfit={inspectOutfit}
        isOpen={!!inspectOutfit}
        onClose={() => setInspectOutfit(null)}
        onEdit={(o) => {
          setEditingOutfit(o);
          setActiveSubTab('creator');
        }}
        onDelete={(o) => setDeleteConfirmOutfit(o)}
        onSchedule={(o) => {
          navigate('calendar');
        }}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={!!deleteConfirmOutfit}
        title="Delete Saved Outfit"
        message={`Are you sure you want to delete the outfit "${deleteConfirmOutfit?.name}"? Any dates referencing this outfit on your calendar will also be cleared.`}
        confirmLabel="Yes, Delete Outfit"
        cancelLabel="Keep Outfit"
        onConfirm={async () => {
          if (deleteConfirmOutfit) {
            await deleteOutfit(deleteConfirmOutfit.id);
          }
        }}
        onCancel={() => setDeleteConfirmOutfit(null)}
      />

      {/* Personalized Muse Onboarding & Settings Modal */}
      <PersonalMuseOnboardingModal
        isOpen={showOnboarding}
        onClose={() => setShowOnboarding(false)}
      />
    </div>
  );
}

// Subcomponents for slots
function SlotCard({ label, required, optional, item, error, isActive, onActivate, onRemove }) {
  return (
    <div
      onClick={onActivate}
      className={`relative p-3.5 rounded-2xl border transition-all cursor-pointer ${
        isActive
          ? 'ring-2 ring-[#403A34] bg-white border-transparent shadow-xs'
          : item
          ? 'bg-[#FAF8F5] border-[#E9DED2] hover:border-[#82917E]'
          : 'bg-[#FAF8F5]/60 border-dashed border-[#E9DED2] hover:border-[#82917E]'
      } ${error ? 'border-rose-400 bg-rose-50/30' : ''}`}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] uppercase tracking-wider font-semibold text-[#82917E] flex items-center gap-1.5">
          <span>{label}</span>
          {required && <span className="text-rose-500">*</span>}
          {optional && <span className="text-[#8E8478] text-[9px] lowercase">(optional)</span>}
        </span>

        {item && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onRemove();
            }}
            className="p-1 rounded-full text-[#675F56] hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
            title="Remove from slot"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {item ? (
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-xl overflow-hidden bg-white border border-[#E9DED2]/60 shrink-0">
            {item.image && (
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
              />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-serif text-sm font-semibold text-[#403A34] truncate">
              {item.name}
            </p>
            <div className="flex items-center gap-2 mt-0.5 text-xs text-[#675F56]">
              <span
                className="w-2.5 h-2.5 rounded-full border border-black/10 shrink-0"
                style={{ backgroundColor: item.colorHex || '#FAF8F5' }}
              />
              <span className="truncate">{item.color}</span>
              {item.brand && <span className="text-[#8E8478] truncate">• {item.brand}</span>}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center py-2 text-center text-xs text-[#8E8478] gap-1.5">
          <Plus className="w-3.5 h-3.5 text-[#82917E]" />
          <span>Click to select {label.split('/')[0].trim()}</span>
        </div>
      )}
    </div>
  );
}

function SlotPill({ label, slot, active, onClick }) {
  const isSelected = active === slot;
  return (
    <button
      type="button"
      onClick={() => onClick(slot)}
      className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
        isSelected
          ? 'bg-[#403A34] text-white shadow-xs'
          : 'bg-[#FAF8F5] text-[#403A34] hover:bg-[#E9DED2]/50 border border-[#E9DED2]'
      }`}
    >
      {label}
    </button>
  );
}

function slotLabel(slot) {
  switch (slot) {
    case 'top':
      return 'Top / Knit';
    case 'bottom':
      return 'Bottoms';
    case 'dress':
      return 'Dresses';
    case 'outerwear':
      return 'Outerwear';
    case 'shoes':
      return 'Shoes';
    case 'bag':
      return 'Bags';
    case 'accessory':
      return 'Accessories';
    default:
      return 'Piece';
  }
}

function QuickSlotCard({
  label,
  slotKey,
  item,
  required,
  error,
  isActive,
  onSelect,
  onRemove,
}) {
  return (
    <div
      onClick={onSelect}
      className={`relative p-2.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
        isActive
          ? 'ring-2 ring-[#403A34] bg-white border-transparent shadow-xs'
          : item
          ? 'bg-[#FAF8F5] border-[#E9DED2] hover:border-[#82917E]'
          : 'bg-[#FAF8F5]/50 border-dashed border-[#E9DED2] hover:border-[#82917E]'
      } ${error ? 'border-rose-400 bg-rose-50/40 ring-1 ring-rose-300' : ''}`}
    >
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-[10px] uppercase tracking-wider font-semibold text-[#82917E] flex items-center gap-1">
          <span>{label}</span>
          {required && <span className="text-rose-500">*</span>}
        </span>
        {item && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onRemove();
            }}
            className="p-0.5 rounded-full text-[#8E8478] hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
            title={`Remove ${label}`}
          >
            <X className="w-3 h-3" />
          </button>
        )}
      </div>

      {item ? (
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl overflow-hidden bg-white border border-[#E9DED2]/60 shrink-0 flex items-center justify-center p-0.5">
            {item.image ? (
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover rounded-lg"
              />
            ) : (
              <span
                className="w-3.5 h-3.5 rounded-full border border-black/10"
                style={{ backgroundColor: item.colorHex || '#FAF8F5' }}
              />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-serif text-xs font-semibold text-[#403A34] truncate leading-tight">
              {item.name}
            </p>
            <div className="flex items-center gap-1 mt-0.5 text-[10px] text-[#675F56]">
              <span
                className="w-2 h-2 rounded-full border border-black/10 shrink-0"
                style={{ backgroundColor: item.colorHex || '#FAF8F5' }}
              />
              <span className="truncate">{item.color}</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="py-2.5 flex items-center justify-center gap-1 text-[#8E8478] hover:text-[#403A34]">
          <Plus className="w-3 h-3 text-[#82917E]" />
          <span className="text-[11px] font-medium">Add {label}</span>
        </div>
      )}
    </div>
  );
}

