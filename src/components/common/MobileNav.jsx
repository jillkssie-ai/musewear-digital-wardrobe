import React from 'react';
import { LayoutDashboard, Layers, PlusCircle } from 'lucide-react';
import { useWardrobe } from '../../context/WardrobeContext';

export default function MobileNav() {
  const { activeTab, navigate, items } = useWardrobe();

  const navItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
    },
    {
      id: 'wardrobe',
      label: 'Wardrobe',
      icon: Layers,
      badge: items.length,
    },
    {
      id: 'add',
      label: 'Add Piece',
      icon: PlusCircle,
    },
  ];

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E9DED2] px-4 py-2 safe-area-pb"
    >
      <div className="flex items-center justify-around max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            activeTab === item.id || (item.id === 'add' && activeTab === 'edit');
          return (
            <button
              key={item.id}
              onClick={() => navigate(item.id)}
              className={`flex flex-col items-center py-1.5 px-4 rounded-2xl transition-all ${
                isActive
                  ? 'text-[#403A34] font-semibold'
                  : 'text-[#675F56] hover:text-[#403A34]'
              }`}
            >
              <div className="relative">
                <Icon
                  className={`w-5 h-5 transition-transform ${
                    isActive ? 'scale-110 text-[#82917E]' : 'text-[#675F56]'
                  }`}
                />
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="absolute -top-1 -right-3.5 px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-[#82917E] text-white">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[11px] mt-1 tracking-tight">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
