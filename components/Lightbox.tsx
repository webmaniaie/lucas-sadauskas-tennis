"use client";

import Image from "next/image";
import { X } from "lucide-react";
import type { CoachImage } from "@/config/coach.config";
import { coachConfig } from "@/config/site.config";

type LightboxProps = {
  image: CoachImage;
  onClose: () => void;
};

export default function Lightbox({ image, onClose }: LightboxProps) {
  return (
    <div
      className="fixed inset-0 z-[90] grid place-items-center bg-ink/90 p-4 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      onClick={onClose}
    >
      <button
        type="button"
        className="icon-button absolute right-5 top-5"
        onClick={onClose}
        aria-label={coachConfig.copy.ctas.close}
      >
        <X className="h-5 w-5" />
      </button>
      <figure
        className="relative h-[82vh] w-full max-w-5xl overflow-hidden rounded-lg"
        onClick={(event) => event.stopPropagation()}
        data-cursor-label="View"
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="90vw"
          className="object-contain"
          quality={92}
        />
        {image.credit ? (
          <figcaption className="absolute bottom-4 left-4 rounded-full bg-ink/70 px-4 py-2 text-xs font-bold text-chalk/80 backdrop-blur">
            {image.credit}
          </figcaption>
        ) : null}
      </figure>
    </div>
  );
}
