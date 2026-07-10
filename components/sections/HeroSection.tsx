"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useRef } from "react";
import { ChevronDown } from "lucide-react";
import { coachConfig } from "@/config/site.config";
import MagneticButton from "@/components/MagneticButton";
import { useBookingStore } from "@/store/booking-store";
import { cn } from "@/lib/utils";

const TennisBallScene = dynamic(() => import("@/components/TennisBallScene"), {
  ssr: false,
  loading: () => <div className="h-full min-h-[320px] rounded-full bg-accent/20" />
});

export default function HeroSection() {
  const imageRef = useRef<HTMLDivElement>(null);
  const fullName = `${coachConfig.coach.firstName} ${coachConfig.coach.lastName}`;
  const longName = fullName.length > 24 || coachConfig.coach.lastName.length > 16;

  const openBooking = useBookingStore((state) => state.openBooking);

  return (
    <section
      id="hero"
      aria-label={`${fullName} hero`}
      className="relative min-h-[92svh] overflow-hidden pt-28"
    >
      <div className="court-lines" />
      <div className="racket-pattern opacity-10" />
      <div className="container-shell relative grid min-h-[calc(92svh-7rem)] items-end gap-8 pb-10 lg:grid-cols-[1.1fr_.9fr]">
        <div className="relative z-10 max-w-6xl pb-4">
          <div>
            <p className="eyebrow mb-6">{coachConfig.copy.heroKicker}</p>
            <h1
              className={cn(
                "display-type max-w-full [overflow-wrap:anywhere]",
                longName ? "text-[clamp(2.75rem,10vw,12rem)] md:text-[clamp(5rem,12vw,16rem)]" : "max-w-[13ch] text-[clamp(6.5rem,18vw,20rem)]"
              )}
            >
              <span className="block break-words">{coachConfig.coach.firstName}</span>
              {" "}
              <span className="accent-gradient-text block break-words">{coachConfig.coach.lastName}</span>
            </h1>
            <p className="mt-6 max-w-2xl text-balance text-lg text-on-deep/75 md:text-2xl">
              {coachConfig.coach.tagline}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton type="button" onClick={openBooking}>
                {coachConfig.copy.ctas.book}
              </MagneticButton>
              <p className="max-w-sm text-sm font-medium leading-6 text-on-deep/60">
                {coachConfig.coach.shortBio}
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-0 min-h-[520px] lg:min-h-[680px]">
          <div className="absolute inset-x-4 top-0 h-[54%] md:inset-x-10 lg:inset-x-0">
            <TennisBallScene />
          </div>
          <div
            ref={imageRef}
            className="absolute bottom-0 right-0 h-[66%] w-[min(78vw,520px)] overflow-hidden rounded-t-[34vw] border border-on-deep/10 bg-on-deep/10 shadow-2xl shadow-black/25"
            data-cursor-label="Coach"
            onMouseMove={(event) => {
              const element = imageRef.current;
              if (!element) {
                return;
              }
              const rect = element.getBoundingClientRect();
              const rotateY = ((event.clientX - rect.left) / rect.width - 0.5) * 7;
              const rotateX = -((event.clientY - rect.top) / rect.height - 0.5) * 5;
              element.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            }}
            onMouseLeave={() => {
              if (imageRef.current) {
                imageRef.current.style.transform = "perspective(900px) rotateX(0) rotateY(0)";
              }
            }}
          >
            <Image
              src={coachConfig.coach.photos.hero.src}
              alt={coachConfig.coach.photos.hero.alt}
              fill
              priority
              sizes="(max-width: 768px) 320px, 520px"
              className="image-treatment object-cover object-[50%_30%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/10 to-transparent" />
          </div>
        </div>
      </div>

      <div className="container-shell relative z-10 flex items-center justify-between border-t border-on-deep/10 py-5 text-xs font-black uppercase tracking-[0.18em] text-on-deep/55">
        <span>{coachConfig.copy.sections.stats}</span>
        <button
          type="button"
          className="flex items-center gap-2"
          onClick={() => document.querySelector("#stats")?.scrollIntoView({ behavior: "smooth" })}
        >
          <span>Scroll</span>
          <span className="grid h-7 w-7 animate-bounce place-items-center rounded-full bg-accent text-on-accent">
            <ChevronDown className="h-4 w-4" />
          </span>
        </button>
      </div>
    </section>
  );
}
