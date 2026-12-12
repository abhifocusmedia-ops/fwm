import type { Metadata } from "next";
import { Manrope, DM_Sans } from "next/font/google";

import { Header, Footer, Floating } from "@/components/ui";
import { BrandEntrance } from "@/components/brand-motion";

import "./globals.css";
import "./home-refined.css";
import "./brand-motion.css";
import "./editorial-system.css";
import "./header-footer.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Focus Web Media | Creative & Digital Agency",
    template: "%s | Focus Web Media",
  },
  description:
    "An integrated agency for brand strategy, design, technology, digital marketing and media.",
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${dmSans.variable}`}
    >
      <body>
        <BrandEntrance />

        <a className="skip" href="#main">
          Skip to content
        </a>

        <Header />

        <main id="main">{children}</main>

        <Footer />
        <Floating />
      </body>
    </html>
  );
}