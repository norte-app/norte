import Link from "next/link";

import { CATEGORIES } from "@/lib/catalog";

import { MediaPlaceholder } from "../ui/MediaPlaceholder";

export function CategoryGrid() {
  return (
    <section className="px-4 pb-8 sm:px-6 sm:pb-12 lg:px-14 lg:pb-16">
      <h2 className="text-ink mb-6 text-[1.25rem] uppercase tracking-[0.06em]">
        Categorías
      </h2>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-6">
        {CATEGORIES.map((category) => (
          <li key={category.slug}>
            <Link href={category.href} className="group block">
              <MediaPlaceholder
                label="foto"
                className="h-40 sm:h-48 lg:h-[220px]"
              />
              <p className="text-ink group-hover:text-brand mt-2.5 text-center text-[14px] font-semibold">
                {category.name}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
