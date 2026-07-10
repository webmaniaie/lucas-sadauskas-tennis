import type { CoachConfig, Sport } from "@/config/coach.config";

export type SportCopy = {
  ball: string;
  court: string;
  session: string;
  bookVerb: string;
  jobTitle: string;
  bookingPrefix: string;
  defaultCalendarFileName: string;
};

type ResolvedThemeColors = CoachConfig["theme"]["colors"] & {
  accentStrong?: string;
  onDeep?: string;
  onAccent?: string;
};

export const sportCopy: Record<Sport, SportCopy> = {
  tennis: {
    ball: "tennis ball",
    court: "court",
    session: "session",
    bookVerb: "Book",
    jobTitle: "Tennis Coach",
    bookingPrefix: "TNS",
    defaultCalendarFileName: "tennis-session.ics"
  },
  padel: {
    ball: "padel ball",
    court: "padel court",
    session: "training block",
    bookVerb: "Reserve",
    jobTitle: "Padel Coach",
    bookingPrefix: "PDL",
    defaultCalendarFileName: "padel-session.ics"
  }
};

const padelFallback = {
  accent: "#CCFF00",
  accentStrong: "#557A00",
  accentSecondary: "#2D7DFF",
  bgDeep: "#071322",
  bgLight: "#F4F7FB",
  ink: "#111827",
  chalk: "#FAFAF7",
  onDeep: "#FAFAF7",
  onAccent: "#111827"
};

export const resolveTheme = (theme: CoachConfig["theme"]) => {
  const colors = (theme.sport === "padel"
    ? { ...padelFallback, ...theme.colors }
    : theme.colors) as ResolvedThemeColors;
  const accentStrong = colors.accentStrong ?? "#557A00";
  const onDeep = colors.onDeep ?? colors.chalk;
  const onAccent = colors.onAccent ?? colors.ink;

  return {
    "--color-accent": colors.accent,
    "--color-accent-strong": accentStrong,
    "--color-accent-secondary": colors.accentSecondary,
    "--color-bg-deep": colors.bgDeep,
    "--color-bg-light": colors.bgLight,
    "--color-ink": colors.ink,
    "--color-chalk": colors.chalk,
    "--color-on-deep": onDeep,
    "--color-on-accent": onAccent,
    "--color-accent-rgb": hexToRgb(colors.accent),
    "--color-accent-strong-rgb": hexToRgb(accentStrong),
    "--color-accent-secondary-rgb": hexToRgb(colors.accentSecondary),
    "--color-bg-deep-rgb": hexToRgb(colors.bgDeep),
    "--color-bg-light-rgb": hexToRgb(colors.bgLight),
    "--color-ink-rgb": hexToRgb(colors.ink),
    "--color-chalk-rgb": hexToRgb(colors.chalk),
    "--color-on-deep-rgb": hexToRgb(onDeep),
    "--color-on-accent-rgb": hexToRgb(onAccent)
  };
};

const hexToRgb = (hex: string) => {
  const value = hex.replace("#", "");
  const normalized =
    value.length === 3
      ? value
          .split("")
          .map((char) => char + char)
          .join("")
      : value;
  const int = Number.parseInt(normalized, 16);
  const red = (int >> 16) & 255;
  const green = (int >> 8) & 255;
  const blue = int & 255;
  return `${red} ${green} ${blue}`;
};
