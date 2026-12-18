import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useSalon } from '@/context/SalonContext';
import { EDITORIAL_EASE, SectionHeader } from '@/components/motion/MotionPrimitives';

export function FaqSection() {
  const { config, labels, getSectionNumber } = useSalon();
  const reduced = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!config.sections.faq || config.faq.length === 0) return null;

  return (
    <section id="faq" className="relative py-20 sm:py-28 lg:py-32 bg-surface/40 border-t border-border/70">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeader
          number={getSectionNumber('faq')}
          eyebrow={labels.faq.eyebrow}
          heading={labels.faq.heading}
        />

        <div className="mt-12 divide-y divide-border border-t border-b border-border">
          {config.faq.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;
            return (
              <div key={`${item.q}-${idx}`} className="py-5 sm:py-6">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-6 text-left group"
                  >
                    <span className="font-heading text-xl sm:text-2xl text-fg group-hover:text-accent transition-colors">
                      {item.q}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-accent transition-transform duration-300 ${isOpen ? 'rotate-45 border-accent' : ''
                        }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={reduced ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduced ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
                      className="overflow-hidden"
                    >
                      <p className="pt-4 pr-10 text-sm sm:text-base text-muted leading-relaxed">
                        {item.a}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

