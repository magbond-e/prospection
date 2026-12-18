import type { OpeningDay, SiteLabels } from '@/types/salon';

const PARIS_TZ = 'Europe/Paris';

const FRENCH_DAYS = [
  'lundi',
  'mardi',
  'mercredi',
  'jeudi',
  'vendredi',
  'samedi',
  'dimanche',
] as const;

const FRENCH_DAYS_SHORT = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'] as const;

const FRENCH_MONTHS_SHORT = [
  'janv.',
  'févr.',
  'mars',
  'avr.',
  'mai',
  'juin',
  'juil.',
  'août',
  'sept.',
  'oct.',
  'nov.',
  'déc.',
] as const;

const FRENCH_MONTHS_FULL = [
  'janvier',
  'février',
  'mars',
  'avril',
  'mai',
  'juin',
  'juillet',
  'août',
  'septembre',
  'octobre',
  'novembre',
  'décembre',
] as const;

export interface ParisNow {
  year: number;
  month: number; // 1..12
  day: number; // 1..31
  weekdayIndex: number; // 0 (lundi) .. 6 (dimanche)
  hour: number;
  minute: number;
  totalMinutes: number;
  isoDate: string;
}

/**
 * Retourne l'instant courant exprimé dans le fuseau horaire Europe/Paris.
 */
export function getParisNow(date: Date = new Date()): ParisNow {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: PARIS_TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    weekday: 'short',
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';

  const year = Number(get('year'));
  const month = Number(get('month'));
  const day = Number(get('day'));
  let hour = Number(get('hour'));
  if (hour === 24) hour = 0;
  const minute = Number(get('minute'));

  const weekdayMap: Record<string, number> = {
    Mon: 0,
    Tue: 1,
    Wed: 2,
    Thu: 3,
    Fri: 4,
    Sat: 5,
    Sun: 6,
  };
  const weekdayIndex = weekdayMap[get('weekday')] ?? 0;

  const pad = (n: number) => String(n).padStart(2, '0');
  return {
    year,
    month,
    day,
    weekdayIndex,
    hour,
    minute,
    totalMinutes: hour * 60 + minute,
    isoDate: `${year}-${pad(month)}-${pad(day)}`,
  };
}

export function parseTimeToMinutes(timeStr?: string): number | null {
  if (!timeStr) return null;
  const match = timeStr.trim().match(/^(\d{1,2})[:h](\d{2})$/i);
  if (!match) return null;
  const h = Number(match[1]);
  const m = Number(match[2]);
  if (h < 0 || h > 23 || m < 0 || m > 59) return null;
  return h * 60 + m;
}

export function formatMinutesFrench(totalMin: number): string {
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return m === 0 ? `${h}h` : `${h}h${String(m).padStart(2, '0')}`;
}

export function formatTimeStringFrench(timeStr: string): string {
  const mins = parseTimeToMinutes(timeStr);
  return mins === null ? timeStr : formatMinutesFrench(mins);
}

export function normalizeDayIndex(dayName: string, fallbackIndex: number): number {
  const clean = dayName.trim().toLowerCase();
  const found = FRENCH_DAYS.indexOf(clean as (typeof FRENCH_DAYS)[number]);
  return found >= 0 ? found : fallbackIndex;
}

function getOrderedDaysMap(hours: OpeningDay[]): Map<number, OpeningDay> {
  const map = new Map<number, OpeningDay>();
  hours.forEach((entry, idx) => {
    const dayIdx = normalizeDayIndex(entry.day, idx % 7);
    map.set(dayIdx, entry);
  });
  return map;
}

interface Interval {
  start: number;
  end: number;
}

export function getDayIntervals(entry?: OpeningDay): Interval[] {
  if (!entry || entry.closed) return [];
  const openMin = parseTimeToMinutes(entry.open);
  const closeMin = parseTimeToMinutes(entry.close);
  if (openMin === null || closeMin === null || closeMin <= openMin) return [];

  const breakStart = parseTimeToMinutes(entry.breakStart);
  const breakEnd = parseTimeToMinutes(entry.breakEnd);

  if (
    breakStart !== null &&
    breakEnd !== null &&
    breakStart > openMin &&
    breakEnd < closeMin &&
    breakEnd > breakStart
  ) {
    return [
      { start: openMin, end: breakStart },
      { start: breakEnd, end: closeMin },
    ];
  }

  return [{ start: openMin, end: closeMin }];
}

export interface SalonOpenStatus {
  hasSchedule: boolean;
  isOpen: boolean;
  badgeText: string;
  todayIndex: number;
}

/**
 * Calcule en temps réel (Europe/Paris) si le salon est ouvert ou quand il rouvre.
 */
export function getSalonOpenStatus(
  hours: OpeningDay[],
  labels: SiteLabels['hero'],
  now: Date = new Date(),
): SalonOpenStatus {
  const paris = getParisNow(now);
  const map = getOrderedDaysMap(hours);
  const hasSchedule = Array.from(map.values()).some((d) => getDayIntervals(d).length > 0);

  if (!hasSchedule) {
    return {
      hasSchedule: false,
      isOpen: false,
      badgeText: '',
      todayIndex: paris.weekdayIndex,
    };
  }

  const todayEntry = map.get(paris.weekdayIndex);
  const todayIntervals = getDayIntervals(todayEntry);

  const openInterval = todayIntervals.find(
    (iv) => paris.totalMinutes >= iv.start && paris.totalMinutes < iv.end,
  );

  if (openInterval) {
    return {
      hasSchedule: true,
      isOpen: true,
      badgeText: labels.openNow,
      todayIndex: paris.weekdayIndex,
    };
  }

  // Cherche une réouverture plus tard dans la journée
  const nextToday = todayIntervals.find((iv) => iv.start > paris.totalMinutes);
  if (nextToday) {
    return {
      hasSchedule: true,
      isOpen: false,
      badgeText: `${labels.closedPrefix} · ${labels.reopensTodayPrefix} ${formatMinutesFrench(nextToday.start)}`,
      todayIndex: paris.weekdayIndex,
    };
  }

  // Cherche sur les 7 prochains jours
  for (let offset = 1; offset <= 7; offset += 1) {
    const candidateIdx = (paris.weekdayIndex + offset) % 7;
    const candidateIntervals = getDayIntervals(map.get(candidateIdx));
    if (candidateIntervals.length > 0) {
      const startTime = formatMinutesFrench(candidateIntervals[0].start);
      if (offset === 1) {
        return {
          hasSchedule: true,
          isOpen: false,
          badgeText: `${labels.closedPrefix} · ${labels.reopensTomorrowPrefix} ${startTime}`,
          todayIndex: paris.weekdayIndex,
        };
      }
      const dayLabel = FRENCH_DAYS[candidateIdx];
      return {
        hasSchedule: true,
        isOpen: false,
        badgeText: `${labels.closedPrefix} · ${labels.reopensDayPrefix} ${dayLabel} à ${startTime}`,
        todayIndex: paris.weekdayIndex,
      };
    }
  }

  return {
    hasSchedule: true,
    isOpen: false,
    badgeText: labels.closedLabel,
    todayIndex: paris.weekdayIndex,
  };
}

export interface BookingDayOption {
  isoDate: string;
  weekdayShort: string;
  dayNumber: number;
  monthShort: string;
  fullLabel: string;
  closed: boolean;
  slots: string[];
}

function addDaysToYmd(year: number, month: number, day: number, offset: number): Date {
  // Utilise midi UTC pour éviter tout décalage lors de l'incrément calendaire
  return new Date(Date.UTC(year, month - 1, day + offset, 12, 0, 0));
}

/**
 * Génère les jours et créneaux de demande de rendez-vous sur `daysAhead` jours.
 */
export function getUpcomingBookingDays(
  hours: OpeningDay[],
  daysAhead: number,
  leadTimeHours: number,
  slotDurationMin: number,
  now: Date = new Date(),
): BookingDayOption[] {
  const paris = getParisNow(now);
  const map = getOrderedDaysMap(hours);
  const safeDays = Math.max(1, Math.min(daysAhead || 14, 60));
  const safeStep = Math.max(15, slotDurationMin || 30);
  const minTodayMinutes = paris.totalMinutes + Math.max(0, leadTimeHours || 0) * 60;

  const result: BookingDayOption[] = [];

  for (let offset = 0; offset < safeDays; offset += 1) {
    const targetUtc = addDaysToYmd(paris.year, paris.month, paris.day, offset);
    const year = targetUtc.getUTCFullYear();
    const month = targetUtc.getUTCMonth() + 1;
    const day = targetUtc.getUTCDate();
    const weekdayIndex = (paris.weekdayIndex + offset) % 7;

    const pad = (n: number) => String(n).padStart(2, '0');
    const isoDate = `${year}-${pad(month)}-${pad(day)}`;

    const dayEntry = map.get(weekdayIndex);
    const intervals = getDayIntervals(dayEntry);
    const slots: string[] = [];

    for (const iv of intervals) {
      for (let t = iv.start; t + safeStep <= iv.end; t += safeStep) {
        if (offset === 0 && t < minTodayMinutes) continue;
        // Si leadTimeHours > 24h (ex. 48h)
        if (offset > 0 && offset * 1440 + t < minTodayMinutes) continue;

        const sh = Math.floor(t / 60);
        const sm = t % 60;
        slots.push(`${pad(sh)}:${pad(sm)}`);
      }
    }

    const weekdayFull = FRENCH_DAYS[weekdayIndex];
    const capitalizedDay = weekdayFull.charAt(0).toUpperCase() + weekdayFull.slice(1);

    result.push({
      isoDate,
      weekdayShort: FRENCH_DAYS_SHORT[weekdayIndex],
      dayNumber: day,
      monthShort: FRENCH_MONTHS_SHORT[month - 1],
      fullLabel: `${capitalizedDay} ${day} ${FRENCH_MONTHS_FULL[month - 1]}`,
      closed: intervals.length === 0,
      slots,
    });
  }

  return result;
}

