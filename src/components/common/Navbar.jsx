import React from 'react';
import { Plus, Sparkles, Layers } from 'lucide-react';
import { useWardrobe } from '../../context/WardrobeContext';

export default function Navbar() {
  const { navigate, items, activeTab } = useWardrobe();

  return (
    <header className="lg:hidden sticky top-0 z-30 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#E9DED2] px-4 py-3">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Brand */}
        <div
          onClick={() => navigate('dashboard')}
          className="flex items-center gap-2.5 cursor-pointer"
        >
          <div className="w-8 h-8 rounded-xl bg-[#E9DED2] flex items-center justify-center text-[#403A34] shadow-xs">
            <span className="font-serif text-lg font-bold italic">M</span>
          </div>
          <div>
            <span className="font-serif text-xl font-bold tracking-tight text-[#403A34] leading-none block">
              Musewear
            </span>
            <span className="text-[9px] uppercase tracking-wider text-[#82917E] font-medium leading-none block">
              Your Wardrobe, Your Muse
            </span>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex items-center gap-2">
          {activeTab !== 'add' && activeTab !== 'edit' && (
            <button
              onClick={() => navigate('add')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#403A34] text-white text-xs font-medium shadow-sm hover:bg-[#2A2521] transition-all"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Piece</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
