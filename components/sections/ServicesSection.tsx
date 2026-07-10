"use client";

import { Check, Sparkles } from "lucide-react";
import { coachConfig } from "@/config/site.config";
import MagneticButton from "@/components/MagneticButton";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { formatCurrency, cn } from "@/lib/utils";
import { useBookingStore } from "@/store/booking-store";

export default function ServicesSection() {
  const selectService = useBookingStore((state) => state.selectService);
  const setStep = useBookingStore((state) => state.setStep);
  const openBooking = useBookingStore((state) => state.openBooking);

  const choose = (serviceId: string) => {
    selectService(serviceId);
    setStep(1);
    openBooking();
  };

  return (
    <section
      id="services"
      aria-label={coachConfig.copy.sections.services}
      className="light-section section-pad relative overflow-hidden"
    >
      <div className="container-shell">
        <SectionHeading
          eyebrow={coachConfig.copy.sections.services}
          title="Pick the work block."
          tone="light"
        />
        <Reveal stagger className="grid gap-4 lg:grid-cols-3">
          {coachConfig.services.map((service) => (
            <article
              key={service.id}
              className={cn(
                "group relative flex min-h-[460px] flex-col justify-between overflow-hidden rounded-md p-6 transition duration-300 hover:-translate-y-2 md:p-8",
                service.featured ? "featured-service-card" : "light-panel"
              )}
            >
              <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent via-clay to-accent" />
              </div>
              {service.featured ? (
                <div className="mb-8 inline-flex w-fit items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-on-accent">
                  <Sparkles className="h-3.5 w-3.5" />
                  {coachConfig.copy.booking.featuredLabel}
                </div>
              ) : (
                <div className="mb-8 h-7" />
              )}
              <div>
                <p className="text-sm font-black uppercase tracking-[0.18em] opacity-60">{service.duration}</p>
                <h3 className="display-type mt-4 text-[clamp(4.2rem,8vw,7rem)]">{service.name}</h3>
                <p className="mt-5 text-lg leading-8 opacity-72">{service.description}</p>
              </div>
              <div className="mt-10">
                <p className={cn("display-type text-7xl", service.featured ? "text-accent" : "text-accent-strong")}>
                  {formatCurrency(service.price, service.currency)}
                </p>
                <ul className="mt-7 space-y-3 text-sm font-bold uppercase tracking-[0.12em] opacity-70">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <Check className={cn("h-4 w-4", service.featured ? "text-accent" : "text-accent-strong")} /> {feature}
                    </li>
                  ))}
                </ul>
                <MagneticButton
                  type="button"
                  className="mt-8 w-full"
                  onClick={() => choose(service.id)}
                >
                  {coachConfig.copy.ctas.choosePlan}
                </MagneticButton>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
