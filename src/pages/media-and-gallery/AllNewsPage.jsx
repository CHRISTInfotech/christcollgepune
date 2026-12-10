import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import Seo from '../../components/Seo';
import { CalendarIcon } from '../../components/icons';
import { CampusArchiveSidebar, NewsDetailModal } from '../../components/NewsAndEventsUi';
import { CAMPUS_NEWS } from '../../data/newsAndEvents';

export default function AllNewsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSlug = searchParams.get('story');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [selectedDate, setSelectedDate] = useState('');
  const [activeArticle, setActiveArticle] = useState(() =>
    initialSlug ? CAMPUS_NEWS.find((item) => item.slug === initialSlug) || null : null,
  );

  const categories = useMemo(() => {
    const uniq = Array.from(new Set(CAMPUS_NEWS.map((n) => n.category)));
    return ['All', ...uniq];
  }, []);

  const departments = useMemo(() => {
    const uniq = Array.from(new Set(CAMPUS_NEWS.map((n) => n.department)));
    return ['All', ...uniq];
  }, []);

  const highlightedDates = useMemo(() => CAMPUS_NEWS.map((n) => n.date), []);

  const filteredNews = useMemo(() => {
    return CAMPUS_NEWS.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (selectedDepartment !== 'All' && item.department !== selectedDepartment) return false;
      if (selectedDate && item.date !== selectedDate) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const hay = `${item.title} ${item.summary} ${item.category} ${item.department}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedCategory, selectedDepartment, selectedDate, searchQuery]);

  const handleOpenArticle = (article) => {
    setActiveArticle(article);
    setSearchParams({ story: article.slug }, { replace: true });
  };

  const handleCloseModal = () => {
    setActiveArticle(null);
    if (searchParams.has('story')) {
      setSearchParams({}, { replace: true });
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedDepartment('All');
    setSelectedDate('');
  };

  return (
    <>
      <Seo
        title="Campus News"
        description="Latest campus announcements, admissions notices, academic highlights, placement initiatives, and departmental news from Christ College, Pune."
      />
      <PageHeader
        title="Campus News"
        breadcrumbs={[{ label: 'Campus News' }]}
      />

      <section className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:py-14">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-cc-gray-200 pb-5">
          <div>
            <div className="mb-1 flex items-center gap-2">
              <span className="h-1.5 w-8 rounded-full bg-cc-gold" />
              <span className="h-1.5 w-4 rounded-full bg-cc-primary" />
              <span className="text-xs font-bold uppercase tracking-wider text-cc-gold-dark">
                Institutional Bulletins &amp; Stories
              </span>
            </div>
            <h2 className="text-2xl font-extrabold text-cc-primary sm:text-3xl">
              Campus News &amp; Archives
            </h2>
          </div>

          <Link
            to="/events"
            className="inline-flex items-center gap-2 rounded-cc-pill border border-cc-primary/25 bg-white px-5 py-2 text-xs font-bold uppercase tracking-wide text-cc-primary shadow-cc-xs transition-colors hover:bg-cc-primary hover:text-white"
          >
            <span>View All Events</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[290px_1fr]">
          <CampusArchiveSidebar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            searchPlaceholder="Search news..."
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            departments={departments}
            selectedDepartment={selectedDepartment}
            onDepartmentChange={setSelectedDepartment}
            highlightedDates={highlightedDates}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
          />

          <div className="space-y-5">
            <div className="flex items-center justify-between text-xs font-semibold text-cc-text-muted-light">
              <span>
                Showing {filteredNews.length} {filteredNews.length === 1 ? 'story' : 'stories'}
              </span>
              {(selectedCategory !== 'All' || selectedDepartment !== 'All' || selectedDate || searchQuery) && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-cc-primary hover:underline"
                >
                  Clear filters
                </button>
              )}
            </div>

            {filteredNews.length === 0 ? (
              <div className="rounded-cc-lg border border-cc-gray-200 bg-cc-bg-surface p-10 text-center">
                <p className="text-base font-bold text-cc-text-heading">
                  No matching news stories found
                </p>
                <p className="mt-1 text-sm text-cc-text-muted-light">
                  Try clearing your search or category selection.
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
              filteredNews.map((item) => (
                <article
                  key={item.id}
                  className="group flex flex-col overflow-hidden rounded-cc-lg border border-cc-gray-200 bg-white p-4 shadow-cc-xs transition-all duration-300 hover:border-cc-gold/70 hover:shadow-cc sm:flex-row sm:items-stretch sm:gap-6 sm:p-5"
                >
                  <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl bg-slate-900 sm:aspect-[4/3] sm:w-56">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  <div className="mt-4 flex flex-1 flex-col text-left sm:mt-0">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-cc-primary">
                        <CalendarIcon className="h-3.5 w-3.5" />
                        {item.displayDate}
                      </span>
                      <span className="rounded-full bg-cc-primary/10 px-2.5 py-0.5 text-[11px] font-bold text-cc-primary">
                        {item.category}
                      </span>
                      <span className="rounded-full bg-cc-gold/25 px-2.5 py-0.5 text-[11px] font-bold text-cc-primary-deeper">
                        {item.department}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-lg font-extrabold leading-snug text-cc-text-heading transition-colors group-hover:text-cc-primary">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-left text-xs leading-relaxed text-cc-text-body sm:text-sm line-clamp-3">
                      {item.summary}
                    </p>

                    <div className="mt-auto pt-4">
                      <button
                        type="button"
                        onClick={() => handleOpenArticle(item)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-cc-primary transition-colors hover:text-cc-primary-dark"
                      >
                        <span>Read Full Story</span>
                        <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">&rarr;</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </section>

      <NewsDetailModal article={activeArticle} onClose={handleCloseModal} />
    </>
  );
}
