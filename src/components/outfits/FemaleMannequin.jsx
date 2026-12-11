import React, { useState } from 'react';
import {
  Sparkles,
  Info,
  Maximize2,
  Eye,
  Check,
  Tag,
  AlertCircle,
  Sliders,
  User,
  Scissors,
  RotateCcw,
  X,
  SlidersHorizontal,
} from 'lucide-react';
import { useWardrobe } from '../../context/WardrobeContext';
import {
  computeMannequinGeometry,
  getAdaptiveGarmentPlacement,
  DEFAULT_MANNEQUIN_PROFILE,
  inferGarmentSubtype,
} from './mannequinGeometry';

/**
 * Personalized Female Virtual Mannequin Component
 * 
 * Front-facing, full-body, high-fashion croquis illustration with parametric geometry
 * that adapts to the user's body profile (height, shape, fit, and optional measurements).
 * Garments automatically scale and anchor to relevant body landmarks.
 */
export default function FemaleMannequin({
  pieces = {},
  profile = null,
  interactive = true,
  onPieceClick = null,
  showGuides = false,
  className = '',
}) {
  const {
    mannequinProfile: contextProfile,
    setShowOnboarding,
    fitAdjustments = {},
    updateFitAdjustment,
    resetFitAdjustment,
    navigate,
  } = useWardrobe();

  const activeProfile = profile || contextProfile || DEFAULT_MANNEQUIN_PROFILE;

  const [hoveredSlot, setHoveredSlot] = useState(null);
  const [mannequinTone, setMannequinTone] = useState('atelier'); // 'atelier' | 'couture' | 'minimal'
  // Outerwear mode: 'original' (full original jacket) vs 'open-lapel' (center lapel cutout revealing inner top)
  const [outerwearMode, setOuterwearMode] = useState('open-lapel');

  // Currently adjusting slot for manual micro-fit: 'top' | 'bottom' | 'outerwear' | 'shoes' | 'dress' | null
  const [adjustingSlot, setAdjustingSlot] = useState(null);

  const {
    outerwear,
    top,
    dress,
    bottom,
    shoes,
    bag,
    accessory,
  } = pieces;

  // 1. Compute dynamic mannequin geometry based on active profile
  const geometry = computeMannequinGeometry(activeProfile);

  // Tone color palettes for the mannequin fashion illustration
  const toneMap = {
    atelier: {
      fill: '#EDE4DA',
      stroke: '#9E9285',
      accent: '#82917E',
      stand: '#403A34',
    },
    couture: {
      fill: '#FAF8F5',
      stroke: '#403A34',
      accent: '#82917E',
      stand: '#403A34',
    },
    minimal: {
      fill: '#F4ECE4',
      stroke: '#C4B7AA',
      accent: '#82917E',
      stand: '#82917E',
    },
  };

  const tones = toneMap[mannequinTone];

  // Garment placement calculations based on current geometry and outerwear mode
  const topPlacement = top ? getAdaptiveGarmentPlacement(top, geometry, activeProfile) : null;
  const bottomPlacement = bottom ? getAdaptiveGarmentPlacement(bottom, geometry, activeProfile) : null;
  const dressPlacement = dress ? getAdaptiveGarmentPlacement(dress, geometry, activeProfile) : null;
  const outerwearPlacement = outerwear
    ? getAdaptiveGarmentPlacement(outerwear, geometry, activeProfile, { outerwearMode })
    : null;
  const shoesPlacement = shoes ? getAdaptiveGarmentPlacement(shoes, geometry, activeProfile) : null;
  const bagPlacement = bag ? getAdaptiveGarmentPlacement(bag, geometry, activeProfile) : null;
  const accessoryPlacement = accessory ? getAdaptiveGarmentPlacement(accessory, geometry, activeProfile) : null;

  // Notice when dress replaces separates
  const hasDressConflict = dress && (top || bottom);

  // Active adjusting item
  const activeAdjustItem = adjustingSlot ? pieces[adjustingSlot] : null;
  const activeAdjustValues = activeAdjustItem && fitAdjustments[activeAdjustItem.id]
    ? fitAdjustments[activeAdjustItem.id]
    : { scale: 1.0, offsetX: 0, offsetY: 0 };

  return (
    <div
      className={`relative w-full h-full flex flex-col items-center justify-between select-none overflow-hidden ${className}`}
    >
      {/* Top Banner: Profile Status & Outerwear Mode Switcher */}
      <div className="absolute top-2 left-3 right-3 z-40 flex items-center justify-between pointer-events-none">
        {hasDressConflict ? (
          <div className="px-3 py-1 rounded-full bg-[#FAF8F5]/95 border border-[#E9DED2] shadow-sm backdrop-blur-md text-[10px] text-[#675F56] flex items-center gap-1.5 animate-fade-in pointer-events-auto">
            <Info className="w-3.5 h-3.5 text-[#82917E] shrink-0" />
            <span>Dress takes precedence over separates on the mannequin.</span>
          </div>
        ) : (
          <div className="px-2.5 py-1 rounded-full bg-white/90 border border-[#E9DED2] shadow-2xs backdrop-blur-md text-[10px] text-[#403A34] flex items-center gap-1.5 pointer-events-auto">
            <span className="w-1.5 h-1.5 rounded-full bg-[#82917E]" />
            <span className="font-semibold uppercase tracking-wider text-[9px] text-[#82917E]">
              {activeProfile.isConfigured ? 'Personal Muse' : 'Standard Muse'}
            </span>
            <span className="text-[#8E8478]">•</span>
            <span>{activeProfile.height || 168} cm</span>
            {activeProfile.isConfigured && activeProfile.bodyShape && (
              <>
                <span className="text-[#8E8478]">•</span>
                <span className="capitalize">{activeProfile.bodyShape.replace('-', ' ')}</span>
              </>
            )}
          </div>
        )}

        {/* Outerwear View Mode Switcher: Original View vs Open Lapel View */}
        {outerwear && (
          <div className="flex items-center rounded-full bg-white/95 border border-[#E9DED2] p-0.5 shadow-xs pointer-events-auto">
            <button
              type="button"
              onClick={() => setOuterwearMode('open-lapel')}
              className={`px-2.5 py-1 rounded-full text-[10px] font-medium transition-all cursor-pointer ${
                outerwearMode === 'open-lapel'
                  ? 'bg-[#403A34] text-white shadow-2xs'
                  : 'text-[#675F56] hover:text-[#403A34]'
              }`}
              title="Open Lapel View: Reveals the inner top underneath the jacket"
            >
              Open Lapel
            </button>
            <button
              type="button"
              onClick={() => setOuterwearMode('original')}
              className={`px-2.5 py-1 rounded-full text-[10px] font-medium transition-all cursor-pointer ${
                outerwearMode === 'original'
                  ? 'bg-[#403A34] text-white shadow-2xs'
                  : 'text-[#675F56] hover:text-[#403A34]'
              }`}
              title="Original Outerwear View: Displays complete original jacket"
            >
              Original Jacket
            </button>
          </div>
        )}
      </div>

      {/* Main Mannequin Stage */}
      <div className="relative w-full h-full max-w-[420px] aspect-[400/880] mx-auto flex items-center justify-center">
        {/* Background Studio Glow & Pedestal Shadow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[70%] h-[75%] rounded-full bg-white/60 blur-2xl" />
          <div className="absolute bottom-6 w-52 h-6 bg-[#403A34]/10 rounded-full blur-md" />
        </div>

        {/* ===================================================================
            LAYER 0: Dynamic Parametric Female Fashion Mannequin SVG
            =================================================================== */}
        <svg
          viewBox="0 0 400 900"
          className="absolute inset-0 w-full h-full pointer-events-none transition-all duration-300 drop-shadow-sm"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="museShade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={tones.fill} stopOpacity="0.88" />
              <stop offset="50%" stopColor="#FAF8F5" stopOpacity="0.95" />
              <stop offset="100%" stopColor={tones.fill} stopOpacity="0.85" />
            </linearGradient>

            <linearGradient id="standGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={tones.stand} />
              <stop offset="50%" stopColor="#675F56" />
              <stop offset="100%" stopColor={tones.stand} />
            </linearGradient>
          </defs>

          {/* Atelier Stand / Cast-Iron Pole & Base */}
          <g opacity="0.82">
            <circle cx="200" cy="22" r="5" fill="url(#standGrad)" />
            <rect x="198" y="27" width="4" height="15" rx="1" fill="url(#standGrad)" />
            <rect x="198" y="650" width="4" height="200" rx="1.5" fill="url(#standGrad)" />
            <rect x="194" y="845" width="12" height="6" rx="2" fill="url(#standGrad)" />
            <ellipse cx="200" cy="855" rx="42" ry="7" fill="url(#standGrad)" />
            <ellipse cx="200" cy="855" rx="36" ry="4.5" fill="#FAF8F5" opacity="0.25" />
          </g>

          {/* Parametric Silhouette Body */}
          <g id="female-mannequin-parametric-body">
            {/* Sleek Head (Oval fashion illustration) */}
            <ellipse
              cx="200"
              cy={geometry.Y_head}
              rx="24"
              ry="32"
              fill="url(#museShade)"
              stroke={tones.stroke}
              strokeWidth="2"
            />

            {/* Neck Pillar */}
            <rect
              x="193"
              y={geometry.Y_neck - 16}
              width="14"
              height="22"
              rx="6"
              fill="url(#museShade)"
              stroke={tones.stroke}
              strokeWidth="1.8"
            />

            {/* Continuous Parametric Torso Contour */}
            <path
              d={geometry.torsoPath}
              fill="url(#museShade)"
              stroke={tones.stroke}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />

            {/* Natural, Straighter Fashion Arms */}
            <path
              d={geometry.leftArmPath}
              fill="url(#museShade)"
              stroke={tones.stroke}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d={geometry.rightArmPath}
              fill="url(#museShade)"
              stroke={tones.stroke}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />

            {/* Legs & Grounded Platform */}
            <path
              d={geometry.leftLegPath}
              fill="url(#museShade)"
              stroke={tones.stroke}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d={geometry.rightLegPath}
              fill="url(#museShade)"
              stroke={tones.stroke}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />

            {/* Haute Couture Landmark Pin Details */}
            <g opacity="0.6">
              <line
                x1={200 - geometry.bustHalfWidth}
                y1={geometry.Y_bust}
                x2={200 + geometry.bustHalfWidth}
                y2={geometry.Y_bust}
                stroke={tones.stroke}
                strokeWidth="1"
                strokeDasharray="2 3"
              />
              <line
                x1={200 - geometry.waistHalfWidth}
                y1={geometry.Y_waist}
                x2={200 + geometry.waistHalfWidth}
                y2={geometry.Y_waist}
                stroke={tones.stroke}
                strokeWidth="1"
                strokeDasharray="2 3"
              />
            </g>
          </g>
        </svg>

        {/* ===================================================================
            DYNAMIC GARMENT LAYERS (Strict Architectural Layer Order)
            1. Inner Top
            2. Bottom Garment (Waistband overlaps top)
            3. Dress (replaces separates)
            4. Outerwear (with Open Lapel aperture option)
            5. Footwear
            6. Handbag
            7. Accessories
            =================================================================== */}

        {/* 1. INNER TOP (Upper Torso, underneath bottom waistband & outerwear) */}
        {!dress && top && topPlacement && (
          <MannequinSlot
            item={top}
            slotKey="top"
            placement={topPlacement}
            adjustment={fitAdjustments[top.id]}
            isHovered={hoveredSlot === 'top'}
            onMouseEnter={() => setHoveredSlot('top')}
            onMouseLeave={() => setHoveredSlot(null)}
            onClick={() => onPieceClick && onPieceClick('top', top)}
            onAdjustFit={() => setAdjustingSlot(adjustingSlot === 'top' ? null : 'top')}
            interactive={interactive}
          />
        )}

        {/* 2. BOTTOMS (Waist & Legs, overlapping inner top waistband) */}
        {!dress && bottom && bottomPlacement && (
          <MannequinSlot
            item={bottom}
            slotKey="bottom"
            placement={bottomPlacement}
            adjustment={fitAdjustments[bottom.id]}
            isHovered={hoveredSlot === 'bottom'}
            onMouseEnter={() => setHoveredSlot('bottom')}
            onMouseLeave={() => setHoveredSlot(null)}
            onClick={() => onPieceClick && onPieceClick('bottom', bottom)}
            onAdjustFit={() => setAdjustingSlot(adjustingSlot === 'bottom' ? null : 'bottom')}
            interactive={interactive}
          />
        )}

        {/* 3. DRESS (Replaces top & bottom) */}
        {dress && dressPlacement && (
          <MannequinSlot
            item={dress}
            slotKey="dress"
            placement={dressPlacement}
            adjustment={fitAdjustments[dress.id]}
            isHovered={hoveredSlot === 'dress'}
            onMouseEnter={() => setHoveredSlot('dress')}
            onMouseLeave={() => setHoveredSlot(null)}
            onClick={() => onPieceClick && onPieceClick('dress', dress)}
            onAdjustFit={() => setAdjustingSlot(adjustingSlot === 'dress' ? null : 'dress')}
            interactive={interactive}
          />
        )}

        {/* 4. OUTERWEAR (Blazers, Trench Coats - layered ON TOP of top/dress with Open Lapel) */}
        {outerwear && outerwearPlacement && (
          <MannequinSlot
            item={outerwear}
            slotKey="outerwear"
            placement={outerwearPlacement}
            adjustment={fitAdjustments[outerwear.id]}
            isHovered={hoveredSlot === 'outerwear'}
            onMouseEnter={() => setHoveredSlot('outerwear')}
            onMouseLeave={() => setHoveredSlot(null)}
            onClick={() => onPieceClick && onPieceClick('outerwear', outerwear)}
            onAdjustFit={() => setAdjustingSlot(adjustingSlot === 'outerwear' ? null : 'outerwear')}
            interactive={interactive}
          />
        )}

        {/* 5. SHOES (Feet & Ankles - High Boots, Grounded Sneakers, Heels, Flats) */}
        {shoes && shoesPlacement && (
          <MannequinSlot
            item={shoes}
            slotKey="shoes"
            placement={shoesPlacement}
            adjustment={fitAdjustments[shoes.id]}
            isHovered={hoveredSlot === 'shoes'}
            onMouseEnter={() => setHoveredSlot('shoes')}
            onMouseLeave={() => setHoveredSlot(null)}
            onClick={() => onPieceClick && onPieceClick('shoes', shoes)}
            onAdjustFit={() => setAdjustingSlot(adjustingSlot === 'shoes' ? null : 'shoes')}
            interactive={interactive}
          />
        )}

        {/* 6. HANDBAG (Beside Right Arm & Hip) */}
        {bag && bagPlacement && (
          <MannequinSlot
            item={bag}
            slotKey="bag"
            placement={bagPlacement}
            adjustment={fitAdjustments[bag.id]}
            isHovered={hoveredSlot === 'bag'}
            onMouseEnter={() => setHoveredSlot('bag')}
            onMouseLeave={() => setHoveredSlot(null)}
            onClick={() => onPieceClick && onPieceClick('bag', bag)}
            onAdjustFit={() => setAdjustingSlot(adjustingSlot === 'bag' ? null : 'bag')}
            interactive={interactive}
          />
        )}

        {/* 7. ACCESSORIES (Hats, Scarves, Fine Jewelry) */}
        {accessory && accessoryPlacement && (
          <MannequinSlot
            item={accessory}
            slotKey="accessory"
            placement={accessoryPlacement}
            adjustment={fitAdjustments[accessory.id]}
            isHovered={hoveredSlot === 'accessory'}
            onMouseEnter={() => setHoveredSlot('accessory')}
            onMouseLeave={() => setHoveredSlot(null)}
            onClick={() => onPieceClick && onPieceClick('accessory', accessory)}
            onAdjustFit={() => setAdjustingSlot(adjustingSlot === 'accessory' ? null : 'accessory')}
            interactive={interactive}
          />
        )}

        {/* ===================================================================
            MANUAL GARMENT FIT ADJUSTER DRAWER (Micro-Fit Controls)
            =================================================================== */}
        {adjustingSlot && activeAdjustItem && (
          <div className="absolute inset-x-3 bottom-14 z-50 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-[#E9DED2] shadow-xl space-y-3 animate-fade-in">
            <div className="flex items-center justify-between border-b border-[#E9DED2] pb-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#403A34]">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#82917E]" />
                <span>Adjust Fit: {activeAdjustItem.name}</span>
              </div>
              <button
                type="button"
                onClick={() => setAdjustingSlot(null)}
                className="p-1 rounded-full text-[#8E8478] hover:text-[#403A34] transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2.5 text-xs">
              {/* Scale Slider */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#675F56] w-20">Scale: {Math.round((activeAdjustValues.scale || 1.0) * 100)}%</span>
                <input
                  type="range"
                  min="0.75"
                  max="1.30"
                  step="0.02"
                  value={activeAdjustValues.scale || 1.0}
                  onChange={(e) =>
                    updateFitAdjustment(activeAdjustItem.id, { scale: Number(e.target.value) })
                  }
                  className="flex-1 accent-[#82917E] cursor-pointer"
                />
              </div>

              {/* Offset X Slider */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#675F56] w-20">X: {activeAdjustValues.offsetX || 0}px</span>
                <input
                  type="range"
                  min="-30"
                  max="30"
                  step="1"
                  value={activeAdjustValues.offsetX || 0}
                  onChange={(e) =>
                    updateFitAdjustment(activeAdjustItem.id, { offsetX: Number(e.target.value) })
                  }
                  className="flex-1 accent-[#82917E] cursor-pointer"
                />
              </div>

              {/* Offset Y Slider */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#675F56] w-20">Y: {activeAdjustValues.offsetY || 0}px</span>
                <input
                  type="range"
                  min="-40"
                  max="40"
                  step="1"
                  value={activeAdjustValues.offsetY || 0}
                  onChange={(e) =>
                    updateFitAdjustment(activeAdjustItem.id, { offsetY: Number(e.target.value) })
                  }
                  className="flex-1 accent-[#82917E] cursor-pointer"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={() => resetFitAdjustment(activeAdjustItem.id)}
                className="text-[11px] text-[#8E8478] hover:text-[#403A34] flex items-center gap-1 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset to Auto Fit</span>
              </button>

              <button
                type="button"
                onClick={() => setAdjustingSlot(null)}
                className="px-3 py-1 rounded-full bg-[#403A34] text-white text-[11px] font-medium hover:bg-[#2A2521] transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Floating Bottom Bar: Garment Details & Edit Profile Action */}
      <div className="relative z-30 w-full px-4 py-2 min-h-[46px] flex items-center justify-between border-t border-[#E9DED2]/70 bg-white/70 backdrop-blur-md">
        {hoveredSlot && pieces[hoveredSlot] ? (
          <div className="flex items-center justify-between w-full animate-fade-in">
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className="w-3 h-3 rounded-full border border-black/15 shrink-0 shadow-xs"
                style={{ backgroundColor: pieces[hoveredSlot].colorHex || '#FAF8F5' }}
              />
              <div className="min-w-0">
                <p className="font-serif text-xs sm:text-sm font-semibold text-[#403A34] truncate">
                  {pieces[hoveredSlot].name}
                </p>
                <p className="text-[10px] text-[#675F56] truncate">
                  {pieces[hoveredSlot].category}
                  {pieces[hoveredSlot].subtype ? ` (${pieces[hoveredSlot].subtype.replace('-', ' ')})` : ''}
                  {pieces[hoveredSlot].brand ? ` • ${pieces[hoveredSlot].brand}` : ''}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setAdjustingSlot(hoveredSlot)}
              className="px-2 py-1 rounded-full bg-[#FAF8F5] border border-[#E9DED2] text-[10px] text-[#403A34] hover:bg-white transition-colors flex items-center gap-1 shrink-0 ml-2 cursor-pointer"
              title="Manually adjust scale and position of this garment"
            >
              <SlidersHorizontal className="w-3 h-3 text-[#82917E]" />
              <span>Adjust Fit</span>
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between w-full text-[11px] text-[#8E8478]">
            <span className="italic truncate">Hover garment to inspect or adjust fit</span>
            <div className="flex items-center gap-2 shrink-0">
              {/* Tone Finish Switcher */}
              <button
                type="button"
                onClick={() =>
                  setMannequinTone((prev) =>
                    prev === 'atelier' ? 'couture' : prev === 'couture' ? 'minimal' : 'atelier'
                  )
                }
                className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-[#FAF8F5] border border-[#E9DED2] text-[#403A34] hover:bg-white transition-colors cursor-pointer"
                title="Switch mannequin finish"
              >
                {mannequinTone.charAt(0).toUpperCase() + mannequinTone.slice(1)}
              </button>

              {/* Edit Mannequin Profile Trigger */}
              <button
                type="button"
                onClick={() => (navigate ? navigate('profile') : setShowOnboarding && setShowOnboarding(true))}
                className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#403A34] text-white hover:bg-[#2A2521] transition-all flex items-center gap-1 shadow-2xs cursor-pointer"
                title="Personalize your mannequin silhouette"
              >
                <User className="w-3 h-3" />
                <span>My Profile</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Individual Garment Placement Container on the Mannequin
 */
function MannequinSlot({
  item,
  slotKey,
  placement,
  adjustment = null,
  isHovered,
  onMouseEnter,
  onMouseLeave,
  onClick,
  onAdjustFit,
  interactive,
}) {
  if (!item || !placement) return null;

  const adj = adjustment || { scale: 1.0, offsetX: 0, offsetY: 0 };
  const customTransform = `translate(${adj.offsetX || 0}px, ${adj.offsetY || 0}px) scale(${adj.scale || 1.0})`;

  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
      style={{
        position: 'absolute',
        top: placement.top,
        left: placement.left,
        width: placement.width,
        height: placement.height,
        zIndex: isHovered ? 40 : placement.zIndex,
        transformOrigin: placement.transformOrigin || 'center center',
        transform: customTransform,
      }}
      className={`transition-all duration-300 flex items-center justify-center ${
        interactive ? 'cursor-pointer' : ''
      } ${
        isHovered
          ? 'scale-[1.03] drop-shadow-2xl'
          : 'drop-shadow-md hover:drop-shadow-lg'
      }`}
      title={`${item.name} (${item.category}${placement.subtype ? ` - ${placement.subtype}` : ''})`}
    >
      {item.image ? (
        <img
          src={item.image}
          alt={item.name}
          style={{
            objectFit: placement.objectFit || 'contain',
            transformOrigin: placement.transformOrigin || 'center center',
            clipPath: placement.openFrontClip || 'none',
          }}
          className={`w-full h-full transition-all duration-300 filter ${
            isHovered ? 'brightness-105' : ''
          }`}
        />
      ) : (
        <div className="w-full h-full rounded-2xl border border-dashed border-[#82917E]/40 bg-white/40 backdrop-blur-xs flex items-center justify-center p-2 text-center">
          <span className="text-[10px] font-medium text-[#403A34] truncate">
            {item.name}
          </span>
        </div>
      )}

      {/* Tooltip & Adjust trigger on hover */}
      {isHovered && (
        <div className="absolute -bottom-2 flex items-center gap-1 bg-[#403A34] text-white text-[9px] font-medium px-2 py-0.5 rounded-full shadow-md z-50">
          <span className="truncate max-w-[120px]">{item.name}</span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (onAdjustFit) onAdjustFit();
            }}
            className="p-0.5 hover:text-[#82917E] transition-colors cursor-pointer"
            title="Adjust Fit"
          >
            <SlidersHorizontal className="w-2.5 h-2.5" />
          </button>
        </div>
      )}
    </div>
  );
}
