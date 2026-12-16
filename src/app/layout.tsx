import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import ReviewMode from "@/components/ReviewMode";
import NightSwim from "@/components/NightSwim";
import Link from "next/link";
import "./globals.css";

export const viewport = { themeColor: "#0c2029" };

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.marcduqueramirez.com"),
  title: {
    default: "Marc Duque Ramírez — Neuroscience",
    template: "%s — Marc Duque Ramírez",
  },
  description:
    "Neuroscientist studying how brain-wide dynamics define brain states and how circuits, neuromodulators, and drugs drive transitions between them.",
  openGraph: {
    title: "Marc Duque Ramírez — Neuroscience",
    description: "How brain-wide dynamics shape behavior—and what makes them change.",
    url: "/",
    siteName: "Marc Duque Ramírez",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Marc Duque Ramírez — research on neural dynamics and behavioral change" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Marc Duque Ramírez — Neuroscience",
    description: "How brain-wide dynamics shape behavior—and what makes them change.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en" data-tone="dark" data-font="swiss"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="G" data-larvae="M" data-path="P">
        <header id="top">
          <div className="wrap">
            <Link href="/" className="brand">Marc Duque Ramírez</Link>
            <button aria-controls="navigation" aria-expanded="false" id="toggle">Menu +</button>
            <nav id="navigation" aria-label="Main">
              <Link href="/research"><small>01</small>Research</Link>
              <Link href="/journey"><small>02</small>Journey</Link>
              <Link href="/publications"><small>03</small>Publications</Link>
              <Link href="/press"><small>04</small>Press</Link>
              <Link href="/about"><small>05</small>About</Link>
              <Link href="/cv"><small>06</small>CV</Link>
              <Link href="/neuroguessr"><small>07</small>NeuroGuessr</Link>
            </nav>
            <div className="sideInfo">Engert Lab<br />Harvard University<a href="mailto:mduqueramirez@g.harvard.edu">Email ↗</a></div>
          </div>
          <div id="progress" />
        </header>
        {children}
        <footer>
          <div className="wrap">
            <Link className="endname" href="/">Marc Duque Ramírez <i>→</i></Link>
            <p>Research on how brain-wide dynamics shape behavior—and what makes them change.</p>
            <nav>
              <Link href="/research"><small>01</small>Research</Link>
              <Link href="/journey"><small>02</small>Journey</Link>
              <Link href="/publications"><small>03</small>Publications</Link>
              <Link href="/press"><small>04</small>Press</Link>
              <Link href="/about"><small>05</small>About</Link>
              <Link href="/cv"><small>06</small>CV</Link>
              <Link href="/neuroguessr"><small>07</small>NeuroGuessr</Link>
            </nav>
            <div className="ey">© 2026 Marc Duque Ramírez &nbsp; · &nbsp; Engert Lab · Harvard University</div>
            <button id="up">Back to top ↑</button>
          </div>
        </footer>
        <dialog id="dialog" aria-label="Figure viewer">
          <button id="close">Close ×</button>
        </dialog>
        <NightSwim />
        <ReviewMode />
      </body>
    </html>
  );
}
