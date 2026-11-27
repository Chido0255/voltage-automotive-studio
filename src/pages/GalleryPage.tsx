import React, { useMemo, useState } from "react";
import { Maximize2 } from "lucide-react";
import {
  GALLERY_ITEMS,
  GalleryCategory,
} from "../data/voltageData";
import { Reveal } from "../components/Reveal";
import { LightboxModal, LightboxSlide } from "../components/LightboxModal";

interface GalleryPageProps {
  onSelectVehicle: (vehicleId: string) => void;
}

const CATEGORIES: GalleryCategory[] = [
  "All",
  "Conceptual Builds",
  "Wheels & Brakes",
  "Atelier Interiors",
  "Powertrain & Workshop",
  "Night & Track",
];

export const GalleryPage: React.FC<GalleryPageProps> = ({
  onSelectVehicle,
}) => {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "All") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const lightboxSlides: LightboxSlide[] = useMemo(
    () =>
      filteredItems.map((item) => ({
        imageUrl: item.imageUrl,
        alt: item.alt,
        title: item.title,
        caption: item.caption,
        code: item.frameCode,
        category: item.category,
        technicalNote: item.technicalNote,
        relatedVehicleId: item.relatedVehicleId,
      })),
    [filteredItems]
  );

  return (
    <div className="min-h-screen bg-[#07080A] pt-20 text-[#F2F4F7]">
      {/* Page Header */}
      <section className="studio-grid-bg border-b border-[#222630] py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl animate-reveal">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-6 bg-[#D92525]" />
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#A3AAB5]">
                Visual Archive // Studio Darkroom
              </span>
            </div>

            <h1 className="mt-5 font-display text-3xl min-[400px]:text-4xl font-bold uppercase leading-[0.98] tracking-[-0.03em] text-[#F2F4F7] sm:text-6xl">
              Cinematic Visual Archive.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A3AAB5] sm:text-lg">
              Low-key studio lighting, machined hardware close-ups, bespoke
              saddlery details, and nocturnal validation runs. Select any frame
              to open high-resolution lightbox inspection.
            </p>
          </div>

          {/* Category Filter Rail */}
          <div
            role="tablist"
            aria-label="Filter gallery by automotive discipline"
            className="mt-10 flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              const count =
                category === "All"
                  ? GALLERY_ITEMS.length
                  : GALLERY_ITEMS.filter((g) => g.category === category).length;

              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => {
                    setLightboxIdx(null);
                    setSelectedCategory(category);
                  }}
                  className={`inline-flex items-center gap-2 border px-4 py-2.5 font-mono text-xs uppercase tracking-[0.15em] transition-colors ${
                    active
                      ? "border-[#D92525] bg-[#181B22] text-[#F2F4F7]"
                      : "border-[#222630] bg-[#101216] text-[#A3AAB5] hover:border-[#3A404F] hover:text-[#F2F4F7]"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-[10px] ${
                      active ? "text-[#D92525]" : "text-[#646B78]"
                    }`}
                  >
                    ({String(count).padStart(2, "0")})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
            {filteredItems.map((item, idx) => {
              const isWide =
                selectedCategory === "All" && item.featuredSpan === "wide";
              const colSpan = isWide ? "lg:col-span-8" : "lg:col-span-4";

              return (
                <Reveal
                  key={item.id}
                  delayMs={(idx % 6) * 45}
                  className={colSpan}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    aria-label={`Open ${item.title} in lightbox`}
                    className="group relative flex h-full w-full flex-col justify-between overflow-hidden border border-[#222630] bg-[#101216] text-left transition-colors hover:border-[#3A404F]"
                  >
                    <div
                      className={`relative w-full overflow-hidden bg-[#07080A] ${
                        isWide ? "aspect-[16/9]" : "aspect-[4/3]"
                      }`}
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.alt}
                        loading="lazy"
                        className="image-zoom-smooth h-full w-full object-cover group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#07080A]/80 via-transparent to-transparent opacity-70 transition-opacity group-hover:opacity-95" />

                      <span className="absolute left-3.5 top-3.5 border border-white/15 bg-[#07080A]/80 px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] text-[#F2F4F7]">
                        {item.frameCode}
                      </span>

                      <span className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center border border-white/20 bg-[#07080A]/80 text-[#F2F4F7] opacity-0 transition-opacity group-hover:opacity-100">
                        <Maximize2 className="h-3.5 w-3.5 text-[#D92525]" />
                      </span>
                    </div>

                    <div className="flex w-full flex-1 flex-col justify-between border-t border-[#222630] p-5">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D92525]">
                          {item.category}
                        </span>
                        <h2 className="mt-1 font-display text-base font-semibold uppercase tracking-tight text-[#F2F4F7]">
                          {item.title}
                        </h2>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#A3AAB5]">
                          {item.caption}
                        </p>
                      </div>

                      <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-[#646B78]">
                        {item.technicalNote}
                      </p>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <LightboxModal
        slides={lightboxSlides}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={(next) => setLightboxIdx(next)}
        onInspectVehicle={(vehicleId) => onSelectVehicle(vehicleId)}
      />
    </div>
  );
};
