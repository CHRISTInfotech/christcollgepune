import { Link, useLocation } from 'react-router-dom';
import TabbedContentPage from '../../components/TabbedContentPage';
import { CampusFeaturedFrame, CampusGalleryGrid } from '../../components/CampusShowcase';
import { BuildingIcon, AcademicCapIcon, SparklesIcon, AwardIcon, BookIcon } from '../../components/icons';
import { CAMPUS_HERO_IMAGES, CAMPUS_SPACES } from '../../data/campusSpaces';

const PILLARS = [
  {
    icon: AcademicCapIcon,
    title: 'Academic & Smart Venues',
    description:
      'ICT-enabled smart classrooms, seminar halls, Chavara Hall auditorium, leadership centre, and modern computer and science laboratories.',
  },
  {
    icon: SparklesIcon,
    title: 'Recreation & Student Commons',
    description:
      'An airy garden canteen, student activity hall, outdoor seating alcoves, Birds Park greenery, open stage, and the SCA music studio.',
  },
  {
    icon: AwardIcon,
    title: 'Sports & Athletic Grounds',
    description:
      'Full-scale football pitch, basketball and volleyball courts, and dedicated cricket practice nets supporting holistic physical well-being.',
  },
];

const FACILITY_TAB_MAP = {
  '/campus-life/campus': 'all',
  '/campus-life/campus/labs': 'academic',
  '/campus-life/campus/library': 'academic',
  '/campus-life/campus/it-services': 'academic',
  '/campus-life/campus/academics': 'academic',
  '/campus-life/campus/research-facilities': 'academic',
  '/campus-life/campus/recreational-areas': 'recreation',
  '/campus-life/campus/health-and-wellness': 'recreation',
  '/campus-life/campus/play-ground': 'sports',
};

function SpaceGrid({ spaces, variant = 'bento' }) {
  return (
    <div className="mt-8">
      <CampusGalleryGrid items={spaces} variant={variant} />
    </div>
  );
}

function AllCampusTab({ goToTab }) {
  return (
    <>
      <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-center">
        <div>
          <h2>Purpose-Built Campus</h2>
          <p className="mt-4 text-cc-text-body">
            The Christ College Pune campus blends green, tranquil outdoor spaces with modern academic
            and digital infrastructure. From tiered smart classrooms and wood-paneled seminar halls to
            vibrant student commons and full-scale sports grounds, every corner is crafted to foster
            academic excellence, creative expression, and community spirit.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => goToTab('academic')}
              className="rounded-cc-pill bg-cc-primary px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-cc-primary-dark"
            >
              Academic &amp; IT Spaces
            </button>
            <button
              type="button"
              onClick={() => goToTab('recreation')}
              className="rounded-cc-pill border border-cc-gray-200 bg-cc-bg-card px-4 py-2 text-xs font-semibold uppercase tracking-wide text-cc-text-heading transition-colors hover:border-cc-primary hover:text-cc-primary"
            >
              Dining &amp; Cultural Venues
            </button>
            <Link
              to="/students/physical-education"
              className="inline-flex items-center gap-1.5 rounded-cc-pill border border-cc-gray-200 bg-cc-bg-card px-4 py-2 text-xs font-semibold uppercase tracking-wide text-cc-text-heading transition-colors hover:border-cc-primary hover:text-cc-primary"
            >
              Sports Department
            </Link>
          </div>
        </div>
        <CampusFeaturedFrame
          image={CAMPUS_HERO_IMAGES.courtyardBuilding}
          title="Campus Courtyard"
          tag="Christ College, Pune"
          alt="Main entrance steps and pillared facade of Christ College Pune"
        />
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {PILLARS.map((pillar) => (
          <div key={pillar.title} className="rounded-cc-lg border border-cc-gray-200 bg-cc-bg-surface p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-cc-primary/10 text-cc-primary">
              <pillar.icon width={22} height={22} />
            </span>
            <h3 className="mt-4 text-base">{pillar.title}</h3>
            <p className="mt-2 text-sm text-cc-text-muted-light">{pillar.description}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-14">Explore Every Campus Space</h2>
      <p className="mt-2 text-sm text-cc-text-muted-light">
        Click any photograph to open a full-screen view across our classrooms, halls, dining pavilion, cultural studios, and outdoor grounds.
      </p>
      <SpaceGrid spaces={CAMPUS_SPACES.filter((space) => space.id !== 'main-building')} variant="bento" />
    </>
  );
}

function CategoryTab({ category, heading, intro, footerLink }) {
  const filtered = CAMPUS_SPACES.filter((space) => space.category === category);
  return (
    <>
      <div className="max-w-3xl">
        <h2>{heading}</h2>
        <p className="mt-3 text-cc-text-body">{intro}</p>
      </div>
      <SpaceGrid spaces={filtered} variant={filtered.length === 6 ? 'bento' : 'grid'} />
      {footerLink && (
        <div className="mt-10 flex items-center justify-between gap-4 rounded-cc-lg border border-cc-primary/20 bg-cc-primary/5 p-6">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cc-primary/10 text-cc-primary">
              <footerLink.icon width={18} height={18} />
            </span>
            <div>
              <h3 className="text-base font-bold text-cc-text-heading">{footerLink.title}</h3>
              <p className="mt-1 text-sm text-cc-text-muted-light">{footerLink.description}</p>
            </div>
          </div>
          <Link
            to={footerLink.to}
            className="shrink-0 rounded-cc-pill bg-cc-primary px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-cc-primary-dark"
          >
            {footerLink.label}
          </Link>
        </div>
      )}
    </>
  );
}

export default function CampusPage() {
  const { pathname } = useLocation();
  const normalizedPath = pathname.replace(/\/+$/, '');
  const initialTab = FACILITY_TAB_MAP[normalizedPath] ?? 'all';

  return (
    <TabbedContentPage
      key={initialTab}
      pageTitle="Campus &amp; Infrastructure"
      tagline="Where Learning Meets Community"
      description="Explore the campus infrastructure of Christ College, Pune — smart classrooms, Chavara Hall, Seminar Hall, Leadership Development Centre, IT centre, dining pavilion, cultural studio, and sports grounds."
      breadcrumbSection="Campus Life"
      breadcrumbLabel="Campus & Facilities"
      bannerImage={CAMPUS_HERO_IMAGES.mainBuilding}
      bannerAlt="Grand pillared main building of Christ College, Pune"
      initialTab={initialTab}
      tabs={[
        { key: 'all', label: 'Overview & Gallery', render: (goToTab) => <AllCampusTab goToTab={goToTab} /> },
        {
          key: 'academic',
          label: 'Academic & IT',
          render: () => (
            <CategoryTab
              category="academic"
              heading="Academic Halls, Studios &amp; Digital Centre"
              intro="Purpose-designed learning venues supporting interactive classroom instruction, national seminars, executive leadership workshops, and campus-wide digital services."
              footerLink={{
                icon: BookIcon,
                title: 'Central Library & Information Centre',
                description: 'Visit the dedicated Library portal for catalogue collections, e-resources, and reading hall timings.',
                to: '/centres-and-cells/library',
                label: 'Explore Library',
              }}
            />
          ),
        },
        {
          key: 'recreation',
          label: 'Dining, Nature & Culture',
          render: () => (
            <CategoryTab
              category="recreation"
              heading="Student Commons, Dining &amp; Cultural Venues"
              intro="Thoughtfully landscaped green corners, dining spaces, and music rehearsal studios designed for creativity, student fellowship, and well-being."
              footerLink={{
                icon: BuildingIcon,
                title: 'Student Life at Christ College',
                description: 'Discover clubs, cultural fests, mentorship programmes, and campus support centres.',
                to: '/students/campus-life-student-life',
                label: 'Student Life',
              }}
            />
          ),
        },
        {
          key: 'sports',
          label: 'Sports & Grounds',
          render: () => (
            <CategoryTab
              category="sports"
              heading="Outdoor Courts, Turf &amp; Practice Facilities"
              intro="Expansive outdoor facilities supporting varsity teams, Chrisliga inter-collegiate tournaments, and everyday fitness across the academic year."
              footerLink={{
                icon: AwardIcon,
                title: 'Physical Education & Sports',
                description: 'View sports achievements, coaching staff, and tournament highlights.',
                to: '/students/physical-education',
                label: 'Sports Page',
              }}
            />
          ),
        },
      ]}
    />
  );
}
