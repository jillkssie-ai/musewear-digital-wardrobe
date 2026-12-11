import React, { useState, useEffect } from 'react';
import {
  X,
  Sparkles,
  User,
  Sliders,
  Check,
  RotateCcw,
  Info,
  ChevronDown,
  ChevronUp,
  Heart,
  Scale,
} from 'lucide-react';
import { useWardrobe } from '../../context/WardrobeContext';
import {
  BODY_SHAPES,
  FIT_PREFERENCES,
  DEFAULT_MANNEQUIN_PROFILE,
  computeMannequinGeometry,
} from './mannequinGeometry';

export default function PersonalMuseOnboardingModal({ isOpen, onClose }) {
  const {
    mannequinProfile,
    updateMannequinProfile,
    resetMannequinProfile,
  } = useWardrobe();

  // Local form state
  const [height, setHeight] = useState(mannequinProfile.height || 168);
  const [weight, setWeight] = useState(mannequinProfile.weight || '');
  const [bodyShape, setBodyShape] = useState(mannequinProfile.bodyShape || 'hourglass');
  const [preferredFit, setPreferredFit] = useState(mannequinProfile.preferredFit || 'regular');
  const [bust, setBust] = useState(mannequinProfile.bust || '');
  const [waist, setWaist] = useState(mannequinProfile.waist || '');
  const [hips, setHips] = useState(mannequinProfile.hips || '');
  const [useDetailedMeasurements, setUseDetailedMeasurements] = useState(
    mannequinProfile.useDetailedMeasurements || false
  );
  const [showDetailedAccordion, setShowDetailedAccordion] = useState(false);

  // Sync state when modal opens
  useEffect(() => {
    if (isOpen) {
      setHeight(mannequinProfile.height || 168);
      setWeight(mannequinProfile.weight || '');
      setBodyShape(mannequinProfile.bodyShape || 'hourglass');
      setPreferredFit(mannequinProfile.preferredFit || 'regular');
      setBust(mannequinProfile.bust || '');
      setWaist(mannequinProfile.waist || '');
      setHips(mannequinProfile.hips || '');
      setUseDetailedMeasurements(mannequinProfile.useDetailedMeasurements || false);
    }
  }, [isOpen, mannequinProfile]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Compute live preview geometry from current draft state
  const draftProfile = {
    isConfigured: true,
    height: Number(height) || 168,
    weight: weight ? Number(weight) : undefined,
    bodyShape,
    preferredFit,
    bust: bust ? Number(bust) : undefined,
    waist: waist ? Number(waist) : undefined,
    hips: hips ? Number(hips) : undefined,
    useDetailedMeasurements,
  };

  const previewGeometry = computeMannequinGeometry(draftProfile);

  const handleSave = async () => {
    await updateMannequinProfile(draftProfile);
    onClose();
  };

  const handleReset = async () => {
    await resetMannequinProfile();
    setHeight(168);
    setWeight('');
    setBodyShape('hourglass');
    setPreferredFit('regular');
    setBust('');
    setWaist('');
    setHips('');
    setUseDetailedMeasurements(false);
    onClose();
  };

  const handleSkip = () => {
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#403A34]/60 backdrop-blur-md animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-modal-title"
    >
      <div
        className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-[#E9DED2] overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E9DED2] bg-[#FAF8F5]/90 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#E9DED2]/60 flex items-center justify-center text-[#82917E]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2
                id="onboarding-modal-title"
                className="font-serif text-lg sm:text-xl font-bold text-[#403A34] leading-tight"
              >
                {mannequinProfile.isConfigured ? 'Edit Your Personal Muse' : 'Create Your Personal Muse'}
              </h2>
              <p className="text-[11px] text-[#675F56]">
                Tailor your virtual fashion mannequin to approximate your personal body silhouette.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="p-2 rounded-full hover:bg-white text-[#403A34] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Main Body (2 Columns: Form on Left, Live Silhouette Preview on Right) */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* LEFT: Form Inputs (7 cols) */}
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-6 border-b lg:border-b-0 lg:border-r border-[#E9DED2]">
            {/* 1. Height & Weight Row */}
            <div className="space-y-3">
              <label className="block text-xs uppercase tracking-wider font-semibold text-[#403A34]">
                Height & Stature
              </label>

              <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#403A34]">Height:</span>
                  <div className="flex items-center gap-1 font-serif text-base font-bold text-[#403A34]">
                    <span>{height}</span>
                    <span className="text-xs font-normal text-[#8E8478]">cm</span>
                  </div>
                </div>

                <input
                  type="range"
                  min="140"
                  max="200"
                  step="1"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full accent-[#82917E] cursor-pointer"
                />

                <div className="flex justify-between text-[10px] text-[#8E8478]">
                  <span>140 cm (Petite)</span>
                  <span>168 cm (Standard)</span>
                  <span>200 cm (Tall)</span>
                </div>
              </div>

              {/* Optional Weight */}
              <div className="flex items-center justify-between gap-4 pt-1">
                <div>
                  <span className="text-xs font-medium text-[#403A34] block">Weight (Optional):</span>
                  <span className="text-[10px] text-[#8E8478]">Used for gentle proportion nuance</span>
                </div>
                <div className="w-32 flex items-center gap-1.5">
                  <input
                    type="number"
                    min="35"
                    max="160"
                    placeholder="e.g. 58"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl bg-[#FAF8F5] border border-[#E9DED2] text-xs font-semibold text-[#403A34] focus:outline-none focus:border-[#82917E]"
                  />
                  <span className="text-xs text-[#675F56]">kg</span>
                </div>
              </div>
            </div>

            {/* 2. Body Silhouette Shape Selection */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="block text-xs uppercase tracking-wider font-semibold text-[#403A34]">
                  Body Silhouette Shape
                </label>
                <span className="text-[10px] text-[#82917E] font-medium">Select closest shape</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {BODY_SHAPES.map((shape) => {
                  const isSelected = bodyShape === shape.id;
                  return (
                    <button
                      key={shape.id}
                      type="button"
                      onClick={() => setBodyShape(shape.id)}
                      className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'border-[#82917E] bg-[#FAF8F5] ring-2 ring-[#82917E]/20 shadow-xs'
                          : 'border-[#E9DED2] bg-white hover:border-[#82917E]/60 hover:bg-[#FAF8F5]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-serif text-xs font-bold text-[#403A34]">
                          {shape.label}
                        </span>
                        {isSelected && (
                          <span className="w-4 h-4 rounded-full bg-[#82917E] text-white flex items-center justify-center text-[10px]">
                            <Check className="w-3 h-3" />
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-[#675F56] leading-relaxed">
                        {shape.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Preferred Clothing Fit */}
            <div className="space-y-2">
              <label className="block text-xs uppercase tracking-wider font-semibold text-[#403A34]">
                Preferred Styling Fit
              </label>
              <div className="grid grid-cols-3 gap-2">
                {FIT_PREFERENCES.map((fit) => {
                  const isSelected = preferredFit === fit.id;
                  return (
                    <button
                      key={fit.id}
                      type="button"
                      onClick={() => setPreferredFit(fit.id)}
                      className={`py-2 px-2 rounded-xl text-center border text-xs font-medium transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#403A34] text-white border-transparent shadow-xs'
                          : 'bg-[#FAF8F5] text-[#403A34] border-[#E9DED2] hover:bg-[#E9DED2]/50'
                      }`}
                    >
                      {fit.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Optional Detailed Measurements Accordion */}
            <div className="pt-2 border-t border-[#E9DED2]">
              <button
                type="button"
                onClick={() => setShowDetailedAccordion(!showDetailedAccordion)}
                className="w-full flex items-center justify-between text-xs text-[#675F56] hover:text-[#403A34] py-1 font-medium cursor-pointer transition-colors"
              >
                <span className="flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-[#82917E]" />
                  <span>Optional Detailed Body Measurements (cm)</span>
                </span>
                {showDetailedAccordion ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {showDetailedAccordion && (
                <div className="mt-3 p-4 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] space-y-3 animate-fade-in">
                  <p className="text-[11px] text-[#675F56]">
                    Fine-tune your bust, waist, and hip ratios. Leave blank to use the selected shape preset.
                  </p>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[10px] uppercase font-semibold text-[#8E8478] mb-1">
                        Bust (cm)
                      </label>
                      <input
                        type="number"
                        placeholder="88"
                        value={bust}
                        onChange={(e) => {
                          setBust(e.target.value);
                          setUseDetailedMeasurements(true);
                        }}
                        className="w-full px-2.5 py-1.5 rounded-xl bg-white border border-[#E9DED2] text-xs font-semibold text-[#403A34] focus:outline-none focus:border-[#82917E]"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-semibold text-[#8E8478] mb-1">
                        Waist (cm)
                      </label>
                      <input
                        type="number"
                        placeholder="68"
                        value={waist}
                        onChange={(e) => {
                          setWaist(e.target.value);
                          setUseDetailedMeasurements(true);
                        }}
                        className="w-full px-2.5 py-1.5 rounded-xl bg-white border border-[#E9DED2] text-xs font-semibold text-[#403A34] focus:outline-none focus:border-[#82917E]"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-semibold text-[#8E8478] mb-1">
                        Hips (cm)
                      </label>
                      <input
                        type="number"
                        placeholder="94"
                        value={hips}
                        onChange={(e) => {
                          setHips(e.target.value);
                          setUseDetailedMeasurements(true);
                        }}
                        className="w-full px-2.5 py-1.5 rounded-xl bg-white border border-[#E9DED2] text-xs font-semibold text-[#403A34] focus:outline-none focus:border-[#82917E]"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Disclaimer Callout */}
            <div className="p-3 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2]/80 text-[11px] text-[#675F56] flex items-start gap-2 leading-relaxed">
              <Info className="w-4 h-4 text-[#82917E] shrink-0 mt-0.5" />
              <span>
                <strong>Styling Visualization Notice:</strong> Musewear's virtual mannequin provides an artistic fashion illustration to help you compose outfits visually, not an exact 3D medical body scan or guaranteed sizing predictor.
              </span>
            </div>
          </div>

          {/* RIGHT: Live Mannequin Silhouette Preview (5 cols) */}
          <div className="lg:col-span-5 p-6 sm:p-8 bg-[#FAF8F5]/60 flex flex-col items-center justify-between">
            <div className="w-full text-center">
              <span className="text-[10px] uppercase tracking-wider font-semibold text-[#82917E] block mb-0.5">
                Live Silhouette Preview
              </span>
              <p className="font-serif text-sm font-bold text-[#403A34]">
                {draftProfile.height} cm • {BODY_SHAPES.find((s) => s.id === bodyShape)?.label}
              </p>
            </div>

            {/* Silhouette Croquis Display */}
            <div className="relative w-full max-w-[240px] aspect-[400/860] my-4 flex items-center justify-center">
              <svg
                viewBox="0 0 400 900"
                className="w-full h-full drop-shadow-md transition-all duration-300"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="previewGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#EDE4DA" />
                    <stop offset="50%" stopColor="#FAF8F5" />
                    <stop offset="100%" stopColor="#EDE4DA" />
                  </linearGradient>
                </defs>

                {/* Stand */}
                <g opacity="0.6">
                  <circle cx="200" cy="22" r="5" fill="#403A34" />
                  <rect x="198" y="27" width="4" height="15" fill="#403A34" />
                  <rect x="198" y="650" width="4" height="200" fill="#403A34" />
                  <ellipse cx="200" cy="855" rx="42" ry="7" fill="#403A34" />
                </g>

                {/* Head */}
                <ellipse
                  cx="200"
                  cy={previewGeometry.Y_head}
                  rx="22"
                  ry="30"
                  fill="url(#previewGrad)"
                  stroke="#403A34"
                  strokeWidth="1.2"
                />

                {/* Torso */}
                <path
                  d={previewGeometry.torsoPath}
                  fill="url(#previewGrad)"
                  stroke="#403A34"
                  strokeWidth="1.2"
                />

                {/* Left Arm */}
                <path
                  d={previewGeometry.leftArmPath}
                  fill="url(#previewGrad)"
                  stroke="#403A34"
                  strokeWidth="1.1"
                />

                {/* Right Arm */}
                <path
                  d={previewGeometry.rightArmPath}
                  fill="url(#previewGrad)"
                  stroke="#403A34"
                  strokeWidth="1.1"
                />

                {/* Left Leg */}
                <path
                  d={previewGeometry.leftLegPath}
                  fill="url(#previewGrad)"
                  stroke="#403A34"
                  strokeWidth="1.2"
                />

                {/* Right Leg */}
                <path
                  d={previewGeometry.rightLegPath}
                  fill="url(#previewGrad)"
                  stroke="#403A34"
                  strokeWidth="1.2"
                />

                {/* Feet */}
                <path
                  d={`M 170 ${previewGeometry.Y_ankle} C 168 ${previewGeometry.Y_ankle + 14} 165 ${previewGeometry.Y_feet - 5} 163 ${previewGeometry.Y_feet} C 162 ${previewGeometry.Y_feet + 3} 170 ${previewGeometry.Y_feet + 6} 178 ${previewGeometry.Y_feet + 4} C 184 ${previewGeometry.Y_feet + 2} 186 ${previewGeometry.Y_ankle + 18} 184 ${previewGeometry.Y_ankle} Z`}
                  fill="url(#previewGrad)"
                  stroke="#403A34"
                  strokeWidth="1.1"
                />
                <path
                  d={`M 216 ${previewGeometry.Y_ankle} C 214 ${previewGeometry.Y_ankle + 18} 216 ${previewGeometry.Y_feet + 2} 222 ${previewGeometry.Y_feet + 4} C 230 ${previewGeometry.Y_feet + 6} 238 ${previewGeometry.Y_feet + 3} 237 ${previewGeometry.Y_feet} C 235 ${previewGeometry.Y_feet - 5} 232 ${previewGeometry.Y_ankle + 14} 230 ${previewGeometry.Y_ankle} Z`}
                  fill="url(#previewGrad)"
                  stroke="#403A34"
                  strokeWidth="1.1"
                />

                {/* Landmark lines */}
                <g opacity="0.35" stroke="#82917E" strokeWidth="0.8" strokeDasharray="2 2">
                  <line x1={200 - previewGeometry.bustHalfWidth} y1={previewGeometry.Y_bust} x2={200 + previewGeometry.bustHalfWidth} y2={previewGeometry.Y_bust} />
                  <line x1={200 - previewGeometry.waistHalfWidth} y1={previewGeometry.Y_waist} x2={200 + previewGeometry.waistHalfWidth} y2={previewGeometry.Y_waist} />
                  <line x1={200 - previewGeometry.hipHalfWidth} y1={previewGeometry.Y_hip} x2={200 + previewGeometry.hipHalfWidth} y2={previewGeometry.Y_hip} />
                </g>
              </svg>
            </div>

            {/* Quick Proportions Summary */}
            <div className="w-full p-3 rounded-2xl bg-white border border-[#E9DED2] text-center text-[10px] text-[#675F56] space-y-1">
              <div className="flex justify-around text-[#403A34] font-semibold">
                <span>Shoulders: {previewGeometry.shoulderHalfWidth * 2}</span>
                <span>Waist: {previewGeometry.waistHalfWidth * 2}</span>
                <span>Hips: {previewGeometry.hipHalfWidth * 2}</span>
              </div>
              <p className="text-[#8E8478]">Garments will anchor smoothly to these proportions</p>
            </div>
          </div>
        </div>

        {/* Modal Bottom Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-t border-[#E9DED2] bg-[#FAF8F5]/90">
          <div className="flex items-center gap-2">
            {mannequinProfile.isConfigured && (
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2 rounded-full border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5"
                title="Revert back to standard default mannequin"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset to Standard</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleSkip}
              className="px-4 py-2 rounded-full text-xs font-medium text-[#675F56] hover:text-[#403A34] transition-colors cursor-pointer"
            >
              Skip for now
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSave}
              className="px-6 py-2.5 rounded-full bg-[#403A34] text-white hover:bg-[#2A2521] text-xs font-semibold shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FAF8F5]" />
              <span>Save & Apply Personal Muse</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
