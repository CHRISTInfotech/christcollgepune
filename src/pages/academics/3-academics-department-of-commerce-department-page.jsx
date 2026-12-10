import DepartmentTemplate from '../../components/DepartmentTemplate';
import { CAMPUS_HERO_IMAGES } from '../../data/campusSpaces';
import departmentBanner from '../../assets/images/gallery/comclave-26/1.jpg';
import hodDeepaSujith from '../../assets/images/3-academics-department-of-commerce-department-page/hod-deepa-sujith.jpg';
import desafio from '../../assets/images/gallery/desafio-2026/3.jpg';
import ccca from '../../assets/images/gallery/comclave-26/5.jpg';
import webinar from '../../assets/images/gallery/sabka-saath-sabka-vikas/1.jpg';
import eventsAndActivities from '../../assets/images/gallery/from-case-studies-to-entrepreneurship/1.jpg';
import facultyPublications from '../../assets/images/gallery/financial-awareness-programme/1.jpg';
import achievementMansiNege5thRank from '../../assets/images/3-academics-department-of-commerce-department-page/achievement-mansi-nege-5th-rank.jpg';
import achievementRankHolders from '../../assets/images/3-academics-department-of-commerce-department-page/achievement-mansi-pratyusha-rank-holders.png';
import { getTestimonialsByDepartment } from '../../data/testimonials';

const PROGRAMMES = [
  { title: 'BCom (Bachelor of Commerce)', level: 'Undergraduate', path: '/academics/department-of-commerce/bcom-bachelor-of-commerce' },
  { title: 'MCom (Master of Commerce)', level: 'Postgraduate', path: '/academics/department-of-commerce/mcom-master-of-commerce' },
];

const ABOUT_PARAGRAPHS = [
  'The Department of Commerce at Christ College offers undergraduate and postgraduate programmes in BCom and MCom, focusing on building strong foundations in finance, accounting, and business management. The department emphasizes analytical thinking, ethical practices, and practical exposure through seminars, workshops, industrial visits, and corporate interactions. By integrating academic knowledge with real world applications, the department nurtures students to become competent professionals and responsible leaders. Through a blend of academic excellence, skill development, and value based education, the department continues to prepare students for dynamic careers in commerce, finance, entrepreneurship, and higher research.',
];

const ACTIVITIES = [
  { name: 'Fests', description: 'Department festival and competition showcasing student skills and creativity.', image: desafio, path: '/academics/department-of-commerce/festivals' },
  { name: 'CCCA', description: 'Christ College Commerce Association', image: ccca, path: '/academics/department-of-commerce/association' },
  { name: 'Conference / Workshop / Exhibitions', description: 'Conferences, workshops and exhibitions organised by the department.', image: webinar, path: '/academics/department-of-commerce/activities' },
  { name: 'Seminars / Corporate Connect', description: 'Industry seminars and guest talks connecting students with the corporate world.', image: facultyPublications, path: '/academics/department-of-commerce/seminars-and-corporate-connect' },
  { name: 'Events and Activities', description: 'Department events, activities and photo highlights.', image: eventsAndActivities, path: '/academics/department-of-commerce/events-and-activities' },
];

const ACHIEVEMENTS = [
  {
    name: 'Mansi Nege',
    programme: 'M.Com',
    description: 'M.Com student Ms. Mansi Nege secured 5th Rank in the University Examination 2023, bringing pride to the Department of Commerce, Christ College, Pune. Her achievement reflects her dedication, hard work, and commitment to academic excellence.',
    photo: achievementMansiNege5thRank,
  },
  {
    name: 'Mansi Nege & Pratyusha Talukder',
    programme: 'M.Com',
    description: 'M.Com students Ms. Mansi Nege and Ms. Pratyusha Talukder secured 4th Rank and 9th Rank, respectively, in the University Examination 2023 for the subject of Cost & Works Accounting. Their outstanding performance reflects their dedication, hard work, and academic excellence, bringing pride to the Department of Commerce, Christ College, Pune.',
    photo: achievementRankHolders,
  },
];

const TESTIMONIALS = getTestimonialsByDepartment('commerce');

export default function DepartmentOfCommercePage() {
  return (
    <DepartmentTemplate
      seoTitle="Department of Commerce"
      seoDescription="The Department of Commerce at Christ College, Pune, established in 2007, is dedicated to nurturing future business leaders with academically rigorous accounting and finance education."
      departmentName="Department of Commerce"
      breadcrumbs={[{ label: 'Department of Commerce' }]}
      bannerImage={departmentBanner}
      coursesBgImage={CAMPUS_HERO_IMAGES.leadershipCentre}
      aboutFacility={{
        image: CAMPUS_HERO_IMAGES.multipurposeHall,
        title: 'Multipurpose Collaboration Hall',
        tag: 'Campus Facility',
      }}
      visionFacility={{
        image: CAMPUS_HERO_IMAGES.meetingRoom,
        title: 'Board & Meeting Room',
        tag: 'Conference Space',
      }}
      programmes={PROGRAMMES}
      aboutParagraphs={ABOUT_PARAGRAPHS}
      vision="Cultivating leaders, shaping futures, empowering minds, creating excellence."
      mission="To educate and train students in finance and accounting, instilling strong analytical skills, ethical values, and leadership qualities while fostering innovation, research and community engagement to prepare them for successful careers and contribute to society."
      hod={{
        name: 'Mrs. Deepa Sujith',
        title: 'HOD, I/C',
        image: hodDeepaSujith,
        messageParagraphs: [
          'Welcome to the Department of Commerce at Christ College Pune—a centre of excellence where education meets transformation. Established in 2007 with the BCom programme and expanded in 2010 with the introduction of the MCom programme, the department has continually evolved as a hub of academic and professional excellence. Our mission is to offer top-quality education and training that shapes careers for a sustainable and dynamic corporate world. By providing academically rigorous and professionally relevant teaching in accounting and finance, we prepare our students to excel in their careers while equipping them to tackle life’s challenges with confidence.',
          'We go beyond conventional academics by offering a range of value-added programmes designed to enhance expertise and skills in various dimensions. Whether through group mentoring, personalised guidance, or opportunities for collaborative research and publications, our department is committed to nurturing every student’s potential and transforming them into impeccable professionals. At Christ, we believe in pushing boundaries, inspiring students to exceed their own expectations, and setting the foundation for a bright future.',
          'Our greatest strength lies in our experienced and dedicated faculty—a diverse and dynamic team committed to empowering students to explore their capabilities, transform their lives, and achieve success through innovative teaching-learning processes. Their unwavering commitment has been instrumental in the department earning recognition and accolades, reflecting the quality and impact of our efforts. On behalf of the Department of Commerce, I extend a warm welcome to all vibrant and aspiring students. We invite you to join us on this transformative journey of learning, growth, and success as we strive to become a premier centre of excellence in education.',
        ],
      }}
      activities={ACTIVITIES}
      achievements={ACHIEVEMENTS}
      testimonials={TESTIMONIALS}
    />
  );
}
