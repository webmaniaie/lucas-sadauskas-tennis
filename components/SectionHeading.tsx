import { cn } from "@/lib/utils";
import Reveal from "@/components/Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
  titleClassName?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  align = "left",
  tone = "dark",
  className,
  titleClassName
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "mb-12 max-w-5xl",
        align === "center" && "mx-auto text-center",
        tone === "light" ? "text-ink" : "text-on-deep",
        className
      )}
    >
      <p className={cn("eyebrow mb-5", align === "center" && "justify-center")}>{eyebrow}</p>
      <h2 className={cn("display-type", titleClassName ?? "text-[clamp(4.5rem,13vw,13rem)]")}>
        {title}
      </h2>
    </Reveal>
  );
}
