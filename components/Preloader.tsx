"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { coachConfig } from "@/config/site.config";
import { prefersReducedMotion } from "@/lib/utils";

const STORAGE_KEY = "premium-coach-preloader-seen";

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [count, setCount] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const ballRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY) || prefersReducedMotion()) {
      setVisible(false);
      return undefined;
    }

    const root = rootRef.current;
    const ball = ballRef.current;
    if (!root || !ball) {
      return undefined;
    }

    const counter = { value: 0 };
    const timeline = gsap.timeline({
      defaults: { ease: "power4.out" },
      onComplete: () => {
        sessionStorage.setItem(STORAGE_KEY, "true");
        setVisible(false);
      }
    });

    timeline
      .to(counter, {
        value: 100,
        duration: 0.72,
        onUpdate: () => setCount(Math.round(counter.value))
      })
      .fromTo(
        ball,
        { y: -72, scaleY: 1 },
        {
          y: 8,
          scaleY: 0.82,
          duration: 0.2,
          repeat: 3,
          yoyo: true,
          ease: "power2.in"
        },
        0
      )
      .to(root, { yPercent: -100, duration: 0.42, ease: "expo.inOut" }, 0.78);

    return () => {
      timeline.kill();
    };
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-10 bg-deep text-on-deep"
      aria-label="Loading tennis coach website"
    >
      <div className="absolute inset-x-0 bottom-1/2 h-px bg-on-deep/15" />
      <div
        ref={ballRef}
        className="relative h-20 w-20 rounded-full shadow-glow"
        style={{ background: "#D4FF3F" }}
        aria-hidden="true"
      >
        <span
          className="absolute inset-3 rounded-full border-l-4 border-r-4"
          style={{ borderColor: "rgba(244,241,230,0.8)" }}
        />
      </div>
      <div className="display-type text-[clamp(5rem,18vw,15rem)] text-on-deep/95">{count}</div>
      <p className="eyebrow">{coachConfig.copy.heroKicker}</p>
    </div>
  );
}
