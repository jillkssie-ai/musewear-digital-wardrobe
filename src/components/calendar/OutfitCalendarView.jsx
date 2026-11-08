import React, { useState, useMemo } from 'react';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Plus,
  Trash2,
  Sparkles,
  Check,
  X,
  Layers,
  ArrowRight,
  Clock,
  Tag,
  Edit3,
} from 'lucide-react';
import { useWardrobe } from '../../context/WardrobeContext';

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export default function OutfitCalendarView() {
  const {
    outfits,
    schedules,
    scheduleOutfit,
    removeSchedule,
    resolveOutfitPieces,
    navigate,
    setEditingOutfit,
  } = useWardrobe();

  // Current view date (year & month)
  const [currentDate, setCurrentDate] = useState(() => new Date());

  // Modal for scheduling an outfit on a clicked date
  const [activeDateModal, setActiveDateModal] = useState(null); // 'YYYY-MM-DD'
  const [scheduleNotes, setScheduleNotes] = useState('');
  const [isChangingOutfit, setIsChangingOutfit] = useState(false);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Today's formatted string 'YYYY-MM-DD'
  const todayStr = useMemo(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }, []);

  // Map of schedules by date 'YYYY-MM-DD' -> schedule record
  const scheduleMap = useMemo(() => {
    const map = new Map();
    schedules.forEach((s) => {
      map.set(s.date, s);
    });
    return map;
  }, [schedules]);

  // Outfits lookup map
  const outfitsMap = useMemo(() => {
    const map = new Map();
    outfits.forEach((o) => {
      map.set(o.id, o);
    });
    return map;
  }, [outfits]);

  // Calendar grid calculation
  const calendarDays = useMemo(() => {
    const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 = Sun
    const daysInCurrentMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const days = [];

    // Prev month padding
    for (let i = firstDayOfMonth - 1; i >= 0; i--) {
      const dayNum = daysInPrevMonth - i;
      const prevMonth = month === 0 ? 11 : month - 1;
      const prevYear = month === 0 ? year - 1 : year;
      const dateStr = `${prevYear}-${String(prevMonth + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
      days.push({
        dateStr,
        dayNum,
        isCurrentMonth: false,
      });
    }

    // Current month days
    for (let d = 1; d <= daysInCurrentMonth; d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      days.push({
        dateStr,
        dayNum: d,
        isCurrentMonth: true,
      });
    }

    // Next month padding to fill grid (up to multiple of 7)
    const remaining = (7 - (days.length % 7)) % 7;
    for (let d = 1; d <= remaining; d++) {
      const nextMonth = month === 11 ? 0 : month + 1;
      const nextYear = month === 11 ? year + 1 : year;
      const dateStr = `${nextYear}-${String(nextMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      days.push({
        dateStr,
        dayNum: d,
        isCurrentMonth: false,
      });
    }

    return days;
  }, [year, month]);

  // Navigation handlers
  const handlePrevMonth = () => {
    setCurrentDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const handleToday = () => {
    const now = new Date();
    setCurrentDate(new Date(now.getFullYear(), now.getMonth(), 1));
    setActiveDateModal(todayStr);
  };

  // Open date modal
  const handleOpenDateModal = (dateStr) => {
    const existing = scheduleMap.get(dateStr);
    setScheduleNotes(existing?.notes || '');
    setIsChangingOutfit(false);
    setActiveDateModal(dateStr);
  };

  // Assign outfit
  const handleAssignOutfit = async (outfitId) => {
    if (!activeDateModal) return;
    await scheduleOutfit(activeDateModal, outfitId, scheduleNotes);
    setIsChangingOutfit(false);
  };

  // Remove outfit from active date
  const handleRemoveActiveSchedule = async () => {
    if (!activeDateModal) return;
    await removeSchedule(activeDateModal);
    setIsChangingOutfit(false);
  };

  // Scheduled outfit for active date modal
  const activeSchedule = activeDateModal ? scheduleMap.get(activeDateModal) : null;
  const activeOutfit = activeSchedule ? outfitsMap.get(activeSchedule.outfitId) : null;
  const activePieces = activeOutfit ? resolveOutfitPieces(activeOutfit) : null;

  // Formatted date string for modal title
  const formattedActiveDate = useMemo(() => {
    if (!activeDateModal) return '';
    const [y, m, d] = activeDateModal.split('-').map(Number);
    const dateObj = new Date(y, m - 1, d);
    return dateObj.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  }, [activeDateModal]);

  return (
    <div className="space-y-8 animate-fade-in pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs text-[#82917E] uppercase tracking-wider font-semibold mb-1">
            <CalendarIcon className="w-3.5 h-3.5" />
            <span>Wardrobe Planner</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#403A34] tracking-tight">
            Outfit Calendar
          </h1>
          <p className="text-xs sm:text-sm text-[#675F56] mt-0.5">
            Plan your daily looks in advance, coordinate outfits for events, and track wear history.
          </p>
        </div>

        {/* Month Navigation Controls */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={handleToday}
            className="px-4 py-2 rounded-full bg-white hover:bg-[#FAF8F5] border border-[#E9DED2] text-xs font-semibold text-[#403A34] shadow-xs transition-colors cursor-pointer"
          >
            Today
          </button>

          <div className="flex items-center rounded-full bg-white border border-[#E9DED2] p-1 shadow-xs">
            <button
              onClick={handlePrevMonth}
              className="p-1.5 rounded-full hover:bg-[#FAF8F5] text-[#403A34] transition-colors cursor-pointer"
              title="Previous Month"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-serif text-sm font-semibold text-[#403A34] px-3 min-w-[140px] text-center">
              {MONTH_NAMES[month]} {year}
            </span>
            <button
              onClick={handleNextMonth}
              className="p-1.5 rounded-full hover:bg-[#FAF8F5] text-[#403A34] transition-colors cursor-pointer"
              title="Next Month"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Calendar Card */}
      <div className="p-4 sm:p-6 md:p-8 rounded-3xl bg-white border border-[#E9DED2] shadow-xs">
        {/* Days of week header */}
        <div className="grid grid-cols-7 gap-2 mb-3">
          {DAYS_OF_WEEK.map((day) => (
            <div
              key={day}
              className="text-center text-xs uppercase tracking-wider font-semibold text-[#82917E] py-2"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-2 sm:gap-3">
          {calendarDays.map((day) => {
            const isToday = day.dateStr === todayStr;
            const schedule = scheduleMap.get(day.dateStr);
            const scheduledOutfit = schedule ? outfitsMap.get(schedule.outfitId) : null;
            const pieces = scheduledOutfit ? resolveOutfitPieces(scheduledOutfit) : null;

            return (
              <div
                key={day.dateStr}
                onClick={() => handleOpenDateModal(day.dateStr)}
                className={`relative min-h-[95px] sm:min-h-[125px] p-2 sm:p-2.5 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between group ${
                  day.isCurrentMonth
                    ? isToday
                      ? 'bg-[#F4EFEA] border-[#82917E] ring-2 ring-[#82917E]/40 shadow-xs'
                      : scheduledOutfit
                      ? 'bg-[#FAF8F5] border-[#82917E]/50 hover:border-[#82917E] hover:shadow-xs'
                      : 'bg-white border-[#E9DED2]/80 hover:border-[#82917E] hover:bg-[#FAF8F5]'
                    : 'bg-[#FAF8F5]/30 border-dashed border-[#E9DED2]/50 text-stone-400 opacity-60'
                }`}
              >
                {/* Day Header (Number + Today pill) */}
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-semibold ${
                      isToday
                        ? 'w-6 h-6 rounded-full bg-[#82917E] text-white flex items-center justify-center text-[11px] shadow-xs'
                        : day.isCurrentMonth
                        ? 'text-[#403A34]'
                        : 'text-stone-400'
                    }`}
                  >
                    {day.dayNum}
                  </span>

                  {isToday && (
                    <span className="hidden sm:inline-block text-[9px] uppercase tracking-wider text-[#82917E] font-bold">
                      Today
                    </span>
                  )}

                  {!scheduledOutfit && day.isCurrentMonth && (
                    <span className="opacity-0 group-hover:opacity-100 text-[#82917E] transition-opacity">
                      <Plus className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>

                {/* Scheduled Outfit Preview inside Cell */}
                {scheduledOutfit ? (
                  <div className="mt-1.5 p-1 sm:p-1.5 rounded-xl bg-white border border-[#E9DED2] shadow-2xs">
                    <div className="flex items-center gap-1.5">
                      {/* Mini piece thumbnail preview */}
                      <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-md overflow-hidden bg-[#FAF8F5] shrink-0 border border-[#E9DED2]/60 flex items-center justify-center">
                        {pieces?.top?.image ? (
                          <img
                            src={pieces.top.image}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        ) : pieces?.dress?.image ? (
                          <img
                            src={pieces.dress.image}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Sparkles className="w-3 h-3 text-[#82917E]" />
                        )}
                      </div>
                      <p className="font-serif text-[11px] sm:text-xs font-semibold text-[#403A34] truncate leading-tight">
                        {scheduledOutfit.name}
                      </p>
                    </div>

                    {scheduledOutfit.occasion && (
                      <span className="hidden sm:inline-block text-[9px] text-[#82917E] font-medium truncate mt-0.5">
                        • {scheduledOutfit.occasion}
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="flex-1 flex items-center justify-center">
                    <span className="text-[10px] text-stone-300 group-hover:text-[#82917E] transition-colors">
                      —
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ==========================================================
          UPCOMING SCHEDULE AGENDA STRIP
          ========================================================== */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#403A34]">
            Upcoming Scheduled Outfits
          </h2>
          <span className="text-xs text-[#82917E] font-semibold">
            {schedules.length} dates planned
          </span>
        </div>

        {schedules.length === 0 ? (
          <div className="p-6 rounded-3xl bg-white border border-dashed border-[#E9DED2] text-center">
            <p className="font-serif text-base text-[#403A34]">
              No dates scheduled yet.
            </p>
            <p className="text-xs text-[#675F56] mt-0.5">
              Click any date on the calendar above to assign one of your saved outfits.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {[...schedules]
              .sort((a, b) => a.date.localeCompare(b.date))
              .slice(0, 6)
              .map((sched) => {
                const outfit = outfitsMap.get(sched.outfitId);
                const pieces = outfit ? resolveOutfitPieces(outfit) : null;
                const [y, m, d] = sched.date.split('-').map(Number);
                const dateObj = new Date(y, m - 1, d);
                const dateLabel = dateObj.toLocaleDateString('en-US', {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                });

                return (
                  <div
                    key={sched.date}
                    onClick={() => handleOpenDateModal(sched.date)}
                    className="p-3.5 rounded-2xl bg-white border border-[#E9DED2] hover:border-[#82917E] transition-all flex items-center gap-3.5 cursor-pointer shadow-xs"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] border border-[#E9DED2] shrink-0 flex flex-col items-center justify-center text-[#403A34]">
                      <span className="text-[10px] uppercase font-bold text-[#82917E]">
                        {MONTH_NAMES[m - 1].slice(0, 3)}
                      </span>
                      <span className="font-serif text-base font-bold leading-none">
                        {d}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] text-[#8E8478] font-medium">
                        {dateLabel}
                      </p>
                      <h4 className="font-serif text-sm font-semibold text-[#403A34] truncate">
                        {outfit ? outfit.name : 'Unknown Outfit'}
                      </h4>
                      {sched.notes && (
                        <p className="text-[11px] text-[#675F56] italic truncate">
                          “{sched.notes}”
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeSchedule(sched.date);
                      }}
                      className="p-1.5 rounded-lg text-[#8E8478] hover:text-rose-600 transition-colors"
                      title="Remove schedule"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
          </div>
        )}
      </div>

      {/* ==========================================================
          DATE SCHEDULE MODAL
          ========================================================== */}
      {activeDateModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#403A34]/50 backdrop-blur-sm animate-fade-in"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-[#E9DED2] overflow-hidden relative flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-[#E9DED2] bg-[#FAF8F5]/80">
              <div>
                <span className="text-xs uppercase tracking-wider text-[#82917E] font-semibold block">
                  Schedule Outfit for
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#403A34]">
                  {formattedActiveDate}
                </h3>
              </div>

              <button
                onClick={() => setActiveDateModal(null)}
                aria-label="Close dialog"
                className="p-2 rounded-full hover:bg-white text-[#403A34] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-6">
              {/* Scenario 1: Outfit is already scheduled & user is NOT changing */}
              {activeOutfit && !isChangingOutfit ? (
                <div className="space-y-5">
                  <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E9DED2] space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#E9DED2] text-[#403A34] uppercase tracking-wider">
                        {activeOutfit.occasion || 'Everyday'}
                      </span>
                      {activeOutfit.season && (
                        <span className="text-xs text-[#82917E] font-medium">
                          {activeOutfit.season}
                        </span>
                      )}
                    </div>

                    <h4 className="font-serif text-xl font-bold text-[#403A34]">
                      {activeOutfit.name}
                    </h4>

                    {/* Pieces collage */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                      {[
                        activePieces?.outerwear,
                        activePieces?.top,
                        activePieces?.dress,
                        activePieces?.bottom,
                        activePieces?.shoes,
                        activePieces?.bag,
                        activePieces?.accessory,
                      ]
                        .filter(Boolean)
                        .map((p, idx) => (
                          <div
                            key={p.id || idx}
                            className="p-2 rounded-xl bg-white border border-[#E9DED2]/70 text-center"
                          >
                            <div className="w-10 h-10 rounded-lg overflow-hidden bg-[#FAF8F5] mx-auto mb-1 flex items-center justify-center">
                              {p.image ? (
                                <img
                                  src={p.image}
                                  alt={p.name}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <span
                                  className="w-3 h-3 rounded-full border border-black/10"
                                  style={{ backgroundColor: p.colorHex || '#FAF8F5' }}
                                />
                              )}
                            </div>
                            <p className="text-[10px] font-semibold text-[#403A34] truncate">
                              {p.name}
                            </p>
                            <p className="text-[9px] text-[#8E8478] truncate">
                              {p.category}
                            </p>
                          </div>
                        ))}
                    </div>

                    {activeSchedule?.notes && (
                      <div className="pt-2 border-t border-[#E9DED2]/60">
                        <p className="text-xs text-[#675F56] italic">
                          “{activeSchedule.notes}”
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Actions for scheduled outfit */}
                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setIsChangingOutfit(true)}
                      className="px-4 py-2 rounded-full bg-[#FAF8F5] hover:bg-[#E9DED2] text-xs font-medium text-[#403A34] border border-[#E9DED2] transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Change Outfit</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleRemoveActiveSchedule}
                      className="px-4 py-2 rounded-full border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove from Date</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* Scenario 2: Selecting an outfit to schedule */
                <div className="space-y-4">
                  {outfits.length === 0 ? (
                    <div className="text-center py-10 px-4 bg-[#FAF8F5] rounded-2xl border border-dashed border-[#E9DED2]">
                      <Sparkles className="w-8 h-8 text-[#82917E] mx-auto mb-2 opacity-60" />
                      <p className="font-serif text-base text-[#403A34]">
                        You haven't styled any outfits yet.
                      </p>
                      <p className="text-xs text-[#675F56] mt-1 max-w-xs mx-auto">
                        Create an outfit in the Outfit Creator first, then schedule it on any date.
                      </p>
                      <button
                        onClick={() => {
                          setActiveDateModal(null);
                          navigate('outfits');
                        }}
                        className="mt-4 px-4 py-2 rounded-full bg-[#403A34] text-white text-xs font-medium hover:bg-[#2A2521] cursor-pointer"
                      >
                        Open Outfit Creator
                      </button>
                    </div>
                  ) : (
                    <>
                      {/* Optional Notes input */}
                      <div>
                        <label className="block text-xs uppercase tracking-wider font-semibold text-[#403A34] mb-1.5">
                          Event / Daily Note (Optional)
                        </label>
                        <input
                          type="text"
                          value={scheduleNotes}
                          onChange={(e) => setScheduleNotes(e.target.value)}
                          placeholder="e.g., Client meeting, Gallery reception, Weekend roadtrip"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E9DED2] text-xs text-[#403A34] placeholder:text-[#8E8478] focus:outline-none focus:border-[#82917E]"
                        />
                      </div>

                      <p className="text-xs uppercase tracking-wider text-[#82917E] font-semibold">
                        Choose a Saved Outfit to Assign:
                      </p>

                      <div className="space-y-2.5 max-h-[360px] overflow-y-auto pr-1">
                        {outfits.map((outfit) => {
                          const isAssigned = activeSchedule?.outfitId === outfit.id;
                          const pieces = resolveOutfitPieces(outfit);

                          return (
                            <div
                              key={outfit.id}
                              onClick={() => handleAssignOutfit(outfit.id)}
                              className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                                isAssigned
                                  ? 'bg-[#E9DED2]/40 border-[#82917E]'
                                  : 'bg-[#FAF8F5] border-[#E9DED2] hover:border-[#82917E] hover:bg-white'
                              }`}
                            >
                              <div className="flex items-center gap-3 min-w-0 flex-1">
                                <div className="w-10 h-10 rounded-xl overflow-hidden bg-white border border-[#E9DED2]/60 shrink-0 flex items-center justify-center">
                                  {pieces?.top?.image ? (
                                    <img
                                      src={pieces.top.image}
                                      alt=""
                                      className="w-full h-full object-cover"
                                    />
                                  ) : pieces?.dress?.image ? (
                                    <img
                                      src={pieces.dress.image}
                                      alt=""
                                      className="w-full h-full object-cover"
                                    />
                                  ) : (
                                    <Sparkles className="w-4 h-4 text-[#82917E]" />
                                  )}
                                </div>

                                <div className="min-w-0 flex-1">
                                  <h4 className="font-serif text-sm font-semibold text-[#403A34] truncate">
                                    {outfit.name}
                                  </h4>
                                  <div className="flex items-center gap-2 text-[10px] text-[#675F56] mt-0.5">
                                    <span className="font-medium text-[#82917E]">
                                      {outfit.occasion || 'Everyday'}
                                    </span>
                                    {outfit.season && <span>• {outfit.season}</span>}
                                  </div>
                                </div>
                              </div>

                              <button
                                type="button"
                                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                                  isAssigned
                                    ? 'bg-[#82917E] text-white'
                                    : 'bg-white border border-[#E9DED2] text-[#403A34] hover:bg-[#403A34] hover:text-white'
                                }`}
                              >
                                {isAssigned ? 'Scheduled' : 'Assign'}
                              </button>
                            </div>
                          );
                        })}
                      </div>

                      {isChangingOutfit && (
                        <button
                          type="button"
                          onClick={() => setIsChangingOutfit(false)}
                          className="w-full py-2 text-xs text-[#675F56] hover:text-[#403A34] font-medium"
                        >
                          Cancel changing
                        </button>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
