"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  X
} from "lucide-react";
import { gsap } from "gsap";
import type { Service } from "@/config/coach.config";
import { coachConfig } from "@/config/site.config";
import MagneticButton from "@/components/MagneticButton";
import { useBookingStore, type ClientDetails } from "@/store/booking-store";
import {
  addMonths,
  bookingNumber,
  buildMonthDays,
  getFirstAvailableDate,
  getTimeSlots,
  isBookableDay
} from "@/lib/availability";
import { downloadCalendarFile } from "@/lib/calendar-file";
import { formatCurrency, formatDateLabel, cn, prefersReducedMotion } from "@/lib/utils";
import { processPayment } from "@/services/payment";

const bookingCopy = coachConfig.copy.booking;
const steps = bookingCopy.steps;

const clientSchema = z.object({
  name: z.string().default(""),
  phone: z.string().default(""),
  email: z.string().default(""),
  comment: z.string().default("")
});

type ClientFormValues = z.infer<typeof clientSchema>;

export default function BookingModal() {
  const contentRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const {
    open,
    step,
    serviceId,
    dateISO,
    time,
    client,
    payAtCourt,
    successNumber,
    closeBooking,
    setStep,
    selectService,
    selectDate,
    selectTime,
    setClient,
    setPayAtCourt,
    setSuccessNumber,
    reset
  } = useBookingStore();
  const selectedService = coachConfig.services.find((service) => service.id === serviceId) ?? null;
  const fullName = `${coachConfig.coach.firstName} ${coachConfig.coach.lastName}`;

  useEffect(() => {
    if (!open) {
      return;
    }
    const first = getFirstAvailableDate(coachConfig.schedule);
    if (!dateISO) {
      selectDate(first.dateISO);
    }
    if (!time) {
      selectTime(first.time);
    }
  }, [open, dateISO, time, selectDate, selectTime]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeBooking();
      }
    };
    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, closeBooking]);

  useEffect(() => {
    const content = contentRef.current;
    if (!content || !open) {
      return;
    }
    gsap.fromTo(
      content,
      { autoAlpha: 0, x: 28 },
      { autoAlpha: 1, x: 0, duration: 0.52, ease: "power4.out" }
    );
  }, [step, successNumber, open]);

  const canContinue = Boolean(
    (step === 0 && serviceId) ||
      (step === 1 && dateISO && time) ||
      step === 2 ||
      step === 3
  );

  return (
    <div
      className={cn(
        "fixed inset-0 z-[90] flex items-center justify-center p-3 transition-opacity duration-300 md:p-6",
        open ? "opacity-100" : "pointer-events-none opacity-0"
      )}
      role="dialog"
      aria-modal="true"
      aria-label={bookingCopy.title}
      aria-hidden={!open}
    >
      <button
        type="button"
        className="absolute inset-0 bg-deep/80 backdrop-blur-md"
        onClick={closeBooking}
        aria-label={coachConfig.copy.ctas.close}
        tabIndex={open ? 0 : -1}
      />
      <div
        className={cn(
          "relative flex max-h-[94svh] w-full max-w-5xl flex-col overflow-hidden rounded-lg border border-ink/10 bg-paper text-ink shadow-2xl shadow-black/40 transition duration-300",
          open ? "translate-y-0 scale-100" : "translate-y-6 scale-[0.97]"
        )}
      >
        <div className="flex items-center justify-between gap-4 border-b border-ink/10 px-4 py-4 md:px-6">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent text-sm font-black text-on-accent">
              {coachConfig.coach.firstName[0]}
              {coachConfig.coach.lastName[0]}
            </span>
            <div>
              <p className="display-type text-2xl md:text-3xl">{bookingCopy.title}</p>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink/50">{fullName}</p>
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="icon-button shrink-0 border-ink/15 bg-ink/5 text-ink hover:bg-ink hover:text-chalk"
            onClick={closeBooking}
            aria-label={coachConfig.copy.ctas.close}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="hide-scrollbar flex gap-2 overflow-x-auto border-b border-ink/10 px-4 py-3 md:px-6">
          {steps.map((item, index) => {
            const done = index < step || Boolean(successNumber);
            const current = step === index && !successNumber;
            return (
              <button
                type="button"
                key={item}
                disabled={Boolean(successNumber) || (index > step && !canContinue)}
                onClick={() => setStep(index)}
                className={cn(
                  "flex min-h-[40px] shrink-0 items-center gap-2 rounded-full border px-3 text-xs font-black uppercase tracking-[0.12em] transition sm:px-4",
                  current
                    ? "border-accent bg-accent text-on-accent"
                    : done
                      ? "border-ink bg-ink text-chalk"
                      : "border-ink/15 bg-white text-ink/55"
                )}
              >
                <span>{done ? <Check className="h-3.5 w-3.5" /> : String(index + 1).padStart(2, "0")}</span>
                <span className={current ? "inline" : "hidden sm:inline"}>{item}</span>
              </button>
            );
          })}
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-5 md:px-6" data-lenis-prevent>
          <div className="mb-6 h-2 overflow-hidden rounded-full bg-ink/10">
            <div
              className="h-full rounded-full bg-accent transition-all duration-500"
              style={{ width: `${((successNumber ? steps.length : step + 1) / steps.length) * 100}%` }}
            />
          </div>
          <div ref={contentRef}>
            {successNumber && selectedService && dateISO && time ? (
              <SuccessScreen
                service={selectedService}
                dateISO={dateISO}
                time={time}
                bookingId={successNumber}
              />
            ) : (
              <>
                {step === 0 ? (
                  <SessionStep serviceId={serviceId} onSelect={selectService} />
                ) : null}
                {step === 1 ? (
                  <DateStep dateISO={dateISO} time={time} onDate={selectDate} onTime={selectTime} />
                ) : null}
                {step === 2 ? (
                  <ClientStep
                    client={client}
                    onSave={(details) => {
                      setClient(details);
                      setStep(3);
                    }}
                  />
                ) : null}
                {step === 3 && selectedService && dateISO && time ? (
                  <PaymentStep
                    service={selectedService}
                    dateISO={dateISO}
                    time={time}
                    payAtCourt={payAtCourt}
                    setPayAtCourt={setPayAtCourt}
                    onSuccess={() =>
                      setSuccessNumber(
                        bookingNumber(dateISO, selectedService.id, coachConfig.theme.sport)
                      )
                    }
                  />
                ) : null}
              </>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-ink/10 px-4 py-4 sm:flex-row sm:items-center sm:justify-between md:px-6">
          {successNumber ? (
            <>
              <button
                type="button"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-ink/15 px-5 text-sm font-black uppercase tracking-[0.12em] text-ink"
                onClick={() => reset()}
              >
                {bookingCopy.restartLabel}
              </button>
              <MagneticButton
                type="button"
                onClick={() => {
                  reset();
                  closeBooking();
                }}
              >
                {bookingCopy.doneLabel}
              </MagneticButton>
            </>
          ) : (
            <>
              <div className="min-w-0 text-xs font-black uppercase tracking-[0.12em] text-ink/55">
                {selectedService ? (
                  <>
                    {selectedService.name}
                    {dateISO ? ` — ${formatDateLabel(dateISO)}` : ""}
                    {time ? `, ${time}` : ""}
                    <span className="ml-2 text-accent-strong">
                      {formatCurrency(selectedService.price, selectedService.currency)}
                    </span>
                  </>
                ) : (
                  bookingCopy.sessionStepTitle
                )}
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-ink/15 px-5 text-sm font-black uppercase tracking-[0.12em] text-ink disabled:opacity-35"
                  disabled={step === 0}
                  onClick={() => setStep(Math.max(0, step - 1))}
                >
                  <ArrowLeft className="h-4 w-4" /> {bookingCopy.backLabel}
                </button>
                {step !== 2 && step !== 3 ? (
                  <MagneticButton
                    type="button"
                    disabled={!canContinue}
                    onClick={() => setStep(Math.min(steps.length - 1, step + 1))}
                  >
                    {bookingCopy.continueLabel} <ArrowRight className="h-4 w-4" />
                  </MagneticButton>
                ) : null}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function SessionStep({
  serviceId,
  onSelect
}: {
  serviceId: string | null;
  onSelect: (serviceId: string) => void;
}) {
  return (
    <div>
      <StepTitle icon={<CreditCard className="h-5 w-5" />} title={bookingCopy.sessionStepTitle} />
      <div className="grid gap-4 lg:grid-cols-3">
        {coachConfig.services.map((service) => (
          <button
            key={service.id}
            type="button"
            onClick={() => onSelect(service.id)}
            className={cn(
              "card-focus flex min-h-[300px] flex-col justify-between rounded-md border p-5 text-left transition duration-300 hover:-translate-y-1",
              serviceId === service.id
                ? "border-accent bg-ink text-chalk shadow-xl shadow-ink/20"
                : "border-ink/15 bg-white shadow-lg shadow-ink/5 hover:border-ink/30"
            )}
          >
            <span className="text-xs font-black uppercase tracking-[0.16em] opacity-70">{service.duration}</span>
            <span>
              <span className="display-type block text-6xl">{service.name}</span>
              <span className="mt-4 block leading-7 opacity-80">{service.description}</span>
            </span>
            <span
              className={cn(
                "display-type text-6xl",
                serviceId === service.id ? "text-accent" : "text-accent-strong"
              )}
            >
              {formatCurrency(service.price, service.currency)}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function DateStep({
  dateISO,
  time,
  onDate,
  onTime
}: {
  dateISO: string | null;
  time: string | null;
  onDate: (dateISO: string) => void;
  onTime: (time: string) => void;
}) {
  const timePanelRef = useRef<HTMLDivElement>(null);
  const initial = dateISO ? new Date(`${dateISO}T12:00:00`) : new Date();
  const [visibleMonth, setVisibleMonth] = useState(new Date(initial.getFullYear(), initial.getMonth(), 1));
  const days = useMemo(() => buildMonthDays(visibleMonth), [visibleMonth]);
  const slots = dateISO ? getTimeSlots(dateISO, coachConfig.schedule) : [];
  const selectDateAndRevealTimes = (iso: string) => {
    onDate(iso);

    if (!window.matchMedia("(max-width: 767px)").matches) {
      return;
    }

    window.requestAnimationFrame(() => {
      timePanelRef.current?.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start"
      });
    });
  };

  return (
    <div>
      <StepTitle icon={<CalendarDays className="h-5 w-5" />} title={bookingCopy.dateStepTitle} />
      <div className="grid gap-5 xl:grid-cols-[1fr_340px]">
        <div className="rounded-md border border-ink/15 bg-white p-4 shadow-lg shadow-ink/5">
          <div className="mb-5 flex items-center justify-between">
            <p className="text-lg font-black uppercase tracking-[0.12em]">
              {visibleMonth.toLocaleString("en-US", { month: "long", year: "numeric" })}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                className="icon-button border-ink/15 bg-ink/5 text-ink hover:bg-ink hover:text-chalk"
                onClick={() => setVisibleMonth((value) => addMonths(value, -1))}
                aria-label="Previous month"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                className="icon-button border-ink/15 bg-ink/5 text-ink hover:bg-ink hover:text-chalk"
                onClick={() => setVisibleMonth((value) => addMonths(value, 1))}
                aria-label="Next month"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-2 text-center text-xs font-black uppercase tracking-[0.14em] text-ink/45">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
              <span key={day} className="py-2">
                {day}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-2">
            {days.map((day) => {
              const bookable = day.inMonth && isBookableDay(day.date, coachConfig.schedule);
              const selected = dateISO === day.iso;
              return (
                <button
                  key={day.iso}
                  type="button"
                  disabled={!bookable}
                  onClick={() => selectDateAndRevealTimes(day.iso)}
                  className={cn(
                    "relative min-h-[48px] rounded-md border text-sm font-black transition",
                    !day.inMonth && "opacity-25",
                    bookable ? "border-ink/15 bg-paper hover:border-accent" : "border-transparent bg-ink/5 text-ink/30",
                    selected && "border-accent bg-accent text-on-accent shadow-lg shadow-accent/20"
                  )}
                >
                  {day.date.getDate()}
                  {selected ? (
                    <span className="absolute -right-1 -top-1 h-3 w-3 animate-ping rounded-full bg-clay" />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        <div ref={timePanelRef} className="scroll-mt-4 rounded-md border border-ink/10 bg-ink p-4 text-chalk">
          <p className="mb-4 text-sm font-black uppercase tracking-[0.16em] text-chalk/55">
            {dateISO ? formatDateLabel(dateISO) : bookingCopy.chooseDateLabel}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {slots.map((slot) => {
              const selected = time === slot.time;

              return (
                <button
                  key={slot.time}
                  type="button"
                  disabled={slot.taken}
                  onClick={() => onTime(slot.time)}
                  className={cn(
                    "min-h-[48px] rounded-full border px-4 text-sm font-black transition",
                    selected
                      ? "border-accent bg-accent text-on-accent shadow-lg shadow-accent/25 ring-2 ring-accent/35 hover:text-on-accent"
                      : slot.taken
                        ? "border-chalk/10 bg-chalk/5 text-chalk/25 line-through"
                        : "border-chalk/10 bg-chalk/5 hover:border-accent hover:text-accent"
                  )}
                >
                  {slot.time}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function ClientStep({
  client,
  onSave
}: {
  client: ClientDetails;
  onSave: (client: ClientDetails) => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<ClientFormValues>({
    resolver: zodResolver(clientSchema),
    defaultValues: client
  });

  return (
    <form onSubmit={handleSubmit(onSave)} noValidate>
      <StepTitle icon={<Check className="h-5 w-5" />} title={bookingCopy.clientStepTitle} />
      <div className="grid gap-4 md:grid-cols-2">
        <Field label={bookingCopy.clientFields.name.label} error={errors.name?.message}>
          <input
            {...register("name")}
            className="field-input"
            placeholder={bookingCopy.clientFields.name.placeholder}
          />
        </Field>
        <Field label={bookingCopy.clientFields.phone.label} error={errors.phone?.message}>
          <input
            {...register("phone")}
            className="field-input"
            placeholder={bookingCopy.clientFields.phone.placeholder}
          />
        </Field>
        <Field label={bookingCopy.clientFields.email.label} error={errors.email?.message}>
          <input
            {...register("email")}
            className="field-input"
            placeholder={bookingCopy.clientFields.email.placeholder}
          />
        </Field>
        <Field label={bookingCopy.clientFields.comment.label} error={errors.comment?.message}>
          <textarea
            {...register("comment")}
            className="field-input min-h-[120px] resize-none"
            placeholder={bookingCopy.clientFields.comment.placeholder}
          />
        </Field>
      </div>
      <MagneticButton type="submit" className="mt-6">
        Skip or {bookingCopy.continueLabel.toLowerCase()} to {steps[3].toLowerCase()}
      </MagneticButton>
    </form>
  );
}

const makePaymentSchema = (payAtCourt: boolean) =>
  z
    .object({
      cardNumber: z.string(),
      expiry: z.string(),
      cvc: z.string()
    })
    .superRefine((values, context) => {
      if (payAtCourt) {
        return;
      }
      if (values.cardNumber.replace(/\s/g, "").length < 16) {
        context.addIssue({ code: z.ZodIssueCode.custom, message: "Enter a card number", path: ["cardNumber"] });
      }
      if (!/^\d{2}\/\d{2}$/.test(values.expiry)) {
        context.addIssue({ code: z.ZodIssueCode.custom, message: "Use MM/YY", path: ["expiry"] });
      }
      if (values.cvc.length < 3) {
        context.addIssue({ code: z.ZodIssueCode.custom, message: "Enter CVC", path: ["cvc"] });
      }
    });

type PaymentFormValues = z.infer<ReturnType<typeof makePaymentSchema>>;

function PaymentStep({
  service,
  dateISO,
  time,
  payAtCourt,
  setPayAtCourt,
  onSuccess
}: {
  service: Service;
  dateISO: string;
  time: string;
  payAtCourt: boolean;
  setPayAtCourt: (payAtCourt: boolean) => void;
  onSuccess: () => void;
}) {
  const [loading, setLoading] = useState(false);
  const schema = useMemo(() => makePaymentSchema(payAtCourt), [payAtCourt]);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<PaymentFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { cardNumber: "", expiry: "", cvc: "" }
  });
  const cardNumber = register("cardNumber");
  const expiry = register("expiry");
  const cvc = register("cvc");

  const submit = async () => {
    setLoading(true);
    await processPayment({
      service,
      dateISO,
      time,
      method: payAtCourt ? "court" : "card"
    });
    setLoading(false);
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit(submit)} noValidate>
      <StepTitle icon={<CreditCard className="h-5 w-5" />} title={bookingCopy.paymentStepTitle} />
      <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
        <div className="rounded-md border border-ink/15 bg-white p-5 shadow-lg shadow-ink/5">
          <div className="mb-5 flex items-center justify-between rounded-md bg-ink p-4 text-chalk">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.16em] text-chalk/50">
                {bookingCopy.orderLabel}
              </p>
              <p className="mt-1 text-xl font-black">{service.name}</p>
              <p className="text-chalk/60">
                {formatDateLabel(dateISO)}, {time}
              </p>
            </div>
            <p className="display-type text-6xl text-accent">
              {formatCurrency(service.price, service.currency)}
            </p>
          </div>

          <label className="mb-5 flex min-h-[56px] items-center justify-between rounded-md border border-ink/15 bg-paper px-4 text-sm font-black uppercase tracking-[0.12em]">
            <span>{coachConfig.copy.ctas.payAtCourt}</span>
            <input
              type="checkbox"
              checked={payAtCourt}
              onChange={(event) => setPayAtCourt(event.target.checked)}
              className="h-5 w-5 accent-[var(--color-accent)]"
            />
          </label>

          {!payAtCourt ? (
            <div className="grid gap-4">
              <Field label={bookingCopy.cardFields.number.label} error={errors.cardNumber?.message}>
                <input
                  name={cardNumber.name}
                  ref={cardNumber.ref}
                  onBlur={cardNumber.onBlur}
                  className="field-input"
                  inputMode="numeric"
                  placeholder={bookingCopy.cardFields.number.placeholder}
                  onChange={(event) => {
                    const formatted = formatCardNumber(event.target.value);
                    setValue("cardNumber", formatted, { shouldValidate: true });
                    event.target.value = formatted;
                  }}
                />
              </Field>
              <div className="grid gap-4 md:grid-cols-2">
                <Field label={bookingCopy.cardFields.expiry.label} error={errors.expiry?.message}>
                  <input
                    name={expiry.name}
                    ref={expiry.ref}
                    onBlur={expiry.onBlur}
                    className="field-input"
                    inputMode="numeric"
                    placeholder={bookingCopy.cardFields.expiry.placeholder}
                    onChange={(event) => {
                      const formatted = formatExpiry(event.target.value);
                      setValue("expiry", formatted, { shouldValidate: true });
                      event.target.value = formatted;
                    }}
                  />
                </Field>
                <Field label={bookingCopy.cardFields.cvc.label} error={errors.cvc?.message}>
                  <input
                    name={cvc.name}
                    ref={cvc.ref}
                    onBlur={cvc.onBlur}
                    className="field-input"
                    inputMode="numeric"
                    placeholder={bookingCopy.cardFields.cvc.placeholder}
                    maxLength={4}
                    onChange={(event) => {
                      const formatted = event.target.value.replace(/\D/g, "").slice(0, 4);
                      setValue("cvc", formatted, { shouldValidate: true });
                      event.target.value = formatted;
                    }}
                  />
                </Field>
              </div>
              <div className="flex gap-2 text-xs font-black uppercase tracking-[0.16em] text-ink/50">
                {bookingCopy.cardFields.brands.map((brand, index) => (
                  <span
                    key={brand}
                    className={cn(
                      "rounded px-3 py-1 text-chalk",
                      index === 0 ? "bg-ink" : "bg-clay"
                    )}
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <div className="rounded-md bg-ink p-5 text-chalk">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-chalk/50">
            {bookingCopy.paymentNoteTitle}
          </p>
          <p className="mt-3 text-lg leading-8 text-chalk/70">
            {bookingCopy.paymentNoteText}
          </p>
          <MagneticButton type="submit" className="mt-7 w-full" loading={loading} disabled={loading}>
            {payAtCourt ? bookingCopy.reserveLabel : coachConfig.copy.ctas.pay}
          </MagneticButton>
        </div>
      </div>
    </form>
  );
}

function SuccessScreen({
  service,
  dateISO,
  time,
  bookingId
}: {
  service: Service;
  dateISO: string;
  time: string;
  bookingId: string;
}) {
  const fullName = `${coachConfig.coach.firstName} ${coachConfig.coach.lastName}`;

  return (
    <div className="grid min-h-[480px] place-items-center rounded-md bg-ink p-6 text-center text-chalk">
      <div className="max-w-2xl">
        <div className="mx-auto mb-8 grid h-28 w-28 place-items-center rounded-full bg-accent text-on-accent shadow-glow">
          <Check className="h-14 w-14" />
        </div>
        <p className="eyebrow justify-center">{bookingCopy.successLabel}</p>
        <h3 className="display-type mt-5 text-[clamp(4rem,10vw,8rem)] text-accent">{bookingId}</h3>
        <p className="mx-auto mt-5 max-w-xl text-xl leading-8 text-chalk/70">
          {service.name} with {fullName} on {formatDateLabel(dateISO)} at {time}.
        </p>
        <MagneticButton
          type="button"
          className="mt-8"
          onClick={() =>
            downloadCalendarFile({
              service,
              dateISO,
              time,
              location: `${coachConfig.contacts.location.name}, ${coachConfig.contacts.location.address}`,
              summaryName: fullName,
              fileName: bookingCopy.calendarFileName
            })
          }
        >
          {coachConfig.copy.ctas.addCalendar}
        </MagneticButton>
      </div>
    </div>
  );
}

function StepTitle({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <span className="grid h-11 w-11 place-items-center rounded-full bg-accent text-on-accent">{icon}</span>
      <p className="text-xl font-black uppercase tracking-[0.12em] text-ink">{title}</p>
    </div>
  );
}

function Field({
  label,
  error,
  children
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-black uppercase tracking-[0.16em] text-ink/55">{label}</span>
      {children}
      {error ? <span className="mt-2 block text-sm font-bold text-clay">{error}</span> : null}
    </label>
  );
}

const formatCardNumber = (value: string) =>
  value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(.{4})/g, "$1 ")
    .trim();

const formatExpiry = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) {
    return digits;
  }
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
};
