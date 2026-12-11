import React from 'react';
import {
  Plus,
  Layers,
  Sparkles,
  TrendingUp,
  Tag,
  ArrowRight,
  Palette,
  Calendar,
  Heart,
  Clock,
  Compass,
} from 'lucide-react';
import { useWardrobe } from '../../context/WardrobeContext';
import { CLOTHING_CATEGORIES } from '../../services/sampleData';

export default function DashboardView() {
  const { stats, outfits, schedules, navigate, setSelectedCategory, setDetailItem, setEditingOutfit, userProfile } = useWardrobe();

  const handleCategoryClick = (catName) => {
    setSelectedCategory(catName);
    navigate('wardrobe');
  };

  const displayName = userProfile?.name || '';
  const greetingTitle = displayName ? `Welcome back, ${displayName}` : 'Welcome to Musewear';

  return (
    <div className="space-y-10 animate-fade-in pb-16">
      {/* Editorial Welcome Header */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#FAF8F5] via-[#F4EFEA] to-[#E9DED2] p-8 md:p-12 border border-[#E9DED2] shadow-sm">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 border border-[#E9DED2] text-[#82917E] text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Personal Digital Wardrobe & Styling Studio</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#403A34] tracking-tight leading-tight">
            {displayName ? (
              <>
                Welcome back, <span className="italic font-normal text-[#82917E]">{displayName}</span>
              </>
            ) : (
              <>
                Welcome to <span className="italic font-normal">Musewear</span>
              </>
            )}
          </h1>

          <p className="mt-3 text-base sm:text-lg text-[#675F56] font-light leading-relaxed">
            Your wardrobe, your muse. Curate a mindful collection of pieces, pair them into versatile lookbooks, and plan your weekly outfits with ease.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={() => navigate('outfits')}
              className="px-6 py-3 rounded-full bg-[#403A34] text-white hover:bg-[#2A2521] text-xs sm:text-sm font-medium shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#FAF8F5]" />
              <span>Style New Outfit</span>
            </button>

            <button
              onClick={() => navigate('calendar')}
              className="px-5 py-3 rounded-full bg-white text-[#403A34] hover:bg-[#FAF8F5] border border-[#E9DED2] text-xs sm:text-sm font-medium transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#82917E]" />
              <span>Outfit Calendar</span>
            </button>

            <button
              onClick={() => navigate('add')}
              className="px-5 py-3 rounded-full bg-white/80 text-[#403A34] hover:bg-white border border-[#E9DED2] text-xs sm:text-sm font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4 text-[#82917E]" />
              <span>Add Clothing</span>
            </button>

            <button
              onClick={() => navigate('profile')}
              className="px-4 py-3 rounded-full bg-white/60 hover:bg-white text-[#403A34] border border-[#E9DED2] text-xs sm:text-sm font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
              title="View and edit your personal profile and mannequin"
            >
              <span>My Muse Profile</span>
            </button>
          </div>
        </div>

        {/* Decorative background watermark */}
        <div className="absolute right-0 bottom-0 pointer-events-none select-none opacity-5 translate-x-10 translate-y-10">
          <span className="font-serif text-[240px] font-bold text-[#403A34]">
            M
          </span>
        </div>
      </section>

      {/* Feature Navigation Cards (Week 3 Suite) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Outfit Creator */}
        <div
          onClick={() => navigate('outfits')}
          className="p-6 rounded-3xl bg-white border border-[#E9DED2] hover:border-[#82917E] transition-all duration-300 cursor-pointer group shadow-2xs hover:shadow-sm"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] flex items-center justify-center text-[#82917E] group-hover:bg-[#82917E] group-hover:text-white transition-colors">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#E9DED2] text-[#403A34] font-semibold">
              {outfits.length} looks
            </span>
          </div>
          <h3 className="font-serif text-lg font-bold text-[#403A34] group-hover:text-[#82917E] transition-colors">
            Outfit Creator
          </h3>
          <p className="text-xs text-[#675F56] mt-1 leading-relaxed">
            Mix and match tops, bottoms, outerwear, shoes, and bags in an interactive visual canvas.
          </p>
          <div className="mt-4 flex items-center gap-1.5 text-xs text-[#82917E] font-medium">
            <span>Open styling studio</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </div>
        </div>

        {/* Card 2: Outfit Calendar */}
        <div
          onClick={() => navigate('calendar')}
          className="p-6 rounded-3xl bg-white border border-[#E9DED2] hover:border-[#82917E] transition-all duration-300 cursor-pointer group shadow-2xs hover:shadow-sm"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] flex items-center justify-center text-[#82917E] group-hover:bg-[#82917E] group-hover:text-white transition-colors">
              <Calendar className="w-5 h-5" />
            </div>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#E9DED2] text-[#403A34] font-semibold">
              {schedules.length} dates
            </span>
          </div>
          <h3 className="font-serif text-lg font-bold text-[#403A34] group-hover:text-[#82917E] transition-colors">
            Outfit Calendar
          </h3>
          <p className="text-xs text-[#675F56] mt-1 leading-relaxed">
            Schedule your looks onto calendar dates for upcoming meetings, dinners, and events.
          </p>
          <div className="mt-4 flex items-center gap-1.5 text-xs text-[#82917E] font-medium">
            <span>Plan weekly outfits</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </div>
        </div>

        {/* Card 3: Wardrobe Insights */}
        <div
          onClick={() => navigate('insights')}
          className="p-6 rounded-3xl bg-white border border-[#E9DED2] hover:border-[#82917E] transition-all duration-300 cursor-pointer group shadow-2xs hover:shadow-sm"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] flex items-center justify-center text-[#82917E] group-hover:bg-[#82917E] group-hover:text-white transition-colors">
              <TrendingUp className="w-5 h-5" />
            </div>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#E9DED2] text-[#403A34] font-semibold">
              Live data
            </span>
          </div>
          <h3 className="font-serif text-lg font-bold text-[#403A34] group-hover:text-[#82917E] transition-colors">
            Wardrobe Insights
          </h3>
          <p className="text-xs text-[#675F56] mt-1 leading-relaxed">
            Inspect category balance, color distribution, and rotation counts for your clothes.
          </p>
          <div className="mt-4 flex items-center gap-1.5 text-xs text-[#82917E] font-medium">
            <span>Explore analytics</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </section>

      {/* Stats Cards Section */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-serif text-2xl font-bold text-[#403A34]">
            Wardrobe Overview
          </h2>
          <span className="text-xs uppercase tracking-wider text-[#82917E] font-semibold">
            Live Collection
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {/* Total Clothes */}
          <div className="p-5 md:p-6 rounded-3xl bg-white border border-[#E9DED2] shadow-xs hover:border-[#82917E]/50 transition-colors">
            <div className="w-10 h-10 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] flex items-center justify-center text-[#82917E] mb-3">
              <Layers className="w-5 h-5" />
            </div>
            <p className="text-xs uppercase tracking-wider text-[#675F56] font-medium">
              Total Pieces
            </p>
            <p className="font-serif text-3xl md:text-4xl font-bold text-[#403A34] mt-1">
              {stats.totalItems}
            </p>
            <p className="text-xs text-[#82917E] mt-1 font-medium">
              {stats.totalItems > 0 ? 'Capsule collection active' : 'Start your collection'}
            </p>
          </div>

          {/* Categories Count */}
          <div className="p-5 md:p-6 rounded-3xl bg-white border border-[#E9DED2] shadow-xs hover:border-[#82917E]/50 transition-colors">
            <div className="w-10 h-10 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] flex items-center justify-center text-[#82917E] mb-3">
              <Tag className="w-5 h-5" />
            </div>
            <p className="text-xs uppercase tracking-wider text-[#675F56] font-medium">
              Categories
            </p>
            <p className="font-serif text-3xl md:text-4xl font-bold text-[#403A34] mt-1">
              {stats.totalCategories}
            </p>
            <p className="text-xs text-[#675F56] mt-1 truncate">
              Tops, bottoms, dresses & more
            </p>
          </div>

          {/* Saved Outfits */}
          <div className="p-5 md:p-6 rounded-3xl bg-white border border-[#E9DED2] shadow-xs hover:border-[#82917E]/50 transition-colors">
            <div className="w-10 h-10 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] flex items-center justify-center text-[#82917E] mb-3">
              <Sparkles className="w-5 h-5" />
            </div>
            <p className="text-xs uppercase tracking-wider text-[#675F56] font-medium">
              Styled Outfits
            </p>
            <p className="font-serif text-3xl md:text-4xl font-bold text-[#403A34] mt-1">
              {stats.savedOutfitsCount}
            </p>
            <p className="text-xs text-[#82917E] mt-1 font-medium">
              In lookbook collection
            </p>
          </div>

          {/* Versatility / Occasions */}
          <div className="p-5 md:p-6 rounded-3xl bg-white border border-[#E9DED2] shadow-xs hover:border-[#82917E]/50 transition-colors">
            <div className="w-10 h-10 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] flex items-center justify-center text-[#82917E] mb-3">
              <Palette className="w-5 h-5" />
            </div>
            <p className="text-xs uppercase tracking-wider text-[#675F56] font-medium">
              Occasions
            </p>
            <p className="font-serif text-3xl md:text-4xl font-bold text-[#403A34] mt-1">
              {Object.keys(stats.occasionCounts).length}
            </p>
            <p className="text-xs text-[#675F56] mt-1 truncate">
              Casual, work, evening & more
            </p>
          </div>
        </div>
      </section>

      {/* Featured Outfits Section */}
      {outfits.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#403A34]">
                Curated Outfits
              </h2>
              <p className="text-xs text-[#675F56]">
                Styled looks ready to wear and schedule
              </p>
            </div>

            <button
              onClick={() => navigate('outfits')}
              className="text-xs font-semibold text-[#82917E] hover:text-[#403A34] flex items-center gap-1 transition-colors cursor-pointer"
            >
              <span>View All ({outfits.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {outfits.slice(0, 3).map((outfit) => (
              <div
                key={outfit.id}
                onClick={() => {
                  setEditingOutfit(outfit);
                  navigate('outfits');
                }}
                className="p-4 rounded-3xl bg-white border border-[#E9DED2] hover:border-[#82917E] transition-all cursor-pointer group shadow-2xs hover:shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#FAF8F5] border border-[#E9DED2] text-[#82917E] uppercase tracking-wider">
                      {outfit.occasion || 'Everyday'}
                    </span>
                    {outfit.isFavorite && (
                      <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                    )}
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#403A34] group-hover:text-[#82917E] transition-colors truncate">
                    {outfit.name}
                  </h3>
                  {outfit.notes && (
                    <p className="text-xs text-[#675F56] italic mt-1 line-clamp-2">
                      “{outfit.notes}”
                    </p>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-[#E9DED2]/60 flex items-center justify-between text-xs text-[#82917E] font-medium">
                  <span>Edit in Studio</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Recently Added Pieces Section */}
      <section>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#403A34]">
              Recently Added Pieces
            </h2>
            <p className="text-xs text-[#675F56]">
              Latest additions to your personal wardrobe
            </p>
          </div>

          <button
            onClick={() => {
              setSelectedCategory('All');
              navigate('wardrobe');
            }}
            className="text-xs font-semibold text-[#82917E] hover:text-[#403A34] flex items-center gap-1 transition-colors cursor-pointer"
          >
            <span>View All ({stats.totalItems})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {stats.recentItems.length === 0 ? (
          <div className="text-center py-12 px-6 rounded-3xl bg-white border border-dashed border-[#E9DED2]">
            <p className="font-serif text-xl text-[#403A34] mb-2">
              Your wardrobe is waiting for its first muse.
            </p>
            <p className="text-xs text-[#675F56] max-w-sm mx-auto mb-4">
              Add your favorite coats, blouses, trousers, or dresses to start building your capsule collection.
            </p>
            <button
              onClick={() => navigate('add')}
              className="px-5 py-2.5 rounded-full bg-[#403A34] text-white text-xs font-medium hover:bg-[#2A2521] transition-all cursor-pointer"
            >
              Add First Piece
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
            {stats.recentItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setDetailItem(item)}
                className="group cursor-pointer rounded-2xl bg-white border border-[#E9DED2] p-3 hover:border-[#82917E] hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative aspect-3/4 rounded-xl overflow-hidden bg-[#FAF8F5] mb-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-2.5 left-2.5">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/90 backdrop-blur-xs text-[#403A34] shadow-xs">
                      {item.category}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="font-serif text-base font-semibold text-[#403A34] truncate group-hover:text-[#82917E] transition-colors">
                    {item.name}
                  </h3>
                  <div className="flex items-center justify-between mt-1 text-xs text-[#675F56]">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-black/10"
                        style={{ backgroundColor: item.colorHex || '#FAF8F5' }}
                      />
                      <span className="truncate">{item.color}</span>
                    </div>
                    {item.occasion && (
                      <span className="text-[11px] text-[#82917E] font-medium">
                        {item.occasion}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Browse By Category Cards */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#403A34]">
              Browse By Category
            </h2>
            <p className="text-xs text-[#675F56]">
              Jump straight to filtered items in your closet
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {CLOTHING_CATEGORIES.map((cat) => {
            const count = stats.categoryCounts[cat] || 0;
            return (
              <button
                key={cat}
                onClick={() => handleCategoryClick(cat)}
                className="group p-4 rounded-2xl bg-white border border-[#E9DED2] text-left hover:border-[#82917E] hover:bg-[#FAF8F5] transition-all duration-200 cursor-pointer"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-serif text-lg font-semibold text-[#403A34] group-hover:text-[#82917E] transition-colors">
                    {cat}
                  </span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      count > 0
                        ? 'bg-[#E9DED2] text-[#403A34]'
                        : 'bg-stone-100 text-stone-400'
                    }`}
                  >
                    {count}
                  </span>
                </div>
                <p className="text-xs text-[#675F56] flex items-center gap-1">
                  <span>Explore category</span>
                  <ArrowRight className="w-3 h-3 text-[#82917E] opacity-0 group-hover:opacity-100 transition-opacity" />
                </p>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
