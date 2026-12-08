import { Link } from 'react-router-dom';
import TabbedContentPage from '../../components/TabbedContentPage';
import { CampusGalleryGrid } from '../../components/CampusShowcase';
import { UsersIcon, CompassIcon, AwardIcon, BuildingIcon } from '../../components/icons';
import campusLifeBanner from '../../assets/home/campusLife_20260716095700.jpg';
import libraryImg from '../../assets/home/CampusFacilitiesLibrary.jpg';
import labsImg from '../../assets/home/CampusFacilitiesLab.jpg';
import { CAMPUS_HERO_IMAGES } from '../../data/campusSpaces';

const PILLARS = [
  {
    icon: UsersIcon,
    title: 'Holistic Community',
    description:
      'A welcoming, diverse, and inclusive multicultural campus that fosters lifelong friendships, personal growth, and strong ethical values.',
  },
  {
    icon: CompassIcon,
    title: 'Dynamic Student Engagement',
    description:
      'From clubs, leadership councils, and cultural fests to sports championships, life at Christ College is constantly vibrant and engaging.',
  },
  {
    icon: AwardIcon,
    title: 'Nurturing & Safe Environment',
    description:
      'Comprehensive student support including personal faculty mentorship, wellness counselling, anti-ragging oversight, and health services.',
  },
];

const CAMPUS_SPACES = [
  {
    title: 'Modern Library & Digital Information Centre',
    description:
      'A serene, expansive repository of academic knowledge housing thousands of reference books, peer-reviewed journals, e-books, and digital database access.',
    image: libraryImg,
    tag: 'Academic Hub',
  },
  {
    title: 'Computer & Science Laboratories',
    description:
      'Equipped with advanced computing hardware, high-speed campus network, and scientific instrumentation for hands-on experimentation and research.',
    image: labsImg,
    tag: 'Practical Learning',
  },
  {
    title: 'Smart Classrooms & Seminar Halls',
    description:
      'Tiered ICT-enabled smart classrooms, acoustic seminar halls, and Chavara Hall auditorium built for interactive lectures and conferences.',
    image: CAMPUS_HERO_IMAGES.smartRoom,
    tag: 'Smart Learning',
  },
  {
    title: 'Campus Canteen & Dining Pavilion',
    description:
      'Bright open-air dining pavilion surrounded by greenery and modern seating, offering nutritious snacks and meals throughout campus hours.',
    image: CAMPUS_HERO_IMAGES.canteen,
    tag: 'Dining & Hangout',
  },
  {
    title: 'Student Activity Hall & Commons',
    description:
      'Colourful indoor student lounge and Trinity Cafe outdoor seating alcoves designed for collaborative projects, relaxation, and campus fellowship.',
    image: CAMPUS_HERO_IMAGES.activityArea,
    tag: 'Student Lounge',
  },
  {
    title: 'Open Stage & SCA Cultural Studio',
    description:
      'Open-air amphitheatre stage and dedicated SCA music rehearsal studio where students prepare for Chrysalis, Aaghaz, and cultural showcases.',
    image: CAMPUS_HERO_IMAGES.openStage,
    tag: 'Arts & Culture',
  },
  {
    title: 'Birds Park & Landscaped Lawns',
    description:
      'Tree-shaded Birds Park courtyard and manicured green campus grounds providing tranquil open-air spaces across the campus.',
    image: CAMPUS_HERO_IMAGES.birdsPark,
    tag: 'Green Campus',
  },
  {
    title: 'Sports Grounds & Outdoor Courts',
    description:
      'Full-scale football turf, basketball and volleyball courts, and enclosed cricket practice nets supporting inter-collegiate championships.',
    image: CAMPUS_HERO_IMAGES.footballGround,
    tag: 'Athletics & Recreation',
  },
  {
    title: 'High-Tech IT Control & Network Hub',
    description:
      'Campus-wide Wi-Fi infrastructure, Orbis ERP services, live streaming systems, and dedicated IT support operations.',
    image: CAMPUS_HERO_IMAGES.itCentre,
    tag: 'Digital Infrastructure',
  },
];

const STUDENT_EXPERIENCES = [
  {
    title: 'Vibrant Cultural Life',
    description:
      'Annual cultural extravaganzas such as Chrysalis, Aaghaz, Bhasha Utsav (Ethnic Day), and Gloria bring energy, diversity, and artistic flair to campus.',
  },
  {
    title: 'Leadership & Student Governance',
    description:
      'The Student Council and various cell committees offer real leadership platforms to represent peers, drive initiatives, and organize major college festivals.',
  },
  {
    title: 'Community Outreach & Service',
    description:
      'Through the National Service Scheme (NSS) and social awareness cells, students actively participate in rural camps, blood donation drives, and environmental conservation.',
  },
  {
    title: 'Mentorship & Career Preparation',
    description:
      'One-on-one faculty mentoring sessions, corporate workshops, resume building bootcamps, and placement guidance prepare students for top career opportunities.',
  },
];

function OverviewTab() {
  return (
    <>
      <div className="max-w-3xl">
        <h2>Life at Christ College Pune</h2>
        <p className="mt-4 text-cc-text-body">
          At Christ College Pune, education extends far beyond traditional lecture halls. Campus life is
          an inspiring blend of rigorous academics, thriving cultural celebrations, competitive athletics,
          meaningful community service, and personalized mentorship. We create an ecosystem where every student
          is encouraged to explore their passions, build leadership qualities, and achieve their fullest potential.
        </p>
        <p className="mt-4 text-cc-text-body">
          Surrounded by scenic greenery and modern infrastructure, the campus provides a safe, welcoming,
          and intellectually stimulating space where students from diverse cultural backgrounds come together to
          learn, create, and excel.
        </p>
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

      <div className="mt-12 rounded-cc-lg border border-cc-primary/20 bg-cc-primary/5 p-6 sm:p-8">
        <h3 className="text-lg font-bold text-cc-primary">The Christite Experience</h3>
        <p className="mt-2 text-sm leading-relaxed text-cc-text-body">
          Being a Christite means embracing excellence in character, intellect, and social responsibility.
          With a balanced focus on academic rigor, moral values, extracurricular passions, and professional readiness,
          students graduate not only with a degree, but as well-rounded, ethical, and empathetic global citizens.
        </p>
      </div>
    </>
  );
}

function FacilitiesTab() {
  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-3xl">
          <h2>Campus Infrastructure &amp; Spaces</h2>
          <p className="mt-4 text-cc-text-body">
            Our purpose-built campus provides students with state-of-the-art facilities designed to enrich
            both their academic journey and their everyday campus experience.
          </p>
        </div>
        <Link
          to="/campus-life/campus"
          className="inline-flex shrink-0 items-center gap-2 rounded-cc-pill bg-cc-primary px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-cc-primary-dark"
        >
          View All Campus Spaces &rarr;
        </Link>
      </div>

      <div className="mt-8">
        <CampusGalleryGrid items={CAMPUS_SPACES} variant="grid" />
      </div>
    </div>
  );
}

function StudentExperienceTab() {
  return (
    <div className="max-w-3xl">
      <h2>Student Life &amp; Development</h2>
      <p className="mt-4 text-cc-text-body">
        A diverse range of extracurricular avenues, student-led initiatives, and supportive committees empower
        every student to find their voice and make meaningful contributions.
      </p>

      <div className="mt-8 flex flex-col gap-6">
        {STUDENT_EXPERIENCES.map((exp, idx) => (
          <div
            key={exp.title}
            className="flex items-start gap-4 rounded-cc-lg border border-cc-gray-200 bg-cc-bg-surface p-6"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cc-primary text-sm font-bold text-cc-white">
              {idx + 1}
            </span>
            <div>
              <h3 className="text-base font-bold text-cc-text-heading">{exp.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cc-text-body">{exp.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-cc-lg border border-cc-gray-200 bg-cc-bg-surface p-6">
        <h3 className="text-base font-bold text-cc-text-heading flex items-center gap-2">
          <BuildingIcon className="h-5 w-5 text-cc-primary" />
          Campus Support Cells
        </h3>
        <p className="mt-2 text-sm text-cc-text-muted-light">
          Christ College operates dedicated student welfare bodies including the Anti-Ragging Cell,
          Equal Opportunity Cell, Grievance Redressal Cell, Internal Complaints Committee (ICC),
          and Electoral Literacy Club to ensure a safe, supportive, and empowering environment.
        </p>
      </div>
    </div>
  );
}

export default function CampusLifeStudentLife({ initialTab = 'overview' }) {
  return (
    <TabbedContentPage
      pageTitle="Campus Life"
      description="Experience student life at Christ College Pune - where academic rigor, vibrant cultural fests, sports championships, and holistic student support create an unforgettable college journey."
      bannerImage={campusLifeBanner}
      bannerAlt="Students gathered and enjoying campus life at Christ College Pune"
      initialTab={initialTab}
      tabs={[
        { key: 'overview', label: 'Overview', render: () => <OverviewTab /> },
        { key: 'facilities', label: 'Facilities & Spaces', render: () => <FacilitiesTab /> },
        { key: 'student-experience', label: 'Student Experience', render: () => <StudentExperienceTab /> },
      ]}
    />
  );
}
