"use client";
import { useState } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import photos from "@/data/gallery.json";

const slides = photos.map((photo, i) => ({
  src: `/images/gallery/full/${photo.id}.webp`,
  alt: `Photo ${i + 1} of ${photos.length}`,
  width: photo.w,
  height: photo.h,
}));

export function Gallery() {
  const [index, setIndex] = useState(-1);

  return (
    <>
      <div className="masonry">
        {photos.map((photo, i) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Open photo ${i + 1} of ${photos.length}`}
            className="group block w-full cursor-zoom-in overflow-hidden rounded-xl"
          >
            <Image
              src={`/images/gallery/thumb/${photo.id}.webp`}
              alt=""
              width={photo.w}
              height={photo.h}
              loading={i < 6 ? "eager" : "lazy"}
              sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
              className="photo w-full bg-sunken transition-[filter] duration-150 group-hover:brightness-90"
            />
          </button>
        ))}
      </div>

      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={slides}
        plugins={[Zoom]}
        animation={{ fade: 200, swipe: 300 }}
        controller={{ closeOnBackdropClick: true }}
      />
    </>
  );
}
