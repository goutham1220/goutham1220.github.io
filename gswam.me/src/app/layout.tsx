import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { links, site } from "@/data/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
});

const description =
  "Personal website of Goutham Swaminathan: data science, photography, cinematography, and public health.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description,
  alternates: { canonical: "./" },
  openGraph: {
    title: site.name,
    description,
    url: site.url,
    siteName: site.name,
    type: "website",
    images: [{ url: "/images/home/landscape.webp", width: 2000, height: 1128 }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfaf8" },
    { media: "(prefers-color-scheme: dark)", color: "#110f0d" },
  ],
};

// Marks repeat views in a session so the home intro only plays once.
const introOnce =
  "try{sessionStorage.getItem('intro')?document.documentElement.setAttribute('data-intro-seen',''):sessionStorage.setItem('intro','1')}catch(e){}";

const footerLinks = [
  ["YouTube", links.youtube],
  ["Instagram", links.instagram],
  ["LinkedIn", links.linkedin],
  ["GitHub", links.github],
  ["Darkroom", links.shop],
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${instrument.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introOnce }} />
      </head>
      <body className="antialiased">
        <a
          href="#main"
          className="btn btn-primary sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-4 focus-visible:top-4 focus-visible:z-20"
        >
          Skip to content
        </a>
        <header className="sticky top-0 z-10 border-b-(length:--hairline) border-line bg-paper/85 pt-[env(safe-area-inset-top)] backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 px-5 sm:px-8">
            <Link href="/" className="display flex min-h-11 items-center text-xl">
              {site.name}
            </Link>
            <Nav />
          </div>
        </header>
        <main id="main" className="mx-auto min-h-[70svh] max-w-6xl px-5 sm:px-8">
          {children}
        </main>
        <footer className="mt-24 border-t-(length:--hairline) border-line pb-[env(safe-area-inset-bottom)]">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-6 text-sm text-ink-3 sm:px-8">
            <p>
              © {new Date().getFullYear()} {site.name}
            </p>
            <ul className="-mx-2 flex flex-wrap">
              {footerLinks.map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 items-center px-2 transition-colors duration-150 hover:text-ink"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </footer>
      </body>
    </html>
  );
}
