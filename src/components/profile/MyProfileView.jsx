import React, { useState } from 'react';
import {
  User,
  Sparkles,
  Sliders,
  ShieldCheck,
  Check,
  RotateCcw,
  Save,
  LogOut,
  Info,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { useWardrobe } from '../../context/WardrobeContext';
import {
  BODY_SHAPES,
  FIT_PREFERENCES,
  DEFAULT_MANNEQUIN_PROFILE,
  computeMannequinGeometry,
} from '../outfits/mannequinGeometry';

export default function MyProfileView() {
  const {
    userProfile,
    saveUserProfile,
    signOut,
    mannequinProfile,
    updateMannequinProfile,
    resetMannequinProfile,
    items,
    outfits,
    navigate,
    showToast,
  } = useWardrobe();

  // User details state
  const [name, setName] = useState(userProfile?.name || 'Muse');
  const [email, setEmail] = useState(userProfile?.email || '');

  // Mannequin settings state
  const [height, setHeight] = useState(mannequinProfile?.height || 168);
  const [weight, setWeight] = useState(mannequinProfile?.weight || '');
  const [bodyShape, setBodyShape] = useState(mannequinProfile?.bodyShape || 'hourglass');
  const [preferredFit, setPreferredFit] = useState(mannequinProfile?.preferredFit || 'regular');
  const [bust, setBust] = useState(mannequinProfile?.bust || '');
  const [waist, setWaist] = useState(mannequinProfile?.waist || '');
  const [hips, setHips] = useState(mannequinProfile?.hips || '');
  const [showDetailedMeasurements, setShowDetailedMeasurements] = useState(
    Boolean(mannequinProfile?.bust || mannequinProfile?.waist || mannequinProfile?.hips)
  );

  // Live preview geometry computation
  const previewProfile = {
    isConfigured: true,
    height: Number(height) || 168,
    weight: weight ? Number(weight) : undefined,
    bodyShape,
    preferredFit,
    bust: bust ? Number(bust) : undefined,
    waist: waist ? Number(waist) : undefined,
    hips: hips ? Number(hips) : undefined,
    useDetailedMeasurements: Boolean(bust && waist && hips),
  };

  const previewGeometry = computeMannequinGeometry(previewProfile);

  // Save changes handler
  const handleSaveAll = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast('Please enter a display name', 'error');
      return;
    }

    // 1. Update user profile
    await saveUserProfile({
      ...(userProfile || {}),
      name: name.trim(),
      email: email.trim(),
      isGuest: false,
      isConfigured: true,
      updatedAt: new Date().toISOString(),
    });

    // 2. Update mannequin profile
    await updateMannequinProfile(previewProfile);
  };

  // Reset only mannequin to standard baseline
  const handleResetMannequinOnly = async () => {
    if (window.confirm('Reset your personalized mannequin back to the standard fashion model? Your wardrobe collection and saved outfits will NOT be affected.')) {
      await resetMannequinProfile();
      setHeight(168);
      setWeight('');
      setBodyShape('hourglass');
      setPreferredFit('regular');
      setBust('');
      setWaist('');
      setHips('');
      setShowDetailedMeasurements(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in pb-20 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E9DED2]">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs text-[#82917E] uppercase tracking-wider font-semibold mb-1">
            <User className="w-3.5 h-3.5" />
            <span>Profile & Silhouette Studio</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#403A34] tracking-tight">
            My Studio Profile
          </h1>
          <p className="text-xs sm:text-sm text-[#675F56] mt-0.5">
            Manage your personal styling profile and fine-tune your virtual fashion muse.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('outfits')}
            className="px-4 py-2 rounded-full bg-[#FAF8F5] text-[#403A34] hover:bg-[#E9DED2] border border-[#E9DED2] text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#82917E]" />
            <span>View in Outfit Creator</span>
          </button>
        </div>
      </div>

      <form onSubmit={handleSaveAll} className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: User details & Mannequin Settings (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* 1. Account / Identity */}
            <div className="p-6 md:p-8 rounded-3xl bg-white border border-[#E9DED2] shadow-xs space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-xl font-bold text-[#403A34] flex items-center gap-2">
                  <User className="w-5 h-5 text-[#82917E]" />
                  <span>Personal Information</span>
                </h2>
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#FAF8F5] border border-[#E9DED2] text-[#82917E] font-medium">
                  {userProfile?.isGuest ? 'Guest Profile' : 'Studio Member'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#403A34] mb-1.5">
                    Display Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] text-sm text-[#403A34] focus:outline-none focus:border-[#82917E]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#403A34] mb-1.5">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Local email"
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] text-sm text-[#403A34] focus:outline-none focus:border-[#82917E]"
                  />
                </div>
              </div>
            </div>

            {/* 2. Mannequin Dimensions & Fit */}
            <div className="p-6 md:p-8 rounded-3xl bg-white border border-[#E9DED2] shadow-xs space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-xl font-bold text-[#403A34] flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-[#82917E]" />
                  <span>Mannequin Proportions</span>
                </h2>
                <button
                  type="button"
                  onClick={handleResetMannequinOnly}
                  className="text-xs text-[#8E8478] hover:text-rose-600 flex items-center gap-1 transition-colors cursor-pointer"
                  title="Reset mannequin settings to standard default"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset to Standard</span>
                </button>
              </div>

              {/* Height Slider */}
              <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider font-semibold text-[#403A34]">
                    Height: <span className="text-[#82917E]">{height} cm</span>
                  </span>
                  <span className="text-xs text-[#675F56]">
                    ({Math.floor(height / 30.48)}'{Math.round((height % 30.48) / 2.54)}")
                  </span>
                </div>
                <input
                  type="range"
                  min="140"
                  max="200"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full accent-[#82917E] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-[#8E8478]">
                  <span>140 cm</span>
                  <span>168 cm (Standard)</span>
                  <span>200 cm</span>
                </div>
              </div>

              {/* Fit Preference */}
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-[#403A34] mb-2">
                  Garment Fit Preference
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {FIT_PREFERENCES.map((fit) => (
                    <button
                      key={fit.id}
                      type="button"
                      onClick={() => setPreferredFit(fit.id)}
                      className={`p-3 rounded-2xl text-left border transition-all cursor-pointer ${
                        preferredFit === fit.id
                          ? 'bg-[#403A34] text-white border-[#403A34] shadow-xs'
                          : 'bg-[#FAF8F5] text-[#403A34] border-[#E9DED2] hover:border-[#82917E]'
                      }`}
                    >
                      <div className="font-serif text-xs font-bold">{fit.label}</div>
                      <div
                        className={`text-[10px] mt-0.5 leading-snug ${
                          preferredFit === fit.id ? 'text-white/80' : 'text-[#675F56]'
                        }`}
                      >
                        {fit.description}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Body Shapes */}
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-[#403A34] mb-2">
                  Body Shape Silhouette
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {BODY_SHAPES.map((shape) => {
                    const isSelected = bodyShape === shape.id;
                    return (
                      <button
                        key={shape.id}
                        type="button"
                        onClick={() => setBodyShape(shape.id)}
                        className={`p-3.5 rounded-2xl text-left border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-white border-[#403A34] ring-2 ring-[#403A34]/20 shadow-xs'
                            : 'bg-[#FAF8F5] border-[#E9DED2] hover:border-[#82917E]/60'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-serif text-xs font-bold text-[#403A34]">
                            {shape.label}
                          </span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-[#82917E]" />}
                        </div>
                        <p className="text-[11px] text-[#675F56] mt-1 leading-snug">
                          {shape.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Body Measurements Accordion */}
              <div className="border border-[#E9DED2] rounded-2xl overflow-hidden bg-white">
                <button
                  type="button"
                  onClick={() => setShowDetailedMeasurements(!showDetailedMeasurements)}
                  className="w-full px-4 py-3 bg-[#FAF8F5] text-left flex items-center justify-between text-xs font-semibold text-[#403A34] cursor-pointer"
                >
                  <span>Optional Measurements (Bust, Waist, Hips)</span>
                  <span className="text-[11px] text-[#82917E]">
                    {showDetailedMeasurements ? 'Hide' : 'Edit Measurements'}
                  </span>
                </button>

                {showDetailedMeasurements && (
                  <div className="p-4 space-y-3 animate-fade-in border-t border-[#E9DED2]">
                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[10px] uppercase tracking-wider text-[#675F56] font-semibold mb-1">
                          Bust (cm)
                        </label>
                        <input
                          type="number"
                          value={bust}
                          onChange={(e) => setBust(e.target.value)}
                          placeholder="88"
                          className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E9DED2] text-xs text-[#403A34]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-wider text-[#675F56] font-semibold mb-1">
                          Waist (cm)
                        </label>
                        <input
                          type="number"
                          value={waist}
                          onChange={(e) => setWaist(e.target.value)}
                          placeholder="68"
                          className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E9DED2] text-xs text-[#403A34]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-wider text-[#675F56] font-semibold mb-1">
                          Hips (cm)
                        </label>
                        <input
                          type="number"
                          value={hips}
                          onChange={(e) => setHips(e.target.value)}
                          placeholder="94"
                          className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E9DED2] text-xs text-[#403A34]"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Save Buttons & Sign Out */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3 rounded-full bg-[#403A34] text-white hover:bg-[#2A2521] text-xs font-semibold shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Save Profile Changes</span>
              </button>

              <button
                type="button"
                onClick={signOut}
                className="w-full sm:w-auto px-4 py-2.5 rounded-full text-xs text-[#8E8478] hover:text-rose-600 hover:bg-rose-50 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Switch / Sign Out Profile</span>
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Live Silhouette Preview & Capsule Stats (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 md:p-8 rounded-3xl bg-white border border-[#E9DED2] shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-[#82917E] font-semibold">
                  Live Muse Preview
                </span>
                <span className="text-[11px] text-[#8E8478] italic">
                  Adapts in real-time
                </span>
              </div>

              {/* Mannequin Live Graphic */}
              <div className="w-full h-96 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] p-4 flex items-center justify-center shadow-inner overflow-hidden">
                <svg
                  viewBox="0 0 400 900"
                  className="w-full h-full filter drop-shadow-md"
                  preserveAspectRatio="xMidYMid meet"
                >
                  <ellipse cx="200" cy="860" rx="90" ry="14" fill="#E9DED2" stroke="#403A34" strokeWidth="2.5" />
                  <line x1="200" y1="820" x2="200" y2="860" stroke="#403A34" strokeWidth="4" />
                  <ellipse cx="200" cy={previewGeometry.Y_head} rx="26" ry="34" fill="#EDE4DA" stroke="#9E9285" strokeWidth="2" />
                  <rect x="193" y={previewGeometry.Y_neck - 18} width="14" height="24" rx="7" fill="#EDE4DA" stroke="#9E9285" strokeWidth="2" />
                  <path d={previewGeometry.torsoPath} fill="#EDE4DA" stroke="#9E9285" strokeWidth="2.5" />
                  <path d={previewGeometry.leftArmPath} fill="#EDE4DA" stroke="#9E9285" strokeWidth="2" />
                  <path d={previewGeometry.rightArmPath} fill="#EDE4DA" stroke="#9E9285" strokeWidth="2" />
                  <path d={previewGeometry.leftLegPath} fill="#EDE4DA" stroke="#9E9285" strokeWidth="2" />
                  <path d={previewGeometry.rightLegPath} fill="#EDE4DA" stroke="#9E9285" strokeWidth="2" />
                  <circle cx="200" cy={previewGeometry.Y_bust} r="3" fill="#82917E" />
                  <circle cx="200" cy={previewGeometry.Y_waist} r="3" fill="#82917E" />
                </svg>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] text-xs text-[#675F56] space-y-1">
                <div className="flex justify-between">
                  <span>Current Silhouette:</span>
                  <span className="font-semibold text-[#403A34] capitalize">{bodyShape.replace('-', ' ')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Height:</span>
                  <span className="font-semibold text-[#403A34]">{height} cm</span>
                </div>
                <div className="flex justify-between">
                  <span>Fit Preference:</span>
                  <span className="font-semibold text-[#403A34] capitalize">{preferredFit}</span>
                </div>
              </div>
            </div>

            {/* Privacy & Safe Storage Info Card */}
            <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#403A34]">
                <ShieldCheck className="w-4 h-4 text-[#82917E]" />
                <span>Private & Local Guarantee</span>
              </div>
              <p className="text-[11px] text-[#675F56] leading-relaxed">
                Your wardrobe collection ({items.length} pieces) and saved outfits ({outfits.length} looks) remain securely in your local browser database. Updating or resetting your mannequin never touches your clothing photos.
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
