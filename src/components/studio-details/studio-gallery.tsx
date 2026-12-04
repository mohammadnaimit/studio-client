"use client";

import { Camera, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

export function StudioGallery({
  title,
  images,
}: {
  title: string;
  images: string[];
}) {
  const [active, setActive] = useState(0);
  const currentImage = images[active];

  const move = (offset: number) => {
    setActive((index) => (index + offset + images.length) % images.length);
  };

  return (
    <div className="mt-6">
      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-muted shadow-sm">
        {/* biome-ignore lint/performance/noImgElement: dynamic backend URL */}
        <img
          src={currentImage}
          alt={`${title}, view ${active + 1}`}
          className="h-full w-full object-cover"
        />
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Previous studio photo"
              className="absolute top-1/2 left-3 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Next studio photo"
              className="absolute top-1/2 right-3 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white"
            >
              <ChevronRight className="size-5" />
            </button>
          </>
        )}
        <span className="absolute right-4 bottom-4 rounded-full bg-black/70 px-3 py-1.5 text-xs font-bold text-white backdrop-blur">
          <Camera className="mr-1.5 inline size-3.5" />
          Photo {active + 1} of {images.length}
        </span>
      </div>

      {images.length > 1 && (
        <div className="mt-4 flex gap-3 overflow-x-auto">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`View studio photo ${index + 1}`}
              aria-current={index === active}
              className={`h-20 w-28 shrink-0 overflow-hidden rounded-xl border-2 ${
                index === active ? "border-[#7c3aed]" : "border-border"
              }`}
            >
              {/* biome-ignore lint/performance/noImgElement: dynamic backend URL */}
              <img src={image} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
