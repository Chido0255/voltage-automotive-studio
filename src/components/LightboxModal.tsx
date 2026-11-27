import React, { useEffect } from "react";
import { ChevronLeft, ChevronRight, X, ArrowUpRight } from "lucide-react";

export interface LightboxSlide {
  imageUrl: string;
  alt: string;
  title: string;
  caption?: string;
  code?: string;
  category?: string;
  technicalNote?: string;
  relatedVehicleId?: string;
}

interface LightboxModalProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (newIndex: number) => void;
  onInspectVehicle?: (vehicleId: string) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  slides,
  activeIndex,
  onClose,
  onChangeIndex,
  onInspectVehicle,
}) => {
  const isOpen = activeIndex !== null && slides[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        onChangeIndex((activeIndex + 1) % slides.length);
      } else if (e.key === "ArrowLeft") {
        onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, slides.length, onClose, onChangeIndex]);

  if (!isOpen || activeIndex === null) return null;

  const current = slides[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Image inspection: ${current.title}`}
      className="fixed inset-0 z-50 flex flex-col bg-[#07080A]/96 backdrop-blur-md animate-fade"
      onClick={onClose}
    >
      {/* Top Technical Bar */}
      <div
        className="flex items-center justify-between border-b border-[#222630] px-4 py-4 sm:px-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs tracking-[0.2em] text-[#D92525]">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(slides.length).padStart(2, "0")}
          </span>
          {current.code && (
            <span className="hidden font-mono text-xs tracking-[0.16em] text-[#646B78] sm:inline">
              // {current.code}
            </span>
          )}
          {current.category && (
            <span className="border border-[#222630] bg-[#101216] px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A3AAB5]">
              {current.category}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="inline-flex items-center gap-2 border border-[#222630] bg-[#101216] px-3.5 py-2 font-mono text-xs uppercase tracking-[0.16em] text-[#F2F4F7] transition-colors hover:border-[#A3AAB5] hover:bg-[#181B22]"
        >
          <span>Close</span>
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Main Frame Area */}
      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-6 sm:px-16"
        onClick={onClose}
      >
        {slides.length > 1 && (
          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
            }}
            className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center border border-[#222630] bg-[#101216]/90 text-[#F2F4F7] transition-colors hover:border-[#D92525] hover:bg-[#181B22] sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <figure
          className="flex max-h-full max-w-6xl flex-col items-center"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            key={current.imageUrl}
            src={current.imageUrl}
            alt={current.alt}
            className="max-h-[68vh] w-auto border border-[#222630] object-contain shadow-2xl animate-fade"
          />
        </figure>

        {slides.length > 1 && (
          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((activeIndex + 1) % slides.length);
            }}
            className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center border border-[#222630] bg-[#101216]/90 text-[#F2F4F7] transition-colors hover:border-[#D92525] hover:bg-[#181B22] sm:right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Bottom Metadata Bar */}
      <div
        className="border-t border-[#222630] bg-[#0B0D11] px-4 py-4 sm:px-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-base font-semibold tracking-tight text-[#F2F4F7] sm:text-lg">
              {current.title}
            </h3>
            {current.caption && (
              <p className="mt-0.5 text-sm text-[#A3AAB5]">{current.caption}</p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {current.technicalNote && (
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#646B78]">
                {current.technicalNote}
              </span>
            )}
            {current.relatedVehicleId && onInspectVehicle && (
              <button
                type="button"
                onClick={() => {
                  const target = current.relatedVehicleId!;
                  onClose();
                  onInspectVehicle(target);
                }}
                className="inline-flex items-center gap-1.5 border border-[#222630] bg-[#181B22] px-3.5 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[#F2F4F7] transition-colors hover:border-[#D92525]"
              >
                <span>Inspect Concept Dossier</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#D92525]" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
