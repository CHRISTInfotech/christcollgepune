import PageHeader from '../../components/PageHeader';
import Seo from '../../components/Seo';
import { CampusFeaturedFrame } from '../../components/CampusShowcase';
import { MapPinIcon, PhoneIcon, EnvelopeIcon, GlobeIcon } from '../../components/icons';
import { CAMPUS_HERO_IMAGES } from '../../data/campusSpaces';

const CONTACT_DETAILS = [
  {
    icon: MapPinIcon,
    label: 'Address',
    value: '26/4A, Nagar Rd, Ramwadi, Wadgaon Sheri, Pune, Maharashtra 411014',
  },
  {
    icon: PhoneIcon,
    label: 'Phone',
    value: '+91 7823839456, 8432511907',
    href: 'tel:+917823839456',
  },
  {
    icon: EnvelopeIcon,
    label: 'Email',
    value: 'admission@christcollegepune.org',
    href: 'mailto:admission@christcollegepune.org',
  },
  {
    icon: GlobeIcon,
    label: 'Website',
    value: 'www.christcollegepune.org',
    href: 'https://www.christcollegepune.org',
  },
];

export default function ContactUs() {
  return (
    <>
      <Seo
        title="Contact Us"
        description="Contact details for Christ College, Pune — address, phone numbers, email and website for admissions and general enquiries."
      />
      <PageHeader title="Contact Us" breadcrumbs={[{ label: 'About Us', path: '/about-us/about-us' }, { label: 'Contact Us' }]} />

      <section className="mx-auto max-w-[1200px] px-6 py-16">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-cc-lg border border-cc-gray-200 bg-cc-bg-surface p-6">
            <h2 className="text-xl">Get in Touch</h2>
            <dl className="mt-6 flex flex-col gap-5">
              {CONTACT_DETAILS.map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cc-primary/10 text-cc-primary">
                    <item.icon width={20} height={20} />
                  </span>
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-cc-text-muted-light">{item.label}</dt>
                    {item.href ? (
                      <dd className="mt-1">
                        <a href={item.href} className="font-medium text-cc-text-heading hover:text-cc-primary hover:underline">
                          {item.value}
                        </a>
                      </dd>
                    ) : (
                      <dd className="mt-1 font-medium text-cc-text-heading">{item.value}</dd>
                    )}
                  </div>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col rounded-cc-lg border border-cc-gray-200 bg-cc-bg-card p-6 shadow-cc-sm">
            <span className="mb-4 h-1 w-10 rounded-full bg-[image:var(--gradient-gold)]" aria-hidden="true" />
            <h3>Vision &amp; Mission</h3>
            <p className="mt-3 text-sm font-semibold italic text-cc-primary">Enlighten to Excel</p>
            <p className="mt-3 text-sm text-cc-text-muted-light">
              As a C.M.I. Educational Institution, the college regards education as integral to
              the formation of the human person for the fulfillment of his/her individual and
              social responsibilities. The college aims at forming leaders who are intellectually
              competent, spiritually mature, morally upright, psychologically integrated,
              physically healthy and socially responsible, individuals who are open to grow and
              champion the cause of justice, love, truth and peace.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-8 rounded-2xl border border-cc-gray-200 bg-cc-bg-surface p-6 shadow-cc-sm sm:p-8 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <CampusFeaturedFrame
            image={CAMPUS_HERO_IMAGES.courtyardBuilding}
            title="Christ College, Pune"
            tag="Campus Courtyard"
            alt="Entrance facade of Christ College, Pune"
          />
          <div className="lg:pl-2">
            <span className="inline-block rounded-cc-pill bg-cc-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-cc-primary">
              Visit Campus
            </span>
            <h3 className="mt-3 text-lg font-bold text-cc-text-heading">Christ College, Pune</h3>
            <p className="mt-2 text-sm leading-relaxed text-cc-text-muted-light">
              Located off Nagar Road near Ramwadi, our green urban campus welcomes prospective students,
              parents, alumni, and academic visitors during office hours.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="https://www.rangoli360.com/christ%20college%20pune/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-cc-pill bg-cc-primary px-5 py-2 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-cc-primary-dark"
              >
                Take Virtual Campus Tour &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
