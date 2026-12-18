import { useMemo } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useSalon } from '@/context/SalonContext';

export function MarqueeSection() {
  const { config } = useSalon();
  const reduced = useReducedMotion();

  const items = useMemo(() => {
    if (config.marquee && config.marquee.length > 0) {
      return config.marquee.filter((item) => item.trim().length > 0);
    }
    const serviceNames = config.services
      .flatMap((cat) => cat.items)
      .map((item) => item.name)
      .slice(0, 5);
    const derived = [
      ...serviceNames,
      config.contact.address.city,
      config.identity.name,
    ].filter((v) => v && v.trim().length > 0);
    return Array.from(new Set(derived));
  }, [config]);

  if (items.length === 0) return null;

  const trackContent = (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      {items.map((text, idx) => (
        <span key={`${text}-${idx}`} className="inline-flex items-center gap-8">
          <span className="font-heading text-lg sm:text-xl italic tracking-[0.02em] text-fg whitespace-nowrap">
            {text}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-accent/70" aria-hidden="true" />
        </span>
      ))}
    </div>
  );

  return (
    <section
      aria-label={config.identity.name}
      className="border-y border-border bg-surface/70 py-4 overflow-hidden select-none"
    >
      {reduced ? (
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-5">
          {items.map((text, idx) => (
            <span key={`${text}-${idx}`} className="font-heading text-lg italic text-fg">
              {text}
            </span>
          ))}
        </div>
      ) : (
        <div className="group flex w-max animate-marquee hover:[animation-play-state:paused]">
          {trackContent}
          <div aria-hidden="true" className="flex shrink-0">
            {trackContent}
          </div>
          <div aria-hidden="true" className="flex shrink-0">
            {trackContent}
          </div>
          <div aria-hidden="true" className="flex shrink-0">
            {trackContent}
          </div>
        </div>
      )}
    </section>
  );
}

