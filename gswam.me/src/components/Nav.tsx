"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { links } from "@/data/site";

const items = [
  { href: "/", label: "home" },
  { href: "/projects/", label: "projects" },
  { href: "/gallery/", label: "gallery" },
  { href: "/contact/", label: "contact" },
];

const base = "flex min-h-11 items-center px-2 sm:px-2.5";
const underline = "underline decoration-1 underline-offset-[6px]";

export function Nav() {
  const pathname = usePathname();
  const link = (href: string, label: string) => {
    const current = href === "/" ? pathname === "/" : pathname.startsWith(href.slice(0, -1));
    return (
      <Link
        key={href}
        href={href}
        aria-current={current ? "page" : undefined}
        className={`${base} ${current ? underline : ""} ${href === "/" ? "max-sm:hidden" : ""}`}
      >
        {label}
      </Link>
    );
  };
  return (
    <nav aria-label="Main" className="-mx-2 flex items-center sm:-mx-2.5">
      {items.slice(0, 3).map((i) => link(i.href, i.label))}
      <a href={links.shop} target="_blank" rel="noopener noreferrer" className={base}>
        shop
      </a>
      {link(items[3].href, items[3].label)}
    </nav>
  );
}
