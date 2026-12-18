import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Calendar, MessageCircle, Phone } from 'lucide-react';
import { useSalon } from '@/context/SalonContext';
import { EDITORIAL_EASE, MagneticWrap, RevealHeading } from '@/components/motion/MotionPrimitives';
import { buildWhatsappUrl, cleanTelHref, resolveGalleryItem } from '@/utils/format';
import { getSalonOpenStatus } from '@/utils/hours';

export function HeroSection() {
  const { config, labels, scrollToSection } = useSalon();
  const reduced = useReducedMotion();

  const [status, setStatus] = useState(() =>
    getSalonOpenStatus(config.hours, labels.hero),
  );

  useEffect(() => {
    setStatus(getSalonOpenStatus(config.hours, labels.hero));
    const interval = window.setInterval(() => {
      setStatus(getSalonOpenStatus(config.hours, labels.hero));
    }, 60_000);
    return () => window.clearInterval(interval);
  }, [config.hours, labels.hero]);

  const firstGallery = config.gallery[0]
    ? resolveGalleryItem(config.gallery[0], config.identity.name)
    : null;
  const heroImage = config.hero?.image || firstGallery?.src;
  const heroImageAlt = config.hero?.imageAlt || firstGallery?.alt || config.identity.name;
  const heroVideo = config.hero?.video;

  const eyebrow =
    config.hero?.eyebrow ||
    `${config.contact.address.city}${config.contact.address.postalCode ? ` · ${config.contact.address.postalCode}` : ''}`;
  const headline = config.hero?.title || config.identity.name;
  const subtitle = config.hero?.subtitle || config.identity.tagline;
  const primaryLabel = config.hero?.primaryCtaLabel || labels.hero.primaryCta;

  const hasWhatsapp = Boolean(config.contact.whatsapp?.trim());
  const secondaryLabel =
    config.hero?.secondaryCtaLabel ||
    (hasWhatsapp ? labels.hero.whatsappCta : labels.hero.phoneCta);

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden bg-bg pt-28 pb-16 sm:pb-20"
    >
      {/* Média plein écran en arrière-plan avec voile éditorial garantissant le contraste */}
      {heroVideo ? (
        <video
          autoPlay={!reduced}
          loop
          muted
          playsInline
          poster={heroImage}
          className="absolute inset-0 h-full w-full object-cover object-center"
        >
          <source src={heroVideo} />
        </video>
      ) : heroImage ? (
        <motion.img
          src={heroImage}
          alt={heroImageAlt}
          fetchPriority="high"
          initial={reduced ? false : { scale: 1.07 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease: EDITORIAL_EASE }}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      ) : (
        <div aria-hidden="true" className="absolute inset-0 editorial-grain bg-surface/40" />
      )}

      {/* Dégradés asymétriques bas + gauche dans la couleur de fond du thème pour AA garanti */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-bg via-bg/80 to-bg/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-bg/92 via-bg/60 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-9">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              {status.hasSchedule ? (
                <motion.div
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.1, ease: EDITORIAL_EASE }}
                  className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/90 backdrop-blur-md px-3.5 py-1.5 text-xs font-medium text-fg"
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      status.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-muted'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{status.badgeText}</span>
                </motion.div>
              ) : null}

              <motion.span
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: EDITORIAL_EASE }}
                className="text-xs uppercase tracking-[0.24em] text-accent font-medium"
              >
                {eyebrow}
              </motion.span>
            </div>

            <RevealHeading
              text={headline}
              as="h1"
              immediate
              delay={0.18}
              className="font-heading text-4xl sm:text-6xl lg:text-7xl xl:text-[5.25rem] font-medium tracking-[-0.025em] leading-[1.01] text-fg max-w-4xl"
            />

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.35, ease: EDITORIAL_EASE }}
              className="mt-5 sm:mt-6 max-w-2xl text-base sm:text-xl text-muted leading-relaxed"
            >
              {subtitle}
            </motion.p>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.45, ease: EDITORIAL_EASE }}
              className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4"
            >
              <MagneticWrap>
                <button
                  type="button"
                  onClick={() => scrollToSection('reservation')}
                  className="inline-flex items-center gap-2.5 rounded-full bg-accent px-7 py-3.5 text-xs sm:text-sm uppercase tracking-[0.16em] font-medium text-on-accent shadow-lg transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Calendar className="h-4 w-4" />
                  {primaryLabel}
                </button>
              </MagneticWrap>

              {hasWhatsapp ? (
                <MagneticWrap>
                  <a
                    href={buildWhatsappUrl(config.contact.whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/85 backdrop-blur-md px-6 py-3.5 text-xs sm:text-sm uppercase tracking-[0.14em] font-medium text-fg transition-colors duration-300 hover:border-accent hover:text-accent"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {secondaryLabel}
                  </a>
                </MagneticWrap>
              ) : config.contact.phone ? (
                <MagneticWrap>
                  <a
                    href={cleanTelHref(config.contact.phone)}
                    className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/85 backdrop-blur-md px-6 py-3.5 text-xs sm:text-sm uppercase tracking-[0.14em] font-medium text-fg transition-colors duration-300 hover:border-accent hover:text-accent"
                  >
                    <Phone className="h-4 w-4" />
                    {secondaryLabel}
                  </a>
                </MagneticWrap>
              ) : null}
            </motion.div>
          </div>

          <div className="hidden lg:flex lg:col-span-3 justify-end">
            <button
              type="button"
              onClick={() => scrollToSection(config.services.length > 0 ? 'prestations' : 'apropos')}
              className="group inline-flex flex-col items-center gap-3 text-xs uppercase tracking-[0.22em] text-muted hover:text-fg transition-colors"
            >
              <span>{labels.hero.scrollLabel}</span>
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface/60 group-hover:border-accent transition-colors">
                <ArrowDown
                  className={`h-4 w-4 text-accent ${
                    reduced ? '' : 'transition-transform duration-300 group-hover:translate-y-1'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

