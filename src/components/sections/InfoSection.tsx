import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { useSalon } from '@/context/SalonContext';
import { RevealBlock, SectionHeader } from '@/components/motion/MotionPrimitives';
import {
  buildAppleMapsUrl,
  buildGoogleMapsEmbedUrl,
  buildGoogleMapsUrl,
  cleanTelHref,
} from '@/utils/format';
import { formatTimeStringFrench, getParisNow, normalizeDayIndex } from '@/utils/hours';

export function InfoSection() {
  const { config, labels, getSectionNumber } = useSalon();
  const todayIdx = getParisNow().weekdayIndex;

  const mapsQuery =
    config.contact.mapsQuery ||
    `${config.identity.name}, ${config.contact.address.street}, ${config.contact.address.postalCode} ${config.contact.address.city}`;

  return (
    <section id="infos" className="relative py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          number={getSectionNumber('infos')}
          eyebrow={labels.info.eyebrow}
          heading={labels.info.heading}
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Colonne gauche : Horaires & Coordonnées */}
          <div className="lg:col-span-5 space-y-8">
            {config.hours.length > 0 ? (
              <RevealBlock className="border border-border bg-surface/50 p-6 sm:p-7">
                <h3 className="text-xs uppercase tracking-[0.2em] text-accent font-medium mb-5">
                  {labels.info.hoursTitle}
                </h3>
                <dl className="divide-y divide-border/70">
                  {config.hours.map((entry, idx) => {
                    const isToday = normalizeDayIndex(entry.day, idx) === todayIdx;
                    const hoursText =
                      entry.closed || !entry.open || !entry.close
                        ? labels.info.closedDayText
                        : entry.breakStart && entry.breakEnd
                          ? `${formatTimeStringFrench(entry.open)}–${formatTimeStringFrench(entry.breakStart)} · ${formatTimeStringFrench(entry.breakEnd)}–${formatTimeStringFrench(entry.close)}`
                          : `${formatTimeStringFrench(entry.open)} – ${formatTimeStringFrench(entry.close)}`;

                    return (
                      <div
                        key={entry.day}
                        className={`flex items-baseline justify-between gap-4 py-3 ${
                          isToday ? 'text-fg font-medium' : 'text-muted'
                        }`}
                      >
                        <dt className="flex items-center gap-2.5 capitalize">
                          <span>{entry.day}</span>
                          {isToday ? (
                            <span className="rounded-full bg-accent/15 border border-accent/40 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.14em] text-accent">
                              {labels.info.todayBadge}
                            </span>
                          ) : null}
                        </dt>
                        <dd className="text-right text-sm tabular-nums">
                          <span>{hoursText}</span>
                          {entry.note ? (
                            <span className="block text-xs text-muted/80">{entry.note}</span>
                          ) : null}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </RevealBlock>
            ) : null}

            <RevealBlock delay={0.1} className="border border-border bg-surface/50 p-6 sm:p-7 space-y-6">
              <div>
                <h3 className="text-xs uppercase tracking-[0.2em] text-accent font-medium mb-2.5">
                  {labels.info.addressTitle}
                </h3>
                <p className="flex items-start gap-2.5 text-base text-fg leading-relaxed">
                  <MapPin className="h-4 w-4 text-accent mt-1 shrink-0" />
                  <span>
                    {config.contact.address.street}
                    <br />
                    {config.contact.address.postalCode} {config.contact.address.city}
                  </span>
                </p>

                <div className="mt-4 flex flex-wrap gap-2.5">
                  <a
                    href={buildGoogleMapsUrl(mapsQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-bg px-4 py-2 text-xs uppercase tracking-[0.14em] text-fg hover:border-accent hover:text-accent transition-colors"
                  >
                    {labels.info.directionsGoogle}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={buildAppleMapsUrl(mapsQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-bg px-4 py-2 text-xs uppercase tracking-[0.14em] text-fg hover:border-accent hover:text-accent transition-colors"
                  >
                    {labels.info.directionsApple}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {(config.contact.phone || config.contact.email) ? (
                <div className="border-t border-border/70 pt-5 space-y-2.5">
                  <h3 className="text-xs uppercase tracking-[0.2em] text-accent font-medium">
                    {labels.info.contactTitle}
                  </h3>
                  {config.contact.phone ? (
                    <a
                      href={cleanTelHref(config.contact.phone)}
                      className="flex items-center gap-2.5 text-base text-fg hover:text-accent transition-colors"
                    >
                      <Phone className="h-4 w-4 text-accent shrink-0" />
                      {config.contact.phone}
                    </a>
                  ) : null}
                  {config.contact.email ? (
                    <a
                      href={`mailto:${config.contact.email}`}
                      className="flex items-center gap-2.5 text-sm sm:text-base text-muted hover:text-accent transition-colors break-all"
                    >
                      <Mail className="h-4 w-4 text-accent shrink-0" />
                      {config.contact.email}
                    </a>
                  ) : null}
                </div>
              ) : null}
            </RevealBlock>
          </div>

          {/* Colonne droite : Carte Google Maps sans clé API */}
          <RevealBlock delay={0.14} className="lg:col-span-7">
            <div className="relative aspect-[4/3] lg:aspect-auto lg:h-[34rem] w-full overflow-hidden border border-border bg-surface">
              <iframe
                title={`${labels.info.mapTitlePrefix} ${config.identity.name}`}
                src={buildGoogleMapsEmbedUrl(mapsQuery)}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}

