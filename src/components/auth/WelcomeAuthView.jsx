import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  User,
  ShieldCheck,
  Check,
  Sliders,
  Heart,
  Layers,
  Info,
  ChevronRight,
  Eye,
  RotateCcw,
} from 'lucide-react';
import { useWardrobe } from '../../context/WardrobeContext';
import {
  BODY_SHAPES,
  FIT_PREFERENCES,
  DEFAULT_MANNEQUIN_PROFILE,
  computeMannequinGeometry,
} from '../outfits/mannequinGeometry';

export default function WelcomeAuthView({ onComplete }) {
  const {
    saveUserProfile,
    updateMannequinProfile,
    mannequinProfile: existingMannequinProfile,
    navigate,
    items,
  } = useWardrobe();

  // Mode: 'landing' | 'signin' | 'onboarding'
  const [mode, setMode] = useState('landing');

  // Quick Sign In state
  const [signInName, setSignInName] = useState('');

  // Onboarding Wizard step: 1 (Info) | 2 (Measurements) | 3 (Body Shape) | 4 (Preview) | 5 (Launch)
  const [step, setStep] = useState(1);

  // Step 1: Personal Info
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [nameError, setNameError] = useState('');

  // Step 2: Mannequin Measurements
  const [height, setHeight] = useState(existingMannequinProfile?.height || 168);
  const [weight, setWeight] = useState(existingMannequinProfile?.weight || '');
  const [bust, setBust] = useState(existingMannequinProfile?.bust || '');
  const [waist, setWaist] = useState(existingMannequinProfile?.waist || '');
  const [hips, setHips] = useState(existingMannequinProfile?.hips || '');
  const [preferredFit, setPreferredFit] = useState(existingMannequinProfile?.preferredFit || 'regular');
  const [showMeasurements, setShowMeasurements] = useState(false);

  // Step 3: Body Shape
  const [bodyShape, setBodyShape] = useState(existingMannequinProfile?.bodyShape || 'hourglass');
  const [useStandard, setUseStandard] = useState(false);

  // Compute live geometry for preview
  const previewProfile = {
    isConfigured: !useStandard,
    height: Number(height) || 168,
    weight: weight ? Number(weight) : undefined,
    bodyShape: useStandard ? 'hourglass' : bodyShape,
    preferredFit,
    bust: bust ? Number(bust) : undefined,
    waist: waist ? Number(waist) : undefined,
    hips: hips ? Number(hips) : undefined,
    useDetailedMeasurements: Boolean(bust && waist && hips),
  };

  const previewGeometry = computeMannequinGeometry(previewProfile);

  // Finish Onboarding & Enter Musewear
  const handleCompleteOnboarding = async () => {
    const finalName = displayName.trim() || 'Muse';
    const profile = {
      id: `profile_${Date.now()}`,
      name: finalName,
      email: email.trim() || '',
      isGuest: false,
      isConfigured: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await saveUserProfile(profile);
    await updateMannequinProfile(previewProfile);
    if (onComplete) {
      onComplete(profile);
    } else {
      navigate('dashboard');
    }
  };

  // Continue as Guest handler
  const handleContinueAsGuest = async () => {
    const guestProfile = {
      id: 'profile_guest',
      name: 'Guest Muse',
      email: '',
      isGuest: true,
      isConfigured: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await saveUserProfile(guestProfile);
    if (onComplete) {
      onComplete(guestProfile);
    } else {
      navigate('dashboard');
    }
  };

  // Quick Sign In handler
  const handleQuickSignIn = async (e) => {
    e.preventDefault();
    if (!signInName.trim()) {
      setNameError('Please enter your name');
      return;
    }

    const profile = {
      id: `profile_${Date.now()}`,
      name: signInName.trim(),
      email: '',
      isGuest: false,
      isConfigured: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await saveUserProfile(profile);
    if (onComplete) {
      onComplete(profile);
    } else {
      navigate('dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#403A34] flex flex-col justify-between p-4 sm:p-6 md:p-10 select-none">
      {/* Top Header */}
      <header className="max-w-5xl w-full mx-auto flex items-center justify-between py-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#E9DED2] flex items-center justify-center text-[#403A34] shadow-xs">
            <span className="font-serif text-2xl font-bold italic tracking-tight">M</span>
          </div>
          <div>
            <span className="font-serif text-2xl font-bold tracking-tight text-[#403A34] leading-tight block">
              Musewear
            </span>
            <span className="text-[10px] uppercase tracking-[0.16em] text-[#82917E] font-medium leading-none block">
              Your Wardrobe, Your Muse
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E9DED2] text-[11px] text-[#675F56]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#82917E]" />
            <span>Private Local Studio</span>
          </span>
          {mode !== 'landing' && (
            <button
              onClick={() => {
                setMode('landing');
                setStep(1);
              }}
              className="px-3 py-1.5 rounded-full text-xs text-[#675F56] hover:text-[#403A34] hover:bg-[#E9DED2]/50 transition-colors"
            >
              Back to Welcome
            </button>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-4xl w-full mx-auto my-auto py-8">
        {/* ============================================================
            VIEW 1: LANDING HERO & ENTRY CHOICES
            ============================================================ */}
        {mode === 'landing' && (
          <div className="space-y-8 animate-fade-in text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#E9DED2] text-[#82917E] text-xs font-semibold uppercase tracking-wider shadow-2xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Digital Wardrobe & Styling Studio</span>
            </div>

            <div className="space-y-3">
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-[#403A34] tracking-tight leading-tight">
                Curate Your Wardrobe. <br />
                <span className="italic font-normal text-[#82917E]">Dress With Intention.</span>
              </h1>
              <p className="text-base sm:text-lg text-[#675F56] font-light max-w-xl mx-auto leading-relaxed">
                Welcome to Musewear. Experience a personalized fashion croquis mannequin, background removal, and mindful capsule wardrobe styling.
              </p>
            </div>

            {/* Privacy notice banner */}
            <div className="p-3.5 rounded-2xl bg-white/70 border border-[#E9DED2] text-xs text-[#675F56] flex items-center justify-center gap-2 max-w-md mx-auto">
              <ShieldCheck className="w-4 h-4 text-[#82917E] shrink-0" />
              <span>All photos, outfits, and body profiles remain stored safely on your device.</span>
            </div>

            {/* Entry Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
              <button
                onClick={() => {
                  setMode('onboarding');
                  setStep(1);
                }}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#403A34] text-white hover:bg-[#2A2521] text-sm font-medium shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Create Personal Muse</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setMode('signin')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-white text-[#403A34] hover:bg-[#FAF8F5] border border-[#E9DED2] text-sm font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <User className="w-4 h-4 text-[#82917E]" />
                <span>Sign In with Local Name</span>
              </button>

              <button
                onClick={handleContinueAsGuest}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full text-[#675F56] hover:text-[#403A34] hover:bg-[#E9DED2]/40 text-sm font-medium transition-colors cursor-pointer"
              >
                Continue as Guest
              </button>
            </div>

            {items.length > 0 && (
              <p className="text-xs text-[#8E8478] pt-2">
                Found {items.length} wardrobe pieces in your local collection. Entering will preserve all pieces.
              </p>
            )}
          </div>
        )}

        {/* ============================================================
            VIEW 2: QUICK SIGN IN
            ============================================================ */}
        {mode === 'signin' && (
          <div className="max-w-md mx-auto bg-white p-8 rounded-3xl border border-[#E9DED2] shadow-sm space-y-6 animate-fade-in">
            <div className="text-center space-y-1.5">
              <div className="w-12 h-12 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] text-[#403A34] flex items-center justify-center mx-auto mb-3">
                <User className="w-6 h-6 text-[#82917E]" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-[#403A34]">
                Sign In to Your Studio
              </h2>
              <p className="text-xs text-[#675F56]">
                Enter your name to personalize your Musewear studio experience.
              </p>
            </div>

            <form onSubmit={handleQuickSignIn} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-[#403A34] mb-1.5">
                  Your Name / Display Name
                </label>
                <input
                  type="text"
                  value={signInName}
                  onChange={(e) => {
                    setSignInName(e.target.value);
                    setNameError('');
                  }}
                  placeholder="e.g., Jill or Sophie"
                  className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] text-sm text-[#403A34] focus:outline-none focus:border-[#82917E]"
                  autoFocus
                />
                {nameError && (
                  <p className="text-xs text-rose-600 mt-1">{nameError}</p>
                )}
              </div>

              <div className="p-3 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2]/80 text-[11px] text-[#675F56] flex items-start gap-2">
                <Info className="w-3.5 h-3.5 text-[#82917E] shrink-0 mt-0.5" />
                <span>
                  Profile data is saved strictly inside your browser's private database. No remote accounts or external servers are contacted.
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#403A34] text-white hover:bg-[#2A2521] text-sm font-medium shadow-md transition-all cursor-pointer"
              >
                Enter Musewear
              </button>
            </form>

            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => {
                  setMode('onboarding');
                  setStep(1);
                }}
                className="text-xs text-[#82917E] hover:text-[#403A34] font-medium transition-colors"
              >
                Want to customize your mannequin? Start Full Setup →
              </button>
            </div>
          </div>
        )}

        {/* ============================================================
            VIEW 3: STEP-BY-STEP ONBOARDING WIZARD
            ============================================================ */}
        {mode === 'onboarding' && (
          <div className="bg-white rounded-3xl border border-[#E9DED2] shadow-sm p-6 sm:p-10 space-y-8 animate-fade-in">
            {/* Step Progress Bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-[#675F56]">
                <span className="font-serif italic text-sm text-[#403A34]">
                  {step === 1 && 'Step 1 of 5 • Personal Profile'}
                  {step === 2 && 'Step 2 of 5 • Mannequin Height & Fit'}
                  {step === 3 && 'Step 3 of 5 • Choose Your Body Shape'}
                  {step === 4 && 'Step 4 of 5 • Preview Your Personal Muse'}
                  {step === 5 && 'Step 5 of 5 • Studio Ready'}
                </span>
                <span className="font-semibold text-[#82917E]">{step * 20}% Complete</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[#FAF8F5] overflow-hidden border border-[#E9DED2]/60">
                <div
                  className="h-full bg-[#82917E] transition-all duration-300 rounded-full"
                  style={{ width: `${step * 20}%` }}
                />
              </div>
            </div>

            {/* STEP 1: Personal Info */}
            {step === 1 && (
              <div className="space-y-6 max-w-lg mx-auto">
                <div className="text-center space-y-1.5">
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#403A34]">
                    Let's Begin With You
                  </h2>
                  <p className="text-xs sm:text-sm text-[#675F56]">
                    What should we call you in your styling studio?
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-[#403A34] mb-1.5">
                      Your Name / Display Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={displayName}
                      onChange={(e) => {
                        setDisplayName(e.target.value);
                        setNameError('');
                      }}
                      placeholder="e.g., Jill or Sophie"
                      className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] text-sm text-[#403A34] focus:outline-none focus:border-[#82917E]"
                    />
                    {nameError && (
                      <p className="text-xs text-rose-600 mt-1">{nameError}</p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs uppercase tracking-wider font-semibold text-[#403A34]">
                        Email Address
                      </label>
                      <span className="text-[10px] text-[#82917E]">Optional • Local Only</span>
                    </div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g., muse@example.com"
                      className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] text-sm text-[#403A34] focus:outline-none focus:border-[#82917E]"
                    />
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] text-xs text-[#675F56] space-y-1">
                    <p className="font-semibold text-[#403A34] flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-[#82917E]" />
                      <span>Privacy Guarantee</span>
                    </p>
                    <p className="text-[11px] leading-relaxed">
                      Your name and measurements remain in your browser's private local storage. Musewear will never share or transmit your personal data.
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <button
                    type="button"
                    onClick={() => setMode('landing')}
                    className="px-5 py-2.5 rounded-full text-xs font-medium text-[#675F56] hover:text-[#403A34]"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!displayName.trim()) {
                        setNameError('Please provide a name or nickname');
                        return;
                      }
                      setStep(2);
                    }}
                    className="px-6 py-2.5 rounded-full bg-[#403A34] text-white hover:bg-[#2A2521] text-xs font-semibold shadow-sm flex items-center gap-2 cursor-pointer"
                  >
                    <span>Continue to Silhouette</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Mannequin Height & Fit */}
            {step === 2 && (
              <div className="space-y-6 max-w-lg mx-auto">
                <div className="text-center space-y-1.5">
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#403A34]">
                    Height & Fit Profile
                  </h2>
                  <p className="text-xs sm:text-sm text-[#675F56]">
                    Configure your mannequin's vertical proportion and preferred garment drape.
                  </p>
                </div>

                <div className="space-y-5">
                  {/* Height Slider */}
                  <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs uppercase tracking-wider font-semibold text-[#403A34]">
                        Height
                      </label>
                      <span className="font-serif text-lg font-bold text-[#403A34]">
                        {height} cm <span className="text-xs font-normal text-[#82917E]">({Math.floor(height / 30.48)}'{Math.round((height % 30.48) / 2.54)}")</span>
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
                      <span>Petite (140 cm)</span>
                      <span>Average (168 cm)</span>
                      <span>Tall (200 cm)</span>
                    </div>
                  </div>

                  {/* Fit Preference */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-[#403A34] mb-2">
                      Preferred Styling Fit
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
                            className={`text-[10px] mt-1 leading-snug ${
                              preferredFit === fit.id ? 'text-white/80' : 'text-[#675F56]'
                            }`}
                          >
                            {fit.description}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Optional Detailed Body Measurements Accordion */}
                  <div className="border border-[#E9DED2] rounded-2xl overflow-hidden bg-white">
                    <button
                      type="button"
                      onClick={() => setShowMeasurements(!showMeasurements)}
                      className="w-full px-4 py-3 bg-[#FAF8F5] text-left flex items-center justify-between text-xs font-semibold text-[#403A34] cursor-pointer"
                    >
                      <span className="flex items-center gap-1.5">
                        <Sliders className="w-3.5 h-3.5 text-[#82917E]" />
                        <span>Optional Body Measurements (Bust, Waist, Hips)</span>
                      </span>
                      <span className="text-[11px] text-[#82917E]">
                        {showMeasurements ? 'Hide' : 'Add Details'}
                      </span>
                    </button>

                    {showMeasurements && (
                      <div className="p-4 space-y-3 animate-fade-in border-t border-[#E9DED2]">
                        <p className="text-[11px] text-[#675F56]">
                          Optional: refine your digital mannequin with centimeter measurements.
                        </p>
                        <div className="grid grid-cols-3 gap-3">
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-[#675F56] font-semibold mb-1">
                              Bust (cm)
                            </label>
                            <input
                              type="number"
                              min="60"
                              max="140"
                              value={bust}
                              onChange={(e) => setBust(e.target.value)}
                              placeholder="e.g. 88"
                              className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E9DED2] text-xs text-[#403A34]"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-[#675F56] font-semibold mb-1">
                              Waist (cm)
                            </label>
                            <input
                              type="number"
                              min="50"
                              max="130"
                              value={waist}
                              onChange={(e) => setWaist(e.target.value)}
                              placeholder="e.g. 68"
                              className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E9DED2] text-xs text-[#403A34]"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-[#675F56] font-semibold mb-1">
                              Hips (cm)
                            </label>
                            <input
                              type="number"
                              min="60"
                              max="150"
                              value={hips}
                              onChange={(e) => setHips(e.target.value)}
                              placeholder="e.g. 94"
                              className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E9DED2] text-xs text-[#403A34]"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-5 py-2.5 rounded-full text-xs font-medium text-[#675F56] hover:text-[#403A34] flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="px-6 py-2.5 rounded-full bg-[#403A34] text-white hover:bg-[#2A2521] text-xs font-semibold shadow-sm flex items-center gap-2 cursor-pointer"
                  >
                    <span>Choose Body Shape</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Body Shape Cards */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="text-center space-y-1.5 max-w-lg mx-auto">
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#403A34]">
                    Select Your Silhouette
                  </h2>
                  <p className="text-xs sm:text-sm text-[#675F56]">
                    Choose the contour that closest reflects your shape, or use the standard model.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {BODY_SHAPES.map((shape) => {
                    const isSelected = !useStandard && bodyShape === shape.id;
                    return (
                      <button
                        key={shape.id}
                        type="button"
                        onClick={() => {
                          setBodyShape(shape.id);
                          setUseStandard(false);
                        }}
                        className={`p-4 rounded-3xl text-left border transition-all relative cursor-pointer ${
                          isSelected
                            ? 'bg-white border-[#403A34] ring-2 ring-[#403A34]/20 shadow-sm'
                            : 'bg-[#FAF8F5] border-[#E9DED2] hover:border-[#82917E]/60'
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <span className="text-[10px] uppercase tracking-wider text-[#82917E] font-semibold">
                              {shape.tagline}
                            </span>
                            <h3 className="font-serif text-base font-bold text-[#403A34] mt-0.5">
                              {shape.label}
                            </h3>
                          </div>
                          {isSelected && (
                            <span className="w-5 h-5 rounded-full bg-[#403A34] text-white flex items-center justify-center text-xs">
                              <Check className="w-3 h-3" />
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#675F56] mt-2 leading-relaxed">
                          {shape.description}
                        </p>
                      </button>
                    );
                  })}

                  {/* Standard Mannequin option card */}
                  <button
                    type="button"
                    onClick={() => setUseStandard(true)}
                    className={`p-4 rounded-3xl text-left border transition-all relative cursor-pointer ${
                      useStandard
                        ? 'bg-white border-[#403A34] ring-2 ring-[#403A34]/20 shadow-sm'
                        : 'bg-[#FAF8F5] border-[#E9DED2] hover:border-[#82917E]/60'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-[#82917E] font-semibold">
                          Universal Baseline
                        </span>
                        <h3 className="font-serif text-base font-bold text-[#403A34] mt-0.5">
                          Standard Fashion Model
                        </h3>
                      </div>
                      {useStandard && (
                        <span className="w-5 h-5 rounded-full bg-[#403A34] text-white flex items-center justify-center text-xs">
                          <Check className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#675F56] mt-2 leading-relaxed">
                      Classic atelier styling mannequin with balanced runway proportions.
                    </p>
                  </button>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-5 py-2.5 rounded-full text-xs font-medium text-[#675F56] hover:text-[#403A34] flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(4)}
                    className="px-6 py-2.5 rounded-full bg-[#403A34] text-white hover:bg-[#2A2521] text-xs font-semibold shadow-sm flex items-center gap-2 cursor-pointer"
                  >
                    <span>Preview My Muse</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: Live Mannequin Preview */}
            {step === 4 && (
              <div className="space-y-6">
                <div className="text-center space-y-1.5 max-w-lg mx-auto">
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#403A34]">
                    Meet Your Personal Muse
                  </h2>
                  <p className="text-xs sm:text-sm text-[#675F56]">
                    Here is your customized styling croquis. Clothing from your wardrobe will adapt to this silhouette.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center max-w-2xl mx-auto">
                  {/* Left: Mannequin Visual Silhouette */}
                  <div className="md:col-span-6 flex justify-center">
                    <div className="w-56 h-88 rounded-3xl bg-[#FAF8F5] border border-[#E9DED2] p-4 flex items-center justify-center relative shadow-inner overflow-hidden">
                      <svg
                        viewBox="0 0 400 900"
                        className="w-full h-full filter drop-shadow-md"
                        preserveAspectRatio="xMidYMid meet"
                      >
                        {/* Stand Base */}
                        <ellipse cx="200" cy="860" rx="90" ry="14" fill="#E9DED2" stroke="#403A34" strokeWidth="2.5" />
                        <line x1="200" y1="820" x2="200" y2="860" stroke="#403A34" strokeWidth="4" />

                        {/* Head & Neck */}
                        <ellipse cx="200" cy={previewGeometry.Y_head} rx="26" ry="34" fill="#EDE4DA" stroke="#9E9285" strokeWidth="2" />
                        <rect x="193" y={previewGeometry.Y_neck - 18} width="14" height="24" rx="7" fill="#EDE4DA" stroke="#9E9285" strokeWidth="2" />

                        {/* Torso & Arms */}
                        <path d={previewGeometry.torsoPath} fill="#EDE4DA" stroke="#9E9285" strokeWidth="2.5" />
                        <path d={previewGeometry.leftArmPath} fill="#EDE4DA" stroke="#9E9285" strokeWidth="2" />
                        <path d={previewGeometry.rightArmPath} fill="#EDE4DA" stroke="#9E9285" strokeWidth="2" />

                        {/* Legs */}
                        <path d={previewGeometry.leftLegPath} fill="#EDE4DA" stroke="#9E9285" strokeWidth="2" />
                        <path d={previewGeometry.rightLegPath} fill="#EDE4DA" stroke="#9E9285" strokeWidth="2" />

                        {/* Accent Muse Badge */}
                        <circle cx="200" cy={previewGeometry.Y_bust} r="3" fill="#82917E" />
                        <circle cx="200" cy={previewGeometry.Y_waist} r="3" fill="#82917E" />
                      </svg>
                    </div>
                  </div>

                  {/* Right: Profile Specifications */}
                  <div className="md:col-span-6 space-y-4">
                    <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] space-y-3">
                      <div className="flex items-center justify-between border-b border-[#E9DED2] pb-2">
                        <span className="text-xs uppercase tracking-wider text-[#82917E] font-semibold">
                          Muse Profile
                        </span>
                        <span className="text-xs font-serif font-bold text-[#403A34]">
                          {displayName || 'Muse'}
                        </span>
                      </div>

                      <div className="space-y-2 text-xs text-[#675F56]">
                        <div className="flex justify-between">
                          <span>Silhouette:</span>
                          <span className="font-semibold text-[#403A34] capitalize">
                            {useStandard ? 'Standard Model' : bodyShape.replace('-', ' ')}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Height:</span>
                          <span className="font-semibold text-[#403A34]">{height} cm</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Garment Fit:</span>
                          <span className="font-semibold text-[#403A34] capitalize">{preferredFit}</span>
                        </div>
                        {bust && waist && hips && (
                          <div className="flex justify-between">
                            <span>Measurements:</span>
                            <span className="font-semibold text-[#403A34]">{bust}-{waist}-{hips} cm</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="text-[11px] text-[#8E8478] italic leading-snug">
                      You can update your body profile at any time in "My Profile" from the sidebar navigation.
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="px-5 py-2.5 rounded-full text-xs font-medium text-[#675F56] hover:text-[#403A34] flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back to Shapes</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(5)}
                    className="px-6 py-2.5 rounded-full bg-[#403A34] text-white hover:bg-[#2A2521] text-xs font-semibold shadow-sm flex items-center gap-2 cursor-pointer"
                  >
                    <span>Looks Perfect • Continue</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 5: Welcome & Launch */}
            {step === 5 && (
              <div className="space-y-6 text-center max-w-md mx-auto py-4">
                <div className="w-16 h-16 rounded-3xl bg-[#FAF8F5] border border-[#E9DED2] text-[#82917E] flex items-center justify-center mx-auto shadow-sm">
                  <Sparkles className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <h2 className="font-serif text-3xl font-bold text-[#403A34]">
                    Welcome to Musewear, {displayName || 'Muse'}!
                  </h2>
                  <p className="text-xs sm:text-sm text-[#675F56] leading-relaxed">
                    Your digital wardrobe studio is prepared. You can now curate your collection, style outfits on your personal muse, and plan weekly looks.
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleCompleteOnboarding}
                    className="w-full py-3.5 rounded-full bg-[#403A34] text-white hover:bg-[#2A2521] text-sm font-semibold shadow-md hover:shadow-lg transition-all cursor-pointer"
                  >
                    Enter My Studio Dashboard
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="text-center text-xs text-[#8E8478] py-4">
        <span>Musewear • Milestone 2 • Your Wardrobe, Your Muse</span>
      </footer>
    </div>
  );
}
