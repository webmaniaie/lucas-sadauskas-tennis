"use client";

import { useEffect, useRef, useState } from "react";
import { Plus } from "lucide-react";
import { gsap } from "gsap";
import { coachConfig } from "@/config/site.config";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { cn } from "@/lib/utils";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" aria-label={coachConfig.copy.sections.faq} className="section-pad relative">
      <div className="container-shell">
        <SectionHeading eyebrow={coachConfig.copy.sections.faq} title="Small print, cleanly hit." />
        <Reveal className="mx-auto max-w-5xl divide-y divide-on-deep/10 border-y border-on-deep/10">
          {coachConfig.faq.map((item, index) => (
            <FaqItem
              key={item.question}
              question={item.question}
              answer={item.answer}
              open={openIndex === index}
              onToggle={() => setOpenIndex((value) => (value === index ? -1 : index))}
            />
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function FaqItem({
  question,
  answer,
  open,
  onToggle
}: {
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
}) {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) {
      return;
    }

    gsap.to(content, {
      height: open ? "auto" : 0,
      autoAlpha: open ? 1 : 0,
      duration: 0.42,
      ease: "power3.out"
    });
  }, [open]);

  return (
    <div className="py-2">
      <button
        type="button"
        className="flex min-h-[76px] w-full items-center justify-between gap-5 text-left"
        onClick={onToggle}
        aria-expanded={open}
      >
        <span className="text-xl font-black uppercase tracking-[0.08em] md:text-2xl">{question}</span>
        <span
          className={cn(
            "grid h-11 w-11 shrink-0 place-items-center rounded-full border border-on-deep/15 transition-transform duration-300",
            open && "rotate-45 bg-accent text-on-accent"
          )}
        >
          <Plus className="h-5 w-5" />
        </span>
      </button>
      <div ref={contentRef} className="h-0 overflow-hidden opacity-0">
        <p className="max-w-3xl pb-7 text-lg leading-8 text-on-deep/70">{answer}</p>
      </div>
    </div>
  );
}
