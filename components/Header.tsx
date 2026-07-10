"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { coachConfig } from "@/config/site.config";
import MagneticButton from "@/components/MagneticButton";
import { useBookingStore } from "@/store/booking-store";
import { applyTheme, isThemeId, THEME_STORAGE_KEY, themeIds, themes, type ThemeId } from "@/lib/themes";
import { cn } from "@/lib/utils";

export default function Header() {
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeId>("roland-garros");
  const openBooking = useBookingStore((state) => state.openBooking);
  const fullName = `${coachConfig.coach.firstName} ${coachConfig.coach.lastName}`;

  const startBooking = () => {
    setOpen(false);
    openBooking();
  };

  const pickTheme = (id: ThemeId) => {
    setTheme(id);
    applyTheme(id);
    window.localStorage.setItem(THEME_STORAGE_KEY, id);
  };

  useEffect(() => {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (isThemeId(saved)) {
      setTheme(saved);
    }
  }, []);

  useEffect(() => {
    let previousY = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      setHidden(currentY > previousY && currentY > 140);
      previousY = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = coachConfig.copy.nav
      .map((item) => document.querySelector(item.href))
      .filter((item): item is Element => Boolean(item));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-42% 0px -50% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  };

  return (
    <>
      <header
        className={cn(
          "fixed left-0 right-0 top-0 z-50 transition-transform duration-500",
          hidden ? "-translate-y-full" : "translate-y-0"
        )}
      >
        <div className="container-shell mt-4 flex h-16 items-center justify-between rounded-full border border-on-deep/20 bg-deep/90 px-4 shadow-2xl shadow-black/20 backdrop-blur-2xl md:px-6">
          <button
            type="button"
            onClick={() => scrollTo("#hero")}
            className="flex items-center gap-3 text-left"
            aria-label={`${coachConfig.coach.firstName[0]}${coachConfig.coach.lastName[0]} ${fullName} home`}
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-sm font-black text-on-accent">
              {coachConfig.coach.firstName[0]}
              {coachConfig.coach.lastName[0]}
            </span>
            <span className="hidden text-sm font-black uppercase tracking-[0.14em] text-on-deep sm:block">
              {fullName}
            </span>
            <span className="text-sm font-black uppercase tracking-[0.14em] text-on-deep sm:hidden">
              {coachConfig.coach.firstName[0]}. {coachConfig.coach.lastName}
            </span>
          </button>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
            {coachConfig.copy.nav.map((item) => (
              <button
                type="button"
                key={item.href}
                onClick={() => scrollTo(item.href)}
                className={cn(
                  "relative text-xs font-black uppercase tracking-[0.16em] text-on-deep/70 transition-colors hover:text-on-deep",
                  active === item.href && "text-accent"
                )}
              >
                {item.label}
                <span className="absolute -bottom-2 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100" />
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div
              className="hidden items-center gap-2 rounded-full border border-on-deep/15 bg-on-deep/5 px-3 py-2.5 md:flex"
              role="group"
              aria-label="Colour theme"
            >
              {themeIds.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => pickTheme(id)}
                  aria-label={`${themes[id].label} colours`}
                  aria-pressed={theme === id}
                  title={themes[id].label}
                  className={cn(
                    "h-4 w-4 rounded-full border border-on-deep/30 transition",
                    theme === id ? "scale-125 ring-2 ring-on-deep/70" : "hover:scale-110"
                  )}
                  style={{ background: themes[id].colors.accent }}
                />
              ))}
            </div>
            <MagneticButton
              type="button"
              className="hidden px-5 py-2 text-xs md:inline-flex"
              onClick={startBooking}
            >
              {coachConfig.copy.ctas.book}
            </MagneticButton>
            <button
              type="button"
              className="icon-button md:hidden"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <div
        className={cn(
          "fixed inset-0 z-40 bg-deep/95 px-6 pb-10 pt-36 backdrop-blur-xl transition duration-500 md:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <nav className="flex h-full flex-col justify-between" aria-label="Mobile navigation">
          <div className="space-y-4">
            {coachConfig.copy.nav.map((item, index) => (
              <button
                key={item.href}
                type="button"
                onClick={() => scrollTo(item.href)}
                className="display-type block w-full text-left text-[clamp(4rem,20vw,7rem)] text-on-deep"
                style={{ transitionDelay: `${index * 45}ms` }}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div>
            <div className="mb-5 flex gap-2" role="group" aria-label="Colour theme">
              {themeIds.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => pickTheme(id)}
                  aria-pressed={theme === id}
                  className={cn(
                    "flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border px-2 text-[10px] font-black uppercase tracking-[0.08em] transition",
                    theme === id
                      ? "border-accent bg-on-deep/10 text-on-deep"
                      : "border-on-deep/15 text-on-deep/60"
                  )}
                >
                  <span
                    className="h-3.5 w-3.5 shrink-0 rounded-full border border-on-deep/30"
                    style={{ background: themes[id].colors.accent }}
                  />
                  {themes[id].label}
                </button>
              ))}
            </div>
            <MagneticButton type="button" className="w-full" onClick={startBooking}>
              {coachConfig.copy.ctas.book}
            </MagneticButton>
          </div>
        </nav>
      </div>
    </>
  );
}
