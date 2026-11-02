import React, { useEffect, useState } from 'react';
import {
  X,
  Edit3,
  Trash2,
  Calendar,
  Sparkles,
  Tag,
  Palette,
  Compass,
  Layers,
} from 'lucide-react';
import { generateClothingIllustration } from '../../services/imageUtils';

export default function ItemDetailModal({
  item,
  isOpen,
  onClose,
  onEdit,
  onDelete,
}) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !item) return null;

  const displayImage =
    !imageError && item.image
      ? item.image
      : generateClothingIllustration(item.category, item.colorHex || '#FAF8F5');

  const formattedDate = item.createdAt
    ? new Date(item.createdAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : 'Recently';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#403A34]/50 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
    >
      <div
        className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-[#E9DED2] overflow-hidden relative flex flex-col md:flex-row max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 hover:bg-white text-[#403A34] shadow-md transition-all cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Large Image Section */}
        <div className="w-full md:w-1/2 bg-[#FAF8F5] relative flex items-center justify-center p-6 min-h-[260px] md:min-h-full">
          <img
            src={displayImage}
            alt={item.name}
            onError={() => setImageError(true)}
            className="w-full h-full max-h-[380px] object-contain rounded-2xl drop-shadow-md"
          />
        </div>

        {/* Details Section */}
        <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
          <div>
            {/* Category and Season Tags */}
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#E9DED2] text-[#403A34] uppercase tracking-wider">
                {item.category}
              </span>
              {item.season && (
                <span className="text-[11px] text-[#82917E] font-medium uppercase tracking-wider">
                  • {item.season}
                </span>
              )}
            </div>

            <h2
              id="detail-modal-title"
              className="font-serif text-2xl md:text-3xl font-bold text-[#403A34] leading-tight mb-2"
            >
              {item.name}
            </h2>

            {item.brand && (
              <p className="text-xs uppercase tracking-widest text-[#8E8478] font-medium mb-4">
                {item.brand}
              </p>
            )}

            {/* Spec grid */}
            <div className="grid grid-cols-2 gap-3 my-4 p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2]/60">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#675F56] font-semibold flex items-center gap-1 mb-1">
                  <Palette className="w-3 h-3 text-[#82917E]" />
                  <span>Color</span>
                </p>
                <div className="flex items-center gap-2">
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                    style={{ backgroundColor: item.colorHex || '#FAF8F5' }}
                  />
                  <span className="text-xs font-medium text-[#403A34]">
                    {item.color}
                  </span>
                </div>
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#675F56] font-semibold flex items-center gap-1 mb-1">
                  <Sparkles className="w-3 h-3 text-[#82917E]" />
                  <span>Occasion</span>
                </p>
                <p className="text-xs font-medium text-[#403A34]">
                  {item.occasion || 'Everyday'}
                </p>
              </div>

              {item.material && (
                <div className="col-span-2 pt-2 border-t border-[#E9DED2]/50">
                  <p className="text-[10px] uppercase tracking-wider text-[#675F56] font-semibold mb-0.5">
                    Fabric & Material
                  </p>
                  <p className="text-xs text-[#403A34]">{item.material}</p>
                </div>
              )}
            </div>

            {/* Styling Notes */}
            {item.notes && (
              <div className="my-4">
                <p className="text-[11px] uppercase tracking-wider text-[#82917E] font-semibold mb-1">
                  Styling Notes
                </p>
                <p className="text-xs text-[#675F56] leading-relaxed italic bg-white p-3 rounded-xl border border-[#E9DED2]">
                  “{item.notes}”
                </p>
              </div>
            )}

            <div className="flex items-center gap-1 text-[11px] text-[#8E8478] mt-2">
              <Calendar className="w-3 h-3" />
              <span>Added on {formattedDate}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-6 mt-6 border-t border-[#E9DED2]/70">
            <button
              onClick={() => {
                onClose();
                onEdit(item);
              }}
              className="flex-1 py-2.5 px-4 rounded-full bg-[#403A34] text-white hover:bg-[#2A2521] text-xs font-medium shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Piece</span>
            </button>
            <button
              onClick={() => {
                onClose();
                onDelete(item);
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
  );
}
