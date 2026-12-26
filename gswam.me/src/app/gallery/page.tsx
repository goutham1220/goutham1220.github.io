import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { links } from "@/data/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photo gallery by Goutham Swaminathan: film and digital photography.",
};

export default function GalleryPage() {
  return (
    <>
      <Hero image="/images/home/landscape.webp">
        <h1 className="display text-[clamp(3rem,8vw,4.5rem)] leading-[1.1] underline decoration-2 underline-offset-[10px]">
          Gallery
        </h1>
        <a href={links.shop} target="_blank" rel="noopener noreferrer" className="btn btn-secondary mt-10">
          my shop
        </a>
      </Hero>
      <div className="wrap py-10">
        <Gallery />
      </div>
    </>
  );
}
