import { Calendar, MessageCircle, Phone } from 'lucide-react';
import { useSalon } from '@/context/SalonContext';
import { MagneticWrap } from '@/components/motion/MotionPrimitives';
import { buildWhatsappUrl, cleanTelHref } from '@/utils/format';

export function FloatingActions() {
  const { config, labels, scrollToSection } = useSalon();
  const hasWhatsapp = Boolean(config.contact.whatsapp?.trim());
  const hasPhone = Boolean(config.contact.phone?.trim());

  return (
    <>
      {/* Barre d'actions flottante mobile */}
      <div className="fixed bottom-0 inset-x-0 z-40 border-t border-border bg-surface-elevated/95 backdrop-blur-md px-3 py-2.5 md:hidden">
        <div className="mx-auto flex max-w-md items-center gap-2">
          {hasPhone ? (
            <a
              href={cleanTelHref(config.contact.phone)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-border bg-bg py-2.5 px-3 text-xs font-medium text-fg"
            >
              <Phone className="h-3.5 w-3.5 text-accent" />
              <span>{labels.floating.callLabel}</span>
            </a>
          ) : null}

          {hasWhatsapp ? (
            <a
              href={buildWhatsappUrl(config.contact.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-border bg-bg py-2.5 px-3 text-xs font-medium text-fg"
            >
              <MessageCircle className="h-3.5 w-3.5 text-accent" />
              <span>{labels.floating.whatsappLabel}</span>
            </a>
          ) : null}

          <button
            type="button"
            onClick={() => scrollToSection('reservation')}
            className="flex flex-[1.2] items-center justify-center gap-1.5 rounded-full bg-accent py-2.5 px-3 text-xs font-medium text-on-accent"
          >
            <Calendar className="h-3.5 w-3.5" />
            <span>{labels.floating.bookLabel}</span>
          </button>
        </div>
      </div>

      {/* Bouton WhatsApp discret sur desktop */}
      {hasWhatsapp ? (
        <div className="hidden md:block fixed bottom-6 right-6 z-40">
          <MagneticWrap strength={0.28}>
            <a
              href={buildWhatsappUrl(config.contact.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={labels.floating.desktopWhatsappAria}
              className="flex h-13 w-13 items-center justify-center rounded-full border border-accent/50 bg-surface-elevated/90 backdrop-blur-md p-3.5 text-accent shadow-xl transition-all duration-300 hover:bg-accent hover:text-on-accent"
            >
              <MessageCircle className="h-5 w-5" />
            </a>
          </MagneticWrap>
        </div>
      ) : null}
    </>
  );
}

