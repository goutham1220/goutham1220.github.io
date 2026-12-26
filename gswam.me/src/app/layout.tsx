import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond } from "next/font/google";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { links, site } from "@/data/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500"],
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
    images: [{ url: "/images/home/hero.webp", width: 2000, height: 1128 }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#000000",
};

// Marks repeat views in a session so the home intro only plays once,
// and turns the header black once the page is scrolled off the hero.
const introOnce =
  "try{sessionStorage.getItem('intro')?document.documentElement.setAttribute('data-intro-seen',''):sessionStorage.setItem('intro','1')}catch(e){}" +
  "addEventListener('scroll',function(){document.documentElement.toggleAttribute('data-scrolled',scrollY>24)},{passive:true})";

const footerLinks = [
  ["YouTube", links.youtube],
  ["Instagram", links.instagram],
  ["LinkedIn", links.linkedin],
  ["GitHub", links.github],
  ["Darkroom", links.shop],
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={cormorant.variable}>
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
        <header className="site-header">
          <div className="wrap relative flex h-20 items-center justify-between text-[0.9rem] sm:h-24">
            <Nav />
            <Link
              href="/"
              aria-label={`${site.name}, home`}
              className="display flex min-h-11 items-center text-3xl sm:absolute sm:left-1/2 sm:-translate-x-1/2"
            >
              GS
            </Link>
          </div>
        </header>
        <main id="main" className="min-h-[70svh]">
          {children}
        </main>
        <footer className="bg-black pb-[env(safe-area-inset-bottom)] text-white">
          <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-6 text-sm">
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
                    className="flex min-h-11 items-center px-2 underline-offset-4 hover:underline"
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
