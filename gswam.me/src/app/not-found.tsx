import Link from "next/link";
import { Hero } from "@/components/Hero";

export default function NotFound() {
  return (
    <Hero image="/images/projects/hero.webp">
      <h1 className="display text-5xl leading-[1.1]">This page doesn’t exist</h1>
      <p className="mt-4">The link may be old, or the page may have moved.</p>
      <Link href="/" className="btn btn-secondary mt-8">
        back to the homepage
      </Link>
    </Hero>
  );
}
