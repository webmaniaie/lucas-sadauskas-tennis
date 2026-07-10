"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { CoachImage } from "@/config/coach.config";
import { coachConfig } from "@/config/site.config";
import SectionHeading from "@/components/SectionHeading";

const Lightbox = dynamic(() => import("@/components/Lightbox"), { ssr: false });

gsap.registerPlugin(ScrollTrigger);

export default function GallerySection() {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeImage, setActiveImage] = useState<CoachImage | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track || window.innerWidth < 1024) {
      return undefined;
    }

    const setup = () => {
      const distance = Math.max(0, track.scrollWidth - window.innerWidth + 48);
      if (!distance) {
        return undefined;
      }

      const introHold = Math.min(Math.max(window.innerHeight * 0.78, 620), 860);
      const movingStart = introHold / (distance + introHold);
      const items = gsap.utils.toArray<HTMLElement>(".gallery-item", track);
      const tween = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          pin: true,
          scrub: 0.8,
          start: "top top",
          end: `+=${distance + introHold}`,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (self.progress <= movingStart) {
              gsap.to(items, { skewX: 0, duration: 0.18, overwrite: true });
              return;
            }

            const skew = Math.max(-5, Math.min(5, self.getVelocity() / -340));
            gsap.to(items, { skewX: skew, duration: 0.22, overwrite: true });
            gsap.to(items, { skewX: 0, duration: 0.7, delay: 0.08, overwrite: true });
          }
        }
      });

      tween.to(track, { x: 0, duration: introHold, ease: "none" });
      tween.to(track, { x: -distance, duration: distance, ease: "none" });

      return tween;
    };

    const tween = setup();
    return () => {
      tween?.kill();
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === root) {
          trigger.kill();
        }
      });
    };
  }, []);

  return (
    <section
      ref={rootRef}
      id="gallery"
      aria-label={coachConfig.copy.sections.gallery}
      className="section-pad relative overflow-hidden"
    >
      <div className="container-shell">
        <SectionHeading
          eyebrow={coachConfig.copy.sections.gallery}
          title="Work you can see."
          className="mb-8 max-w-none"
          titleClassName="text-[clamp(4.25rem,8vw,8.75rem)]"
        />
      </div>
      <div
        ref={trackRef}
        className="hide-scrollbar flex gap-4 overflow-x-auto px-4 pb-6 lg:w-max lg:overflow-visible"
        data-cursor-label="Drag"
      >
        {coachConfig.coach.photos.gallery.map((image, index) => (
          <button
            type="button"
            key={`${image.src}-${index}`}
            className="gallery-item relative h-[min(56vh,540px)] min-h-[360px] w-[78vw] shrink-0 overflow-hidden rounded-md border border-on-deep/10 bg-on-deep/5 text-left transition duration-300 hover:-translate-y-2 md:w-[46vw] lg:w-[34vw]"
            onClick={() => setActiveImage(image)}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 768px) 78vw, (max-width: 1024px) 46vw, 34vw"
              className="image-treatment object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
            <span className="absolute bottom-5 left-5 max-w-[80%] text-sm font-black uppercase tracking-[0.14em] text-chalk/70">
              {image.alt}
            </span>
          </button>
        ))}
      </div>
      {activeImage ? <Lightbox image={activeImage} onClose={() => setActiveImage(null)} /> : null}
    </section>
  );
}
