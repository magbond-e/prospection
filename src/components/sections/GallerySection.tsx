import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, MoveHorizontal, X } from 'lucide-react';
import { useSalon } from '@/context/SalonContext';
import { EDITORIAL_EASE, RevealBlock, SectionHeader } from '@/components/motion/MotionPrimitives';
import type { BeforeAfterItem } from '@/types/salon';
import { resolveGalleryItem } from '@/utils/format';

function BeforeAfterCard({
  item,
  beforeLabel,
  afterLabel,
  sliderAriaLabel,
}: {
  item: BeforeAfterItem;
  beforeLabel: string;
  afterLabel: string;
  sliderAriaLabel: string;
}) {
  const [position, setPosition] = useState(50);

  return (
    <div className="space-y-3">
      <div className="relative aspect-[4/3] w-full overflow-hidden border border-border bg-surface select-none">
        <img
          src={item.after}
          alt={item.label ? `${item.label} — ${afterLabel}` : afterLabel}
          loading="lazy"
          className="h-full w-full object-cover"
        />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={item.before}
            alt={item.label ? `${item.label} — ${beforeLabel}` : beforeLabel}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>

        <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-bg/85 backdrop-blur-sm px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-fg border border-border">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-bg/85 backdrop-blur-sm px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-fg border border-border">
          {afterLabel}
        </span>

        {/* Ligne séparatrice et poignée visuelle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-px bg-accent shadow-sm"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-accent bg-bg text-accent shadow-lg">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>

        {/* Contrôle natif accessible au clavier, au glisser et au toucher */}
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={item.label ? `${sliderAriaLabel} : ${item.label}` : sliderAriaLabel}
          className="absolute inset-0 z-10 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      {item.label ? (
        <p className="text-sm text-muted italic font-heading">{item.label}</p>
      ) : null}
    </div>
  );
}

export function GallerySection() {
  const { config, labels, getSectionNumber, pauseScroll } = useSalon();
  const reduced = useReducedMotion();

  const galleryItems = config.sections.gallery
    ? config.gallery.map((item, idx) =>
      resolveGalleryItem(item, `${config.identity.name} — ${idx + 1}`),
    )
    : [];

  const beforeAfterItems =
    config.sections.beforeAfter && config.beforeAfter ? config.beforeAfter : [];

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const isOpen = lightboxIndex !== null;
    pauseScroll(isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';

    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % galleryItems.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + galleryItems.length) % galleryItems.length,
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      pauseScroll(false);
    };
  }, [lightboxIndex, galleryItems.length, pauseScroll]);

  if (galleryItems.length === 0 && beforeAfterItems.length === 0) {
    return null;
  }

  // Rythme asymétrique sur desktop (alternance large/moyen sans grille uniforme)
  const getGridSpan = (index: number) => {
    const mod = index % 4;
    if (mod === 0) return 'lg:col-span-5 aspect-[4/5]';
    if (mod === 1) return 'lg:col-span-7 aspect-[16/11]';
    if (mod === 2) return 'lg:col-span-7 aspect-[16/11]';
    return 'lg:col-span-5 aspect-[4/5]';
  };

  return (
    <section id="galerie" className="relative py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          number={getSectionNumber('galerie')}
          eyebrow={labels.gallery.eyebrow}
          heading={labels.gallery.heading}
        />

        {galleryItems.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
            {galleryItems.map((item, idx) => (
              <motion.button
                key={`${item.src}-${idx}`}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`${labels.gallery.zoomLabel} : ${item.alt}`}
                initial={reduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: reduced ? 0 : Math.min(idx * 0.06, 0.25),
                  ease: EDITORIAL_EASE,
                }}
                className={`group relative overflow-hidden bg-surface text-left aspect-[4/5] ${getGridSpan(idx)}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-bg/85 text-fg opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>
                {item.caption ? (
                  <span className="absolute left-4 bottom-4 text-sm text-fg opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {item.caption}
                  </span>
                ) : null}
              </motion.button>
            ))}
          </div>
        ) : null}

        {beforeAfterItems.length > 0 ? (
          <div className={galleryItems.length > 0 ? 'mt-16 sm:mt-20' : 'mt-12'}>
            <RevealBlock>
              <h3 className="font-heading text-2xl sm:text-3xl text-fg mb-8">
                {labels.gallery.beforeAfterHeading}
              </h3>
            </RevealBlock>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {beforeAfterItems.map((pair, idx) => (
                <RevealBlock key={`${pair.before}-${idx}`} delay={0.06 * idx}>
                  <BeforeAfterCard
                    item={pair}
                    beforeLabel={labels.gallery.beforeLabel}
                    afterLabel={labels.gallery.afterLabel}
                    sliderAriaLabel={labels.gallery.sliderAriaLabel}
                  />
                </RevealBlock>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      {/* Lightbox accessible */}
      <AnimatePresence>
        {lightboxIndex !== null && galleryItems[lightboxIndex] ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={galleryItems[lightboxIndex].alt}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-bg/95 backdrop-blur-md p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label={labels.gallery.lightboxCloseAria}
              className="absolute top-5 right-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-fg hover:border-accent"
            >
              <X className="h-5 w-5" />
            </button>

            {galleryItems.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex(
                      (lightboxIndex - 1 + galleryItems.length) % galleryItems.length,
                    );
                  }}
                  aria-label={labels.gallery.lightboxPrevAria}
                  className="absolute left-3 sm:left-6 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface/90 text-fg hover:border-accent"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((lightboxIndex + 1) % galleryItems.length);
                  }}
                  aria-label={labels.gallery.lightboxNextAria}
                  className="absolute right-3 sm:right-6 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface/90 text-fg hover:border-accent"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            ) : null}

            <div
              onClick={(e) => e.stopPropagation()}
              className="max-h-[86vh] max-w-5xl flex flex-col items-center gap-3"
            >
              <img
                src={galleryItems[lightboxIndex].src}
                alt={galleryItems[lightboxIndex].alt}
                className="max-h-[78vh] w-auto max-w-full object-contain border border-border/50"
              />
              {galleryItems[lightboxIndex].caption ? (
                <p className="text-sm text-muted text-center">
                  {galleryItems[lightboxIndex].caption}
                </p>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}

