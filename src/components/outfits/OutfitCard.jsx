import React from 'react';
import {
  Heart,
  Eye,
  Edit3,
  Trash2,
  Calendar,
  Sparkles,
  Layers,
} from 'lucide-react';
import { useWardrobe } from '../../context/WardrobeContext';

export default function OutfitCard({
  outfit,
  onView,
  onEdit,
  onDelete,
  onSchedule,
}) {
  const { resolveOutfitPieces, toggleFavoriteOutfit } = useWardrobe();
  const pieces = resolveOutfitPieces(outfit);

  // Collect all active pieces in display order
  const activePieces = [
    pieces.outerwear,
    pieces.top,
    pieces.dress,
    pieces.bottom,
    pieces.shoes,
    pieces.bag,
    pieces.accessory,
  ].filter(Boolean);

  return (
    <div className="editorial-card group relative bg-white rounded-3xl border border-[#E9DED2] overflow-hidden flex flex-col justify-between p-4 transition-all duration-300">
      {/* Top Bar: Occasion & Favorite */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#FAF8F5] text-[#82917E] border border-[#E9DED2] uppercase tracking-wider">
          {outfit.occasion || 'Everyday'}
        </span>

        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavoriteOutfit(outfit.id);
          }}
          aria-label={outfit.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          className="p-1.5 rounded-full hover:bg-[#FAF8F5] text-[#403A34] transition-colors cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition-transform hover:scale-110 ${
              outfit.isFavorite
                ? 'fill-rose-500 text-rose-500'
                : 'text-[#675F56] hover:text-rose-500'
            }`}
          />
        </button>
      </div>

      {/* Visual Collage Preview of Outfit Pieces */}
      <div
        onClick={() => onView(outfit)}
        className="relative aspect-4/3 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2]/70 overflow-hidden cursor-pointer p-2 flex items-center justify-center"
      >
        {activePieces.length === 0 ? (
          <div className="text-center p-4">
            <Sparkles className="w-6 h-6 text-[#82917E] mx-auto mb-1 opacity-50" />
            <p className="text-xs text-[#675F56]">No pieces assigned</p>
          </div>
        ) : activePieces.length === 1 ? (
          <div className="w-full h-full flex items-center justify-center p-2 rounded-xl bg-white/80 border border-[#E9DED2]/50">
            <img
              src={activePieces[0].image}
              alt={activePieces[0].name}
              className="max-h-full max-w-full object-contain filter drop-shadow-xs"
            />
          </div>
        ) : activePieces.length === 2 ? (
          <div className="grid grid-cols-2 gap-1.5 w-full h-full">
            {activePieces.map((p) => (
              <div
                key={p.id}
                className="relative rounded-xl overflow-hidden bg-white/90 border border-[#E9DED2]/50 p-2 flex items-center justify-center shadow-2xs"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-contain filter drop-shadow-xs"
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-12 gap-1.5 w-full h-full">
            {/* Hero piece: Outerwear > Dress > Top */}
            {(() => {
              const hero = pieces.outerwear || pieces.dress || pieces.top || activePieces[0];
              const companions = activePieces.filter((p) => p.id !== hero.id);
              return (
                <>
                  <div className="col-span-7 rounded-xl overflow-hidden bg-white/90 border border-[#E9DED2]/60 p-2 flex items-center justify-center relative shadow-2xs">
                    <img
                      src={hero.image}
                      alt={hero.name}
                      className="w-full h-full object-contain filter drop-shadow-xs transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute bottom-1.5 left-1.5 text-[9px] font-semibold text-[#82917E] bg-[#FAF8F5]/90 px-1.5 py-0.5 rounded-md border border-[#E9DED2]/60 backdrop-blur-xs">
                      {hero.category}
                    </span>
                  </div>

                  <div className="col-span-5 flex flex-col gap-1.5">
                    {companions.slice(0, 2).map((p, idx) => (
                      <div
                        key={p.id || idx}
                        className="flex-1 rounded-xl overflow-hidden bg-white/90 border border-[#E9DED2]/60 p-1.5 flex items-center justify-center relative shadow-2xs"
                      >
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-full h-full object-contain filter drop-shadow-2xs"
                        />
                        {idx === 1 && companions.length > 2 && (
                          <div className="absolute inset-0 bg-[#403A34]/70 backdrop-blur-2xs flex items-center justify-center text-white text-[11px] font-semibold">
                            +{companions.length - 1}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </>
              );
            })()}
          </div>
        )}

        {/* Hover Action Overlay */}
        <div className="absolute inset-0 bg-[#403A34]/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onView(outfit);
            }}
            className="px-3 py-1.5 rounded-full bg-white text-[#403A34] text-xs font-medium shadow-md flex items-center gap-1 hover:bg-[#FAF8F5] transition-all cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-[#82917E]" />
            <span>View</span>
          </button>
        </div>
      </div>

      {/* Outfit Title & Info */}
      <div className="pt-3.5 px-1">
        <h3
          onClick={() => onView(outfit)}
          className="font-serif text-lg font-semibold text-[#403A34] leading-snug cursor-pointer group-hover:text-[#82917E] transition-colors truncate"
          title={outfit.name}
        >
          {outfit.name}
        </h3>

        <div className="flex items-center justify-between text-xs text-[#675F56] mt-1">
          <span className="flex items-center gap-1">
            <Layers className="w-3 h-3 text-[#82917E]" />
            <span>{activePieces.length} {activePieces.length === 1 ? 'piece' : 'pieces'}</span>
          </span>
          {outfit.season && (
            <span className="text-[10px] uppercase tracking-wider text-[#82917E] font-medium">
              {outfit.season}
            </span>
          )}
        </div>

        {outfit.notes && (
          <p className="text-xs text-[#8E8478] italic mt-1.5 line-clamp-1">
            “{outfit.notes}”
          </p>
        )}

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-3 mt-3 border-t border-[#E9DED2]/60">
          {onSchedule && (
            <button
              onClick={() => onSchedule(outfit)}
              className="text-xs font-medium text-[#82917E] hover:text-[#403A34] transition-colors flex items-center gap-1 cursor-pointer"
              title="Schedule on Calendar"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Schedule</span>
            </button>
          )}

          <div className="flex items-center gap-1 ml-auto">
            <button
              onClick={() => onEdit(outfit)}
              aria-label={`Edit ${outfit.name}`}
              className="p-1.5 rounded-lg text-[#675F56] hover:text-[#403A34] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
              title="Edit Outfit"
            >
              <Edit3 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onDelete(outfit)}
              aria-label={`Delete ${outfit.name}`}
              className="p-1.5 rounded-lg text-[#675F56] hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
              title="Delete Outfit"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
