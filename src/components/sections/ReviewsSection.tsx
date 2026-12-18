import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useSalon } from '@/context/SalonContext';
import { EDITORIAL_EASE, RevealBlock, SectionHeader } from '@/components/motion/MotionPrimitives';

export function ReviewsSection() {
  const { config, labels, getSectionNumber } = useSalon();
  const reduced = useReducedMotion();
  const [current, setCurrent] = useState(0);

  if (!config.sections.reviews || config.reviews.length === 0) return null;

  const reviews = config.reviews;
  const safeIndex = Math.min(current, reviews.length - 1);
  const activeReview = reviews[safeIndex];
  const clampedRating = Math.max(1, Math.min(5, Math.round(activeReview.rating || 5)));

  const prev = () => setCurrent((i) => (i - 1 + reviews.length) % reviews.length);
  const next = () => setCurrent((i) => (i + 1) % reviews.length);

  return (
    <section id="avis" className="relative py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <SectionHeader
              number={getSectionNumber('avis')}
              eyebrow={labels.reviews.eyebrow}
              heading={labels.reviews.heading}
            />

            {reviews.length > 1 ? (
              <RevealBlock delay={0.14} className="mt-8 flex items-center gap-3">
                <button
                  type="button"
                  onClick={prev}
                  aria-label={labels.reviews.prevAria}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-fg transition-colors hover:border-accent hover:text-accent"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label={labels.reviews.nextAria}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-fg transition-colors hover:border-accent hover:text-accent"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <span className="ml-2 text-xs uppercase tracking-[0.2em] text-muted tabular-nums">
                  {String(safeIndex + 1).padStart(2, '0')} /{' '}
                  {String(reviews.length).padStart(2, '0')}
                </span>
              </RevealBlock>
            ) : null}
          </div>

          <div className="lg:col-span-7">
            <div className="relative border border-border bg-surface/65 p-7 sm:p-10 lg:p-12">
              <span
                aria-hidden="true"
                className="font-heading text-7xl leading-none text-accent/35 select-none block -mb-5"
              >
                “
              </span>

              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={`${activeReview.author}-${safeIndex}`}
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                  className="space-y-6"
                >
                  <div
                    className="flex items-center gap-1 text-accent"
                    aria-label={`${labels.reviews.ratingAriaPrefix} : ${clampedRating} / 5`}
                  >
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className={`h-4 w-4 ${
                          starIdx < clampedRating ? 'fill-current' : 'opacity-25'
                        }`}
                      />
                    ))}
                  </div>

                  <p className="font-heading text-2xl sm:text-3xl leading-[1.35] text-fg">
                    {activeReview.text}
                  </p>

                  <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-5 text-sm">
                    <cite className="not-italic font-medium text-fg">
                      {activeReview.author}
                    </cite>
                    {activeReview.source ? (
                      <span className="text-xs uppercase tracking-[0.16em] text-muted">
                        {activeReview.source}
                      </span>
                    ) : null}
                  </footer>
                </motion.blockquote>
              </AnimatePresence>

              {reviews.length > 1 ? (
                <div className="mt-6 flex items-center gap-2">
                  {reviews.map((rev, idx) => (
                    <button
                      key={`${rev.author}-${idx}`}
                      type="button"
                      onClick={() => setCurrent(idx)}
                      aria-label={`${rev.author} (${idx + 1})`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === safeIndex ? 'w-7 bg-accent' : 'w-2 bg-border hover:bg-muted'
                      }`}
                    />
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

