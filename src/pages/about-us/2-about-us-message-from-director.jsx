import { Link } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import Seo from '../../components/Seo';
import { QuoteIcon } from '../../components/icons';
import directorImg from '../../assets/aboutus/leadership/Fr arun.jpg';

const CORE_VALUES = [
  'Faith in God',
  'Moral Uprightness',
  'Social Responsibility',
  'Pursuit of Excellence',
];

export default function MessageFromDirector() {
  return (
    <>
      <Seo
        title="Message from Director"
        description="A message from the Director of Christ College Pune on the institution's mission, its founder St Kuriakose Elias Chavara, the college motto 'Enlighten to Excel', and its four core values."
      />
      <PageHeader
        title="Message from Director"
        breadcrumbs={[{ label: 'About Us', path: '/about-us/about-us' }, { label: 'Message from Director' }]}
      />

      <section className="mx-auto max-w-[1200px] px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-[340px_1fr] lg:items-start">
          {/* Left Sticky Portrait & Identity Column */}
          <aside className="flex flex-col gap-6 lg:sticky lg:top-[calc(var(--header-height)+var(--space-6))]">
            <div className="relative pb-2 pr-2">
              <div
                className="pointer-events-none absolute inset-0 translate-x-2 translate-y-2 rounded-2xl border border-cc-gold/45 bg-gradient-to-br from-cc-primary/15 via-cc-gold/20 to-cc-primary-deeper/10"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-2xl border border-cc-gray-200 bg-cc-bg-surface shadow-cc">
                <span
                  className="block h-1.5 w-full bg-[image:var(--gradient-gold)]"
                  aria-hidden="true"
                />
                <div className="bg-gradient-to-b from-[#faf6ef] to-white px-4 pt-5">
                  <div className="aspect-[500/457] overflow-hidden rounded-t-xl">
                    <img
                      src={directorImg}
                      alt="Dr. (Fr) Arun Antony Chully CMI, Director and Principal of Christ College, Pune"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
                <div className="border-t-2 border-cc-gold bg-gradient-to-br from-cc-primary-deeper via-cc-primary to-cc-primary-dark px-6 py-5 text-white">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-cc-gold">
                    From the Desk of the Director
                  </span>
                  <h2 className="mt-1.5 text-lg font-bold leading-snug text-white">
                    Dr. (Fr) Arun Antony Chully CMI
                  </h2>
                  <p className="mt-1 text-xs font-medium text-white/80">
                    Director / Principal &bull; Christ College, Pune
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-cc-gray-200 bg-cc-bg-surface p-6 shadow-cc-sm">
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-cc-primary">
                Our Core Values
              </span>
              <p className="mt-1.5 text-xs leading-relaxed text-cc-text-muted-light">
                Guided by the motto <span className="font-semibold italic text-cc-primary">&lsquo;Enlighten to Excel&rsquo;</span> and the vision of St. Kuriakose Elias Chavara.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {CORE_VALUES.map((value) => (
                  <span
                    key={value}
                    className="rounded-cc-pill border border-cc-primary/20 bg-cc-primary/5 px-3 py-1 text-xs font-semibold text-cc-primary"
                  >
                    {value}
                  </span>
                ))}
              </div>
            </div>
          </aside>

          {/* Right Editorial Message Canvas */}
          <article className="relative overflow-hidden rounded-2xl border border-cc-gray-200 bg-cc-bg-surface shadow-cc-sm">
            <span
              className="block h-1.5 w-full bg-[image:var(--gradient-gold)]"
              aria-hidden="true"
            />
            <div className="p-7 sm:p-10 lg:p-12">
              <div className="flex items-center justify-between gap-4 border-b border-cc-gray-200 pb-5">
                <span className="inline-block rounded-cc-pill bg-cc-primary/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-cc-primary">
                  Director&rsquo;s Message
                </span>
                <span
                  className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cc-primary/10 text-cc-primary sm:flex"
                  aria-hidden="true"
                >
                  <QuoteIcon width={18} height={18} />
                </span>
              </div>

              <div className="mt-7 flex flex-col gap-5 text-left text-[15.5px] leading-[1.8] text-cc-text-body">
                <p>
                  Christ College Pune is a mission-driven institution committed to contribute towards
                  nation-building by nurturing young adults transform into competent, committed and
                  ethical leaders of the future. Our institution is built on the inspiring vision of
                  our founder and patron saint, St Kuriakose Elias Chavara, and strong educational
                  legacy of CMI congregation. Keeping with our college motto, &lsquo;Enlighten to
                  Excel&rsquo;, we, as a community of learners, ceaselessly strive to design teaching
                  learning processes and learning spaces that combines excellence with empathy.
                  Through our constant mentorship and by instilling in our students the four Core
                  Values namely faith in God, moral uprightness, social responsibility and the
                  pursuit of excellence, we attempt to mould their attitude, outlook and conduct,
                  while providing a solid foundation to tackle life&apos;s challenges with wisdom and
                  foresight.
                </p>

                <p>
                  With the steadfast support of our dedicated faculty, we aim to mentor, motivate and
                  guide our students in accordance with biblical principles:
                </p>

                <blockquote className="my-2 rounded-2xl border border-cc-gold/40 bg-cc-bg-card p-6 shadow-cc-xs">
                  <div className="flex items-start gap-4">
                    <span
                      className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cc-primary text-cc-gold"
                      aria-hidden="true"
                    >
                      <QuoteIcon width={16} height={16} />
                    </span>
                    <div>
                      <p className="text-base font-medium italic leading-relaxed text-cc-text-heading sm:text-lg">
                        &ldquo;Train up a child in the way he should go, and when he is old he will not depart from it&rdquo;
                      </p>
                      <footer className="mt-2 text-xs font-bold uppercase tracking-wider text-cc-primary">
                        Proverbs 22:6
                      </footer>
                    </div>
                  </div>
                </blockquote>

                <p>
                  In a conducive learning environment at our green campus, ever-thrumming with
                  birdsong, we nurture individuals who, with intellectual brilliance and ethical
                  excellence, are sure to emerge leaders with a difference!
                </p>

                <p>
                  Our students and faculty have made us proud by excelling in every field be it
                  academics, research or sports. In the year 2020-21 Christ College distinguished
                  itself in academics with five students emerging University rank holders, while in
                  2021-22 our football team won the Savitribai Phule Pune University (SPPU) Football
                  Tournament. Even during the dark days of COVID-19, our faculty did not lose
                  enthusiasm but marched ahead in the field of research, producing four intriguing
                  volumes in the Christ College Pune Research Series (CCPRS), on diverse topics
                  ranging from women empowerment and environmental sustainability to higher education
                  in India.
                </p>

                <p>
                  We also gratefully acknowledge the constant support and guidance of the CMI
                  congregation and all our well-wishers in enabling us scale new heights and explore
                  greater opportunities for our students to learn and grow. It is with immense
                  pleasure that I welcome you to the portals of Christ College where we not only
                  build the human intellect but also shape young hearts. As the poet Edwin Markham
                  writes:
                </p>

                <blockquote className="relative my-2 overflow-hidden rounded-2xl bg-gradient-to-br from-cc-primary-deeper via-cc-primary to-cc-primary-dark p-7 text-white shadow-cc sm:p-9">
                  <div
                    className="pointer-events-none absolute -right-6 -top-6 text-white/10"
                    aria-hidden="true"
                  >
                    <QuoteIcon width={110} height={110} />
                  </div>
                  <div className="relative z-10 max-w-xl border-l-2 border-cc-gold pl-5">
                    <p className="text-base italic leading-relaxed text-white/95 sm:text-lg">
                      We are all blind until we see
                      <br />
                      That in the human plan
                      <br />
                      Nothing is worth the making if
                      <br />
                      It does not make the man.
                    </p>
                    <p className="mt-4 text-base italic leading-relaxed text-cc-gold sm:text-lg">
                      Why build these cities glorious
                      <br />
                      If man unbuilded goes?
                      <br />
                      In vain we build the work, unless
                      <br />
                      The builder also grows&hellip;
                    </p>
                    <footer className="mt-4 text-xs font-bold uppercase tracking-[0.15em] text-white/75">
                      &mdash; Edwin Markham
                    </footer>
                  </div>
                </blockquote>
              </div>

              <div className="mt-8 flex flex-col justify-between gap-4 border-t border-cc-gray-200 pt-6 sm:flex-row sm:items-end">
                <div>
                  <p className="text-sm font-bold text-cc-text-heading">
                    Dr. (Fr) Arun Antony Chully CMI
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-cc-text-muted-light">
                    Director / Principal, Christ College, Pune
                  </p>
                </div>
                <Link
                  to="/about-us/leadership"
                  className="inline-flex w-fit items-center gap-2 rounded-cc-pill bg-cc-primary px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-cc-primary-dark"
                >
                  Meet College Leadership &rarr;
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
