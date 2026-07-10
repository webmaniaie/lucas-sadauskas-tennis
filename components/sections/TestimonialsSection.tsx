"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { coachConfig } from "@/config/site.config";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { cn } from "@/lib/utils";

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const active = coachConfig.testimonials[index];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % coachConfig.testimonials.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, []);

  const move = (direction: 1 | -1) => {
    setIndex((value) =>
      (value + direction + coachConfig.testimonials.length) % coachConfig.testimonials.length
    );
  };

  return (
    <section
      id="testimonials"
      aria-label={coachConfig.copy.sections.testimonials}
      className="light-section section-pad relative overflow-hidden"
    >
      <div className="container-shell">
        <SectionHeading
          eyebrow={coachConfig.copy.sections.testimonials}
          title="Pressure leaves proof."
          tone="light"
        />
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-stretch">
            <div className="relative min-h-[520px] overflow-hidden rounded-md bg-ink">
              <Image
                key={active.photo.src}
                src={active.photo.src}
                alt={active.photo.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 38vw"
                className="image-treatment object-cover transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
            </div>
            <div className="flex flex-col justify-between rounded-md border border-ink/10 bg-chalk/55 p-6 md:p-10">
              <div>
                <p className="display-type text-[10rem] leading-none text-clay/35">&quot;</p>
                <blockquote className="-mt-12 max-w-4xl text-balance text-3xl leading-tight md:text-6xl">
                  {active.quote}
                </blockquote>
              </div>
              <div className="mt-10 flex flex-col gap-8 border-t border-ink/10 pt-7 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-xl font-black uppercase tracking-[0.12em]">{active.name}</p>
                  <p className="mt-2 text-sm font-bold uppercase tracking-[0.12em] text-ink/55">
                    {active.achievement}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    className="icon-button border-ink/15 bg-ink/5 text-ink hover:bg-ink hover:text-chalk"
                    onClick={() => move(-1)}
                    aria-label="Previous testimonial"
                  >
                    <ArrowLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    className="icon-button border-ink/15 bg-ink/5 text-ink hover:bg-ink hover:text-chalk"
                    onClick={() => move(1)}
                    aria-label="Next testimonial"
                  >
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
              <div className="mt-8 flex gap-2">
                {coachConfig.testimonials.map((item, dotIndex) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setIndex(dotIndex)}
                    className={cn(
                      "h-1.5 rounded-full transition-all",
                      index === dotIndex ? "w-12 bg-accent" : "w-5 bg-ink/20"
                    )}
                    aria-label={`Show testimonial from ${item.name}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
