import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { useSalon } from '@/context/SalonContext';
import { EDITORIAL_EASE, MagneticWrap } from '@/components/motion/MotionPrimitives';
import { cleanTelHref } from '@/utils/format';

export function Header() {
  const { config, labels, visibleSections, scrollToSection, pauseScroll } = useSalon();
  const reduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    pauseScroll(mobileOpen);
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    if (mobileOpen) window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      pauseScroll(false);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen, pauseScroll]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  // Garde les liens desktop lisibles et aérés (max 6 liens hors bouton RDV)
  const desktopLinks = visibleSections
    .filter((s) => s.id !== 'reservation')
    .slice(0, 6);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-on-accent"
      >
        {labels.nav.skipToContent}
      </a>

      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-editorial ${
          scrolled
            ? 'bg-bg/85 backdrop-blur-md border-b border-border/70 py-3'
            : 'bg-gradient-to-b from-bg/75 to-transparent py-4 sm:py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('hero');
            }}
            className="group flex items-center gap-3 min-w-0"
          >
            {config.identity.logoImage ? (
              <img
                src={config.identity.logoImage}
                alt={config.identity.name}
                className="h-9 w-auto object-contain"
              />
            ) : null}
            <span className="font-heading text-xl sm:text-2xl tracking-[-0.01em] text-fg truncate">
              {config.identity.logoText || config.identity.name}
            </span>
          </a>

          <nav aria-label={labels.footer.navigationTitle} className="hidden lg:flex items-center gap-6 xl:gap-8">
            {desktopLinks.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(section.id);
                }}
                className="relative py-1 text-xs uppercase tracking-[0.18em] text-fg/80 hover:text-fg transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all after:duration-300 hover:after:w-full"
              >
                {section.navLabel}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <MagneticWrap>
                <button
                  type="button"
                  onClick={() => handleNavClick('reservation')}
                  className="rounded-full bg-accent px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-medium text-on-accent transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98]"
                >
                  {labels.nav.bookCta}
                </button>
              </MagneticWrap>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={labels.nav.menuOpenAria}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface/70 text-fg lg:hidden transition-colors hover:border-accent"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={labels.footer.navigationTitle}
            initial={reduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-[70] flex flex-col justify-between bg-bg px-6 py-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-border pb-4">
              <span className="font-heading text-2xl text-fg">
                {config.identity.logoText || config.identity.name}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label={labels.nav.menuCloseAria}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-fg hover:border-accent"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="my-8 flex flex-col gap-3">
              {visibleSections.map((section, idx) => (
                <motion.a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(section.id);
                  }}
                  initial={reduced ? false : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: reduced ? 0 : idx * 0.04, ease: EDITORIAL_EASE }}
                  className="group flex items-baseline gap-4 border-b border-border/50 py-3"
                >
                  <span className="font-heading text-sm italic text-accent">{section.number}</span>
                  <span className="font-heading text-3xl text-fg group-hover:text-accent transition-colors">
                    {section.navLabel}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4 border-t border-border pt-5">
              <button
                type="button"
                onClick={() => handleNavClick('reservation')}
                className="w-full rounded-full bg-accent py-3.5 text-xs uppercase tracking-[0.18em] font-medium text-on-accent"
              >
                {labels.nav.bookCta}
              </button>
              <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
                <span>
                  {config.contact.address.street}, {config.contact.address.city}
                </span>
                {config.contact.phone ? (
                  <a
                    href={cleanTelHref(config.contact.phone)}
                    className="inline-flex items-center gap-1.5 text-fg hover:text-accent"
                  >
                    <Phone className="h-4 w-4" />
                    {config.contact.phone}
                  </a>
                ) : null}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

