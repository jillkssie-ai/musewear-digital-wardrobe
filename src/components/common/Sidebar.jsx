import React from 'react';
import {
  LayoutDashboard,
  Layers,
  PlusCircle,
  RotateCcw,
  Sparkles,
  Heart,
  Compass,
} from 'lucide-react';
import { useWardrobe } from '../../context/WardrobeContext';

export default function Sidebar() {
  const { activeTab, navigate, items, restoreSamples } = useWardrobe();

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
      id: 'add',
      label: 'Add Clothing',
      icon: PlusCircle,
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
          className="cursor-pointer group mb-10 block"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#E9DED2] flex items-center justify-center text-[#403A34] shadow-sm group-hover:bg-[#82917E] group-hover:text-white transition-all duration-300">
              {/* Monogram M with subtle hanger loop */}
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

        {/* Main Navigation */}
        <nav className="space-y-2">
          <p className="text-[11px] uppercase tracking-wider text-[#675F56]/70 font-semibold px-3 mb-2">
            Curate & Explore
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              activeTab === item.id || (item.id === 'add' && activeTab === 'edit');
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-[#403A34] text-white shadow-md shadow-[#403A34]/10 translate-x-1'
                    : 'text-[#403A34] hover:bg-[#E9DED2]/60 hover:text-[#2A2521]'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? 'text-[#FAF8F5]' : 'text-[#82917E]'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>
                {item.badge !== null && (
                  <span
                    className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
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
        <div className="mt-10 p-4 rounded-2xl bg-white/70 border border-[#E9DED2]/80 backdrop-blur-sm">
          <div className="flex items-center gap-2 text-[#82917E] text-xs font-semibold uppercase tracking-wider mb-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Capsule Philosophy</span>
          </div>
          <p className="font-serif italic text-sm text-[#403A34] leading-snug">
            “Dress simply, choose intentionally, and let every piece tell your story.”
          </p>
        </div>
      </div>

      {/* Sidebar Footer with Capsule Health and reset */}
      <div className="pt-6 border-t border-[#E9DED2] space-y-3">
        <div className="flex items-center justify-between text-xs text-[#675F56]">
          <span>Wardrobe Collection</span>
          <span className="font-semibold text-[#403A34]">
            {items.length} {items.length === 1 ? 'Piece' : 'Pieces'}
          </span>
        </div>

        <button
          onClick={() => {
            if (
              window.confirm(
                'Restore the 10 original curated sample items? This will reset custom additions.'
              )
            ) {
              restoreSamples();
            }
          }}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-medium text-[#675F56] hover:text-[#403A34] hover:bg-[#E9DED2]/50 transition-colors"
          title="Restore 10 curated starter pieces"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#82917E]" />
          <span>Reset to Sample Collection</span>
        </button>

        <p className="text-[10px] text-center text-[#8E8478] pt-1">
          Milestone 1 • Week 2 Edition
        </p>
      </div>
    </aside>
  );
}
