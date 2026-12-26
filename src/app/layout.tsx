import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import ThemeToggle from "@/components/ThemeToggle";
import { site } from "@/lib/data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-v2-zeta-tawny-88.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} — Systems Administrator & Full-Stack Software Engineer`,
    template: `%s · ${site.name}`,
  },
  description: `${site.headline}. Builder of the Job Card Register at Medgulf Construction, Doha — a near-ERP tracking ~2,000 vehicles & equipment and 22,144 job cards, saving ~21 hours a week. ${site.notice}.`,
  keywords: [
    "Yabs Mullo Ouma",
    "Systems Administrator",
    "Full-Stack Software Engineer",
    "Java",
    "Spring Boot",
    "React",
    "TypeScript",
    "Azure",
    "Document Control",
    "Doha",
    "Qatar",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    url: siteUrl,
    title: `${site.name} — Systems Administrator & Full-Stack Software Engineer`,
    description:
      "Builder of the Job Card Register at Medgulf Construction — 22,144 job cards, ~2,000 vehicles & equipment, ~21 hrs/week saved. Java/Spring Boot · React/TypeScript · Azure · Document Control.",
    siteName: `${site.name} — Portfolio`,
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Systems Administrator & Full-Stack Software Engineer`,
    description:
      "Java/Spring Boot · React/TypeScript · Azure · Document Control. Builder of the Job Card Register (22,144 job cards, ~21 hrs/week saved).",
  },
  robots: { index: true, follow: true },
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t){document.documentElement.dataset.theme=t;}else if(window.matchMedia('(prefers-color-scheme: light)').matches){document.documentElement.dataset.theme='light';}else{document.documentElement.dataset.theme='dark';}}catch(e){document.documentElement.dataset.theme='dark';}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <header className="site-header">
          <div className="container header-inner">
            <Link href="/" className="brand">
              Yabs Mullo Ouma
            </Link>
            <nav className="main-nav" aria-label="Main">
              <Link href="/#flagship">Flagship</Link>
              <Link href="/#case-studies">Case studies</Link>
              <Link href="/#projects">Projects</Link>
              <Link href="/#experience">Experience</Link>
              <Link href="/#skills">Skills</Link>
              <Link href="/#credentials">Credentials</Link>
              <Link href="/insights">Insights</Link>
              <Link href="/#contact">Contact</Link>
            </nav>
            <ThemeToggle />
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="container footer-inner">
            <p>
              © {new Date().getFullYear()} {site.name} · {site.location} · {site.notice}
            </p>
            <p>
              <a href={site.github} target="_blank" rel="noreferrer">
                GitHub @{site.githubHandle}
              </a>
              {" · "}
              <a href={site.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              {" · "}
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
