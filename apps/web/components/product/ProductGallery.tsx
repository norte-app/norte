"use client";

import { useState } from "react";

import { MediaPlaceholder } from "../ui/MediaPlaceholder";

type ProductGalleryProps = {
  name: string;
  images: readonly string[];
};

const PLACEHOLDER_COUNT = 3;

export function ProductGallery({ name, images }: ProductGalleryProps) {
  const slots =
    images.length > 0
      ? images.map((src) => ({ id: src, src }))
      : [
          { id: "placeholder-1", src: "" },
          { id: "placeholder-2", src: "" },
          { id: "placeholder-3", src: "" },
        ].slice(0, PLACEHOLDER_COUNT);
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="relative aspect-[3/4] overflow-hidden">
        <MediaPlaceholder
          className="absolute inset-0"
          label={active === 0 ? "foto producto" : `vista ${active + 1}`}
        />
      </div>
      {slots.length > 1 ? (
        <ul className="mt-3 flex gap-2">
          {slots.map((slot, index) => (
            <li key={slot.id}>
              <button
                type="button"
                aria-label={`Vista ${index + 1} de ${name}`}
                aria-pressed={active === index}
                className={
                  active === index
                    ? "border-brand block size-16 overflow-hidden border-2 sm:size-20"
                    : "block size-16 overflow-hidden border-2 border-transparent sm:size-20"
                }
                onClick={() => setActive(index)}
              >
                <MediaPlaceholder
                  label={`${index + 1}`}
                  className="h-full w-full"
                />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
