import React from 'react';
import { Plus, Sparkles, RotateCcw, PackageOpen } from 'lucide-react';
import { useWardrobe } from '../../context/WardrobeContext';
import FilterBar from './FilterBar';
import ClothingCard from './ClothingCard';
import ItemDetailModal from './ItemDetailModal';
import ConfirmDialog from '../common/ConfirmDialog';

export default function WardrobeView() {
  const {
    filteredItems,
    items,
    loading,
    viewMode,
    navigate,
    resetFilters,
    detailItem,
    setDetailItem,
    deleteConfirmItem,
    setDeleteConfirmItem,
    deleteItem,
  } = useWardrobe();

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs text-[#82917E] uppercase tracking-wider font-semibold mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Digital Collection</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#403A34] tracking-tight">
            My Wardrobe
          </h1>
          <p className="text-xs sm:text-sm text-[#675F56] mt-0.5">
            Discover and style all pieces in your personal capsule closet.
          </p>
        </div>

        <button
          onClick={() => navigate('add')}
          className="self-start sm:self-auto px-5 py-2.5 rounded-full bg-[#403A34] text-white hover:bg-[#2A2521] text-xs sm:text-sm font-medium shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Piece</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <FilterBar />

      {/* Content Grid / List / Empty State */}
      {loading ? (
        <div className="py-20 text-center">
          <div className="w-10 h-10 border-2 border-[#82917E] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm font-medium text-[#675F56]">
            Opening your wardrobe...
          </p>
        </div>
      ) : filteredItems.length === 0 ? (
        /* Empty State */
        <div className="py-16 px-6 text-center bg-white rounded-3xl border border-dashed border-[#E9DED2] max-w-xl mx-auto my-8">
          <div className="w-16 h-16 rounded-full bg-[#FAF8F5] border border-[#E9DED2] flex items-center justify-center text-[#82917E] mx-auto mb-4">
            <PackageOpen className="w-8 h-8" />
          </div>

          <h2 className="font-serif text-2xl font-bold text-[#403A34] mb-2">
            {items.length === 0
              ? 'Your wardrobe is currently empty'
              : 'No matching pieces found'}
          </h2>

          <p className="text-xs sm:text-sm text-[#675F56] max-w-md mx-auto mb-6 leading-relaxed">
            {items.length === 0
              ? 'Start building your digital capsule by adding your first clothing piece with photo, color, category, and occasion.'
              : 'Try clearing your filters or search keywords to view all pieces in your wardrobe.'}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {items.length === 0 ? (
              <button
                onClick={() => navigate('add')}
                className="px-6 py-2.5 rounded-full bg-[#403A34] text-white hover:bg-[#2A2521] text-xs sm:text-sm font-medium shadow-md transition-all cursor-pointer"
              >
                Add Your First Piece
              </button>
            ) : (
              <button
                onClick={resetFilters}
                className="px-6 py-2.5 rounded-full bg-[#FAF8F5] text-[#403A34] hover:bg-[#E9DED2] border border-[#E9DED2] text-xs sm:text-sm font-medium transition-colors flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#82917E]" />
                <span>Reset All Filters</span>
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Wardrobe Items Grid or List */
        <div
          className={
            viewMode === 'compact'
              ? 'space-y-3'
              : 'grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6'
          }
        >
          {filteredItems.map((item) => (
            <ClothingCard
              key={item.id}
              item={item}
              viewMode={viewMode}
              onView={(item) => setDetailItem(item)}
              onEdit={(item) => navigate('edit', item)}
              onDelete={(item) => setDeleteConfirmItem(item)}
            />
          ))}
        </div>
      )}

      {/* Item Detail Modal */}
      <ItemDetailModal
        item={detailItem}
        isOpen={!!detailItem}
        onClose={() => setDetailItem(null)}
        onEdit={(item) => navigate('edit', item)}
        onDelete={(item) => setDeleteConfirmItem(item)}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={!!deleteConfirmItem}
        item={deleteConfirmItem}
        title="Delete Clothing Piece"
        message="Are you sure you want to delete this piece from your digital wardrobe? This action will permanently remove it from storage."
        confirmLabel="Yes, Delete Piece"
        cancelLabel="Keep Piece"
        onConfirm={() => {
          if (deleteConfirmItem) {
            deleteItem(deleteConfirmItem.id);
          }
        }}
        onCancel={() => setDeleteConfirmItem(null)}
      />
    </div>
  );
}
