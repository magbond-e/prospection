import type { BookingMode, SalonConfig, ServiceItem, SiteLabels } from '@/types/salon';
import { buildWhatsappUrl, formatTotalDuration } from '@/utils/format';
import { formatTimeStringFrench } from '@/utils/hours';

export interface BookingRequestPayload {
  salonName: string;
  services: ServiceItem[];
  stylistName: string;
  dateIso: string;
  dateLabel: string;
  timeSlot: string;
  totalPriceText: string | null;
  totalDurationMin: number;
  customer: {
    name: string;
    phone: string;
    email?: string;
    message?: string;
  };
}

export interface BookingSubmissionResult {
  ok: boolean;
  mode: BookingMode;
  actionUrl?: string;
  summaryText: string;
  sentRemotely: boolean;
  errorMessage?: string;
}

/**
 * Interface d'adaptateur de réservation.
 * Permet de remplacer l'implémentation statique (WhatsApp / email / lien externe)
 * par un backend réel (ex. Supabase) sans modifier les composants UI.
 */
export interface BookingAdapter {
  submit(
    payload: BookingRequestPayload,
    config: SalonConfig,
    labels: SiteLabels,
  ): Promise<BookingSubmissionResult>;
}

export function formatBookingSummaryText(
  payload: BookingRequestPayload,
  labels: SiteLabels,
): string {
  const servicesList = payload.services.map((s) => `• ${s.name}`).join('\n');
  const durationStr = formatTotalDuration(
    payload.totalDurationMin,
    labels.services.durationUnit,
  );
  const timeFormatted = formatTimeStringFrench(payload.timeSlot);

  const lines = [
    `Bonjour ${payload.salonName},`,
    `Je souhaite faire une demande de rendez-vous :`,
    '',
    `Prestation(s) :`,
    servicesList,
  ];

  if (payload.totalPriceText) {
    lines.push(`Estimation tarifaire : ${payload.totalPriceText}`);
  }
  if (durationStr) {
    lines.push(`Durée estimée : ${durationStr}`);
  }
  lines.push(`Coiffeur·se : ${payload.stylistName}`);
  if (payload.dateLabel && payload.timeSlot) {
    lines.push(`Créneau souhaité : ${payload.dateLabel} à ${timeFormatted}`);
  }
  lines.push('');
  lines.push(`Nom : ${payload.customer.name}`);
  lines.push(`Téléphone : ${payload.customer.phone}`);
  if (payload.customer.email?.trim()) {
    lines.push(`Email : ${payload.customer.email.trim()}`);
  }
  if (payload.customer.message?.trim()) {
    lines.push(`Précisions : ${payload.customer.message.trim()}`);
  }

  return lines.join('\n');
}

const staticBookingAdapter: BookingAdapter = {
  async submit(payload, config, labels) {
    const summaryText = formatBookingSummaryText(payload, labels);
    const { mode, externalUrl, formEndpoint } = config.booking;

    if (mode === 'external' && externalUrl) {
      return {
        ok: true,
        mode: 'external',
        actionUrl: externalUrl,
        summaryText,
        sentRemotely: false,
      };
    }

    if (mode === 'email') {
      if (formEndpoint) {
        try {
          const response = await fetch(formEndpoint, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              salon: payload.salonName,
              services: payload.services.map((s) => s.name).join(', '),
              stylist: payload.stylistName,
              date: payload.dateLabel,
              dateIso: payload.dateIso,
              time: payload.timeSlot,
              estimatedPrice: payload.totalPriceText ?? '',
              estimatedDurationMin: payload.totalDurationMin,
              name: payload.customer.name,
              phone: payload.customer.phone,
              email: payload.customer.email ?? '',
              message: payload.customer.message ?? '',
              summary: summaryText,
            }),
          });

          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
          }

          return {
            ok: true,
            mode: 'email',
            summaryText,
            sentRemotely: true,
          };
        } catch {
          return {
            ok: false,
            mode: 'email',
            summaryText,
            sentRemotely: false,
            errorMessage: labels.booking.validation.submitError,
          };
        }
      }

      const recipient = config.contact.email || '';
      const subject = payload.dateLabel
        ? `Demande de rendez-vous — ${payload.customer.name} (${payload.dateLabel})`
        : `Demande de rendez-vous — ${payload.customer.name}`;
      const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summaryText)}`;

      return {
        ok: true,
        mode: 'email',
        actionUrl: mailtoUrl,
        summaryText,
        sentRemotely: false,
      };
    }

    // Mode WhatsApp par défaut (ou fallback si whatsapp configuré)
    const waUrl = config.contact.whatsapp
      ? buildWhatsappUrl(config.contact.whatsapp, summaryText)
      : undefined;

    return {
      ok: true,
      mode: 'whatsapp',
      actionUrl: waUrl,
      summaryText,
      sentRemotely: false,
    };
  },
};

let activeAdapter: BookingAdapter = staticBookingAdapter;

/**
 * Permet d'enregistrer un autre BookingAdapter (ex. client Supabase) au démarrage.
 */
export function setBookingAdapter(adapter: BookingAdapter): void {
  activeAdapter = adapter;
}

export async function submitBookingRequest(
  payload: BookingRequestPayload,
  config: SalonConfig,
  labels: SiteLabels,
): Promise<BookingSubmissionResult> {
  return activeAdapter.submit(payload, config, labels);
}

