import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Plus } from 'lucide-react';
import { useSalon } from '@/context/SalonContext';
import { EDITORIAL_EASE, SectionHeader } from '@/components/motion/MotionPrimitives';
import { formatDuration, formatPrice } from '@/utils/format';

export function ServicesSection() {
  const {
    config,
    labels,
    selectedServices,
    preselectServiceAndScroll,
    getSectionNumber,
  } = useSalon();
  const reduced = useReducedMotion();

  const categories = config.services.filter((cat) => cat.items.length > 0);
  const [activeIndex, setActiveIndex] = useState(0);

  if (categories.length === 0) return null;

  const safeIndex = Math.min(activeIndex, categories.length - 1);
  const currentCategory = categories[safeIndex];

  return (
    <section id="prestations" className="relative py-20 sm:py-28 lg:py-32 bg-surface/45 border-y border-border/70">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <SectionHeader
            number={getSectionNumber('prestations')}
            eyebrow={labels.services.eyebrow}
            heading={labels.services.heading}
            subtitle={labels.services.subtitle}
          />

          {categories.length > 1 ? (
            <div
              role="tablist"
              aria-label={labels.services.heading}
              className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
            >
              {categories.map((cat, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <button
                    key={cat.category}
                    type="button"
                    role="tab"
                    id={`tab-service-${idx}`}
                    aria-selected={isActive}
                    aria-controls={`panel-service-${idx}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative shrink-0 rounded-full px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-medium transition-colors ${
                      isActive ? 'text-on-accent' : 'text-muted hover:text-fg border border-border'
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="activeServiceTab"
                        transition={{ duration: reduced ? 0 : 0.4, ease: EDITORIAL_EASE }}
                        className="absolute inset-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                    ) : null}
                    <span className="relative z-10">{cat.category}</span>
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentCategory.category}
            id={`panel-service-${safeIndex}`}
            role="tabpanel"
            aria-labelledby={categories.length > 1 ? `tab-service-${safeIndex}` : undefined}
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
            className="mt-12 divide-y divide-border/80 border-t border-b border-border/80"
          >
            {currentCategory.items.map((item, idx) => {
              const priceLabel = formatPrice(item.price);
              const durationLabel = formatDuration(
                item.duration,
                labels.services.durationUnit,
              );
              const isSelected = selectedServices.some((s) => s.name === item.name);

              return (
                <motion.div
                  key={`${item.name}-${idx}`}
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: reduced ? 0 : Math.min(idx * 0.05, 0.25),
                    ease: EDITORIAL_EASE,
                  }}
                  className="group py-6 sm:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-8 transition-colors hover:bg-surface/60 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-xl"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="font-heading text-2xl sm:text-[1.7rem] text-fg transition-transform duration-300 group-hover:translate-x-1">
                        {item.name}
                      </h3>
                      {durationLabel ? (
                        <span className="text-xs uppercase tracking-[0.16em] text-muted">
                          {durationLabel}
                        </span>
                      ) : null}
                    </div>
                    {item.description ? (
                      <p className="mt-1.5 text-sm sm:text-base text-muted max-w-2xl leading-relaxed">
                        {item.description}
                      </p>
                    ) : null}
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0">
                    {priceLabel ? (
                      <span className="font-heading text-2xl font-medium text-fg tabular-nums">
                        {priceLabel}
                      </span>
                    ) : null}

                    <button
                      type="button"
                      onClick={() => preselectServiceAndScroll(item)}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs uppercase tracking-[0.15em] font-medium transition-all duration-300 ${
                        isSelected
                          ? 'bg-accent text-on-accent'
                          : 'border border-border bg-bg/70 text-fg hover:border-accent hover:text-accent'
                      }`}
                    >
                      {isSelected ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                      {labels.services.bookItemLabel}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

