import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  CalendarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  MapPinIcon,
  SearchIcon,
} from './icons';

function useEscapeClose(isOpen, onClose) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);
}

export function EventDetailModal({ event, onClose }) {
  useEscapeClose(Boolean(event), onClose);
  if (!event) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={event.title}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-cc-gray-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-56 w-full shrink-0 overflow-hidden bg-slate-900 sm:h-64">
          <img
            src={event.image}
            alt={event.title}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
          <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-cc-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-cc-primary-deeper shadow-xs">
              {event.category}
            </span>
            <span className="rounded-full bg-cc-primary px-3 py-1 text-[11px] font-bold text-white shadow-xs">
              {event.department}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close event details"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-cc-primary"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
            <h3 className="text-xl font-extrabold leading-snug text-white sm:text-2xl">
              {event.title}
            </h3>
          </div>
        </div>

        <div className="overflow-y-auto p-5 sm:p-7">
          <div className="grid gap-3 rounded-xl border border-cc-gray-200 bg-cc-bg-surface p-4 text-xs sm:grid-cols-3 sm:text-sm">
            <div className="flex items-center gap-2 text-cc-text-heading font-semibold">
              <CalendarIcon className="h-4 w-4 shrink-0 text-cc-primary" />
              <span>{event.dateRangeLabel}</span>
            </div>
            <div className="flex items-center gap-2 text-cc-text-heading font-semibold">
              <ClockIcon className="h-4 w-4 shrink-0 text-cc-primary" />
              <span>{event.time}</span>
            </div>
            <div className="flex items-center gap-2 text-cc-text-heading font-semibold">
              <MapPinIcon className="h-4 w-4 shrink-0 text-cc-primary" />
              <span>{event.venue}</span>
            </div>
          </div>

          <div className="mt-5 space-y-3 text-sm leading-relaxed text-cc-text-body text-left">
            {(event.details || [event.summary]).map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-cc-gray-200 pt-4">
            {event.relatedPath ? (
              <Link
                to={event.relatedPath}
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-cc-pill bg-cc-primary px-5 py-2.5 text-xs font-bold text-white shadow-cc-xs transition-colors hover:bg-cc-primary-dark"
              >
                <span>{event.gallerySlug ? 'Open Event Photo Gallery' : `Explore ${event.department}`}</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            ) : (
              <span />
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-cc-pill border border-cc-gray-300 px-4 py-2 text-xs font-semibold text-cc-text-body hover:border-cc-primary hover:text-cc-primary"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export function NewsDetailModal({ article, onClose }) {
  useEscapeClose(Boolean(article), onClose);
  if (!article) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={article.title}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-cc-gray-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-56 w-full shrink-0 overflow-hidden bg-slate-900 sm:h-64">
          <img
            src={article.image}
            alt={article.title}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
          <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-cc-primary px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-xs">
              {article.category}
            </span>
            <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-cc-primary-deeper shadow-xs">
              {article.department}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close news story"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-cc-primary"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
            <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold text-cc-gold">
              <CalendarIcon className="h-3.5 w-3.5" />
              <span>{article.displayDate}</span>
            </div>
            <h3 className="text-xl font-extrabold leading-snug text-white sm:text-2xl">
              {article.title}
            </h3>
          </div>
        </div>

        <div className="overflow-y-auto p-5 sm:p-7">
          <div className="space-y-3.5 text-sm leading-relaxed text-cc-text-body text-left">
            {(article.paragraphs || [article.summary]).map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-cc-gray-200 pt-4">
            {article.actionPath ? (
              <Link
                to={article.actionPath}
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-cc-pill bg-cc-primary px-5 py-2.5 text-xs font-bold text-white shadow-cc-xs transition-colors hover:bg-cc-primary-dark"
              >
                <span>{article.actionLabel || 'Learn More'}</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            ) : (
              <span />
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-cc-pill border border-cc-gray-300 px-4 py-2 text-xs font-semibold text-cc-text-body hover:border-cc-primary hover:text-cc-primary"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function MiniCalendarWidget({ highlightedDates = [], selectedDate, onSelectDate }) {
  const [cursor, setCursor] = useState({ year: 2026, month: 11 }); // Dec 2026 default

  const year = cursor.year;
  const month = cursor.month;
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const shiftMonth = (delta) => {
    setCursor((prev) => {
      const next = new Date(prev.year, prev.month + delta, 1);
      return { year: next.getFullYear(), month: next.getMonth() };
    });
  };

  const highlightedSet = new Set(highlightedDates);
  const cells = [];
  for (let i = 0; i < firstDayOfWeek; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div className="rounded-cc-lg border border-cc-gray-200 bg-white p-4 shadow-cc-xs">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm font-bold text-cc-text-heading">
          {MONTH_NAMES[month]} {year}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => shiftMonth(-1)}
            aria-label="Previous month"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-cc-gray-200 text-cc-text-body hover:border-cc-primary hover:text-cc-primary"
          >
            <ChevronLeftIcon width={14} height={14} />
          </button>
          <button
            type="button"
            onClick={() => shiftMonth(1)}
            aria-label="Next month"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-cc-gray-200 text-cc-text-body hover:border-cc-primary hover:text-cc-primary"
          >
            <ChevronRightIcon width={14} height={14} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-cc-text-muted-light">
        {WEEKDAYS.map((day) => (
          <span key={day} className="py-1">{day}</span>
        ))}
      </div>

      <div className="mt-1 grid grid-cols-7 gap-1 text-center text-xs">
        {cells.map((day, idx) => {
          if (!day) return <span key={`empty-${idx}`} />;
          const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
          const hasItem = highlightedSet.has(iso);
          const isSelected = selectedDate === iso;

          return (
            <button
              key={iso}
              type="button"
              onClick={() => onSelectDate(isSelected ? '' : iso)}
              className={`relative flex h-8 w-full items-center justify-center rounded-lg font-medium transition-colors ${
                isSelected
                  ? 'bg-cc-primary text-white font-bold shadow-xs'
                  : hasItem
                    ? 'bg-cc-gold/25 font-bold text-cc-primary-deeper hover:bg-cc-gold/45'
                    : 'text-cc-text-body hover:bg-cc-gray-100'
              }`}
            >
              {day}
              {hasItem && !isSelected && (
                <span className="absolute bottom-1 h-1 w-1 rounded-full bg-cc-primary" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>

      {selectedDate && (
        <button
          type="button"
          onClick={() => onSelectDate('')}
          className="mt-3 w-full rounded-cc-pill border border-cc-primary/25 py-1.5 text-xs font-semibold text-cc-primary transition-colors hover:bg-cc-primary hover:text-white"
        >
          Clear Date ({selectedDate})
        </button>
      )}
    </div>
  );
}

export function CampusArchiveSidebar({
  searchQuery,
  onSearchChange,
  searchPlaceholder,
  departments = [],
  selectedDepartment,
  onDepartmentChange,
  categories = [],
  selectedCategory,
  onCategoryChange,
  highlightedDates = [],
  selectedDate,
  onSelectDate,
}) {
  return (
    <aside className="space-y-5 lg:sticky lg:top-[calc(var(--header-height)+5.5rem)] lg:self-start">
      {/* Search box */}
      <div className="rounded-cc-lg border border-cc-gray-200 bg-white p-4 shadow-cc-xs">
        <label htmlFor="archive-search" className="mb-2 block text-xs font-bold uppercase tracking-wider text-cc-text-muted-light">
          Search
        </label>
        <div className="relative">
          <input
            id="archive-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-full rounded-lg border border-cc-gold/60 bg-white py-2.5 pl-3.5 pr-9 text-sm text-cc-text-heading placeholder:text-cc-text-muted-light focus:border-cc-primary focus:outline-none focus:ring-2 focus:ring-cc-primary/15"
          />
          <SearchIcon className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-cc-text-muted-light" />
        </div>
      </div>

      {/* Category Filter (optional) */}
      {categories.length > 0 && (
        <div className="rounded-cc-lg border border-cc-gray-200 bg-white p-4 shadow-cc-xs">
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-cc-primary">
            Category
          </p>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onCategoryChange(cat)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-cc-primary text-white shadow-xs'
                      : 'bg-cc-gray-100 text-cc-text-body hover:bg-cc-primary/10 hover:text-cc-primary'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Department Filter */}
      {departments.length > 0 && (
        <div className="rounded-cc-lg border border-cc-gray-200 bg-white p-4 shadow-cc-xs">
          <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-cc-primary">
            Department / Unit
          </p>
          <div className="flex flex-col gap-1">
            {departments.map((dept) => {
              const active = selectedDepartment === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  onClick={() => onDepartmentChange(dept)}
                  className={`flex items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-cc-primary/10 text-cc-primary border-l-4 border-l-cc-gold'
                      : 'text-cc-text-body hover:bg-cc-gray-100 hover:text-cc-primary'
                  }`}
                >
                  <span>{dept}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Interactive Month Calendar */}
      <MiniCalendarWidget
        highlightedDates={highlightedDates}
        selectedDate={selectedDate}
        onSelectDate={onSelectDate}
      />
    </aside>
  );
}
