import type { Metadata } from "next";
import { DM_Sans, Montserrat } from "next/font/google";
import "./ah.css";
import { Header } from "@/app/components/alpha-human/header";
import { Footer } from "@/app/components/alpha-human/footer";
import { Lightbox } from "@/app/components/alpha-human/lightbox";
import { SITE } from "@/config/alpha-human";

// Alpha Human Training and Coaching keeps its own brand (Montserrat + DM Sans, Ink / Gold / Cream)
// and its own header and footer — no libni.co nav on these pages.
const dmSans = DM_Sans({ variable: "--font-ah-dm", subsets: ["latin"], display: "swap" });
const montserrat = Montserrat({
  variable: "--font-ah-mont",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: SITE.name, template: `%s · ${SITE.short}` },
  description: SITE.description,
  icons: {
    icon: [{ url: "/alphahuman/favicon-48.png", sizes: "48x48", type: "image/png" }],
    apple: "/alphahuman/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: SITE.name,
    description: SITE.description,
    images: [{ url: "/photos/libni-hero.jpg", width: 720, height: 1080, alt: "Libni Fortuna" }],
  },
};

export default function AlphaHumanLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`ah ${dmSans.variable} ${montserrat.variable}`}>
      <a
        href="#ah-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-ah-ink focus:px-4 focus:py-2 focus:text-ah-cream"
      >
        Skip to content
      </a>
      <Header />
      <main id="ah-main" className="flex-1">
        {children}
      </main>
      <Footer />
      <Lightbox />
    </div>
  );
}
