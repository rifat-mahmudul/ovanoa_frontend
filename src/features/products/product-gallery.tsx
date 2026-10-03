"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  Play,
} from "lucide-react";

export type MediaItem = {
  id: string | number;
  type: "image" | "video";
  src: string;
  alt?: string;
  poster?: string;
};

const SAMPLE_MEDIA: MediaItem[] = [
  { id: 1, type: "image", src: "/01.png", alt: "Main view" },
  { id: 2, type: "image", src: "/02.png", alt: "Detail 1" },
  { id: 3, type: "image", src: "/03.png", alt: "Detail 2" },
  { id: 4, type: "image", src: "/04.png", alt: "Detail 3" },
  {
    id: 5,
    type: "video",
    src: "/sample-video.mp4",
    alt: "Product video showcase",
  },
  { id: 6, type: "image", src: "/01.png", alt: "Extra thumbnail" },
];

interface MediaGalleryProps {
  items?: MediaItem[];
}

export default function ProductGallery({
  items = SAMPLE_MEDIA,
}: MediaGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const thumbsContainerRef = useRef<HTMLDivElement>(null);

  const activeMedia = items[selectedIndex];

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  const scrollThumbnails = (direction: "up" | "down") => {
    if (thumbsContainerRef.current) {
      const scrollOffset = 130;
      thumbsContainerRef.current.scrollBy({
        top: direction === "up" ? -scrollOffset : scrollOffset,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="flex w-full gap-4 select-none ">
      <div className="relative flex flex-col items-center justify-center w-24 sm:w-28 shrink-0">
        {/* Scroll Up Button */}
        {items.length > 4 && (
          <button
            type="button"
            onClick={() => scrollThumbnails("up")}
            aria-label="Scroll thumbnails up"
            className="p-1 mb-1.5 transition-colors bg-white/80 dark:bg-neutral-800/80 hover:bg-white dark:hover:bg-neutral-700 rounded-full shadow-sm"
          >
            <ChevronUp className="w-5 h-5 text-neutral-600 dark:text-neutral-300" />
          </button>
        )}

        {/* Scrollable Thumbnails Container */}
        <div
          ref={thumbsContainerRef}
          className="flex flex-col w-full gap-3 overflow-y-auto no-scrollbar scroll-smooth max-h-[580px] py-1"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {items.map((item, index) => {
            const isSelected = index === selectedIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                className={`relative aspect-square w-full overflow-hidden rounded-2xl border-2 transition-all duration-200 focus:outline-none ${
                  isSelected
                    ? "border-primary ring-2 ring-primary/40 shadow-md scale-[1.02]"
                    : "border-transparent opacity-75 hover:opacity-100 hover:border-neutral-300 dark:hover:border-neutral-700"
                }`}
              >
                {item.type === "image" ? (
                  <Image
                    src={item.src}
                    alt={item.alt || `Thumbnail ${index + 1}`}
                    fill
                    sizes="120px"
                    className="object-cover"
                  />
                ) : (
                  <div className="relative w-full h-full bg-neutral-900 flex items-center justify-center">
                    {item.poster ? (
                      <Image
                        src={item.poster}
                        alt={item.alt || "Video preview"}
                        fill
                        sizes="120px"
                        className="object-cover opacity-80"
                      />
                    ) : (
                      <video
                        src={item.src}
                        className="object-cover w-full h-full pointer-events-none opacity-80"
                        muted
                        preload="metadata"
                      />
                    )}
                    {/* Video Indicator Icon */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                      <div className="p-1.5 rounded-full bg-white/90 text-neutral-900 shadow">
                        <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                      </div>
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Scroll Down Button */}
        {items.length > 4 && (
          <button
            type="button"
            onClick={() => scrollThumbnails("down")}
            aria-label="Scroll thumbnails down"
            className="p-1 mt-1.5 transition-colors bg-white/80 dark:bg-neutral-800/80 hover:bg-white dark:hover:bg-neutral-700 rounded-full shadow-sm"
          >
            <ChevronDown className="w-5 h-5 text-neutral-600 dark:text-neutral-300" />
          </button>
        )}
      </div>

      <div className="relative flex-1 aspect-[4/5] sm:aspect-[1/1] md:aspect-[4/3] max-h-[650px] overflow-hidden rounded-3xl bg-neutral-950 shadow-xl">
        {/* Main Display: Image or Video */}
        {activeMedia.type === "image" ? (
          <div className="relative w-full h-full">
            <Image
              src={activeMedia.src}
              alt={activeMedia.alt || "Product media"}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 800px"
              className="object-cover transition-opacity duration-300"
            />
          </div>
        ) : (
          <div className="flex items-center justify-center w-full h-full bg-black">
            <video
              key={activeMedia.src}
              src={activeMedia.src}
              controls
              autoPlay
              playsInline
              className="object-contain w-full h-full"
            />
          </div>
        )}

        {/* Previous Navigation Arrow */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous item"
          className="absolute left-3.5 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-neutral-800 shadow-md backdrop-blur-sm transition hover:bg-white hover:scale-105 active:scale-95"
        >
          <ChevronLeft className="w-5 h-5 -ml-0.5" />
        </button>

        {/* Next Navigation Arrow */}
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next item"
          className="absolute right-3.5 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-neutral-800 shadow-md backdrop-blur-sm transition hover:bg-white hover:scale-105 active:scale-95"
        >
          <ChevronRight className="w-5 h-5 -mr-0.5" />
        </button>
      </div>
    </div>
  );
}
