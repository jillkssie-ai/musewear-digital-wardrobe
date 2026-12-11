import React, { useEffect, useState } from 'react';
import {
  X,
  Heart,
  Edit3,
  Trash2,
  Calendar,
  Sparkles,
  Layers,
  Tag,
  ArrowRight,
  Share2,
} from 'lucide-react';
import { useWardrobe } from '../../context/WardrobeContext';
import OutfitVisualLook from './OutfitVisualLook';

export default function OutfitDetailModal({
  outfit,
  isOpen,
  onClose,
  onEdit,
  onDelete,
  onSchedule,
}) {
  const { resolveOutfitPieces, toggleFavoriteOutfit, setDetailItem } = useWardrobe();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !outfit) return null;

  const pieces = resolveOutfitPieces(outfit);

  const slotEntries = [
    { label: 'Outerwear', piece: pieces.outerwear },
    { label: 'Top', piece: pieces.top },
    { label: 'Dress', piece: pieces.dress },
    { label: 'Bottom', piece: pieces.bottom },
    { label: 'Shoes', piece: pieces.shoes },
    { label: 'Handbag', piece: pieces.bag },
    { label: 'Accessory', piece: pieces.accessory },
  ].filter((entry) => entry.piece);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#403A34]/55 backdrop-blur-md animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="outfit-modal-title"
    >
      <div
        className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl border border-[#E9DED2] overflow-hidden relative flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E9DED2] bg-[#FAF8F5]/90 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <span className="font-serif text-sm font-bold text-[#403A34]">
              Musewear
            </span>
            <span className="text-[#82917E]">•</span>
            <span className="px-3 py-0.5 rounded-full text-[11px] font-semibold bg-[#E9DED2] text-[#403A34] uppercase tracking-wider">
              {outfit.occasion || 'Everyday Look'}
            </span>
            {outfit.season && (
              <span className="text-xs text-[#82917E] font-medium uppercase tracking-wider hidden sm:inline-block">
                • {outfit.season}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => toggleFavoriteOutfit(outfit.id)}
              className="p-2 rounded-full hover:bg-white text-[#403A34] transition-colors cursor-pointer"
              title={outfit.isFavorite ? 'Unfavorite' : 'Favorite'}
            >
              <Heart
                className={`w-5 h-5 transition-transform hover:scale-110 ${
                  outfit.isFavorite
                    ? 'fill-rose-500 text-rose-500'
                    : 'text-[#675F56] hover:text-rose-500'
                }`}
              />
            </button>

            <button
              onClick={onClose}
              aria-label="Close dialog"
              className="p-2 rounded-full hover:bg-white text-[#403A34] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Main Content: Left Visual Hero & Right Component Breakdown */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* LEFT: Complete Visual Outfit Look Hero (7 cols) */}
          <div className="lg:col-span-7 p-6 sm:p-8 bg-[#FAF8F5]/60 border-b lg:border-b-0 lg:border-r border-[#E9DED2] flex flex-col justify-center">
            <div className="max-w-md mx-auto w-full">
              <OutfitVisualLook
                pieces={pieces}
                outfit={outfit}
                initialMode="mannequin"
                aspectRatio="aspect-[4/5]"
                onPieceClick={(piece) => {
                  if (!piece.isMissing) {
                    onClose();
                    setDetailItem(piece);
                  }
                }}
              />
            </div>
          </div>

          {/* RIGHT: Outfit Details & Wardrobe Components (5 cols) */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs text-[#82917E] uppercase tracking-wider font-semibold mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Curated Lookbook</span>
                </div>
                <h2
                  id="outfit-modal-title"
                  className="font-serif text-2xl sm:text-3xl font-bold text-[#403A34] leading-tight"
                >
                  {outfit.name}
                </h2>

                <div className="flex items-center gap-3 mt-2 text-xs text-[#675F56]">
                  <span className="flex items-center gap-1 font-medium text-[#403A34]">
                    <Layers className="w-3.5 h-3.5 text-[#82917E]" />
                    <span>{slotEntries.length} Pieces Composed</span>
                  </span>
                  <span>•</span>
                  <span>{outfit.occasion || 'Everyday'}</span>
                </div>

                {outfit.notes && (
                  <div className="mt-3.5 p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2]/80">
                    <p className="text-xs uppercase tracking-wider text-[#82917E] font-semibold mb-1">
                      Styling Notes
                    </p>
                    <p className="text-xs text-[#675F56] italic leading-relaxed">
                      “{outfit.notes}”
                    </p>
                  </div>
                )}
              </div>

              {/* Component Pieces List */}
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-wider text-[#403A34] font-semibold flex items-center justify-between">
                  <span>Garments in this Look</span>
                  <span className="text-[11px] text-[#82917E] font-normal">Click to inspect</span>
                </p>

                <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
                  {slotEntries.map(({ label, piece }) => (
                    <div
                      key={label}
                      onClick={() => {
                        if (!piece.isMissing) {
                          onClose();
                          setDetailItem(piece);
                        }
                      }}
                      className={`flex items-center justify-between p-2.5 rounded-2xl border transition-all ${
                        piece.isMissing
                          ? 'bg-stone-50 border-stone-200 opacity-60'
                          : 'bg-[#FAF8F5] border-[#E9DED2]/80 hover:border-[#82917E] hover:bg-white cursor-pointer shadow-2xs'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <div className="w-11 h-11 rounded-xl overflow-hidden bg-white border border-[#E9DED2]/60 shrink-0 flex items-center justify-center">
                          {piece.image ? (
                            <img
                              src={piece.image}
                              alt={piece.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span
                              className="w-3.5 h-3.5 rounded-full border border-black/10"
                              style={{ backgroundColor: piece.colorHex || '#FAF8F5' }}
                            />
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <span className="text-[9px] uppercase tracking-wider text-[#82917E] font-semibold block">
                            {label}
                          </span>
                          <p className="font-serif text-xs font-semibold text-[#403A34] truncate">
                            {piece.name}
                          </p>
                          <p className="text-[10px] text-[#675F56] truncate">
                            {piece.color} {piece.brand ? `• ${piece.brand}` : ''}
                          </p>
                        </div>
                      </div>

                      {!piece.isMissing && (
                        <ArrowRight className="w-3.5 h-3.5 text-[#8E8478] ml-2 shrink-0 opacity-0 group-hover:opacity-100" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-[#E9DED2] space-y-2.5">
              {onSchedule && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onSchedule(outfit);
                  }}
                  className="w-full py-3 px-4 rounded-full bg-[#403A34] text-white hover:bg-[#2A2521] text-xs font-semibold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-[#FAF8F5]" />
                  <span>Schedule on Calendar</span>
                </button>
              )}

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onEdit(outfit);
                  }}
                  className="flex-1 py-2.5 px-3 rounded-full bg-[#FAF8F5] hover:bg-[#E9DED2] text-[#403A34] border border-[#E9DED2] text-xs font-medium transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit in Studio</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onDelete(outfit);
                  }}
                  className="py-2.5 px-4 rounded-full border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
