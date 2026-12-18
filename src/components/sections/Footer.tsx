import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { useSalon } from '@/context/SalonContext';
import { EDITORIAL_EASE } from '@/components/motion/MotionPrimitives';

type LegalModalType = 'mentions' | 'privacy' | null;

export function Footer() {
  const { config, labels, visibleSections, scrollToSection, pauseScroll } = useSalon();
  const reduced = useReducedMotion();
  const [modal, setModal] = useState<LegalModalType>(null);

  useEffect(() => {
    const isOpen = modal !== null;
    pauseScroll(isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';

    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      pauseScroll(false);
    };
  }, [modal, pauseScroll]);

  const socials = [
    config.contact.instagram ? { label: 'Instagram', url: config.contact.instagram } : null,
    config.contact.facebook ? { label: 'Facebook', url: config.contact.facebook } : null,
    config.contact.tiktok ? { label: 'TikTok', url: config.contact.tiktok } : null,
  ].filter((item): item is { label: string; url: string } => Boolean(item));

  const currentYear = new Date().getFullYear();

  const legalRows = [
    { label: labels.footer.legalLabels.companyName, value: config.legal.companyName },
    { label: labels.footer.legalLabels.legalForm, value: config.legal.legalForm },
    { label: labels.footer.legalLabels.siret, value: config.legal.siret },
    { label: labels.footer.legalLabels.publisherName, value: config.legal.publisherName },
    {
      label: labels.footer.legalLabels.address,
      value:
        config.legal.address ||
        `${config.contact.address.street}, ${config.contact.address.postalCode} ${config.contact.address.city}`,
    },
    { label: labels.footer.legalLabels.phone, value: config.contact.phone },
    { label: labels.footer.legalLabels.email, value: config.contact.email },
    { label: labels.footer.legalLabels.hostName, value: config.legal.hostName },
  ].filter((row) => Boolean(row.value && row.value.trim().length > 0));

  return (
    <>
      <footer className="border-t border-border bg-bg pt-16 pb-28 md:pb-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-border/80">
            <div className="md:col-span-5 space-y-4">
              <p className="font-heading text-3xl text-fg">
                {config.identity.logoText || config.identity.name}
              </p>
              <p className="text-sm text-muted max-w-sm leading-relaxed">
                {config.identity.tagline}
              </p>
              <p className="text-xs text-muted">
                {config.contact.address.street} · {config.contact.address.postalCode}{' '}
                {config.contact.address.city}
              </p>
            </div>

            <div className="md:col-span-4 space-y-3">
              <p className="text-xs uppercase tracking-[0.2em] text-accent font-medium">
                {labels.footer.navigationTitle}
              </p>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-muted">
                {visibleSections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(section.id);
                      }}
                      className="hover:text-fg transition-colors"
                    >
                      {section.navLabel}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {socials.length > 0 ? (
              <div className="md:col-span-3 space-y-3">
                <p className="text-xs uppercase tracking-[0.2em] text-accent font-medium">
                  {labels.footer.socialsTitle}
                </p>
                <ul className="space-y-2 text-sm text-muted">
                  {socials.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-fg transition-colors"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-muted">
            <p>
              {labels.footer.copyrightPrefix} {currentYear} {config.identity.name}.{' '}
              {labels.footer.allRightsReserved}
            </p>

            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => setModal('mentions')}
                className="hover:text-fg transition-colors underline-offset-4 hover:underline"
              >
                {labels.footer.legalNoticeTitle}
              </button>
              <button
                type="button"
                onClick={() => setModal('privacy')}
                className="hover:text-fg transition-colors underline-offset-4 hover:underline"
              >
                {labels.footer.privacyTitle}
              </button>
              {config.footer?.creditText ? (
                config.footer.creditUrl ? (
                  <a
                    href={config.footer.creditUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-fg transition-colors"
                  >
                    {config.footer.creditText}
                  </a>
                ) : (
                  <span>{config.footer.creditText}</span>
                )
              ) : null}
            </div>
          </div>
        </div>
      </footer>

      {/* Modales Mentions légales & Politique de confidentialité */}
      <AnimatePresence>
        {modal ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={
              modal === 'mentions'
                ? labels.footer.legalNoticeTitle
                : labels.footer.privacyTitle
            }
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setModal(null)}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-bg/85 backdrop-blur-md p-4"
          >
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: 12 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl max-h-[85vh] overflow-y-auto border border-border bg-surface p-6 sm:p-8"
            >
              <div className="flex items-center justify-between gap-4 border-b border-border pb-4 mb-6">
                <h2 className="font-heading text-2xl sm:text-3xl text-fg">
                  {modal === 'mentions'
                    ? labels.footer.legalNoticeTitle
                    : labels.footer.privacyTitle}
                </h2>
                <button
                  type="button"
                  onClick={() => setModal(null)}
                  aria-label={labels.footer.closeModalAria}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-fg hover:border-accent"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {modal === 'mentions' ? (
                <dl className="space-y-3 text-sm">
                  {legalRows.map((row) => (
                    <div key={row.label} className="border-b border-border/50 pb-2.5">
                      <dt className="text-xs uppercase tracking-[0.14em] text-muted">
                        {row.label}
                      </dt>
                      <dd className="mt-1 text-fg">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <div className="space-y-4 text-sm text-muted leading-relaxed">
                  <p>{labels.footer.legalLabels.privacyIntro}</p>
                  <p>{labels.footer.legalLabels.privacyDataCollected}</p>
                  <p>
                    {config.analytics?.enabled
                      ? labels.footer.legalLabels.privacyCookiesAnalytics
                      : labels.footer.legalLabels.privacyCookiesNone}
                  </p>
                  <p>{labels.footer.legalLabels.privacyRights}</p>
                </div>
              )}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

