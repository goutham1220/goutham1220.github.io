"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { links } from "@/data/site";

const items = [
  { href: "/projects/", label: "Projects" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/contact/", label: "Contact" },
];

const base =
  "flex min-h-11 items-center px-2.5 text-sm transition-colors duration-150 hover:text-ink";

export function Nav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="-mx-2.5 flex items-center">
      {items.map((item) => {
        const current = pathname.startsWith(item.href.slice(0, -1));
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={current ? "page" : undefined}
            className={`${base} ${current ? "text-ink" : "text-ink-3"}`}
          >
            {item.label}
          </Link>
        );
      })}
      <a href={links.shop} target="_blank" rel="noopener noreferrer" className={`${base} text-ink-3`}>
        Shop<span aria-hidden="true">&nbsp;↗</span>
      </a>
    </nav>
  );
}
