import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Sparkles,
  User,
} from 'lucide-react';
import { useSalon } from '@/context/SalonContext';
import { EDITORIAL_EASE, RevealBlock, SectionHeader } from '@/components/motion/MotionPrimitives';
import {
  submitBookingRequest,
  type BookingSubmissionResult,
} from '@/services/bookingService';
import {
  computeServicesTotals,
  formatDuration,
  formatPrice,
  formatTotalDuration,
} from '@/utils/format';
import { formatTimeStringFrench, getUpcomingBookingDays } from '@/utils/hours';

type StepKey = 'services' | 'stylist' | 'datetime' | 'details';

export function BookingSection() {
  const {
    config,
    labels,
    selectedServices,
    toggleService,
    clearSelectedServices,
    getSectionNumber,
  } = useSalon();
  const reduced = useReducedMotion();

  const hasServices = config.services.some((cat) => cat.items.length > 0);
  const hasTeam = config.sections.team && config.team.length > 0;

  const bookingDays = useMemo(
    () =>
      getUpcomingBookingDays(
        config.hours,
        config.booking.daysAhead,
        config.booking.leadTimeHours,
        config.booking.slotDurationMin,
      ),
    [
      config.hours,
      config.booking.daysAhead,
      config.booking.leadTimeHours,
      config.booking.slotDurationMin,
    ],
  );

  const hasOpenHours = useMemo(
    () => bookingDays.some((d) => !d.closed && d.slots.length > 0),
    [bookingDays],
  );

  const activeSteps = useMemo<StepKey[]>(() => {
    const list: StepKey[] = [];
    if (hasServices) list.push('services');
    if (hasTeam) list.push('stylist');
    if (hasOpenHours) list.push('datetime');
    list.push('details');
    return list;
  }, [hasServices, hasTeam, hasOpenHours]);

  const [stepIndex, setStepIndex] = useState(0);
  const currentStep = activeSteps[Math.min(stepIndex, activeSteps.length - 1)];

  const [selectedStylist, setSelectedStylist] = useState<string>(
    labels.booking.anyStylistTitle,
  );

  const firstOpenDay = useMemo(
    () => bookingDays.find((d) => !d.closed && d.slots.length > 0) ?? bookingDays[0],
    [bookingDays],
  );

  const [selectedDateIso, setSelectedDateIso] = useState<string>(
    firstOpenDay?.isoDate ?? '',
  );
  const [selectedSlot, setSelectedSlot] = useState<string>(
    firstOpenDay?.slots[0] ?? '',
  );

  useEffect(() => {
    if (!selectedDateIso && firstOpenDay) {
      setSelectedDateIso(firstOpenDay.isoDate);
      setSelectedSlot(firstOpenDay.slots[0] ?? '');
    }
  }, [firstOpenDay, selectedDateIso]);

  const activeDay = useMemo(
    () => bookingDays.find((d) => d.isoDate === selectedDateIso) ?? firstOpenDay,
    [bookingDays, selectedDateIso, firstOpenDay],
  );

  useEffect(() => {
    if (activeDay && !activeDay.slots.includes(selectedSlot)) {
      setSelectedSlot(activeDay.slots[0] ?? '');
    }
  }, [activeDay, selectedSlot]);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [stepError, setStepError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submission, setSubmission] = useState<BookingSubmissionResult | null>(null);
  const [copied, setCopied] = useState(false);

  // Si l'utilisateur clique "Réserver" sur une prestation après un envoi précédent, on rouvre le stepper
  useEffect(() => {
    if (submission && selectedServices.length > 0) {
      setSubmission(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedServices]);

  const totals = useMemo(
    () => computeServicesTotals(selectedServices, labels.services.priceOnRequest),
    [selectedServices, labels.services.priceOnRequest],
  );

  const totalDurationLabel = formatTotalDuration(
    totals.totalDurationMin,
    labels.services.durationUnit,
  );

  const handleSelectDay = (isoDate: string) => {
    setSelectedDateIso(isoDate);
    const dayObj = bookingDays.find((d) => d.isoDate === isoDate);
    setSelectedSlot(dayObj?.slots[0] ?? '');
    setStepError(null);
  };

  const canProceed = () => {
    if (currentStep === 'services' && hasServices && selectedServices.length === 0) {
      setStepError(labels.booking.step1EmptyWarning);
      return false;
    }
    if (currentStep === 'datetime' && (!activeDay || !selectedSlot)) {
      setStepError(labels.booking.noSlotAvailable);
      return false;
    }
    setStepError(null);
    return true;
  };

  const handleNext = () => {
    if (!canProceed()) return;
    setStepIndex((i) => Math.min(i + 1, activeSteps.length - 1));
  };

  const handlePrev = () => {
    setStepError(null);
    setStepIndex((i) => Math.max(i - 1, 0));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStepError(null);

    if (!name.trim()) {
      setStepError(labels.booking.validation.nameRequired);
      return;
    }
    const cleanPhoneDigits = phone.replace(/[^\d+]/g, '');
    if (!cleanPhoneDigits) {
      setStepError(labels.booking.validation.phoneRequired);
      return;
    }
    if (cleanPhoneDigits.replace(/\+/g, '').length < 8) {
      setStepError(labels.booking.validation.phoneInvalid);
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStepError(labels.booking.validation.emailInvalid);
      return;
    }

    setIsSubmitting(true);
    const result = await submitBookingRequest(
      {
        salonName: config.identity.name,
        services: selectedServices,
        stylistName: hasTeam ? selectedStylist : labels.booking.anyStylistTitle,
        dateIso: hasOpenHours ? (activeDay?.isoDate ?? '') : '',
        dateLabel: hasOpenHours ? (activeDay?.fullLabel ?? '') : '',
        timeSlot: hasOpenHours ? selectedSlot : '',
        totalPriceText: totals.totalPriceText,
        totalDurationMin: totals.totalDurationMin,
        customer: {
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim() || undefined,
          message: message.trim() || undefined,
        },
      },
      config,
      labels,
    );
    setIsSubmitting(false);

    if (!result.ok) {
      setStepError(result.errorMessage ?? labels.booking.validation.submitError);
      return;
    }

    setSubmission(result);
    if (result.actionUrl) {
      window.open(result.actionUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleCopySummary = async () => {
    if (!submission) return;
    try {
      await navigator.clipboard.writeText(submission.summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Presse-papier indisponible dans certains contextes non sécurisés
    }
  };

  const handleReset = () => {
    setSubmission(null);
    setStepIndex(0);
    setStepError(null);
    clearSelectedServices();
  };

  const submitButtonLabel = isSubmitting
    ? labels.booking.submitLabels.submitting
    : labels.booking.submitLabels[config.booking.mode];

  const confirmationNote = submission
    ? submission.mode === 'whatsapp'
      ? labels.booking.confirmation.whatsappNote
      : submission.mode === 'external'
        ? labels.booking.confirmation.externalNote
        : submission.sentRemotely
          ? labels.booking.confirmation.emailSentNote
          : labels.booking.confirmation.mailtoNote
    : '';

  return (
    <section
      id="reservation"
      className="relative py-20 sm:py-28 lg:py-32 bg-surface/55 border-y border-border/70"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeader
          number={getSectionNumber('reservation')}
          eyebrow={labels.booking.eyebrow}
          heading={labels.booking.heading}
          subtitle={labels.booking.disclaimer}
        />

        {config.booking.mode === 'external' && config.booking.externalUrl ? (
          <RevealBlock delay={0.1} className="mt-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border border-accent/40 bg-bg/70 px-5 py-4">
              <p className="text-sm text-fg">{labels.booking.externalDirectHint}</p>
              <a
                href={config.booking.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-xs uppercase tracking-[0.15em] font-medium text-on-accent"
              >
                {labels.booking.externalDirectButton}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </RevealBlock>
        ) : null}

        <div className="mt-10 border border-border bg-bg p-5 sm:p-8 lg:p-10 shadow-sm">
          {!submission ? (
            <>
              {/* Barre de progression des étapes */}
              <nav aria-label={labels.booking.heading} className="mb-8">
                <ol className="grid grid-cols-2 sm:flex sm:items-center gap-3 sm:gap-4 border-b border-border pb-6">
                  {activeSteps.map((stepKey, idx) => {
                    const isDone = idx < stepIndex;
                    const isCurrent = idx === stepIndex;
                    return (
                      <li key={stepKey} className="flex items-center gap-2.5 sm:flex-1">
                        <button
                          type="button"
                          disabled={idx > stepIndex}
                          onClick={() => {
                            if (idx < stepIndex) {
                              setStepError(null);
                              setStepIndex(idx);
                            }
                          }}
                          className={`flex items-center gap-2.5 text-left transition-colors ${
                            idx > stepIndex ? 'cursor-default' : 'cursor-pointer'
                          }`}
                        >
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-medium border transition-colors ${
                              isCurrent
                                ? 'border-accent bg-accent text-on-accent'
                                : isDone
                                  ? 'border-accent bg-accent/15 text-accent'
                                  : 'border-border text-muted'
                            }`}
                          >
                            {isDone ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                          </span>
                          <span
                            className={`text-xs uppercase tracking-[0.14em] ${
                              isCurrent ? 'text-fg font-medium' : 'text-muted'
                            }`}
                          >
                            {labels.booking.steps[stepKey]}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </nav>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                >
                  {/* ÉTAPE 1 : PRESTATIONS */}
                  {currentStep === 'services' ? (
                    <div className="space-y-6">
                      <h3 className="font-heading text-2xl sm:text-3xl text-fg">
                        {labels.booking.step1Title}
                      </h3>

                      <div className="space-y-6 max-h-[26rem] overflow-y-auto pr-1">
                        {config.services
                          .filter((c) => c.items.length > 0)
                          .map((cat) => (
                            <div key={cat.category} className="space-y-2.5">
                              <p className="text-xs uppercase tracking-[0.18em] text-accent font-medium">
                                {cat.category}
                              </p>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {cat.items.map((item) => {
                                  const checked = selectedServices.some(
                                    (s) => s.name === item.name,
                                  );
                                  const priceStr = formatPrice(item.price);
                                  const durationStr = formatDuration(
                                    item.duration,
                                    labels.services.durationUnit,
                                  );
                                  return (
                                    <button
                                      key={item.name}
                                      type="button"
                                      role="checkbox"
                                      aria-checked={checked}
                                      onClick={() => {
                                        setStepError(null);
                                        toggleService(item);
                                      }}
                                      className={`flex items-start justify-between gap-3 border p-4 text-left transition-all ${
                                        checked
                                          ? 'border-accent bg-accent/10'
                                          : 'border-border bg-surface/40 hover:border-accent/50'
                                      }`}
                                    >
                                      <div className="min-w-0">
                                        <p className="font-medium text-sm sm:text-base text-fg">
                                          {item.name}
                                        </p>
                                        {durationStr ? (
                                          <p className="mt-1 text-xs text-muted">{durationStr}</p>
                                        ) : null}
                                      </div>
                                      <div className="flex items-center gap-2.5 shrink-0">
                                        {priceStr ? (
                                          <span className="font-heading text-lg text-fg">
                                            {priceStr}
                                          </span>
                                        ) : null}
                                        <span
                                          className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                                            checked
                                              ? 'border-accent bg-accent text-on-accent'
                                              : 'border-border'
                                          }`}
                                        >
                                          {checked ? <Check className="h-3 w-3" /> : null}
                                        </span>
                                      </div>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          ))}
                      </div>

                      {selectedServices.length > 0 ? (
                        <div className="flex flex-wrap items-center justify-between gap-4 border border-border bg-surface/60 px-4 py-3 text-sm">
                          <span className="text-fg font-medium">
                            {selectedServices.length}{' '}
                            {selectedServices.length === 1
                              ? labels.booking.step1SelectedSingular
                              : labels.booking.step1SelectedPlural}
                          </span>
                          <div className="flex items-center gap-4 text-muted">
                            {totalDurationLabel ? (
                              <span className="inline-flex items-center gap-1.5">
                                <Clock className="h-3.5 w-3.5 text-accent" />
                                {totalDurationLabel}
                              </span>
                            ) : null}
                            {totals.totalPriceText ? (
                              <span className="font-heading text-xl text-fg">
                                {totals.totalPriceText}
                              </span>
                            ) : null}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  ) : null}

                  {/* ÉTAPE 2 : COIFFEUR·SE */}
                  {currentStep === 'stylist' ? (
                    <div className="space-y-6">
                      <h3 className="font-heading text-2xl sm:text-3xl text-fg">
                        {labels.booking.step2Title}
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        <button
                          type="button"
                          onClick={() => setSelectedStylist(labels.booking.anyStylistTitle)}
                          className={`flex items-center gap-4 border p-4 text-left transition-all ${
                            selectedStylist === labels.booking.anyStylistTitle
                              ? 'border-accent bg-accent/10'
                              : 'border-border bg-surface/40 hover:border-accent/50'
                          }`}
                        >
                          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border bg-bg text-accent">
                            <Sparkles className="h-5 w-5" />
                          </span>
                          <div>
                            <p className="font-medium text-fg">
                              {labels.booking.anyStylistTitle}
                            </p>
                            <p className="text-xs text-muted mt-0.5">
                              {labels.booking.anyStylistSubtitle}
                            </p>
                          </div>
                        </button>

                        {config.team.map((member) => {
                          const isSelected = selectedStylist === member.name;
                          return (
                            <button
                              key={member.name}
                              type="button"
                              onClick={() => setSelectedStylist(member.name)}
                              className={`flex items-center gap-4 border p-4 text-left transition-all ${
                                isSelected
                                  ? 'border-accent bg-accent/10'
                                  : 'border-border bg-surface/40 hover:border-accent/50'
                              }`}
                            >
                              {member.photo ? (
                                <img
                                  src={member.photo}
                                  alt={member.name}
                                  className="h-12 w-12 shrink-0 rounded-full object-cover border border-border"
                                />
                              ) : (
                                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border bg-bg text-accent">
                                  <User className="h-5 w-5" />
                                </span>
                              )}
                              <div className="min-w-0">
                                <p className="font-medium text-fg truncate">{member.name}</p>
                                <p className="text-xs text-muted truncate mt-0.5">{member.role}</p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ) : null}

                  {/* ÉTAPE 3 : DATE & CRÉNEAU */}
                  {currentStep === 'datetime' ? (
                    <div className="space-y-7">
                      <h3 className="font-heading text-2xl sm:text-3xl text-fg">
                        {labels.booking.step3Title}
                      </h3>

                      <div>
                        <p className="mb-3 text-xs uppercase tracking-[0.16em] text-muted flex items-center gap-2">
                          <Calendar className="h-3.5 w-3.5 text-accent" />
                          {labels.booking.chooseDateLabel}
                        </p>
                        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 gap-2.5">
                          {bookingDays.map((day) => {
                            const disabled = day.closed || day.slots.length === 0;
                            const active = activeDay?.isoDate === day.isoDate;
                            return (
                              <button
                                key={day.isoDate}
                                type="button"
                                disabled={disabled}
                                onClick={() => handleSelectDay(day.isoDate)}
                                className={`flex flex-col items-center justify-center border py-3 px-2 text-center transition-all ${
                                  disabled
                                    ? 'border-border/50 bg-surface/20 text-muted/45 cursor-not-allowed'
                                    : active
                                      ? 'border-accent bg-accent text-on-accent'
                                      : 'border-border bg-surface/40 text-fg hover:border-accent'
                                }`}
                              >
                                <span className="text-[11px] uppercase tracking-[0.14em]">
                                  {day.weekdayShort}
                                </span>
                                <span className="font-heading text-2xl leading-tight my-0.5">
                                  {day.dayNumber}
                                </span>
                                <span className="text-[11px]">
                                  {day.closed ? labels.booking.closedDayLabel : day.monthShort}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <p className="mb-3 text-xs uppercase tracking-[0.16em] text-muted flex items-center gap-2">
                          <Clock className="h-3.5 w-3.5 text-accent" />
                          {labels.booking.chooseSlotLabel}
                        </p>
                        {activeDay && activeDay.slots.length > 0 ? (
                          <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 gap-2.5">
                            {activeDay.slots.map((slot) => {
                              const active = selectedSlot === slot;
                              return (
                                <button
                                  key={slot}
                                  type="button"
                                  onClick={() => {
                                    setSelectedSlot(slot);
                                    setStepError(null);
                                  }}
                                  className={`border py-2.5 px-3 text-sm font-medium transition-all ${
                                    active
                                      ? 'border-accent bg-accent text-on-accent'
                                      : 'border-border bg-surface/40 text-fg hover:border-accent'
                                  }`}
                                >
                                  {formatTimeStringFrench(slot)}
                                </button>
                              );
                            })}
                          </div>
                        ) : (
                          <p className="text-sm text-muted border border-border p-4 bg-surface/40">
                            {labels.booking.noSlotAvailable}
                          </p>
                        )}
                      </div>
                    </div>
                  ) : null}

                  {/* ÉTAPE 4 : COORDONNÉES & RÉCAPITULATIF */}
                  {currentStep === 'details' ? (
                    <form id="booking-details-form" onSubmit={handleSubmit} className="space-y-7">
                      <h3 className="font-heading text-2xl sm:text-3xl text-fg">
                        {labels.booking.step4Title}
                      </h3>

                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        <div className="lg:col-span-7 space-y-4">
                          <div>
                            <label
                              htmlFor="booking-name"
                              className="block text-xs uppercase tracking-[0.14em] text-muted mb-1.5"
                            >
                              {labels.booking.fields.nameLabel}
                            </label>
                            <input
                              id="booking-name"
                              type="text"
                              required
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              placeholder={labels.booking.fields.namePlaceholder}
                              className="w-full border border-border bg-surface/50 px-4 py-3 text-sm text-fg placeholder:text-muted/60 focus:border-accent focus:outline-none"
                            />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label
                                htmlFor="booking-phone"
                                className="block text-xs uppercase tracking-[0.14em] text-muted mb-1.5"
                              >
                                {labels.booking.fields.phoneLabel}
                              </label>
                              <input
                                id="booking-phone"
                                type="tel"
                                required
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder={labels.booking.fields.phonePlaceholder}
                                className="w-full border border-border bg-surface/50 px-4 py-3 text-sm text-fg placeholder:text-muted/60 focus:border-accent focus:outline-none"
                              />
                            </div>
                            <div>
                              <label
                                htmlFor="booking-email"
                                className="block text-xs uppercase tracking-[0.14em] text-muted mb-1.5"
                              >
                                {labels.booking.fields.emailLabel}
                              </label>
                              <input
                                id="booking-email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder={labels.booking.fields.emailPlaceholder}
                                className="w-full border border-border bg-surface/50 px-4 py-3 text-sm text-fg placeholder:text-muted/60 focus:border-accent focus:outline-none"
                              />
                            </div>
                          </div>

                          <div>
                            <label
                              htmlFor="booking-message"
                              className="block text-xs uppercase tracking-[0.14em] text-muted mb-1.5"
                            >
                              {labels.booking.fields.messageLabel}
                            </label>
                            <textarea
                              id="booking-message"
                              rows={3}
                              value={message}
                              onChange={(e) => setMessage(e.target.value)}
                              placeholder={labels.booking.fields.messagePlaceholder}
                              className="w-full border border-border bg-surface/50 px-4 py-3 text-sm text-fg placeholder:text-muted/60 focus:border-accent focus:outline-none resize-y"
                            />
                          </div>
                        </div>

                        <div className="lg:col-span-5">
                          <div className="border border-border bg-surface/55 p-5 space-y-4">
                            <p className="text-xs uppercase tracking-[0.18em] text-accent font-medium">
                              {labels.booking.summaryTitle}
                            </p>

                            {selectedServices.length > 0 ? (
                              <div>
                                <p className="text-xs text-muted">
                                  {labels.booking.summaryServicesLabel}
                                </p>
                                <ul className="mt-1 space-y-1 text-sm text-fg">
                                  {selectedServices.map((s) => (
                                    <li key={s.name}>• {s.name}</li>
                                  ))}
                                </ul>
                              </div>
                            ) : null}

                            {hasTeam ? (
                              <div>
                                <p className="text-xs text-muted">
                                  {labels.booking.summaryStylistLabel}
                                </p>
                                <p className="text-sm text-fg mt-0.5">{selectedStylist}</p>
                              </div>
                            ) : null}

                            {hasOpenHours && activeDay && selectedSlot ? (
                              <div>
                                <p className="text-xs text-muted">
                                  {labels.booking.summaryDateLabel}
                                </p>
                                <p className="text-sm text-fg mt-0.5">
                                  {activeDay.fullLabel} ·{' '}
                                  {formatTimeStringFrench(selectedSlot)}
                                </p>
                              </div>
                            ) : null}

                            {(totals.totalPriceText || totalDurationLabel) ? (
                              <div className="border-t border-border pt-3 flex items-baseline justify-between gap-2">
                                {totalDurationLabel ? (
                                  <span className="text-xs text-muted">
                                    {labels.booking.summaryDurationLabel} : {totalDurationLabel}
                                  </span>
                                ) : <span />}
                                {totals.totalPriceText ? (
                                  <span className="font-heading text-2xl text-fg">
                                    {totals.totalPriceText}
                                  </span>
                                ) : null}
                              </div>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    </form>
                  ) : null}
                </motion.div>
              </AnimatePresence>

              {stepError ? (
                <p role="alert" className="mt-5 text-sm font-medium text-accent">
                  {stepError}
                </p>
              ) : null}

              {/* Pied de navigation du stepper */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                {stepIndex > 0 ? (
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="rounded-full border border-border px-6 py-2.5 text-xs uppercase tracking-[0.16em] text-fg transition-colors hover:border-accent"
                  >
                    {labels.booking.prevButton}
                  </button>
                ) : (
                  <span />
                )}

                {currentStep !== 'details' ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-xs uppercase tracking-[0.16em] font-medium text-on-accent transition-transform hover:scale-[1.02]"
                  >
                    {labels.booking.nextButton}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="booking-details-form"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-xs uppercase tracking-[0.16em] font-medium text-on-accent transition-transform hover:scale-[1.02] disabled:opacity-60"
                  >
                    {submitButtonLabel}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </>
          ) : (
            /* État de confirmation après envoi */
            <div className="space-y-6 py-4">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent/15 text-accent border border-accent/40">
                <Check className="h-6 w-6" />
              </div>
              <h3 className="font-heading text-3xl text-fg">
                {labels.booking.confirmation.title}
              </h3>
              <p className="text-base text-muted max-w-2xl leading-relaxed">
                {confirmationNote}
              </p>

              <pre className="whitespace-pre-wrap border border-border bg-surface/60 p-4 text-sm text-fg font-body leading-relaxed">
                {submission.summaryText}
              </pre>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {submission.actionUrl ? (
                  <a
                    href={submission.actionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-xs uppercase tracking-[0.16em] font-medium text-on-accent"
                  >
                    {labels.booking.confirmation.openLinkButton}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                ) : null}

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-xs uppercase tracking-[0.15em] text-fg hover:border-accent"
                >
                  <Copy className="h-4 w-4" />
                  {copied
                    ? labels.booking.confirmation.copiedButton
                    : labels.booking.confirmation.copySummaryButton}
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs uppercase tracking-[0.15em] text-muted underline-offset-4 hover:text-fg hover:underline px-2 py-2"
                >
                  {labels.booking.confirmation.newRequestButton}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
