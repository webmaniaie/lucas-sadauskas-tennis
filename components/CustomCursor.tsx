"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!finePointer || reduced) {
      return undefined;
    }

    document.body.classList.add("cursor-active");
    const dot = dotRef.current;
    const ring = ringRef.current;

    if (!dot || !ring) {
      return undefined;
    }

    const dotX = gsap.quickTo(dot, "x", { duration: 0.16, ease: "power3.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.16, ease: "power3.out" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.42, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.42, ease: "power3.out" });

    const onMove = (event: MouseEvent) => {
      dotX(event.clientX);
      dotY(event.clientY);
      ringX(event.clientX);
      ringY(event.clientY);
    };

    const onOver = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) {
        return;
      }
      const interactive = event.target.closest("a,button,input,textarea,[data-cursor-label]");
      const cursorLabel = interactive?.getAttribute("data-cursor-label") ?? "";
      setLabel(cursorLabel);
      gsap.to(ring, {
        scale: interactive ? 1.9 : 1,
        borderColor: interactive ? "var(--color-accent)" : "rgba(250,250,247,.45)",
        duration: 0.24
      });
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);

    return () => {
      document.body.classList.remove("cursor-active");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[120] hidden h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent md:block"
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[119] hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-on-deep/45 text-[8px] font-black uppercase tracking-[0.18em] text-accent md:flex"
      >
        {label}
      </div>
    </>
  );
}
