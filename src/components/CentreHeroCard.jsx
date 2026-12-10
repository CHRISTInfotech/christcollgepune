import { motion } from 'framer-motion';

/**
 * Single unified header card for all Centres & Cells pages:
 * 1) Left logo / maroon monogram emblem
 * 2) Vertical yellow (cc-gold) accent divider line
 * 3) Eyebrow tagline + bold page title
 */
export default function CentreHeroCard({
  title,
  tagline,
  logo,
  logoAlt = '',
  logoCover = false,
  monogram,
}) {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pt-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        className="relative overflow-hidden rounded-cc-lg border border-cc-gray-200 bg-cc-bg-surface px-6 py-6 shadow-cc-sm sm:px-8 sm:py-7"
      >
        <div className="pointer-events-none absolute -right-10 -top-14 h-40 w-40 rounded-full bg-cc-primary/5" aria-hidden="true" />
        <div className="pointer-events-none absolute right-16 bottom-0 h-20 w-20 rounded-full bg-cc-primary/5" aria-hidden="true" />

        <div className="relative flex items-center gap-4 sm:gap-7">
          {/* 1. Logo / Emblem */}
          <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-cc-gray-200 bg-white p-1.5 shadow-cc-xs sm:h-24 sm:w-24">
            {logo ? (
              <img
                src={logo}
                alt={logoAlt || title}
                className={`h-full w-full rounded-xl ${logoCover ? 'object-cover' : 'object-contain'}`}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center rounded-xl bg-gradient-to-br from-[#2b0307] via-[#610912] to-[#85151e] px-2 text-center shadow-inner">
                <span className="font-extrabold tracking-wide text-white text-base sm:text-lg leading-tight uppercase">
                  {monogram || title.slice(0, 3)}
                </span>
              </div>
            )}
          </div>

          {/* 2. Vertical Yellow Line */}
          <span
            className="w-1.5 self-stretch min-h-[56px] shrink-0 rounded-full bg-cc-gold"
            aria-hidden="true"
          />

          {/* 3. Tagline + Title */}
          <div className="min-w-0 flex-1">
            {tagline && (
              <span className="block text-[11px] font-bold uppercase tracking-[0.15em] text-cc-primary sm:text-xs">
                {tagline}
              </span>
            )}
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-cc-text-heading sm:text-3xl lg:text-4xl leading-tight">
              {title}
            </h1>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
