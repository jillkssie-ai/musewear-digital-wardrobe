import React from 'react';
import {
  LayoutDashboard,
  Layers,
  PlusCircle,
  RotateCcw,
  Sparkles,
  Calendar,
  TrendingUp,
  User,
} from 'lucide-react';
import { useWardrobe } from '../../context/WardrobeContext';

export default function Sidebar() {
  const { activeTab, navigate, items, outfits, schedules, restoreSamples, userProfile } = useWardrobe();

  const navItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      badge: null,
    },
    {
      id: 'wardrobe',
      label: 'My Wardrobe',
      icon: Layers,
      badge: items.length,
    },
    {
      id: 'outfits',
      label: 'Outfit Creator',
      icon: Sparkles,
      badge: outfits.length > 0 ? outfits.length : null,
    },
    {
      id: 'calendar',
      label: 'Outfit Calendar',
      icon: Calendar,
      badge: schedules.length > 0 ? schedules.length : null,
    },
    {
      id: 'insights',
      label: 'Wardrobe Insights',
      icon: TrendingUp,
      badge: null,
    },
    {
      id: 'profile',
      label: 'My Profile',
      icon: User,
      badge: null,
    },
  ];

  return (
    <aside
      aria-label="Sidebar Navigation"
      className="hidden lg:flex lg:flex-col lg:w-72 lg:fixed lg:inset-y-0 bg-[#FAF8F5] border-r border-[#E9DED2] px-6 py-8 z-30 justify-between select-none"
    >
      <div>
        {/* Brand Header */}
        <div
          onClick={() => navigate('dashboard')}
          className="cursor-pointer group mb-8 block"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#E9DED2] flex items-center justify-center text-[#403A34] shadow-sm group-hover:bg-[#82917E] group-hover:text-white transition-all duration-300">
              <span className="font-serif text-2xl font-bold italic tracking-tight">
                M
              </span>
            </div>
            <div>
              <h1 className="font-serif text-2xl font-bold tracking-tight text-[#403A34] leading-tight">
                Musewear
              </h1>
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#82917E] font-medium">
                Your Wardrobe, Your Muse
              </p>
            </div>
          </div>
        </div>

        {/* Quick Add Piece Button */}
        <div className="mb-6">
          <button
            onClick={() => navigate('add')}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-2xl bg-[#403A34] text-white hover:bg-[#2A2521] text-xs font-semibold shadow-sm hover:shadow-md transition-all cursor-pointer"
          >
            <PlusCircle className="w-4 h-4 text-[#FAF8F5]" />
            <span>Add Clothing Piece</span>
          </button>
        </div>

        {/* Main Navigation */}
        <nav className="space-y-1.5">
          <p className="text-[11px] uppercase tracking-wider text-[#675F56]/70 font-semibold px-3 mb-2">
            Capsule Studio
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-sm font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#403A34] text-white shadow-md shadow-[#403A34]/10 translate-x-1'
                    : 'text-[#403A34] hover:bg-[#E9DED2]/60 hover:text-[#2A2521]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? 'text-[#FAF8F5]' : 'text-[#82917E]'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>
                {item.badge !== null && (
                  <span
                    className={`text-[11px] px-2 py-0.2 rounded-full font-semibold ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-[#E9DED2] text-[#403A34]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Style Editorial Note */}
        <div className="mt-8 p-3.5 rounded-2xl bg-white/70 border border-[#E9DED2]/80 backdrop-blur-sm">
          <div className="flex items-center gap-2 text-[#82917E] text-xs font-semibold uppercase tracking-wider mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Capsule Mindset</span>
          </div>
          <p className="font-serif italic text-xs text-[#403A34] leading-snug">
            “Dress simply, choose intentionally, and let every piece tell your story.”
          </p>
        </div>
      </div>

      {/* Sidebar Footer with Capsule Health and reset */}
      <div className="pt-4 border-t border-[#E9DED2] space-y-2.5">
        {/* User Profile Mini Card */}
        <div
          onClick={() => navigate('profile')}
          className="p-2.5 rounded-2xl bg-white/70 hover:bg-white border border-[#E9DED2] flex items-center justify-between cursor-pointer transition-colors"
          title="Click to view and edit profile"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-full bg-[#E9DED2] text-[#403A34] flex items-center justify-center text-xs font-serif font-bold shrink-0">
              {userProfile?.name ? userProfile.name.charAt(0).toUpperCase() : 'M'}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#403A34] truncate">
                {userProfile?.name || 'My Muse Profile'}
              </p>
              <p className="text-[10px] text-[#82917E] truncate">
                {userProfile?.isGuest ? 'Guest Mode' : 'Local Studio'}
              </p>
            </div>
          </div>
          <span className="text-[10px] text-[#82917E] font-medium px-2 py-0.5 rounded-full bg-[#FAF8F5] border border-[#E9DED2]">
            Edit
          </span>
        </div>

        <div className="flex items-center justify-between text-xs text-[#675F56]">
          <span>Wardrobe & Outfits</span>
          <span className="font-semibold text-[#403A34]">
            {items.length} pcs • {outfits.length} looks
          </span>
        </div>

        <button
          onClick={() => {
            if (
              window.confirm(
                'Restore the curated sample wardrobe collection and outfits? This will reset custom additions.'
              )
            ) {
              restoreSamples();
            }
          }}
          className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-[11px] font-medium text-[#675F56] hover:text-[#403A34] hover:bg-[#E9DED2]/50 transition-colors cursor-pointer"
          title="Restore sample pieces and outfits"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#82917E]" />
          <span>Reset Sample Collection</span>
        </button>

        <p className="text-[10px] text-center text-[#8E8478]">
          Musewear • Complete University Assignment
        </p>
      </div>
    </aside>
  );
}
