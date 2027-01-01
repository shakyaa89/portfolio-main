import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import { MagneticCursor } from "@/components/ui/magnetic-cursor";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.role}`, template: `%s | ${site.name}` },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website", url: site.url, siteName: site.name,
    title: `${site.name} | ${site.role}`, description: site.description, locale: "en_US",
  },
  twitter: { card: "summary", title: `${site.name} | ${site.role}`, description: site.description },
};
export const viewport: Viewport = { themeColor: "#fafaf9" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => {
              const savedTheme = localStorage.getItem("portfolio-theme");
              const theme = savedTheme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
              document.documentElement.dataset.theme = theme;
            })();`,
          }}
        />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-30 focus:bg-ink focus:px-3 focus:py-2 focus:text-paper">
          Skip to content
        </a>
        <MagneticCursor magneticFactor={0.55} cursorSize={28}>
          {children}
        </MagneticCursor>
      </body>
    </html>
  );
}
