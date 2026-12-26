import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";
import photos from "@/data/gallery.json";
import { links } from "@/data/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photo gallery by Goutham Swaminathan: film and digital photography.",
};

export default function GalleryPage() {
  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 py-12 sm:py-20">
        <div>
          <h1 className="display text-[clamp(2.75rem,8vw,5rem)] leading-[1.02]">Gallery</h1>
          <p className="mt-3 text-ink-3">{photos.length} photographs, film and digital</p>
        </div>
        <a href={links.shop} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
          Buy prints on Darkroom<span aria-hidden="true">↗</span>
        </a>
      </header>
      <Gallery />
    </>
  );
}
