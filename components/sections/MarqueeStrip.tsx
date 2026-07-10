import { coachConfig } from "@/config/site.config";

export default function MarqueeStrip() {
  const words = [...coachConfig.copy.marquee, ...coachConfig.copy.marquee, ...coachConfig.copy.marquee];

  return (
    <div className="overflow-hidden border-y border-chalk/10 bg-accent py-4 text-on-accent" aria-hidden="true">
      <div className="flex w-max animate-[marquee_28s_linear_infinite] gap-6">
        {words.map((word, index) => (
          <span
            key={`${word}-${index}`}
            className="display-type whitespace-nowrap text-[clamp(3.25rem,8vw,8rem)]"
          >
            {word} /
          </span>
        ))}
      </div>
    </div>
  );
}
