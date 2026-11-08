import React, { useState } from 'react';
import {
  Sparkles,
  Layers,
  Shirt,
  Eye,
  Check,
  Maximize2,
  Palette,
  SlidersHorizontal,
} from 'lucide-react';

export default function OutfitVisualLook({
  pieces = {},
  outfit = null,
  initialMode = 'flatlay', // 'flatlay' | 'mannequin'
  interactive = true,
  onPieceClick = null,
  className = '',
  aspectRatio = 'aspect-4/5',
}) {
  const [viewMode, setViewMode] = useState(initialMode);
  const [hoveredPiece, setHoveredPiece] = useState(null);

  const {
    outerwear,
    top,
    dress,
    bottom,
    shoes,
    bag,
    accessory,
  } = pieces;

  const hasAnyPiece = !!(outerwear || top || dress || bottom || shoes || bag || accessory);

  return (
    <div
      className={`relative rounded-3xl overflow-hidden border border-[#E9DED2] bg-gradient-to-b from-[#FAF8F5] via-[#F6F1EA] to-[#EFE6DC] shadow-sm flex flex-col justify-between select-none ${className}`}
    >
      {/* Top Bar: View Mode Switcher & Lookbook Watermark */}
      <div className="relative z-20 flex items-center justify-between p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <span className="font-serif text-xs font-bold uppercase tracking-[0.18em] text-[#403A34]">
            Musewear Studio
          </span>
          <span className="text-[#82917E] text-xs">•</span>
          <span className="text-[10px] uppercase tracking-wider text-[#82917E] font-medium">
            Lookbook Preview
          </span>
        </div>

        {/* View Mode Toggle Pill */}
        <div className="flex items-center rounded-full bg-white/90 backdrop-blur-md border border-[#E9DED2] p-0.5 shadow-2xs">
          <button
            type="button"
            onClick={() => setViewMode('flatlay')}
            className={`px-3 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
              viewMode === 'flatlay'
                ? 'bg-[#403A34] text-white shadow-xs'
                : 'text-[#675F56] hover:text-[#403A34]'
            }`}
          >
            Editorial Flat-Lay
          </button>
          <button
            type="button"
            onClick={() => setViewMode('mannequin')}
            className={`px-3 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
              viewMode === 'mannequin'
                ? 'bg-[#403A34] text-white shadow-xs'
                : 'text-[#675F56] hover:text-[#403A34]'
            }`}
          >
            Atelier Silhouette
          </button>
        </div>
      </div>

      {/* Main Visual Look Composition Canvas */}
      <div className={`relative w-full ${aspectRatio} flex items-center justify-center p-4 sm:p-8 overflow-hidden`}>
        {/* Subtle Editorial Background Elements */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          {/* Studio circle glow */}
          <div className="w-[85%] h-[85%] rounded-full bg-white/50 blur-2xl" />
          {/* Arch framing line */}
          <div className="w-[82%] h-[92%] rounded-t-full border border-[#E9DED2]/40 opacity-70" />
        </div>

        {!hasAnyPiece ? (
          <div className="relative z-10 text-center p-6 max-w-xs mx-auto">
            <div className="w-16 h-16 rounded-full bg-white border border-[#E9DED2] flex items-center justify-center text-[#82917E] mx-auto mb-3 shadow-xs">
              <Sparkles className="w-8 h-8 opacity-60" />
            </div>
            <p className="font-serif text-lg font-bold text-[#403A34]">
              Styling Canvas Empty
            </p>
            <p className="text-xs text-[#675F56] mt-1 leading-relaxed">
              Select a top, bottom or dress, shoes, and accessories from your closet to assemble your look.
            </p>
          </div>
        ) : viewMode === 'flatlay' ? (
          /* ==========================================================
             MODE 1: EDITORIAL FLAT-LAY COMPOSITION
             ========================================================== */
          <div className="relative z-10 w-full h-full max-w-lg mx-auto flex flex-col justify-between items-center">
            {/* Top Accessory Row (Hat / Scarf / Jewelry) */}
            <div className="w-full flex items-center justify-between px-4 h-[22%]">
              {/* Left Top: Accessory (Scarf or Jewelry or Hat) */}
              <div className="w-24 sm:w-28 h-full flex items-center justify-center">
                {accessory ? (
                  <FlatLayItem
                    item={accessory}
                    label="Accessory"
                    isHovered={hoveredPiece?.id === accessory.id}
                    onMouseEnter={() => setHoveredPiece(accessory)}
                    onMouseLeave={() => setHoveredPiece(null)}
                    onClick={() => onPieceClick && onPieceClick(accessory)}
                    className="rotate-[-6deg] hover:rotate-0 hover:scale-105"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-2xl border border-dashed border-[#E9DED2]/60 flex items-center justify-center text-[10px] text-[#8E8478]/60">
                    Jewelry
                  </div>
                )}
              </div>

              {/* Right Top: Bag / Tote */}
              <div className="w-24 sm:w-28 h-full flex items-center justify-center">
                {bag ? (
                  <FlatLayItem
                    item={bag}
                    label="Handbag"
                    isHovered={hoveredPiece?.id === bag.id}
                    onMouseEnter={() => setHoveredPiece(bag)}
                    onMouseLeave={() => setHoveredPiece(null)}
                    onClick={() => onPieceClick && onPieceClick(bag)}
                    className="rotate-[8deg] hover:rotate-0 hover:scale-105"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-2xl border border-dashed border-[#E9DED2]/60 flex items-center justify-center text-[10px] text-[#8E8478]/60">
                    Bag
                  </div>
                )}
              </div>
            </div>

            {/* Center Garments: Outerwear + Top OR Dress + Bottom */}
            <div className="relative w-full h-[54%] flex items-center justify-center">
              {/* Outerwear Framing Behind or Layered */}
              {outerwear && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-90 scale-105">
                  <div className="pointer-events-auto w-40 sm:w-48 h-full">
                    <FlatLayItem
                      item={outerwear}
                      label="Outerwear"
                      isHovered={hoveredPiece?.id === outerwear.id}
                      onMouseEnter={() => setHoveredPiece(outerwear)}
                      onMouseLeave={() => setHoveredPiece(null)}
                      onClick={() => onPieceClick && onPieceClick(outerwear)}
                      className="shadow-md"
                    />
                  </div>
                </div>
              )}

              {/* Central Main Body: Top + Bottom OR Dress */}
              {dress ? (
                <div className="relative z-10 w-44 sm:w-52 h-full flex items-center justify-center">
                  <FlatLayItem
                    item={dress}
                    label="Dress"
                    isHovered={hoveredPiece?.id === dress.id}
                    onMouseEnter={() => setHoveredPiece(dress)}
                    onMouseLeave={() => setHoveredPiece(null)}
                    onClick={() => onPieceClick && onPieceClick(dress)}
                    className="shadow-lg hover:scale-105"
                  />
                </div>
              ) : (
                <div className="relative z-10 w-40 sm:w-48 h-full flex flex-col items-center justify-center gap-1">
                  {/* Top */}
                  <div className="w-full h-1/2 flex items-center justify-center">
                    {top ? (
                      <FlatLayItem
                        item={top}
                        label="Top"
                        isHovered={hoveredPiece?.id === top.id}
                        onMouseEnter={() => setHoveredPiece(top)}
                        onMouseLeave={() => setHoveredPiece(null)}
                        onClick={() => onPieceClick && onPieceClick(top)}
                        className="shadow-sm hover:scale-105"
                      />
                    ) : (
                      <div className="w-32 h-20 rounded-2xl border border-dashed border-[#E9DED2] flex items-center justify-center text-[11px] text-[#8E8478]">
                        Top
                      </div>
                    )}
                  </div>

                  {/* Bottom */}
                  <div className="w-full h-1/2 flex items-center justify-center -mt-2">
                    {bottom ? (
                      <FlatLayItem
                        item={bottom}
                        label="Bottom"
                        isHovered={hoveredPiece?.id === bottom.id}
                        onMouseEnter={() => setHoveredPiece(bottom)}
                        onMouseLeave={() => setHoveredPiece(null)}
                        onClick={() => onPieceClick && onPieceClick(bottom)}
                        className="shadow-sm hover:scale-105"
                      />
                    ) : (
                      <div className="w-32 h-20 rounded-2xl border border-dashed border-[#E9DED2] flex items-center justify-center text-[11px] text-[#8E8478]">
                        Bottom
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Row: Footwear (Shoes / Boots / Loafers / Heels) */}
            <div className="w-full h-[22%] flex items-center justify-center px-4">
              <div className="w-32 sm:w-36 h-full flex items-center justify-center">
                {shoes ? (
                  <FlatLayItem
                    item={shoes}
                    label="Footwear"
                    isHovered={hoveredPiece?.id === shoes.id}
                    onMouseEnter={() => setHoveredPiece(shoes)}
                    onMouseLeave={() => setHoveredPiece(null)}
                    onClick={() => onPieceClick && onPieceClick(shoes)}
                    className="rotate-[-4deg] hover:rotate-0 hover:scale-105 shadow-md"
                  />
                ) : (
                  <div className="w-24 h-16 rounded-2xl border border-dashed border-[#E9DED2] flex items-center justify-center text-[11px] text-[#8E8478]">
                    Shoes
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* ==========================================================
             MODE 2: ATELIER SILHOUETTE / MANNEQUIN DRESS-FORM
             ========================================================== */
          <div className="relative z-10 w-full h-full max-w-md mx-auto flex items-center justify-center">
            {/* Elegant Couture Dress-Form Stand SVG in Background */}
            <div className="absolute inset-y-0 w-44 flex flex-col items-center pointer-events-none opacity-40">
              {/* Neck & finial */}
              <div className="w-4 h-8 bg-[#403A34] rounded-t-full mt-4" />
              {/* Torso outline */}
              <div className="w-32 h-44 rounded-t-3xl rounded-b-2xl border-2 border-[#403A34] bg-[#E9DED2]/30 mt-1" />
              {/* Wooden pole */}
              <div className="w-2 flex-1 bg-[#403A34] my-1" />
              {/* Tripod base */}
              <div className="w-28 h-3 bg-[#403A34] rounded-full mb-3" />
            </div>

            {/* Layered Anatomic Items on Silhouette */}
            <div className="relative w-full h-full flex flex-col justify-between items-center py-2">
              {/* Top Layer: Hat or Jewelry / Scarf */}
              <div className="h-[18%] flex items-center justify-center gap-4">
                {accessory && (
                  <div className="w-24 h-full flex items-center justify-center">
                    <FlatLayItem
                      item={accessory}
                      label="Neck / Headpiece"
                      isHovered={hoveredPiece?.id === accessory.id}
                      onMouseEnter={() => setHoveredPiece(accessory)}
                      onMouseLeave={() => setHoveredPiece(null)}
                      onClick={() => onPieceClick && onPieceClick(accessory)}
                    />
                  </div>
                )}
              </div>

              {/* Torso & Shoulders: Outerwear + Top OR Dress */}
              <div className="relative h-[48%] w-full flex items-center justify-center">
                {outerwear && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none scale-110 opacity-80">
                    <div className="pointer-events-auto w-40 sm:w-48 h-full">
                      <FlatLayItem
                        item={outerwear}
                        label="Outerwear Coat"
                        isHovered={hoveredPiece?.id === outerwear.id}
                        onMouseEnter={() => setHoveredPiece(outerwear)}
                        onMouseLeave={() => setHoveredPiece(null)}
                        onClick={() => onPieceClick && onPieceClick(outerwear)}
                      />
                    </div>
                  </div>
                )}

                {dress ? (
                  <div className="relative z-10 w-40 sm:w-48 h-full flex items-center justify-center">
                    <FlatLayItem
                      item={dress}
                      label="Silk Dress"
                      isHovered={hoveredPiece?.id === dress.id}
                      onMouseEnter={() => setHoveredPiece(dress)}
                      onMouseLeave={() => setHoveredPiece(null)}
                      onClick={() => onPieceClick && onPieceClick(dress)}
                    />
                  </div>
                ) : (
                  <div className="relative z-10 w-36 sm:w-44 h-full flex flex-col items-center justify-center">
                    {top && (
                      <div className="w-full h-1/2 flex items-center justify-center">
                        <FlatLayItem
                          item={top}
                          label="Top / Blouse"
                          isHovered={hoveredPiece?.id === top.id}
                          onMouseEnter={() => setHoveredPiece(top)}
                          onMouseLeave={() => setHoveredPiece(null)}
                          onClick={() => onPieceClick && onPieceClick(top)}
                        />
                      </div>
                    )}
                    {bottom && (
                      <div className="w-full h-1/2 flex items-center justify-center -mt-3">
                        <FlatLayItem
                          item={bottom}
                          label="Bottom Trousers / Skirt"
                          isHovered={hoveredPiece?.id === bottom.id}
                          onMouseEnter={() => setHoveredPiece(bottom)}
                          onMouseLeave={() => setHoveredPiece(null)}
                          onClick={() => onPieceClick && onPieceClick(bottom)}
                        />
                      </div>
                    )}
                  </div>
                )}

                {/* Handbag hung at side */}
                {bag && (
                  <div className="absolute right-2 sm:right-6 bottom-4 w-20 sm:w-24 h-24 z-20">
                    <FlatLayItem
                      item={bag}
                      label="Handbag"
                      isHovered={hoveredPiece?.id === bag.id}
                      onMouseEnter={() => setHoveredPiece(bag)}
                      onMouseLeave={() => setHoveredPiece(null)}
                      onClick={() => onPieceClick && onPieceClick(bag)}
                      className="rotate-[12deg] shadow-md"
                    />
                  </div>
                )}
              </div>

              {/* Footwear on Pedestal */}
              <div className="h-[22%] flex items-center justify-center">
                {shoes && (
                  <div className="w-28 sm:w-32 h-full flex items-center justify-center">
                    <FlatLayItem
                      item={shoes}
                      label="Footwear"
                      isHovered={hoveredPiece?.id === shoes.id}
                      onMouseEnter={() => setHoveredPiece(shoes)}
                      onMouseLeave={() => setHoveredPiece(null)}
                      onClick={() => onPieceClick && onPieceClick(shoes)}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Floating Info Banner when piece is hovered */}
      <div className="relative z-20 p-4 border-t border-[#E9DED2]/80 bg-white/80 backdrop-blur-md flex items-center justify-between min-h-[58px]">
        {hoveredPiece ? (
          <div className="flex items-center gap-3 animate-fade-in">
            <span
              className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
              style={{ backgroundColor: hoveredPiece.colorHex || '#FAF8F5' }}
            />
            <div>
              <p className="font-serif text-xs sm:text-sm font-semibold text-[#403A34] leading-tight">
                {hoveredPiece.name}
              </p>
              <p className="text-[10px] text-[#675F56]">
                {hoveredPiece.category} {hoveredPiece.brand ? `• ${hoveredPiece.brand}` : ''} ({hoveredPiece.color})
              </p>
            </div>
          </div>
        ) : outfit ? (
          <div className="flex items-center justify-between w-full">
            <div>
              <span className="font-serif text-sm font-bold text-[#403A34]">
                {outfit.name}
              </span>
              <p className="text-[10px] text-[#82917E] uppercase tracking-wider font-medium">
                {outfit.occasion || 'Everyday'} • {outfit.season || 'All Seasons'}
              </p>
            </div>

            <span className="text-[11px] text-[#675F56] italic hidden sm:inline-block">
              Hover over pieces to inspect details
            </span>
          </div>
        ) : (
          <p className="text-xs text-[#675F56] italic">
            Hover over any styled piece to inspect garment details
          </p>
        )}
      </div>
    </div>
  );
}

// Subcomponent for each positioned garment in the look
function FlatLayItem({
  item,
  label,
  isHovered,
  onMouseEnter,
  onMouseLeave,
  onClick,
  className = '',
}) {
  if (!item) return null;

  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
      className={`relative w-full h-full flex items-center justify-center p-1 rounded-2xl transition-all duration-300 cursor-pointer group ${
        isHovered
          ? 'scale-110 z-30 drop-shadow-xl ring-2 ring-[#82917E]'
          : 'hover:drop-shadow-md'
      } ${className}`}
    >
      {item.image ? (
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-contain filter drop-shadow-xs"
        />
      ) : (
        <div className="w-full h-full rounded-xl bg-white border border-[#E9DED2] flex flex-col items-center justify-center p-1 text-center">
          <span
            className="w-3 h-3 rounded-full border border-black/15 mb-1"
            style={{ backgroundColor: item.colorHex || '#FAF8F5' }}
          />
          <span className="text-[9px] text-[#403A34] font-medium truncate w-full px-1">
            {item.name}
          </span>
        </div>
      )}

      {/* Hover category pill tooltip */}
      <div className="absolute -bottom-2 bg-[#403A34] text-white text-[9px] font-medium px-2 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-sm">
        {item.name}
      </div>
    </div>
  );
}
