import React from 'react';
import {
  Search,
  X,
  Filter,
  Grid,
  List,
  SlidersHorizontal,
  ChevronDown,
} from 'lucide-react';
import { useWardrobe } from '../../context/WardrobeContext';
import {
  PRESET_CATEGORIES,
  COLOR_PALETTE_PRESETS,
  PRESET_OCCASIONS,
} from '../../services/sampleData';

export default function FilterBar() {
  const {
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    selectedColor,
    setSelectedColor,
    selectedOccasion,
    setSelectedOccasion,
    sortBy,
    setSortBy,
    viewMode,
    setViewMode,
    resetFilters,
    filteredItems,
    items,
  } = useWardrobe();

  const isFiltered =
    searchTerm.trim() !== '' ||
    selectedCategory !== 'All' ||
    selectedColor !== 'All' ||
    selectedOccasion !== 'All';

  return (
    <div className="space-y-4 mb-8">
      {/* Search and Primary Controls Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1 max-w-lg">
          <Search className="w-4 h-4 text-[#675F56] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search wardrobe by name, color, fabric, brand..."
            className="w-full pl-11 pr-10 py-3 rounded-full bg-white border border-[#E9DED2] text-sm text-[#403A34] placeholder:text-[#8E8478] focus:outline-none focus:border-[#82917E] focus:ring-2 focus:ring-[#82917E]/20 transition-all"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-[#8E8478] hover:text-[#403A34] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Secondary controls: Occasion, Color, Sort, View mode */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Color Selector Dropdown */}
          <div className="relative">
            <select
              value={selectedColor}
              onChange={(e) => setSelectedColor(e.target.value)}
              className="appearance-none pl-3.5 pr-8 py-2.5 rounded-full bg-white border border-[#E9DED2] text-xs font-medium text-[#403A34] hover:border-[#82917E] focus:outline-none focus:border-[#82917E] cursor-pointer transition-colors"
            >
              <option value="All">All Colors</option>
              {COLOR_PALETTE_PRESETS.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#8E8478] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Occasion Selector Dropdown */}
          <div className="relative">
            <select
              value={selectedOccasion}
              onChange={(e) => setSelectedOccasion(e.target.value)}
              className="appearance-none pl-3.5 pr-8 py-2.5 rounded-full bg-white border border-[#E9DED2] text-xs font-medium text-[#403A34] hover:border-[#82917E] focus:outline-none focus:border-[#82917E] cursor-pointer transition-colors"
            >
              {PRESET_OCCASIONS.map((occ) => (
                <option key={occ} value={occ}>
                  {occ === 'All' ? 'All Occasions' : occ}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#8E8478] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Sort Dropdown */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none pl-3.5 pr-8 py-2.5 rounded-full bg-white border border-[#E9DED2] text-xs font-medium text-[#403A34] hover:border-[#82917E] focus:outline-none focus:border-[#82917E] cursor-pointer transition-colors"
            >
              <option value="newest">Newest Added</option>
              <option value="oldest">Oldest</option>
              <option value="name-asc">Name (A — Z)</option>
              <option value="name-desc">Name (Z — A)</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#8E8478] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* View Toggle */}
          <div className="flex items-center rounded-full bg-white border border-[#E9DED2] p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-[#403A34] text-white'
                  : 'text-[#675F56] hover:text-[#403A34]'
              }`}
              title="Grid View"
            >
              <Grid className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setViewMode('compact')}
              className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                viewMode === 'compact'
                  ? 'bg-[#403A34] text-white'
                  : 'text-[#675F56] hover:text-[#403A34]'
              }`}
              title="Compact View"
            >
              <List className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Category Pills (Horizontal Scrollable) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1.5 no-scrollbar">
        {PRESET_CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category;
          return (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-xs font-medium shrink-0 transition-all duration-200 cursor-pointer ${
                isSelected
                  ? 'bg-[#403A34] text-white shadow-xs'
                  : 'bg-white text-[#403A34] hover:bg-[#E9DED2]/50 border border-[#E9DED2]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Filter Stats & Reset Info */}
      <div className="flex items-center justify-between text-xs text-[#675F56] pt-1">
        <p>
          Showing <span className="font-semibold text-[#403A34]">{filteredItems.length}</span>{' '}
          of <span className="font-semibold text-[#403A34]">{items.length}</span> pieces
        </p>

        {isFiltered && (
          <button
            onClick={resetFilters}
            className="flex items-center gap-1.5 text-xs text-[#82917E] hover:text-[#403A34] font-medium transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            <span>Reset filters</span>
          </button>
        )}
      </div>
    </div>
  );
}
