import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useSalon } from '@/context/SalonContext';
import {
  AnimatedCounter,
  RevealBlock,
  SectionHeader,
} from '@/components/motion/MotionPrimitives';
import { resolveGalleryItem } from '@/utils/format';

export function AboutSection() {
  const { config, labels, getSectionNumber } = useSalon();
  const reduced = useReducedMotion();
  const imageWrapRef = useRef<HTMLDivElement>(null);

  const paragraphs =
    config.about?.paragraphs && config.about.paragraphs.length > 0
      ? config.about.paragraphs
      : config.identity.description?.trim()
        ? [config.identity.description.trim()]
        : [];

  const fallbackGallery = config.gallery[1] ?? config.gallery[0];
  const resolvedGallery = fallbackGallery
    ? resolveGalleryItem(fallbackGallery, config.identity.name)
    : null;
  const aboutImage = config.about?.image || resolvedGallery?.src;
  const aboutImageAlt =
    config.about?.imageAlt || resolvedGallery?.alt || config.identity.name;

  const stats = config.about?.stats?.filter(
    (s) => Number.isFinite(s.value) && s.label.trim().length > 0,
  );

  const { scrollYProgress } = useScroll({
    target: imageWrapRef,
    offset: ['start end', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  if (paragraphs.length === 0) return null;

  return (
    <section id="apropos" className="relative py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {aboutImage ? (
            <div ref={imageWrapRef} className="lg:col-span-5 relative order-2 lg:order-1">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-3 translate-x-4 translate-y-4 border border-accent/35 pointer-events-none"
              />
              <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                <motion.img
                  src={aboutImage}
                  alt={aboutImageAlt}
                  loading="lazy"
                  style={reduced ? undefined : { y: parallaxY, scale: 1.08 }}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          ) : null}

          <div
            className={`${
              aboutImage ? 'lg:col-span-7 order-1 lg:order-2' : 'lg:col-span-9'
            }`}
          >
            <SectionHeader
              number={getSectionNumber('apropos')}
              eyebrow={config.about?.eyebrow || labels.about.eyebrow}
              heading={config.about?.heading || labels.about.heading}
            />

            <div className="mt-8 space-y-5 text-base sm:text-lg text-muted leading-relaxed max-w-2xl">
              {paragraphs.map((paragraph, index) => (
                <RevealBlock key={index} delay={0.08 * (index + 1)}>
                  <p>{paragraph}</p>
                </RevealBlock>
              ))}
            </div>

            {stats && stats.length > 0 ? (
              <RevealBlock delay={0.22}>
                <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-6 border-t border-border pt-8">
                  {stats.map((stat, idx) => (
                    <div key={`${stat.label}-${idx}`}>
                      <p className="font-heading text-3xl sm:text-4xl font-medium text-fg">
                        <AnimatedCounter
                          value={stat.value}
                          prefix={stat.prefix}
                          suffix={stat.suffix}
                        />
                      </p>
                      <p className="mt-1.5 text-xs uppercase tracking-[0.16em] text-muted">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </RevealBlock>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

