import type { CSSProperties, ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import { coachConfig } from "@/config/site.config";
import { THEME_STORAGE_KEY, themeIds, themeVars, themes } from "@/lib/themes";

// Roland Garros clay is the site's primary (default) theme.
const DEFAULT_THEME = "roland-garros" as const;
import "./globals.css";

const display = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap"
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap"
});

// Keep in sync with next.config.mjs — GitHub Pages serves from /<repo>/.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/lucas-sadauskas-tennis";
const siteUrl = `https://webmaniaie.github.io${basePath}`;

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: coachConfig.meta.siteTitle,
  description: coachConfig.meta.description,
  openGraph: {
    title: coachConfig.meta.siteTitle,
    description: coachConfig.meta.description,
    url: `${siteUrl}/`,
    images: [`${siteUrl}${coachConfig.meta.ogImage}`],
    type: "website"
  },
  icons: {
    icon: `${basePath}/coach/favicons/favicon.svg`
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: themes[DEFAULT_THEME].colors.bgDeep
};

const themeBootScript = `(function(){try{var themes=${JSON.stringify(
  Object.fromEntries(themeIds.map((id) => [id, themeVars(id)]))
)};var id=window.localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});var vars=themes[id];if(!vars)return;var targets=[document.documentElement,document.body];for(var i=0;i<targets.length;i++){var style=targets[i].style;for(var name in vars){style.setProperty(name,vars[name]);}}document.body.dataset.theme=id;}catch(error){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body data-theme={DEFAULT_THEME} style={themeVars(DEFAULT_THEME) as CSSProperties}>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        {children}
      </body>
    </html>
  );
}
