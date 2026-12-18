"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { WEDDING_CONFIG } from "@/lib/wedding-config";

export interface GalleryItem {
  src: string;
  caption: string;
  objectPosition?: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: "/images/gallery/gallery-3.jpg",
    caption: "WILL YOU MARRY ME",
    objectPosition: "center 20%",
  },
  {
    src: "/images/gallery/gallery-5.jpg",
    caption: "A LOVE LIKE OURS",
    objectPosition: "center 18%",
  },
  {
    src: "/images/gallery/gallery-2.jpg",
    caption: "THE RING & ROSES",
    objectPosition: "center 45%",
  },
  {
    src: "/images/gallery/gallery-1.jpg",
    caption: "SHE SAID YES",
    objectPosition: "center 22%",
  },
  {
    src: "/images/gallery/gallery-6.jpg",
    caption: "ROSES & RADIANCE",
    objectPosition: "center 20%",
  },
  {
    src: "/images/gallery/gallery-4.jpg",
    caption: "THE BRIDE-TO-BE",
    objectPosition: "center 18%",
  },
  {
    src: "/images/gallery/gallery-7.jpg",
    caption: "THE ROYAL LOOK",
    objectPosition: "center 18%",
  },
];

export default function LoveGallery() {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  function scrollByDir(dir: "left" | "right") {
    if (!scrollerRef.current) return;
    const amount = scrollerRef.current.clientWidth * 0.78;
    scrollerRef.current.scrollBy({
      left: dir === "left" ? -amount : amount,
      behavior: "smooth",
    });
  }

  return (
    <div className="mx-auto max-w-6xl">
      {/* Header matching screenshot #3 */}
      <div className="px-4 text-center sm:px-6">
        <p className="font-sans text-[11px] font-medium uppercase tracking-[0.36em] text-gold-300/85">
          A LOVE LIKE OURS
        </p>
        <h2 className="mt-2 font-editorial text-4xl tracking-wide text-ivory-50 sm:text-5xl">
          {WEDDING_CONFIG.groomName} &amp; {WEDDING_CONFIG.brideName}
        </h2>
        <p className="mt-2 font-serif text-base italic text-ivory-200/70">
          Swipe to explore our engagement moments &middot; tap any photo to view
        </p>
      </div>

      {/* Horizontal Swipeable Strip */}
      <div className="relative mt-10">
        {/* Desktop / iPad Prev & Next Arrows */}
        <button
          type="button"
          onClick={() => scrollByDir("left")}
          aria-label="Scroll gallery left"
          className="absolute left-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold-400/40 bg-wine-950/85 text-gold-200 shadow-lg backdrop-blur-md transition-colors hover:bg-wine-900 md:flex"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={() => scrollByDir("right")}
          aria-label="Scroll gallery right"
          className="absolute right-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold-400/40 bg-wine-950/85 text-gold-200 shadow-lg backdrop-blur-md transition-colors hover:bg-wine-900 md:flex"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <div
          ref={scrollerRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:gap-5 sm:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setLightbox(item)}
              className="group w-[76vw] shrink-0 snap-center overflow-hidden rounded-xl border border-gold-400/25 bg-wine-900/75 text-left shadow-[0_18px_40px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:-translate-y-1 sm:w-[300px] md:w-[320px]"
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-wine-950">
                <img
                  src={item.src}
                  alt={item.caption}
                  style={{ objectPosition: item.objectPosition || "center 20%" }}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="px-4 py-3.5 text-center">
                <p className="font-sans text-[10px] font-medium uppercase tracking-[0.26em] text-gold-200/90">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-wine-950/95 p-4 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="Close photo"
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/40 bg-wine-900 text-gold-200 hover:bg-wine-800"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-2xl overflow-hidden rounded-2xl border border-gold-400/40 bg-wine-900 shadow-2xl"
          >
            <img
              src={lightbox.src}
              alt={lightbox.caption}
              className="max-h-[78vh] w-full object-contain bg-black"
            />
            <p className="py-3.5 text-center font-sans text-xs uppercase tracking-[0.28em] text-gold-200">
              {lightbox.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
