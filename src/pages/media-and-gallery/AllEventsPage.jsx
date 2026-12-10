import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import Seo from '../../components/Seo';
import { CalendarIcon, ClockIcon, MapPinIcon } from '../../components/icons';
import { CampusArchiveSidebar, EventDetailModal } from '../../components/NewsAndEventsUi';
import { CAMPUS_EVENTS } from '../../data/newsAndEvents';

const TIME_TABS = [
  { id: 'all', label: 'All Events' },
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'this-month', label: 'This Month' },
  { id: 'recent', label: 'Past Highlights' },
];

export default function AllEventsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSlug = searchParams.get('event');
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [selectedDate, setSelectedDate] = useState('');
  const [activeEvent, setActiveEvent] = useState(() =>
    initialSlug ? CAMPUS_EVENTS.find((ev) => ev.slug === initialSlug) || null : null,
  );

  const departments = useMemo(() => {
    const uniq = Array.from(new Set(CAMPUS_EVENTS.map((e) => e.department)));
    return ['All', ...uniq];
  }, []);

  const highlightedDates = useMemo(() => CAMPUS_EVENTS.map((e) => e.date), []);

  const filteredEvents = useMemo(() => {
    return CAMPUS_EVENTS.filter((ev) => {
      if (activeTab === 'upcoming' && ev.status !== 'upcoming') return false;
      if (activeTab === 'this-month' && !ev.date.startsWith('2026-12')) return false;
      if (activeTab === 'recent' && ev.status !== 'recent') return false;
      if (selectedDepartment !== 'All' && ev.department !== selectedDepartment) return false;
      if (selectedDate && ev.date !== selectedDate) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const hay = `${ev.title} ${ev.summary} ${ev.department} ${ev.venue} ${ev.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [activeTab, selectedDepartment, selectedDate, searchQuery]);

  const handleOpenEvent = (ev) => {
    setActiveEvent(ev);
    setSearchParams({ event: ev.slug }, { replace: true });
  };

  const handleCloseModal = () => {
    setActiveEvent(null);
    if (searchParams.has('event')) {
      setSearchParams({}, { replace: true });
    }
  };

  const resetFilters = () => {
    setActiveTab('all');
    setSearchQuery('');
    setSelectedDepartment('All');
    setSelectedDate('');
  };

  return (
    <>
      <Seo
        title="Campus Events"
        description="Upcoming workshops, symposiums, academic conclaves, cultural showcases, and department events at Christ College, Pune."
      />
      <PageHeader
        title="Campus Events"
        breadcrumbs={[{ label: 'Campus Events' }]}
      />

      <section className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:py-14">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-cc-gray-200 pb-5">
          <div>
            <div className="mb-1 flex items-center gap-2">
              <span className="h-1.5 w-8 rounded-full bg-cc-gold" />
              <span className="h-1.5 w-4 rounded-full bg-cc-primary" />
              <span className="text-xs font-bold uppercase tracking-wider text-cc-gold-dark">
                Events Calendar &amp; Schedules
              </span>
            </div>
            <h2 className="text-2xl font-extrabold text-cc-primary sm:text-3xl">
              Upcoming &amp; Featured Campus Events
            </h2>
          </div>

          <Link
            to="/news"
            className="inline-flex items-center gap-2 rounded-cc-pill border border-cc-primary/25 bg-white px-5 py-2 text-xs font-bold uppercase tracking-wide text-cc-primary shadow-cc-xs transition-colors hover:bg-cc-primary hover:text-white"
          >
            <span>View All News</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[290px_1fr]">
          <CampusArchiveSidebar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            searchPlaceholder="Search events..."
            departments={departments}
            selectedDepartment={selectedDepartment}
            onDepartmentChange={setSelectedDepartment}
            highlightedDates={highlightedDates}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
          />

          <div>
            {/* Time-horizon filter strip */}
            <div className="mb-6 flex flex-wrap items-center gap-2">
              {TIME_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                      isActive
                        ? 'bg-cc-gold text-cc-primary-deeper shadow-xs'
                        : 'bg-cc-primary text-white/95 hover:bg-cc-primary-dark'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}

              <span className="ml-auto text-xs font-semibold text-cc-text-muted-light">
                Showing {filteredEvents.length} {filteredEvents.length === 1 ? 'event' : 'events'}
              </span>
            </div>

            {filteredEvents.length === 0 ? (
              <div className="rounded-cc-lg border border-cc-gray-200 bg-cc-bg-surface p-10 text-center">
                <p className="text-base font-bold text-cc-text-heading">
                  No matching events found
                </p>
                <p className="mt-1 text-sm text-cc-text-muted-light">
                  Try clearing your selected date, search keyword, or department filter.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 inline-flex items-center gap-2 rounded-cc-pill bg-cc-primary px-5 py-2 text-xs font-bold text-white hover:bg-cc-primary-dark"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2">
                {filteredEvents.map((ev) => (
                  <article
                    key={ev.id}
                    className="group flex flex-col overflow-hidden rounded-cc-lg border border-cc-gray-200 bg-white shadow-cc-xs transition-all duration-300 hover:-translate-y-1 hover:border-cc-gold/70 hover:shadow-cc"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
                      <img
                        src={ev.image}
                        alt={ev.title}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

                      <div className="absolute left-3.5 top-3.5 flex flex-col items-center rounded-xl bg-cc-gold px-3 py-1.5 text-center shadow-sm">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-cc-primary-deeper leading-none">
                          {ev.monthBadge} {ev.dayBadge}
                        </span>
                        <span className="mt-0.5 text-[10px] font-bold text-cc-primary-deeper/90 leading-none">
                          {ev.yearBadge}
                        </span>
                      </div>

                      <div className="absolute right-3.5 top-3.5 flex items-center gap-1.5">
                        {ev.status === 'upcoming' && (
                          <span className="rounded-full bg-emerald-600/95 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-xs">
                            Upcoming
                          </span>
                        )}
                        <span className="rounded-full bg-cc-primary/95 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-xs">
                          {ev.department}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-5 text-left">
                      <h3 className="text-lg font-extrabold leading-snug text-cc-primary transition-colors group-hover:text-cc-primary-dark">
                        {ev.title}
                      </h3>

                      <div className="mt-3 space-y-1.5 text-xs text-cc-text-muted-light">
                        <p className="flex items-center gap-2 text-left">
                          <CalendarIcon className="h-3.5 w-3.5 shrink-0 text-cc-primary" />
                          <span className="font-semibold text-cc-text-heading">{ev.dateRangeLabel}</span>
                        </p>
                        <p className="flex items-center gap-2 text-left">
                          <ClockIcon className="h-3.5 w-3.5 shrink-0 text-cc-primary" />
                          <span>{ev.time}</span>
                        </p>
                        <p className="flex items-center gap-2 text-left">
                          <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-cc-primary" />
                          <span>{ev.venue}</span>
                        </p>
                      </div>

                      <p className="mt-3 text-left text-xs leading-relaxed text-cc-text-body line-clamp-3">
                        {ev.summary}
                      </p>

                      <div className="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-cc-gray-100">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-cc-gold-dark">
                          {ev.category}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleOpenEvent(ev)}
                          className="inline-flex items-center gap-1.5 rounded-cc-pill bg-cc-primary/10 px-4 py-1.5 text-xs font-bold text-cc-primary transition-colors hover:bg-cc-primary hover:text-white"
                        >
                          <span>Event Details</span>
                          <span aria-hidden="true">&rarr;</span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <EventDetailModal event={activeEvent} onClose={handleCloseModal} />
    </>
  );
}
