import Image from "next/image";
import { coachConfig } from "@/config/site.config";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export default function AboutSection() {
  return (
    <section id="about" aria-label={coachConfig.copy.sections.about} className="section-pad relative overflow-hidden">
      <div className="court-lines opacity-60" />
      <div className="container-shell relative grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <Reveal className="relative min-h-[560px] overflow-hidden rounded-md">
          <Image
            src={coachConfig.about.photo.src}
            alt={coachConfig.about.photo.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 44vw"
            className="image-treatment object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep/80 via-transparent to-transparent" />
        </Reveal>
        <div>
          <SectionHeading eyebrow={coachConfig.copy.sections.about} title={coachConfig.about.headline} />
          <Reveal>
            <p className="max-w-3xl text-balance text-xl leading-9 text-on-deep/70 md:text-2xl">
              {coachConfig.about.text}
            </p>
          </Reveal>
          <Reveal stagger className="mt-10 grid gap-px overflow-hidden rounded-md border border-on-deep/10 bg-on-deep/10">
            {coachConfig.about.principles.map((principle, index) => (
              <div key={principle} className="grid gap-5 bg-deep/90 p-6 md:grid-cols-[90px_1fr]">
                <span className="display-type text-6xl text-accent">{String(index + 1).padStart(2, "0")}</span>
                <p className="text-lg leading-8 text-on-deep/70">{principle}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
