import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Info,
  Maximize2,
} from "lucide-react";
import { CONCEPTUAL_VEHICLES, ConceptualVehicle } from "../data/voltageData";
import { Reveal } from "../components/Reveal";
import { LightboxModal, LightboxSlide } from "../components/LightboxModal";

interface VehiclesPageProps {
  selectedVehicleId?: string | null;
  onSelectVehicleId: (id: string) => void;
  onStartEnquiry: (prefill: {
    serviceId?: string;
    vehicleName?: string;
    packageNotes?: string;
  }) => void;
}

export const VehiclesPage: React.FC<VehiclesPageProps> = ({
  selectedVehicleId,
  onSelectVehicleId,
  onStartEnquiry,
}) => {
  const activeVehicle: ConceptualVehicle =
    CONCEPTUAL_VEHICLES.find((v) => v.id === selectedVehicleId) ||
    CONCEPTUAL_VEHICLES[0];

  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const dossierRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setActiveGalleryIdx(0);
  }, [activeVehicle.id]);

  const handleChooseVehicle = (id: string, scrollToDossier = true) => {
    onSelectVehicleId(id);
    if (scrollToDossier && dossierRef.current) {
      const y =
        dossierRef.current.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };

  const lightboxSlides: LightboxSlide[] = activeVehicle.gallery.map(
    (frame, i) => ({
      imageUrl: frame.url,
      alt: frame.alt,
      title: `${activeVehicle.code} — ${activeVehicle.name}`,
      caption: frame.caption,
      code: `FRAME 0${i + 1}`,
      category: activeVehicle.category,
      technicalNote: `${activeVehicle.modelPlatform} // Illustrative Concept`,
    })
  );

  return (
    <div className="min-h-screen bg-[#07080A] pt-20 text-[#F2F4F7]">
      {/* Page Header */}
      <section className="studio-grid-bg border-b border-[#222630] py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end animate-reveal">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-6 bg-[#D92525]" />
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#A3AAB5]">
                  Conceptual Showcase // VLT-01 — VLT-05
                </span>
              </div>
              <h1 className="mt-5 font-display text-3xl min-[400px]:text-4xl font-bold uppercase leading-[0.98] tracking-[-0.03em] text-[#F2F4F7] sm:text-6xl">
                Conceptual Vehicle Commissions.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A3AAB5] sm:text-lg">
                Explore five fictional design and engineering studies
                demonstrating VOLTAGE&apos;s cohesive approach to aerodynamics,
                forged kinematics, powertrain calibration, and bespoke cabins.
              </p>
            </div>

            <div className="inline-flex items-start gap-2.5 border border-[#222630] bg-[#101216] px-4 py-3 text-xs text-[#A3AAB5] lg:max-w-sm">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D92525]" />
              <span>
                All builds and technical specifications are fictional conceptual
                demonstrations—not completed customer commissions.
              </span>
            </div>
          </div>

          {/* Rapid Chassis Selector Bar */}
          <div
            role="tablist"
            aria-label="Conceptual vehicle builds"
            className="mt-12 grid grid-cols-2 gap-2.5 sm:grid-cols-5"
          >
            {CONCEPTUAL_VEHICLES.map((vehicle, vIdx) => {
              const isCurrent = vehicle.id === activeVehicle.id;
              return (
                <button
                  key={vehicle.id}
                  role="tab"
                  aria-selected={isCurrent}
                  type="button"
                  onClick={() => handleChooseVehicle(vehicle.id, false)}
                  className={`group flex flex-col justify-between border p-4 text-left transition-all ${
                    vIdx === CONCEPTUAL_VEHICLES.length - 1
                      ? "col-span-2 sm:col-span-1"
                      : ""
                  } ${
                    isCurrent
                      ? "border-[#D92525] bg-[#141720]"
                      : "border-[#222630] bg-[#101216] hover:border-[#3A404F]"
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] tracking-[0.2em] ${
                      isCurrent ? "text-[#D92525]" : "text-[#646B78]"
                    }`}
                  >
                    {vehicle.code}
                  </span>
                  <span className="mt-2 font-display text-sm font-semibold uppercase tracking-tight text-[#F2F4F7]">
                    {vehicle.name}
                  </span>
                  <span className="mt-1 line-clamp-1 text-[11px] text-[#646B78]">
                    {vehicle.category}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ACTIVE VEHICLE FULL DOSSIER */}
      <section
        ref={dossierRef}
        aria-label={`${activeVehicle.code} ${activeVehicle.name} specification dossier`}
        className="border-b border-[#222630] bg-[#0B0D11] py-16 lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          {/* Dossier Top Title Bar */}
          <div className="flex flex-col justify-between gap-6 border-b border-[#222630] pb-8 lg:flex-row lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="bg-[#D92525] px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white">
                  {activeVehicle.code}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#A3AAB5]">
                  {activeVehicle.modelPlatform}
                </span>
                <span className="border border-[#222630] bg-[#101216] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#646B78]">
                  {activeVehicle.category}
                </span>
              </div>

              <h2 className="mt-4 font-display text-3xl font-bold uppercase tracking-[-0.02em] text-[#F2F4F7] sm:text-5xl">
                {activeVehicle.name}
              </h2>
              <p className="mt-2 text-base text-[#A3AAB5] sm:text-lg">
                {activeVehicle.conceptHeadline}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                onStartEnquiry({
                  serviceId: "custom-builds",
                  vehicleName: `${activeVehicle.code} — ${activeVehicle.name} (${activeVehicle.modelPlatform})`,
                  packageNotes: `Reference Conceptual Build: ${activeVehicle.code} ${activeVehicle.name}\nDesired Customization Direction: `,
                })
              }
              className="inline-flex items-center justify-center gap-2.5 self-start bg-[#D92525] px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#B81D1D] lg:self-auto"
            >
              <span>Commission Similar Concept</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Large Interactive Imagery + Gallery */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Primary Frame */}
            <div className="lg:col-span-9">
              <div className="group relative aspect-[16/10] w-full overflow-hidden border border-[#222630] bg-[#07080A]">
                <img
                  key={activeVehicle.gallery[activeGalleryIdx]?.url}
                  src={
                    activeVehicle.gallery[activeGalleryIdx]?.url ||
                    activeVehicle.heroImage
                  }
                  alt={
                    activeVehicle.gallery[activeGalleryIdx]?.alt ||
                    activeVehicle.heroAlt
                  }
                  className="h-full w-full object-cover animate-fade"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07080A]/90 via-[#07080A]/35 to-transparent p-5 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <p className="text-xs text-[#F2F4F7] sm:text-sm">
                      {activeVehicle.gallery[activeGalleryIdx]?.caption}
                    </p>
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(activeGalleryIdx)}
                      className="inline-flex items-center gap-2 border border-white/20 bg-[#07080A]/80 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.15em] text-[#F2F4F7] transition-colors hover:border-[#D92525]"
                    >
                      <Maximize2 className="h-3.5 w-3.5 text-[#D92525]" />
                      <span>Expand Frame</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Vertical Gallery Strip */}
            <div className="grid grid-cols-4 gap-3 lg:col-span-3 lg:grid-cols-1">
              {activeVehicle.gallery.map((frame, i) => {
                const selected = i === activeGalleryIdx;
                return (
                  <button
                    key={frame.url}
                    type="button"
                    onClick={() => setActiveGalleryIdx(i)}
                    aria-label={`Select gallery frame ${i + 1}: ${frame.caption}`}
                    className={`group relative aspect-[16/10] overflow-hidden border text-left transition-all ${
                      selected
                        ? "border-[#D92525] ring-1 ring-[#D92525]/50"
                        : "border-[#222630] opacity-65 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={frame.url}
                      alt={frame.alt}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-2 top-2 bg-[#07080A]/85 px-1.5 py-0.5 font-mono text-[10px] text-[#F2F4F7]">
                      0{i + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dossier Details Grid: Concept Narrative + Visual Highlights + Illustrative Technical Details */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Customization Concept & Discipline Breakdown */}
            <div className="space-y-8 lg:col-span-7">
              <div className="border border-[#222630] bg-[#101216] p-7 sm:p-9">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#D92525]">
                  Customization Concept
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold uppercase tracking-tight text-[#F2F4F7]">
                  Architectural Design Narrative
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#A3AAB5] sm:text-base">
                  {activeVehicle.architecturalNarrative}
                </p>

                {/* Visual Highlights */}
                <div className="mt-8 border-t border-[#222630] pt-6">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#F2F4F7]">
                    Visual &amp; Material Highlights
                  </span>
                  <ul className="mt-4 space-y-3">
                    {activeVehicle.visualHighlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-[#A3AAB5]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#D92525]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Discipline Breakdown */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {activeVehicle.modificationsByDiscipline.map((mod) => (
                  <div
                    key={mod.discipline}
                    className="border border-[#222630] bg-[#101216] p-5"
                  >
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D92525]">
                      {mod.discipline}
                    </span>
                    <p className="mt-2 text-xs leading-relaxed text-[#A3AAB5]">
                      {mod.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Illustrative Technical Specifications Sheet */}
            <div className="lg:col-span-5">
              <div className="border border-[#222630] bg-[#101216] p-7 sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#222630] pb-4">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F2F4F7]">
                      Technical Specification
                    </span>
                    <p className="mt-1 font-mono text-[11px] text-[#646B78]">
                      CHASSIS REF // {activeVehicle.code}-CONCEPT
                    </p>
                  </div>

                  <span className="border border-[#D92525]/50 bg-[#D92525]/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F2F4F7]">
                    Illustrative Data
                  </span>
                </div>

                <dl className="mt-2 divide-y divide-[#222630]">
                  {activeVehicle.technicalSpecs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between py-4"
                    >
                      <dt className="text-xs uppercase tracking-wider text-[#A3AAB5]">
                        {spec.label}
                      </dt>
                      <dd className="text-right">
                        <span className="block font-mono text-sm font-medium text-[#F2F4F7]">
                          {spec.value}
                        </span>
                        {spec.note && (
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#646B78]">
                            {spec.note}
                          </span>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-6 border-t border-[#222630] pt-4 text-[11px] leading-relaxed text-[#646B78]">
                  Note: Output, mass, and dynamic figures represent conceptual
                  engineering targets prepared for portfolio demonstration.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPLETE CONCEPTUAL ROSTER OVERVIEW */}
      <section className="bg-[#07080A] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-6 bg-[#D92525]" />
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#A3AAB5]">
                Complete Showcase Roster
              </span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold uppercase tracking-[-0.02em] text-[#F2F4F7] sm:text-4xl">
              All Conceptual Studies (05)
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {CONCEPTUAL_VEHICLES.map((vehicle, idx) => {
              const isSelected = vehicle.id === activeVehicle.id;
              return (
                <Reveal
                  key={vehicle.id}
                  delayMs={idx * 50}
                  as="article"
                  className={`group flex flex-col justify-between border bg-[#101216] transition-colors ${
                    isSelected
                      ? "border-[#D92525]"
                      : "border-[#222630] hover:border-[#3A404F]"
                  } ${idx === 0 ? "md:col-span-2" : ""}`}
                >
                  <div
                    className={`grid grid-cols-1 ${
                      idx === 0 ? "lg:grid-cols-12" : ""
                    }`}
                  >
                    <div
                      className={`relative aspect-[16/10] overflow-hidden border-b border-[#222630] ${
                        idx === 0
                          ? "lg:col-span-7 lg:border-b-0 lg:border-r"
                          : ""
                      }`}
                    >
                      <img
                        src={vehicle.heroImage}
                        alt={vehicle.heroAlt}
                        loading="lazy"
                        className="image-zoom-smooth h-full w-full object-cover group-hover:scale-105"
                      />
                      <span className="absolute left-4 top-4 bg-[#07080A]/85 px-3 py-1 font-mono text-xs tracking-[0.18em] text-[#F2F4F7]">
                        {vehicle.code}
                      </span>
                    </div>

                    <div
                      className={`flex flex-col justify-between p-6 sm:p-8 ${
                        idx === 0 ? "lg:col-span-5" : ""
                      }`}
                    >
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D92525]">
                          {vehicle.modelPlatform}
                        </span>
                        <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-tight text-[#F2F4F7]">
                          {vehicle.name}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#A3AAB5]">
                          {vehicle.conceptSummary}
                        </p>

                        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#222630] pt-4">
                          {vehicle.technicalSpecs.slice(0, 2).map((s) => (
                            <div key={s.label}>
                              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#646B78]">
                                {s.label}
                              </span>
                              <span className="font-mono text-xs text-[#F2F4F7]">
                                {s.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-7 flex items-center justify-between border-t border-[#222630] pt-4">
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#646B78]">
                          Illustrative Spec
                        </span>
                        <button
                          type="button"
                          onClick={() => handleChooseVehicle(vehicle.id, true)}
                          className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F2F4F7] transition-colors group-hover:text-[#D92525]"
                        >
                          <span>
                            {isSelected ? "Viewing Dossier Above" : "Load Full Dossier"}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#D92525]" />
                        </button>
                      </div>
                    </div>
                  </div>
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
      />
    </div>
  );
};
