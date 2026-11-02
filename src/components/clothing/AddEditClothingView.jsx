import React, { useState, useEffect, useRef } from 'react';
import {
  Upload,
  Image as ImageIcon,
  X,
  Check,
  Sparkles,
  ArrowLeft,
  Trash2,
  AlertCircle,
  Wand2,
} from 'lucide-react';
import { useWardrobe } from '../../context/WardrobeContext';
import {
  CLOTHING_CATEGORIES,
  CLOTHING_OCCASIONS,
  CLOTHING_SEASONS,
  COLOR_PALETTE_PRESETS,
  QUICK_PRESETS,
  createEditorialSvg,
} from '../../services/sampleData';
import { compressImage, generateClothingIllustration } from '../../services/imageUtils';
import ConfirmDialog from '../common/ConfirmDialog';

export default function AddEditClothingView() {
  const {
    editingItem,
    activeTab,
    navigate,
    addItem,
    updateItem,
    deleteItem,
  } = useWardrobe();

  const isEdit = activeTab === 'edit' && !!editingItem;
  const fileInputRef = useRef(null);

  // Form State
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Tops');
  const [color, setColor] = useState('Warm Cream');
  const [colorHex, setColorHex] = useState('#FAF8F5');
  const [occasion, setOccasion] = useState('Casual');
  const [season, setSeason] = useState('All Seasons');
  const [brand, setBrand] = useState('');
  const [material, setMaterial] = useState('');
  const [notes, setNotes] = useState('');
  const [image, setImage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Validation State
  const [errors, setErrors] = useState({});

  // Initialize or reset form based on editingItem
  useEffect(() => {
    if (isEdit && editingItem) {
      setName(editingItem.name || '');
      setCategory(editingItem.category || 'Tops');
      setColor(editingItem.color || 'Warm Cream');
      setColorHex(editingItem.colorHex || '#FAF8F5');
      setOccasion(editingItem.occasion || 'Casual');
      setSeason(editingItem.season || 'All Seasons');
      setBrand(editingItem.brand || '');
      setMaterial(editingItem.material || '');
      setNotes(editingItem.notes || '');
      setImage(editingItem.image || '');
    } else {
      setName('');
      setCategory('Tops');
      setColor('Warm Cream');
      setColorHex('#FAF8F5');
      setOccasion('Casual');
      setSeason('All Seasons');
      setBrand('');
      setMaterial('');
      setNotes('');
      setImage('');
    }
    setErrors({});
  }, [isEdit, editingItem]);

  // Handle Photo Upload
  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({ ...prev, image: 'Please select a valid image file (JPEG, PNG, WebP)' }));
      return;
    }

    try {
      // Compress and resize for smooth IndexedDB persistence
      const compressedDataUrl = await compressImage(file, 800, 0.85);
      setImage(compressedDataUrl);
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy.image;
        return copy;
      });
    } catch (err) {
      console.error('Image compression error:', err);
      setErrors((prev) => ({ ...prev, image: 'Failed to process image. Try another file.' }));
    }
  };

  // Quick Preset Selection
  const applyPreset = (preset) => {
    setName(preset.title);
    setCategory(preset.category);
    setColor(preset.color);
    setColorHex(preset.colorHex);
    setOccasion(preset.occasion);
    setSeason(preset.season);
    setBrand(preset.brand);
    setImage(
      createEditorialSvg({
        bg: '#FAF8F5',
        garment: preset.colorHex,
        stroke: '#403A34',
        type: preset.type,
      })
    );
    setErrors({});
  };

  // Handle Color Swatch Click
  const handleColorPreset = (preset) => {
    setColor(preset.name);
    setColorHex(preset.hex);
  };

  // Form Validation
  const validateForm = () => {
    const newErrors = {};
    if (!name.trim()) {
      newErrors.name = 'Clothing item name is required';
    } else if (name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!category) {
      newErrors.category = 'Please select a clothing category';
    }

    if (!color.trim()) {
      newErrors.color = 'Color name is required';
    }

    if (!occasion) {
      newErrors.occasion = 'Please specify an occasion';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      // If no photo was uploaded, generate an elegant SVG illustration
      const finalImage =
        image || generateClothingIllustration(category, colorHex, '#403A34');

      const payload = {
        ...(isEdit ? editingItem : {}),
        name: name.trim(),
        category,
        color: color.trim(),
        colorHex,
        occasion,
        season,
        brand: brand.trim(),
        material: material.trim(),
        notes: notes.trim(),
        image: finalImage,
      };

      if (isEdit) {
        await updateItem(payload);
      } else {
        await addItem(payload);
      }
    } catch (err) {
      console.error('Save failed:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-20">
      {/* Header with Back button */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('wardrobe')}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#675F56] hover:text-[#403A34] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Wardrobe</span>
        </button>

        {isEdit && (
          <button
            type="button"
            onClick={() => setShowDeleteConfirm(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-rose-700 bg-rose-50 hover:bg-rose-100 transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Delete Item</span>
          </button>
        )}
      </div>

      <div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#403A34] tracking-tight">
          {isEdit ? 'Edit Clothing Piece' : 'Add New Clothing Piece'}
        </h1>
        <p className="text-xs sm:text-sm text-[#675F56] mt-1">
          {isEdit
            ? 'Update photograph, color, category, or styling details for this garment.'
            : 'Catalog a new piece into your personal digital wardrobe collection.'}
        </p>
      </div>

      {/* Quick Presets (Only shown in Add mode for rapid testing) */}
      {!isEdit && (
        <section className="p-4 sm:p-5 rounded-3xl bg-white border border-[#E9DED2] shadow-xs">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#82917E] mb-3">
            <Wand2 className="w-3.5 h-3.5" />
            <span>Quick Presets (Click to autofill with illustration)</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
            {QUICK_PRESETS.map((preset) => (
              <button
                key={preset.title}
                type="button"
                onClick={() => applyPreset(preset)}
                className="p-2.5 rounded-2xl bg-[#FAF8F5] hover:bg-[#E9DED2]/50 border border-[#E9DED2] text-left transition-all hover:scale-[1.02] cursor-pointer"
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <span
                    className="w-2.5 h-2.5 rounded-full border border-black/15"
                    style={{ backgroundColor: preset.colorHex }}
                  />
                  <span className="text-[10px] text-[#82917E] font-medium truncate">
                    {preset.category}
                  </span>
                </div>
                <p className="font-serif text-xs font-semibold text-[#403A34] truncate">
                  {preset.title}
                </p>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Image Upload & Preview */}
          <div className="lg:col-span-5 space-y-4">
            <label className="block text-xs uppercase tracking-wider font-semibold text-[#403A34]">
              Clothing Photograph
            </label>

            <div
              onClick={() => fileInputRef.current?.click()}
              className={`relative aspect-3/4 rounded-3xl border-2 border-dashed transition-all cursor-pointer overflow-hidden flex flex-col items-center justify-center p-6 text-center ${
                image
                  ? 'border-[#82917E] bg-[#FAF8F5]'
                  : 'border-[#E9DED2] bg-white hover:border-[#82917E] hover:bg-[#FAF8F5]'
              }`}
            >
              {image ? (
                <>
                  <img
                    src={image}
                    alt="Clothing Preview"
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 p-4 text-white">
                    <Upload className="w-6 h-6" />
                    <span className="text-xs font-medium">Click to replace photo</span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setImage('');
                    }}
                    className="absolute top-3 right-3 p-1.5 rounded-full bg-white text-[#403A34] shadow-md hover:bg-rose-50 hover:text-rose-600 transition-colors cursor-pointer"
                    title="Remove Photo"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <div className="space-y-3">
                  <div className="w-14 h-14 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] flex items-center justify-center text-[#82917E] mx-auto">
                    <ImageIcon className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="font-serif text-base font-semibold text-[#403A34]">
                      Upload Photo
                    </p>
                    <p className="text-xs text-[#675F56] mt-0.5">
                      Drag & drop or browse image file
                    </p>
                    <p className="text-[11px] text-[#8E8478] mt-1">
                      (If empty, an elegant silhouette will be generated)
                    </p>
                  </div>
                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
            </div>

            {errors.image && (
              <p className="text-xs text-rose-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{errors.image}</span>
              </p>
            )}
          </div>

          {/* Right Column: Metadata Inputs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 md:p-8 rounded-3xl bg-white border border-[#E9DED2] shadow-xs space-y-5">
              {/* Item Name */}
              <div>
                <label
                  htmlFor="item-name"
                  className="block text-xs uppercase tracking-wider font-semibold text-[#403A34] mb-2"
                >
                  Piece Name <span className="text-rose-500">*</span>
                </label>
                <input
                  id="item-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) {
                      setErrors((prev) => {
                        const copy = { ...prev };
                        delete copy.name;
                        return copy;
                      });
                    }
                  }}
                  placeholder="e.g., Silk Charmeuse Oversized Blouse"
                  className={`w-full px-4 py-3 rounded-2xl bg-[#FAF8F5] border text-sm text-[#403A34] placeholder:text-[#8E8478] focus:outline-none focus:ring-2 focus:ring-[#82917E]/20 transition-all ${
                    errors.name ? 'border-rose-400' : 'border-[#E9DED2] focus:border-[#82917E]'
                  }`}
                />
                {errors.name && (
                  <p className="text-xs text-rose-600 mt-1.5 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              {/* Category & Occasion row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Category */}
                <div>
                  <label
                    htmlFor="item-category"
                    className="block text-xs uppercase tracking-wider font-semibold text-[#403A34] mb-2"
                  >
                    Category <span className="text-rose-500">*</span>
                  </label>
                  <select
                    id="item-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] text-sm text-[#403A34] focus:outline-none focus:border-[#82917E] transition-all cursor-pointer"
                  >
                    {CLOTHING_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Occasion */}
                <div>
                  <label
                    htmlFor="item-occasion"
                    className="block text-xs uppercase tracking-wider font-semibold text-[#403A34] mb-2"
                  >
                    Occasion <span className="text-rose-500">*</span>
                  </label>
                  <select
                    id="item-occasion"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] text-sm text-[#403A34] focus:outline-none focus:border-[#82917E] transition-all cursor-pointer"
                  >
                    {CLOTHING_OCCASIONS.map((occ) => (
                      <option key={occ} value={occ}>
                        {occ}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Color Selection */}
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-[#403A34] mb-2">
                  Color Palette Swatch <span className="text-rose-500">*</span>
                </label>

                {/* Preset swatches */}
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  {COLOR_PALETTE_PRESETS.map((preset) => {
                    const isSelected = colorHex === preset.hex;
                    return (
                      <button
                        key={preset.name}
                        type="button"
                        onClick={() => handleColorPreset(preset)}
                        className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 flex items-center justify-center cursor-pointer ${
                          isSelected
                            ? 'ring-2 ring-offset-2 ring-[#403A34] scale-105'
                            : 'border-black/10'
                        }`}
                        style={{ backgroundColor: preset.hex }}
                        title={preset.name}
                      >
                        {isSelected && (
                          <Check
                            className={`w-3.5 h-3.5 ${
                              preset.hex === '#FFFFFF' || preset.hex === '#FAF8F5'
                                ? 'text-[#403A34]'
                                : 'text-white'
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Custom Color Name and Hex Picker */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    placeholder="Color Name (e.g., Warm Ivory)"
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] text-sm text-[#403A34] focus:outline-none focus:border-[#82917E]"
                  />
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={colorHex}
                      onChange={(e) => setColorHex(e.target.value)}
                      className="w-11 h-11 p-1 rounded-xl border border-[#E9DED2] bg-white cursor-pointer"
                    />
                    <input
                      type="text"
                      value={colorHex}
                      onChange={(e) => setColorHex(e.target.value)}
                      placeholder="#FAF8F5"
                      className="flex-1 px-3 py-2.5 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] text-xs font-mono text-[#403A34] uppercase focus:outline-none focus:border-[#82917E]"
                    />
                  </div>
                </div>
              </div>

              {/* Season & Brand Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Season */}
                <div>
                  <label
                    htmlFor="item-season"
                    className="block text-xs uppercase tracking-wider font-semibold text-[#403A34] mb-2"
                  >
                    Season
                  </label>
                  <select
                    id="item-season"
                    value={season}
                    onChange={(e) => setSeason(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] text-sm text-[#403A34] focus:outline-none focus:border-[#82917E] transition-all cursor-pointer"
                  >
                    {CLOTHING_SEASONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Brand */}
                <div>
                  <label
                    htmlFor="item-brand"
                    className="block text-xs uppercase tracking-wider font-semibold text-[#403A34] mb-2"
                  >
                    Brand / Designer (Optional)
                  </label>
                  <input
                    id="item-brand"
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="e.g., Sézane, Totême, Thrifted"
                    className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] text-sm text-[#403A34] placeholder:text-[#8E8478] focus:outline-none focus:border-[#82917E]"
                  />
                </div>
              </div>

              {/* Fabric / Material */}
              <div>
                <label
                  htmlFor="item-material"
                  className="block text-xs uppercase tracking-wider font-semibold text-[#403A34] mb-2"
                >
                  Fabric & Care (Optional)
                </label>
                <input
                  id="item-material"
                  type="text"
                  value={material}
                  onChange={(e) => setMaterial(e.target.value)}
                  placeholder="e.g., 100% Mulberry Silk, Dry clean only"
                  className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] text-sm text-[#403A34] placeholder:text-[#8E8478] focus:outline-none focus:border-[#82917E]"
                />
              </div>

              {/* Notes / Styling Ideas */}
              <div>
                <label
                  htmlFor="item-notes"
                  className="block text-xs uppercase tracking-wider font-semibold text-[#403A34] mb-2"
                >
                  Styling Notes & Thoughts (Optional)
                </label>
                <textarea
                  id="item-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="How do you love wearing this piece? Pair with high-rise denim, layering over tees..."
                  className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] text-sm text-[#403A34] placeholder:text-[#8E8478] focus:outline-none focus:border-[#82917E] resize-none"
                />
              </div>
            </div>

            {/* Submit and Cancel actions */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('wardrobe')}
                className="px-6 py-3 rounded-full text-sm font-medium text-[#403A34] bg-white hover:bg-[#FAF8F5] border border-[#E9DED2] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-8 py-3 rounded-full text-sm font-medium text-white bg-[#403A34] hover:bg-[#2A2521] shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4 text-[#FAF8F5]" />
                )}
                <span>{isEdit ? 'Save Changes' : 'Add to Wardrobe'}</span>
              </button>
            </div>
          </div>
        </div>
      </form>

      {/* Delete Confirmation Dialog */}
      {isEdit && (
        <ConfirmDialog
          isOpen={showDeleteConfirm}
          item={editingItem}
          title="Delete Clothing Piece"
          message="Are you sure you want to delete this piece? It will be permanently removed from your digital wardrobe."
          confirmLabel="Yes, Delete Piece"
          cancelLabel="Keep Piece"
          onConfirm={async () => {
            setShowDeleteConfirm(false);
            if (editingItem?.id) {
              await deleteItem(editingItem.id);
              navigate('wardrobe');
            }
          }}
          onCancel={() => setShowDeleteConfirm(false)}
        />
      )}
    </div>
  );
}
