import PageHeader from '../../components/PageHeader';
import Seo from '../../components/Seo';
import ImageCarousel from '../../components/ImageCarousel';
import { GridIcon, CalendarIcon } from '../../components/icons';
import aiLogicHunt1 from '../../assets/images/gallery/ai-logic-hunt-2026/1.jpg';
import aiLogicHunt2 from '../../assets/images/gallery/ai-logic-hunt-2026/2.jpg';
import bookReview1 from '../../assets/images/gallery/book-review-competition/1.jpg';
import bookReview2 from '../../assets/images/gallery/book-review-competition/2.jpg';
import heritageWalk1 from '../../assets/images/gallery/heritage-walk/1.jpg';
import heritageWalk2 from '../../assets/images/gallery/heritage-walk/2.jpg';
import sparkBrand1 from '../../assets/images/gallery/spark-the-brand/1.jpg';
import sparkBrand2 from '../../assets/images/gallery/spark-the-brand/2.jpg';
import finquest1 from '../../assets/images/gallery/finquest-25/1.jpg';
import finquest2 from '../../assets/images/gallery/finquest-25/2.jpg';
import smartIndia1 from '../../assets/images/gallery/smart-india/1.jpg';
import smartIndia2 from '../../assets/images/gallery/smart-india/2.jpg';
import smartIndia3 from '../../assets/images/gallery/smart-india/3.jpg';
import smartIndia4 from '../../assets/images/gallery/smart-india/4.jpg';
import smartIndia5 from '../../assets/images/gallery/smart-india/5.jpg';
import smartIndia6 from '../../assets/images/gallery/smart-india/6.jpg';
import smartIndia7 from '../../assets/images/gallery/smart-india/7.jpg';
import smartIndia8 from '../../assets/images/gallery/smart-india/8.jpg';
import internationalWomensDay from '../../assets/images/3-academics-department-of-management-activities/international-womens-day-panel-discussion.jpg';
import christmasCarnival from '../../assets/images/3-academics-department-of-management-activities/christmas-carnival.jpg';
import sulaWines from '../../assets/images/3-academics-department-of-management-activities/sula-wines-nashik.jpg';

const AI_LOGIC_HUNT_IMAGES = [aiLogicHunt1, aiLogicHunt2];
const BOOK_REVIEW_IMAGES = [bookReview1, bookReview2];
const HERITAGE_WALK_IMAGES = [heritageWalk1, heritageWalk2];
const SPARK_BRAND_IMAGES = [sparkBrand1, sparkBrand2];
const FINQUEST_IMAGES = [finquest1, finquest2];
const SMART_INDIA_IMAGES = [
  smartIndia1,
  smartIndia2,
  smartIndia3,
  smartIndia4,
  smartIndia5,
  smartIndia6,
  smartIndia7,
  smartIndia8,
];

const EVENTS = [
  {
    name: 'AI Logic Hunt 2026',
    date: '18 February 2026',
    images: AI_LOGIC_HUNT_IMAGES,
    description:
      'The Department of Management, through TY BBA (Computer Applications) students, organized AI Logic Hunt 2026 on 18 February 2026. The exhibition featured five interactive stalls demonstrating AI concepts such as constraint satisfaction, state-space search, recursion, optimization, and pathfinding through puzzles like Tower of Hanoi and Maze Runner. The event recorded 384 participant engagements from BBA, BCA, and B.Com programmes, promoting logical reasoning, algorithmic thinking, and practical understanding of AI applications.',
  },
  {
    name: 'Book Review Competition',
    date: '10 January 2026',
    images: BOOK_REVIEW_IMAGES,
    description:
      'The Department of Management (CCMA), Christ College–Pune, organized a Book Review Competition on 10 January 2026 for first-year BBA, BBA-IB, and BBA-CA students to encourage reading and critical thinking. Six shortlisted participants presented their book reviews in a final round, with each presentation followed by a question-and-answer session. Aayan Shaikh secured first place, while Daval Shah won second place. The competition enhanced students’ analytical thinking, communication, presentation, originality, and ability to connect literary concepts with real-world perspectives.',
  },
  {
    name: 'Heritage Walk — BotaniXpedition',
    date: '15 November 2025',
    images: HERITAGE_WALK_IMAGES,
    description:
      'The Department of Management, in collaboration with the Heritage Club of Christ College–Pune, organized “BotaniXpedition – A Heritage Garden Immersion” on 15 November 2025 at Ganeshkhind Botanical Garden, Pune. The experiential learning activity helped students explore biodiversity, environmental conservation, and the ecological and historical significance of botanical gardens. Through observation and reflection, students enhanced their analytical skills, developed environmental responsibility, and gained a deeper appreciation for Pune’s natural heritage and sustainable practices.',
  },
  {
    name: 'Spark the Brand',
    date: '15–16 October 2025',
    images: SPARK_BRAND_IMAGES,
    description:
      'The Marketing Club of the Department of Management, Christ College–Pune, organized “Spark the Brand – Where Ideas Light Up the Market” on 15 and 16 October 2025. The two-day event encouraged students to develop creative brand ideas, design logos and taglines, create promotional campaigns, and present brand pitches. Through interactive challenges and faculty feedback, students gained practical knowledge of branding, market positioning, consumer engagement, and promotional strategies. The activity enhanced their creativity, strategic thinking, communication, presentation, and teamwork skills.',
  },
  {
    name: "FINQUEST '25",
    date: '10 October 2025',
    images: FINQUEST_IMAGES,
    description:
      'The Department of Management (CCMA), Christ College–Pune, organized FINQUEST ’25 on 10 October 2025 as part of Financial Literacy Week. The competition aimed to enhance students’ financial literacy, budgeting, investment knowledge, money management, and financial decision-making skills. Students from SY BBA and TY BBA participated enthusiastically, applying their financial knowledge and analytical thinking. The event successfully promoted financial awareness and encouraged informed financial decision-making among students.',
  },
  {
    name: 'Smart India Hackathon — Project Showcase',
    images: SMART_INDIA_IMAGES,
    description:
      'Students of the Department of Management participated in an internal Smart India Hackathon evaluation and project showcase on campus, presenting technology-driven prototypes and problem-solving concepts across domains such as smart education, safety systems, and assistive applications before faculty evaluators.',
  },
  {
    name: "International Women's Day — Panel Discussion",
    date: '8 March',
    image: internationalWomensDay,
    description:
      'Christ College Pune\'s Department of Management held a panel discussion on International Women\'s Day titled "Unleashing the Power of Women: Breaking Barriers, Redefining Success, and Inspiring the Next Generation." Moderated by Dr. Stanny Dias, the discussion featured accomplished panelists including Ms. Rekha Rosario (Infosys BPM Ltd.), Ms. Dhun Patel (Therefore Design), Ms. Anjor Wagle (SLB), Dr. Archana Gaur (ALARD University) and Dr. Shruti Shah, who shared insights on workplace inclusivity, career growth, financial independence, and mentorship.',
  },
  {
    name: 'Eco Bazaar',
    date: '21 February 2025',
    description:
      'The Eco Bazaar 2025, held at Christ College, Pune, aimed to promote sustainable living through eco-friendly products made from natural, recycled, or biodegradable materials. Students showcased their creativity and entrepreneurship with products like tree stick photo frames, cloth tote bags, and tea bag lanterns, alongside food stalls offering sustainable options. The event provided hands-on experience in sustainability, business management, and communication.',
  },
  {
    name: 'IndusInd Bank Visit',
    date: '22 January 2025',
    description:
      'Christ College Pune organized an industrial visit to IndusInd Bank\'s Magarpatta branch for TY BBA and SY BBA students, accompanied by Prof. Bitto Benny and Prof. Siju. Students explored customer service, cash handling, and loan processing, with a Q&A session with branch head Mr. Mehul Soni covering digitalization, career opportunities, and the role of the RBI.',
  },
  {
    name: 'Industry Visit — KVK Baramati',
    date: '20 January 2025',
    description:
      'Christ College Pune organized an industry visit to KVK Baramati for TYBBA-IB and TYBBA-CA students to gain practical exposure to agricultural innovations and rural development initiatives. Students explored research fields, soil-testing labs, horticulture, and animal husbandry units, learning about sustainable farming practices and modern technologies like AI and IoT in agriculture.',
  },
  {
    name: 'Christmas Carnival',
    date: '2024–25',
    image: christmasCarnival,
    description:
      'Christmas Carnival 2024–25 was a vibrant celebration of joy, unity, and generosity at Christ College. The event brought together the college community and children from a local orphanage, creating a heartwarming festive atmosphere. Highlights included student-run stalls, cultural performances, and sweets distribution. Charity drives like "Handful of Rice" and "Woolen Clothes" added meaning to the celebration by supporting those in need.',
  },
  {
    name: 'Sula Wines, Nashik',
    date: '6 October 2023',
    image: sulaWines,
    description:
      'The industrial visit to Sula Vineyards in Nashik was an informative experience for 85 students from TYBBA and TYBBA-IB, accompanied by two faculty members. Students learned about grape farming, the wine-making process, the different types of wines produced, and the supply chain, marketing and selling processes involved in the wine industry.',
  },
  {
    name: 'PTA Meet',
    description:
      'The PTA meeting at Christ College began with invitations sent via email and phone calls by class in-charges. The Principal, Fr. Dr. Arun Anthony Chully CMI, welcomed parents, stressing the importance of parental involvement in students\' education. A departmental presentation by HoD Mrs. Deepa Sujith highlighted students\' academic performance and areas for improvement, followed by an interactive Q&A session addressing concerns on exam preparation and student progress.',
  },
];

export default function DepartmentOfManagementEventsAndActivitiesPage() {
  return (
    <>
      <Seo
        title="Events and Activities — Department of Management"
        description="Events and activities organised by the Department of Management, Christ College Pune — AI Logic Hunt 2026, Book Review Competition, Heritage Walk, Spark the Brand, FINQUEST '25, Smart India Hackathon showcase, Eco Bazaar, and industrial visits."
      />
      <PageHeader
        title="Events and Activities"
        breadcrumbs={[
          { label: 'Department of Management', path: '/academics/department-of-management/department-page' },
          { label: 'Events and Activities' },
        ]}
      />

      <section className="mx-auto max-w-[1200px] px-6 py-16">
        <h2 className="flex items-center gap-2.5">
          <GridIcon className="h-6 w-6 text-cc-primary shrink-0" />
          Department Events &amp; Activities
        </h2>
        <p className="mt-4 max-w-3xl text-cc-text-body">
          Beyond the core curriculum, the Department of Management organises a wide range of
          student-led events, competitions, celebrations, experiential walks, and industrial visits
          that foster practical learning, creativity, leadership, and holistic development.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {EVENTS.map((item) => (
            <div key={item.name} className="overflow-hidden rounded-cc-lg border border-cc-gray-200 bg-cc-bg-card shadow-cc-sm">
              {item.images ? (
                <ImageCarousel images={item.images} alt={item.name} className="h-40 w-full" />
              ) : (
                item.image && <img src={item.image} alt={item.name} className="h-40 w-full object-cover" />
              )}
              <div className="p-5">
                <h3 className="text-base break-words">{item.name}</h3>
                {item.date && (
                  <p className="mt-1 flex items-center gap-1.5 text-xs uppercase tracking-wide text-cc-primary">
                    <CalendarIcon className="h-3.5 w-3.5 shrink-0" />
                    {item.date}
                  </p>
                )}
                <p className="mt-2 text-sm text-cc-text-muted-light">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
