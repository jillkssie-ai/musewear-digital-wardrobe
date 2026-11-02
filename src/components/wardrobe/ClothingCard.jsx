import React, { useState } from 'react';
import { Eye, Edit3, Trash2, Sparkles, ImageOff } from 'lucide-react';
import { generateClothingIllustration } from '../../services/imageUtils';

export default function ClothingCard({
  item,
  viewMode = 'grid',
  onView,
  onEdit,
  onDelete,
}) {
  const [imageError, setImageError] = useState(false);

  // Fallback image generator if URL is broken or missing
  const displayImage =
    !imageError && item.image
      ? item.image
      : generateClothingIllustration(item.category, item.colorHex || '#FAF8F5');

  if (viewMode === 'compact') {
    return (
      <div className="flex items-center justify-between p-3.5 bg-white rounded-2xl border border-[#E9DED2] hover:border-[#82917E] transition-all group">
        <div
          onClick={() => onView(item)}
          className="flex items-center gap-3.5 min-w-0 cursor-pointer flex-1"
        >
          <div className="w-14 h-14 rounded-xl overflow-hidden bg-[#FAF8F5] border border-[#E9DED2]/60 shrink-0">
            <img
              src={displayImage}
              alt={item.name}
              onError={() => setImageError(true)}
              className="w-full h-full object-cover transition-transform group-hover:scale-105"
            />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold text-[#82917E] uppercase tracking-wider">
                {item.category}
              </span>
              {item.brand && (
                <span className="text-[11px] text-[#8E8478]">
                  • {item.brand}
                </span>
              )}
            </div>
            <h3 className="font-serif text-base font-semibold text-[#403A34] truncate group-hover:text-[#82917E] transition-colors">
              {item.name}
            </h3>
            <div className="flex items-center gap-3 mt-0.5 text-xs text-[#675F56]">
              <div className="flex items-center gap-1.5">
                <span
                  className="w-2.5 h-2.5 rounded-full border border-black/10 shrink-0"
                  style={{ backgroundColor: item.colorHex || '#FAF8F5' }}
                />
                <span className="truncate">{item.color}</span>
              </div>
              {item.occasion && (
                <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-[#FAF8F5] text-[#403A34] border border-[#E9DED2] text-[10px] font-medium">
                  {item.occasion}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-1.5 ml-3">
          <button
            onClick={() => onView(item)}
            aria-label={`View details for ${item.name}`}
            className="p-2 rounded-xl text-[#675F56] hover:text-[#403A34] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
            title="View Details"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => onEdit(item)}
            aria-label={`Edit ${item.name}`}
            className="p-2 rounded-xl text-[#675F56] hover:text-[#82917E] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
            title="Edit Clothing"
          >
            <Edit3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(item)}
            aria-label={`Delete ${item.name}`}
            className="p-2 rounded-xl text-[#675F56] hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
            title="Delete Item"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  // Grid Card View (Default)
  return (
    <div className="editorial-card group relative bg-white rounded-3xl border border-[#E9DED2] overflow-hidden flex flex-col justify-between p-3.5 transition-all duration-300">
      {/* Image container */}
      <div
        onClick={() => onView(item)}
        className="relative aspect-3/4 rounded-2xl overflow-hidden bg-[#FAF8F5] cursor-pointer"
      >
        <img
          src={displayImage}
          alt={item.name}
          onError={() => setImageError(true)}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Badges Overlay */}
        <div className="absolute top-3 inset-x-3 flex items-center justify-between pointer-events-none">
          <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/95 backdrop-blur-xs text-[#403A34] shadow-xs border border-[#E9DED2]/50">
            {item.category}
          </span>
          {item.occasion && (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-medium bg-[#82917E]/90 text-white backdrop-blur-xs">
              {item.occasion}
            </span>
          )}
        </div>

        {/* Hover Quick Action Buttons */}
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onView(item);
            }}
            className="px-3 py-1.5 rounded-full bg-white/95 text-[#403A34] hover:bg-white text-xs font-medium shadow-md flex items-center gap-1.5 transition-transform hover:scale-105 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-[#82917E]" />
            <span>View</span>
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit(item);
            }}
            className="px-3 py-1.5 rounded-full bg-white/95 text-[#403A34] hover:bg-white text-xs font-medium shadow-md flex items-center gap-1.5 transition-transform hover:scale-105 cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5 text-[#82917E]" />
            <span>Edit</span>
          </button>
        </div>
      </div>

      {/* Item Information */}
      <div className="pt-3.5 px-1">
        <div className="flex items-center justify-between gap-2 mb-1">
          <div className="flex items-center gap-1.5 text-xs text-[#675F56] truncate">
            <span
              className="w-3 h-3 rounded-full border border-black/15 shrink-0"
              style={{ backgroundColor: item.colorHex || '#FAF8F5' }}
            />
            <span className="font-medium text-[#403A34] truncate">
              {item.color}
            </span>
          </div>

          {item.season && (
            <span className="text-[10px] uppercase tracking-wider text-[#82917E] font-medium shrink-0">
              {item.season}
            </span>
          )}
        </div>

        <h3
          onClick={() => onView(item)}
          className="font-serif text-lg font-semibold text-[#403A34] leading-snug cursor-pointer group-hover:text-[#82917E] transition-colors truncate"
          title={item.name}
        >
          {item.name}
        </h3>

        {item.brand && (
          <p className="text-xs text-[#8E8478] tracking-wide mt-0.5 truncate">
            {item.brand}
          </p>
        )}

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-3 mt-3 border-t border-[#E9DED2]/60">
          <button
            onClick={() => onView(item)}
            className="text-xs font-medium text-[#82917E] hover:text-[#403A34] transition-colors cursor-pointer"
          >
            Details
          </button>
          <div className="flex items-center gap-1">
            <button
              onClick={() => onEdit(item)}
              aria-label={`Edit ${item.name}`}
              className="p-1.5 rounded-lg text-[#675F56] hover:text-[#403A34] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
              title="Edit"
            >
              <Edit3 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onDelete(item)}
              aria-label={`Delete ${item.name}`}
              className="p-1.5 rounded-lg text-[#675F56] hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
              title="Delete"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
