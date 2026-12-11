import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Link from "next/link";
import { portfolio, siteUrl } from "@/lib/portfolio";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

const title = `${portfolio.name} | Flutter / Mobile Engineer`;
const description =
  "Flutter and Android work by Manas Ranjan Sethi. See the engineering behind GI Bud’s meal scanner, plus work on mobile apps and computer vision.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${portfolio.name}` },
  description,
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: portfolio.name,
    type: "website",
    images: [{ url: "/FeatureGraphic-GI-Bud.png", alt: "GI Bud feature graphic" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/FeatureGraphic-GI-Bud.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <header className="site-header">
          <div className="shell header-inner">
            <Link className="wordmark" href="/">{portfolio.name}</Link>
            <nav aria-label="Main navigation">
              <Link href="/#projects">Work</Link>
              <Link href="/#about">About</Link>
              <Link href="/resume">Résumé</Link>
              <Link href="/#contact">Contact</Link>
            </nav>
          </div>
        </header>
        <main id="main-content" tabIndex={-1}>{children}</main>
        <footer className="site-footer">
          <div className="shell footer-inner">
            <p>{portfolio.name}</p>
            <nav aria-label="Contact and profiles">
              <a href={`mailto:${portfolio.email}`}>Email</a>
              <a href={portfolio.github}>GitHub</a>
              <a href={portfolio.linkedin}>LinkedIn</a>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
