import React from 'react';
import {
  BarChart3,
  TrendingUp,
  Sparkles,
  Layers,
  Heart,
  Calendar,
  Palette,
  Tag,
  CheckCircle2,
  Award,
  ArrowRight,
  Shirt,
} from 'lucide-react';
import { useWardrobe } from '../../context/WardrobeContext';

export default function WardrobeInsightsView() {
  const { insights, navigate, setDetailItem } = useWardrobe();

  return (
    <div className="space-y-10 animate-fade-in pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs text-[#82917E] uppercase tracking-wider font-semibold mb-1">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Capsule Intelligence</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#403A34] tracking-tight">
            Wardrobe Insights
          </h1>
          <p className="text-xs sm:text-sm text-[#675F56] mt-0.5">
            Real-time analytics, category balance, color harmony, and rotation metrics.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => navigate('outfits')}
            className="px-4 py-2 rounded-full bg-white hover:bg-[#FAF8F5] border border-[#E9DED2] text-xs font-semibold text-[#403A34] shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#82917E]" />
            <span>Style Outfits</span>
          </button>
          <button
            onClick={() => navigate('calendar')}
            className="px-4 py-2 rounded-full bg-[#403A34] hover:bg-[#2A2521] text-xs font-semibold text-white shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>View Calendar</span>
          </button>
        </div>
      </div>

      {/* Top Level Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {/* Total Pieces */}
        <div className="p-5 rounded-3xl bg-white border border-[#E9DED2] shadow-xs hover:border-[#82917E] transition-colors">
          <div className="w-9 h-9 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] flex items-center justify-center text-[#82917E] mb-2.5">
            <Layers className="w-4 h-4" />
          </div>
          <p className="text-[11px] uppercase tracking-wider text-[#675F56] font-medium">
            Total Clothes
          </p>
          <p className="font-serif text-3xl font-bold text-[#403A34] mt-1">
            {insights.totalClothes}
          </p>
          <p className="text-[11px] text-[#82917E] mt-0.5 font-medium">
            Active wardrobe pieces
          </p>
        </div>

        {/* Saved Outfits */}
        <div className="p-5 rounded-3xl bg-white border border-[#E9DED2] shadow-xs hover:border-[#82917E] transition-colors">
          <div className="w-9 h-9 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] flex items-center justify-center text-[#82917E] mb-2.5">
            <Sparkles className="w-4 h-4" />
          </div>
          <p className="text-[11px] uppercase tracking-wider text-[#675F56] font-medium">
            Saved Outfits
          </p>
          <p className="font-serif text-3xl font-bold text-[#403A34] mt-1">
            {insights.totalOutfits}
          </p>
          <p className="text-[11px] text-[#82917E] mt-0.5 font-medium">
            Curated lookbooks
          </p>
        </div>

        {/* Favorite Outfits */}
        <div className="p-5 rounded-3xl bg-white border border-[#E9DED2] shadow-xs hover:border-[#82917E] transition-colors">
          <div className="w-9 h-9 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] flex items-center justify-center text-rose-500 mb-2.5">
            <Heart className="w-4 h-4 fill-rose-500" />
          </div>
          <p className="text-[11px] uppercase tracking-wider text-[#675F56] font-medium">
            Favorite Outfits
          </p>
          <p className="font-serif text-3xl font-bold text-[#403A34] mt-1">
            {insights.favoriteOutfitsCount}
          </p>
          <p className="text-[11px] text-[#675F56] mt-0.5">
            Starred signatures
          </p>
        </div>

        {/* Scheduled Dates */}
        <div className="p-5 rounded-3xl bg-white border border-[#E9DED2] shadow-xs hover:border-[#82917E] transition-colors">
          <div className="w-9 h-9 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] flex items-center justify-center text-[#82917E] mb-2.5">
            <Calendar className="w-4 h-4" />
          </div>
          <p className="text-[11px] uppercase tracking-wider text-[#675F56] font-medium">
            Scheduled Dates
          </p>
          <p className="font-serif text-3xl font-bold text-[#403A34] mt-1">
            {insights.scheduledDatesCount}
          </p>
          <p className="text-[11px] text-[#675F56] mt-0.5">
            On outfit calendar
          </p>
        </div>

        {/* Capsule Efficiency Ratio */}
        <div className="p-5 rounded-3xl bg-white border border-[#E9DED2] shadow-xs hover:border-[#82917E] transition-colors col-span-2 md:col-span-1">
          <div className="w-9 h-9 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] flex items-center justify-center text-[#82917E] mb-2.5">
            <Award className="w-4 h-4" />
          </div>
          <p className="text-[11px] uppercase tracking-wider text-[#675F56] font-medium">
            Versatility Ratio
          </p>
          <p className="font-serif text-3xl font-bold text-[#403A34] mt-1">
            {insights.capsuleRatio}x
          </p>
          <p className="text-[11px] text-[#82917E] mt-0.5 font-medium">
            Outfits per piece
          </p>
        </div>
      </div>

      {/* Row 2: Category Breakdown & Color Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Category Breakdown (6 cols) */}
        <div className="lg:col-span-6 p-6 md:p-8 rounded-3xl bg-white border border-[#E9DED2] shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif text-xl font-bold text-[#403A34]">
                Categories Breakdown
              </h3>
              <p className="text-xs text-[#675F56] mt-0.5">
                Proportion of wardrobe across garments & accessories
              </p>
            </div>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#FAF8F5] border border-[#E9DED2] text-[#82917E] font-semibold">
              {insights.categoryBreakdown.length} Categories
            </span>
          </div>

          <div className="space-y-4">
            {insights.categoryBreakdown.length === 0 ? (
              <p className="text-xs text-[#675F56] py-4 text-center">
                No items in wardrobe yet.
              </p>
            ) : (
              insights.categoryBreakdown.map((item) => (
                <div key={item.category} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#403A34]">{item.category}</span>
                    <span className="text-[#675F56]">
                      <strong className="text-[#403A34]">{item.count}</strong> pieces ({item.percentage}%)
                    </span>
                  </div>
                  {/* Visual Bar */}
                  <div className="w-full h-2.5 rounded-full bg-[#FAF8F5] border border-[#E9DED2]/60 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#82917E] transition-all duration-700 ease-out"
                      style={{ width: `${Math.max(item.percentage, 4)}%` }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Color Palette Breakdown (6 cols) */}
        <div className="lg:col-span-6 p-6 md:p-8 rounded-3xl bg-white border border-[#E9DED2] shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif text-xl font-bold text-[#403A34]">
                Most Common Colors
              </h3>
              <p className="text-xs text-[#675F56] mt-0.5">
                Distribution of colorways in your personal palette
              </p>
            </div>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#FAF8F5] border border-[#E9DED2] text-[#82917E] font-semibold">
              {insights.colorBreakdown.length} Shades
            </span>
          </div>

          <div className="space-y-3.5">
            {insights.colorBreakdown.length === 0 ? (
              <p className="text-xs text-[#675F56] py-4 text-center">
                No color data available yet.
              </p>
            ) : (
              insights.colorBreakdown.slice(0, 6).map((col) => (
                <div
                  key={col.color}
                  className="flex items-center justify-between p-2.5 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2]/70"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="w-6 h-6 rounded-full border border-black/15 shadow-2xs shrink-0"
                      style={{ backgroundColor: col.colorHex }}
                    />
                    <div>
                      <p className="text-xs font-semibold text-[#403A34]">
                        {col.color}
                      </p>
                      <p className="text-[10px] text-[#8E8478] uppercase font-mono">
                        {col.colorHex}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-bold text-[#403A34]">
                      {col.count} {col.count === 1 ? 'item' : 'items'}
                    </span>
                    <span className="text-[11px] text-[#82917E] font-medium block">
                      {col.percentage}% of wardrobe
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Row 3: Most Frequently Scheduled Clothing Items */}
      <div className="p-6 md:p-8 rounded-3xl bg-white border border-[#E9DED2] shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-serif text-xl font-bold text-[#403A34]">
              Most Frequently Scheduled Clothing Items
            </h3>
            <p className="text-xs text-[#675F56] mt-0.5">
              Calculated live from your calendar wear schedules
            </p>
          </div>

          <span className="text-xs text-[#82917E] font-medium">
            Based on {insights.scheduledDatesCount} calendar entries
          </span>
        </div>

        {insights.mostScheduledItems.length === 0 ? (
          <div className="py-12 px-4 rounded-2xl bg-[#FAF8F5] border border-dashed border-[#E9DED2] text-center">
            <Calendar className="w-10 h-10 text-[#82917E] mx-auto mb-2 opacity-50" />
            <p className="font-serif text-base text-[#403A34]">
              No clothing rotation data yet.
            </p>
            <p className="text-xs text-[#675F56] mt-1 max-w-sm mx-auto">
              Schedule your saved outfits onto days in the Outfit Calendar to see which pieces are your most loved go-to essentials.
            </p>
            <button
              onClick={() => navigate('calendar')}
              className="mt-4 px-4 py-2 rounded-full bg-[#403A34] text-white text-xs font-medium hover:bg-[#2A2521] transition-all cursor-pointer"
            >
              Open Outfit Calendar
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {insights.mostScheduledItems.map(({ item, timesScheduled }, index) => (
              <div
                key={item.id}
                onClick={() => setDetailItem(item)}
                className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] hover:border-[#82917E] transition-all flex items-center gap-3.5 cursor-pointer group shadow-2xs"
              >
                {/* Rank Badge */}
                <span className="w-6 h-6 rounded-full bg-[#E9DED2] text-[#403A34] text-[11px] font-bold flex items-center justify-center shrink-0">
                  #{index + 1}
                </span>

                {/* Thumbnail */}
                <div className="w-14 h-14 rounded-xl overflow-hidden bg-white border border-[#E9DED2]/60 shrink-0">
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <span className="text-[10px] uppercase tracking-wider text-[#82917E] font-semibold">
                    {item.category}
                  </span>
                  <h4 className="font-serif text-sm font-semibold text-[#403A34] truncate group-hover:text-[#82917E] transition-colors">
                    {item.name}
                  </h4>
                  <p className="text-xs text-[#675F56] font-medium mt-0.5">
                    Scheduled <strong className="text-[#403A34]">{timesScheduled}</strong> {timesScheduled === 1 ? 'time' : 'times'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Row 4: Occasion Versatility & Capsule Tips */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Outfits Occasion Distribution */}
        <div className="lg:col-span-6 p-6 md:p-8 rounded-3xl bg-white border border-[#E9DED2] shadow-xs space-y-5">
          <h3 className="font-serif text-xl font-bold text-[#403A34]">
            Occasion Versatility
          </h3>
          <p className="text-xs text-[#675F56]">
            How your styled outfits are distributed across lifestyle needs
          </p>

          <div className="space-y-3 pt-2">
            {insights.outfitOccasions.length === 0 ? (
              <p className="text-xs text-[#675F56] text-center py-4">
                No outfits styled yet.
              </p>
            ) : (
              insights.outfitOccasions.map((item) => (
                <div key={item.occasion} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#403A34]">{item.occasion}</span>
                    <span className="text-[#675F56]">
                      {item.count} {item.count === 1 ? 'outfit' : 'outfits'} ({item.percentage}%)
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#FAF8F5] border border-[#E9DED2]/60 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#403A34] transition-all duration-700 ease-out"
                      style={{ width: `${Math.max(item.percentage, 5)}%` }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Capsule Harmony Note */}
        <div className="lg:col-span-6 p-6 md:p-8 rounded-3xl bg-gradient-to-br from-[#FAF8F5] via-[#F4EFEA] to-[#E9DED2] border border-[#E9DED2] shadow-xs flex flex-col justify-between">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs text-[#82917E] uppercase tracking-wider font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Capsule Philosophy</span>
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#403A34] leading-snug">
              Mindful Wardrobe Curation
            </h3>
            <p className="text-xs sm:text-sm text-[#675F56] leading-relaxed">
              A balanced capsule wardrobe typically features a 1:3 ratio between foundational items (neutral bottoms and outerwear) and expressive pieces (tops, silk blouses, and accessories). Your current collection has a versatility ratio of <strong>{insights.capsuleRatio}x</strong>, proving that intentional dressing unlocks endless combinations without closet clutter.
            </p>
          </div>

          <div className="pt-6 border-t border-[#E9DED2]/80 mt-6 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="text-[#82917E] font-medium flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>Calculated dynamically from real closet data</span>
            </span>
            <button
              onClick={() => navigate('wardrobe')}
              className="text-[#403A34] hover:text-[#82917E] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
            >
              <span>Explore Pieces</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
