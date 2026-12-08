import PageHeader from '../../components/PageHeader';
import Seo from '../../components/Seo';

import frJoyPhilipKakkanattu from '../../assets/aboutus/leadership/Joy Philip Kakkanattu.jpg';
import frAntonyPuthussery from '../../assets/aboutus/leadership/Fr Antony.jpg';
import frArunAntonyChully from '../../assets/aboutus/leadership/Fr arun.jpg';
import frJosephCC from '../../assets/aboutus/leadership/Fr Joseph cc.png';
import frMartinMallath from '../../assets/aboutus/leadership/Rev_ Fr_ Martin Mallath CMI.jpg';
import frLijoThomas from '../../assets/aboutus/leadership/Fr Lijo.png';
import frJustinVarghese from '../../assets/aboutus/leadership/Fr Justin.png';
import frSonyChundattu from '../../assets/aboutus/leadership/FR sony.png';
import frJaisonVadakkethala from '../../assets/aboutus/leadership/FR jaison.png';
import jagdishSalve from '../../assets/aboutus/leadership/Jagdish.png';
import mdLawrance from '../../assets/aboutus/leadership/MD Lawrance.png';
import joyGeorge from '../../assets/aboutus/leadership/Joy.png';
import deepaSujith from '../../assets/aboutus/leadership/Deepa.png';
import nilimaShingate from '../../assets/aboutus/leadership/Nilima.png';
import leenaSanu from '../../assets/aboutus/leadership/Leena.png';
import priyaWahab from '../../assets/aboutus/leadership/Priya.png';
import seemaMane from '../../assets/aboutus/leadership/seema mane.png';
import barnikaMukherjee from '../../assets/aboutus/leadership/Barnika.png';

const SECTIONS = [
  {
    key: 'advisory',
    title: 'Advisory Board',
    people: [
      {
        name: 'Dr. (Fr) Martin Mallath CMI',
        designation: 'General Councillor for Education, CMI Congregation',
        photo: frMartinMallath,
      },
      {
        name: 'Dr. (Fr) Joy Philip Kakkanattu CMI',
        designation: 'Manager',
        photo: frJoyPhilipKakkanattu,
      },
      {
        name: 'Dr. (Fr) Arun Antony Chully CMI',
        designation: 'Director / Principal',
        photo: frArunAntonyChully,
      },
      {
        name: 'Dr. (Fr) Antony Puthussery CMI',
        designation: 'Administrator',
        photo: frAntonyPuthussery,
      },
      {
        name: 'Dr. (Fr) Joseph CC',
        designation: 'Vice Chancellor, Christ University',
        photo: frJosephCC,
      },
    ],
  },
  {
    key: 'governing',
    title: 'Governing Body',
    people: [
      { name: 'Dr. (Fr) Joy Philip Kakkanattu CMI', designation: 'Chairman', photo: frJoyPhilipKakkanattu },
      { name: 'Dr. (Fr) Arun Antony Chully CMI', designation: 'Member', photo: frArunAntonyChully },
      { name: 'Dr. (Fr) Antony Puthussery CMI', designation: 'Member', photo: frAntonyPuthussery },
      { name: 'Dr. (Fr) Lijo Thomas', designation: 'Member', photo: frLijoThomas },
      { name: 'Fr Justin P Varghese', designation: 'Member', photo: frJustinVarghese },
      { name: 'Dr. (Fr) Sony J Chundattu CMI', designation: 'Member', photo: frSonyChundattu },
      { name: 'Fr Jaison Vadakkethala CMI', designation: 'Member', photo: frJaisonVadakkethala },
    ],
  },
  {
    key: 'cdc',
    title: 'College Development Council',
    people: [
      { name: 'Dr. (Fr) Joy Philip Kakkanattu CMI', designation: 'Chairman', photo: frJoyPhilipKakkanattu },
      { name: 'Dr. (Fr) Arun Antony Chully CMI', designation: 'Principal / Secretary', photo: frArunAntonyChully },
      { name: 'Dr. (Fr) Antony Puthussery CMI', designation: 'Administrator', photo: frAntonyPuthussery },
      { name: 'Mr Jagdish Salve', designation: 'Management Representative', photo: jagdishSalve },
      { name: 'Dr M. D. Lawrance', designation: 'Academician - Local Member', photo: mdLawrance },
      { name: 'Mr Joy George', designation: 'Management Representative', photo: joyGeorge },
      { name: 'Ms Deepa Sujith', designation: 'Coordinator (IQAC)', photo: deepaSujith },
      { name: 'Ms Nilima Shingate', designation: 'Head of Department (Science)', photo: nilimaShingate },
      { name: 'Ms Leena Sanu', designation: 'Faculty', photo: leenaSanu },
      { name: 'Ms Priya Wahab', designation: 'Faculty', photo: priyaWahab },
      { name: 'Ms Seema Mane', designation: 'Non-Teaching', photo: seemaMane },
      { name: 'Ms Barnika Mukherjee', designation: 'Student Representative', photo: barnikaMukherjee },
    ],
  },
];

function PersonCard({ name, designation, photo }) {
  return (
    <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-cc-gray-200 bg-white shadow-cc-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-cc-gold/70 hover:shadow-xl sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]">
      <div
        className="relative w-full overflow-hidden bg-gradient-to-b from-[#faf6ef] to-white"
        style={{ aspectRatio: '500 / 457' }}
      >
        <img
          src={photo}
          alt={name}
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
          loading="lazy"
        />
        <span
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[image:var(--gradient-gold)] opacity-85"
          aria-hidden="true"
        />
      </div>

      <div className="flex flex-1 flex-col items-center justify-center border-t-2 border-cc-gold bg-gradient-to-br from-cc-primary-deeper via-cc-primary to-cc-primary-dark px-4 py-4 text-center">
        <h3 className="text-[15px] font-bold leading-snug text-white">
          {name}
        </h3>
        <p className="mt-1.5 text-xs font-semibold leading-relaxed text-cc-gold">
          {designation}
        </p>
      </div>
    </article>
  );
}

export default function Leadership() {
  return (
    <>
      <Seo
        title="Leadership"
        description="Meet the Advisory Board, Governing Body and College Development Council of Christ College, Pune."
      />
      <PageHeader title="Leadership" breadcrumbs={[{ label: 'About Us', path: '/about-us/about-us' }, { label: 'Leadership' }]} />

      <section className="mx-auto max-w-[1200px] px-6 py-16">
        <div className="flex flex-col gap-16">
          {SECTIONS.map((section) => (
            <div key={section.key}>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cc-gray-200 pb-3">
                <h2 className="relative inline-block text-2xl font-bold text-cc-primary after:absolute after:-bottom-3.5 after:left-0 after:h-0.5 after:w-full after:bg-cc-gold">
                  {section.title}
                </h2>
                <span className="rounded-cc-pill border border-cc-primary/15 bg-cc-primary/5 px-3 py-1 text-xs font-semibold text-cc-primary">
                  {section.people.length} Members
                </span>
              </div>

              <div className="mt-8 flex flex-wrap justify-center gap-6">
                {section.people.map((person, index) => (
                  <PersonCard key={`${section.key}-${index}`} {...person} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
