"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { coachConfig } from "@/config/site.config";

gsap.registerPlugin(ScrollTrigger);

export default function StatsSection() {
  const rootRef = useRef<HTMLElement>(null);
  const [values, setValues] = useState(() => coachConfig.coach.credentials.map(() => 0));

  useEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return undefined;
    }

    const targets = coachConfig.coach.credentials.map(() => ({ value: 0 }));
    const tween = gsap.to(targets, {
      value: (index: number) => coachConfig.coach.credentials[index].value,
      duration: 1.35,
      ease: "power4.out",
      stagger: 0.08,
      onUpdate: () => setValues(targets.map((target) => Math.round(target.value))),
      scrollTrigger: {
        trigger: root,
        start: "top 82%",
        once: true
      }
    });

    return () => {
      tween.kill();
    };
  }, []);

  return (
    <section id="stats" ref={rootRef} aria-label={coachConfig.copy.sections.stats} className="relative">
      <div className="container-shell grid gap-px overflow-hidden rounded-md border border-on-deep/10 bg-on-deep/10 md:grid-cols-4">
        {coachConfig.coach.credentials.map((item, index) => (
          <div key={item.label} className="bg-deep/90 p-6 md:p-8">
            <div className="display-type text-[clamp(4.5rem,11vw,9rem)] text-accent">
              {values[index]}
              {item.suffix}
            </div>
            <p className="max-w-44 text-sm font-black uppercase tracking-[0.16em] text-on-deep/60">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
