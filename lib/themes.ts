import { coachConfig } from "@/config/site.config";

export type ThemeId = "ace" | "roland-garros" | "wimbledon";

export type ThemeDefinition = {
  label: string;
  colors: {
    accent: string;
    accentStrong: string;
    accentSecondary: string;
    bgDeep: string;
    bgLight: string;
    ink: string;
    chalk: string;
    onDeep: string;
    onAccent: string;
  };
};

export const THEME_STORAGE_KEY = "coach-theme";

export const themes: Record<ThemeId, ThemeDefinition> = {
  ace: {
    label: "Ace",
    colors: {
      ...coachConfig.theme.colors,
      accentStrong: "#557A00",
      onDeep: coachConfig.theme.colors.chalk,
      onAccent: coachConfig.theme.colors.ink
    }
  },
  "roland-garros": {
    label: "Roland Garros",
    colors: {
      accent: "#E3783B",
      accentStrong: "#C23B22",
      accentSecondary: "#CB5223",
      bgDeep: "#F1F3F4",
      bgLight: "#F1F3F4",
      ink: "#171514",
      chalk: "#FFFFFF",
      onDeep: "#171514",
      onAccent: "#171514"
    }
  },
  wimbledon: {
    label: "Wimbledon",
    colors: {
      accent: "#006B32",
      accentStrong: "#00572A",
      accentSecondary: "#5B1978",
      bgDeep: "#F7F7F2",
      bgLight: "#F1F3F4",
      ink: "#15151A",
      chalk: "#FFFFFF",
      onDeep: "#15151A",
      onAccent: "#FFFFFF"
    }
  }
};

export const themeIds = Object.keys(themes) as ThemeId[];

export const isThemeId = (value: string | null): value is ThemeId =>
  Boolean(value && value in themes);

export const themeVars = (id: ThemeId): Record<string, string> => {
  const { colors } = themes[id];

  return {
    "--color-accent": colors.accent,
    "--color-accent-strong": colors.accentStrong,
    "--color-accent-secondary": colors.accentSecondary,
    "--color-bg-deep": colors.bgDeep,
    "--color-bg-light": colors.bgLight,
    "--color-ink": colors.ink,
    "--color-chalk": colors.chalk,
    "--color-on-deep": colors.onDeep,
    "--color-on-accent": colors.onAccent,
    "--color-accent-rgb": hexToRgb(colors.accent),
    "--color-accent-strong-rgb": hexToRgb(colors.accentStrong),
    "--color-accent-secondary-rgb": hexToRgb(colors.accentSecondary),
    "--color-bg-deep-rgb": hexToRgb(colors.bgDeep),
    "--color-bg-light-rgb": hexToRgb(colors.bgLight),
    "--color-ink-rgb": hexToRgb(colors.ink),
    "--color-chalk-rgb": hexToRgb(colors.chalk),
    "--color-on-deep-rgb": hexToRgb(colors.onDeep),
    "--color-on-accent-rgb": hexToRgb(colors.onAccent)
  };
};

export const applyTheme = (id: ThemeId) => {
  const vars = themeVars(id);
  [document.documentElement, document.body].forEach((element) => {
    const { style } = element;
    Object.entries(vars).forEach(([name, value]) => style.setProperty(name, value));
  });
  document.body.dataset.theme = id;
  window.dispatchEvent(new CustomEvent("coach-theme-change", { detail: { id } }));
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
