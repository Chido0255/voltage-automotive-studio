import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Maximize2,
  Sliders,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  CONCEPTUAL_VEHICLES,
  GALLERY_ITEMS,
  PHILOSOPHY_PILLARS,
  PageRoute,
  SERVICE_CATEGORIES,
  TRANSFORMATION_STUDIES,
} from "../data/voltageData";
import { Reveal } from "../components/Reveal";
import { LightboxModal, LightboxSlide } from "../components/LightboxModal";

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectService: (serviceId: string) => void;
  onSelectVehicle: (vehicleId: string) => void;
  onStartEnquiry: (prefill: { serviceId?: string; vehicleName?: string }) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectService,
  onSelectVehicle,
  onStartEnquiry,
}) => {
  const featuredVehicle = CONCEPTUAL_VEHICLES[0];
  const [featuredFrameIdx, setFeaturedFrameIdx] = useState(0);

  const [activeStudyIdx, setActiveStudyIdx] = useState(0);
  const [specMode, setSpecMode] = useState<"voltage" | "baseline">("voltage");

  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const previewGallery = GALLERY_ITEMS.slice(0, 5);
  const lightboxSlides: LightboxSlide[] = previewGallery.map((item) => ({
    imageUrl: item.imageUrl,
    alt: item.alt,
    title: item.title,
    caption: item.caption,
    code: item.frameCode,
    category: item.category,
    technicalNote: item.technicalNote,
    relatedVehicleId: item.relatedVehicleId,
  }));

  const currentStudy = TRANSFORMATION_STUDIES[activeStudyIdx];

  return (
    <div className="bg-[#07080A] text-[#F2F4F7]">
      {/* 1. CINEMATIC HERO */}
      <section
        aria-label="VOLTAGE Automotive Performance Studio Hero"
        className="relative flex min-h-[94vh] flex-col justify-between overflow-hidden border-b border-[#222630] pt-20"
      >
        {/* Full-bleed Studio Backdrop */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.pexels.com/photos/20354945/pexels-photo-20354945.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
            alt="Matte black bespoke aerodynamic performance coupe in dark studio lighting"
            className="h-full w-full object-cover object-center scale-[1.02] brightness-[0.68] contrast-[1.08]"
          />
          {/* Directional Vignettes for Editorial Legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#07080A] via-[#07080A]/78 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07080A] via-transparent to-[#07080A]/65" />
          <div className="studio-grain absolute inset-0 opacity-40 pointer-events-none" />
        </div>

        {/* Hero Main Content */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="max-w-3xl animate-reveal">
            <div className="inline-flex items-center gap-3 border border-white/15 bg-[#07080A]/70 px-3.5 py-1.5 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 bg-[#D92525]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#A3AAB5]">
                Automotive Performance &amp; Customization Studio
              </span>
            </div>

            <h1 className="mt-7 font-display text-[2.05rem] min-[400px]:text-4xl font-bold uppercase leading-[0.96] tracking-[-0.03em] text-[#F2F4F7] sm:text-6xl lg:text-[5.25rem]">
              Engineering the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F2F4F7] via-[#D8DDE6] to-[#8C95A4]">
                Extraordinary.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-[#A3AAB5] sm:text-lg">
              VOLTAGE unites calibrated powertrain thermodynamics, autoclave
              carbon aerodynamics, forged chassis hardware, and bespoke atelier
              craftsmanship into cohesive automotive commissions.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => onNavigate("consultation")}
                className="inline-flex items-center justify-center gap-3 bg-[#D92525] px-7 py-4 font-mono text-xs font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#B81D1D]"
              >
                <span>Commission Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate("vehicles")}
                className="inline-flex items-center justify-center gap-3 border border-white/20 bg-[#07080A]/65 px-7 py-4 font-mono text-xs uppercase tracking-[0.18em] text-[#F2F4F7] backdrop-blur-sm transition-colors hover:border-[#F2F4F7] hover:bg-[#101216]"
              >
                <span>Explore Conceptual Builds</span>
                <ArrowUpRight className="h-4 w-4 text-[#A3AAB5]" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Discipline Bar */}
        <div className="relative z-10 border-t border-white/10 bg-[#07080A]/85 backdrop-blur-md">
          <div className="mx-auto grid max-w-[1440px] grid-cols-2 divide-x divide-y divide-[#222630] sm:grid-cols-4 sm:divide-y-0">
            {[
              {
                idx: "01",
                title: "Powertrain Calibration",
                meta: "Linear Torque & Titanium Acoustics",
                serviceId: "performance-upgrades",
              },
              {
                idx: "02",
                title: "Dry-Prepreg Aero",
                meta: "Autoclave Carbon Surfacing",
                serviceId: "exterior-customization",
              },
              {
                idx: "03",
                title: "Forged Kinematics",
                meta: "6061-T6 Wheels & Ceramic Brakes",
                serviceId: "wheel-and-suspension",
              },
              {
                idx: "04",
                title: "Atelier Saddlery",
                meta: "Aniline Hides & Billet Controls",
                serviceId: "interior-customization",
              },
            ].map((item) => (
              <button
                key={item.idx}
                type="button"
                onClick={() => onSelectService(item.serviceId)}
                className="group flex flex-col justify-between p-5 text-left transition-colors hover:bg-[#101216] sm:px-7 sm:py-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#D92525]">
                    {item.idx}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#646B78] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F2F4F7]" />
                </div>
                <div className="mt-3">
                  <p className="font-display text-sm font-semibold uppercase tracking-wide text-[#F2F4F7]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#646B78]">{item.meta}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. POWERFUL BRAND STATEMENT */}
      <section className="studio-grid-bg border-b border-[#222630] py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-6 bg-[#D92525]" />
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#A3AAB5]">
                  01 // Studio Manifesto
                </span>
              </div>
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-[#646B78]">
                Precision Over Spectacle
              </p>
            </div>

            <div className="lg:col-span-8">
              <h2 className="font-display text-2xl font-semibold leading-[1.2] tracking-[-0.02em] text-[#F2F4F7] sm:text-4xl lg:text-[2.65rem]">
                True automotive customization does not disguise a machine—it
                distils its mechanical intent. Every millimetre of carbon,
                forged alloy, and stitched hide must earn its mass.
              </h2>

              <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#222630] pt-10 sm:grid-cols-3">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D92525]">
                    Sub-Millimetre Fitment
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A3AAB5]">
                    White-light 3D optical metrology ensures composite aero and
                    forged hardware align to OEM datum tolerances.
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#F2F4F7]">
                    Integrated Engineering
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A3AAB5]">
                    Powertrain output is always balanced against thermal
                    capacity, damper kinematics, and braking endurance.
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#F2F4F7]">
                    Bespoke Craftsmanship
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A3AAB5]">
                    Executed inside clean-room assembly bays using authentic
                    autoclave composites, billet metals, and full-grain hides.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. FEATURED CONCEPTUAL VEHICLE */}
      <section className="border-b border-[#222630] bg-[#0B0D11] py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-6 bg-[#D92525]" />
                  <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#A3AAB5]">
                    02 // Flagship Conceptual Build
                  </span>
                </div>
                <h2 className="mt-4 font-display text-3xl font-bold uppercase tracking-[-0.02em] text-[#F2F4F7] sm:text-5xl">
                  {featuredVehicle.code} — {featuredVehicle.name}
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <span className="border border-[#222630] bg-[#101216] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#A3AAB5]">
                  Illustrative Studio Specification
                </span>
              </div>
            </div>
          </Reveal>

          {/* Interactive Multi-Angle Studio Stage */}
          <Reveal delayMs={80} className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Image Stage (8 cols) */}
            <div className="lg:col-span-8">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#222630] bg-[#07080A]">
                <img
                  key={featuredVehicle.gallery[featuredFrameIdx].url}
                  src={featuredVehicle.gallery[featuredFrameIdx].url}
                  alt={featuredVehicle.gallery[featuredFrameIdx].alt}
                  className="h-full w-full object-cover animate-fade"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07080A]/90 via-[#07080A]/40 to-transparent p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs text-[#F2F4F7] sm:text-sm">
                      {featuredVehicle.gallery[featuredFrameIdx].caption}
                    </p>
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A3AAB5]">
                      ANGLE 0{featuredFrameIdx + 1} / 0{featuredVehicle.gallery.length}
                    </span>
                  </div>
                </div>
              </div>

              {/* Thumbnail Angle Selector */}
              <div className="mt-3 grid grid-cols-4 gap-3">
                {featuredVehicle.gallery.map((frame, idx) => {
                  const active = idx === featuredFrameIdx;
                  return (
                    <button
                      key={frame.url}
                      type="button"
                      onClick={() => setFeaturedFrameIdx(idx)}
                      aria-label={`View ${featuredVehicle.name} angle ${idx + 1}`}
                      className={`group relative aspect-[16/10] overflow-hidden border transition-all ${
                        active
                          ? "border-[#D92525] ring-1 ring-[#D92525]/50"
                          : "border-[#222630] opacity-65 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={frame.url}
                        alt={frame.alt}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Technical Dossier Summary (4 cols) */}
            <div className="flex flex-col justify-between border border-[#222630] bg-[#101216] p-6 sm:p-8 lg:col-span-4">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D92525]">
                  {featuredVehicle.modelPlatform}
                </span>
                <p className="mt-3 text-sm leading-relaxed text-[#A3AAB5]">
                  {featuredVehicle.conceptSummary}
                </p>

                {/* Illustrative Telemetry Spec Ledger */}
                <div className="mt-6 border-t border-[#222630] pt-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#646B78]">
                      Technical Data
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#646B78]">
                      [Illustrative]
                    </span>
                  </div>

                  <dl className="mt-4 divide-y divide-[#222630] border-y border-[#222630]">
                    {featuredVehicle.technicalSpecs.slice(0, 5).map((spec) => (
                      <div
                        key={spec.label}
                        className="flex items-center justify-between py-2.5 text-xs"
                      >
                        <dt className="text-[#A3AAB5]">{spec.label}</dt>
                        <dd className="font-mono font-medium text-[#F2F4F7]">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Highlights */}
                <ul className="mt-6 space-y-2">
                  {featuredVehicle.visualHighlights.slice(0, 3).map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#A3AAB5]"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 bg-[#D92525]" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => onSelectVehicle(featuredVehicle.id)}
                  className="inline-flex w-full items-center justify-between border border-[#2A2F3C] bg-[#181B22] px-5 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F2F4F7] transition-colors hover:border-[#F2F4F7]"
                >
                  <span>Full Build Dossier</span>
                  <ArrowUpRight className="h-4 w-4 text-[#D92525]" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onStartEnquiry({
                      serviceId: "custom-builds",
                      vehicleName: `${featuredVehicle.code} ${featuredVehicle.name} Concept`,
                    })
                  }
                  className="inline-flex w-full items-center justify-between bg-[#D92525] px-5 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#B81D1D]"
                >
                  <span>Enquire Similar Specification</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. SERVICES OVERVIEW */}
      <section className="border-b border-[#222630] bg-[#07080A] py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-6 bg-[#D92525]" />
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#A3AAB5]">
                  03 // Studio Capabilities
                </span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-bold uppercase tracking-[-0.02em] text-[#F2F4F7] sm:text-5xl">
                Six Specialist Disciplines
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate("services")}
              className="inline-flex items-center gap-2 self-start border border-[#222630] bg-[#101216] px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#F2F4F7] transition-colors hover:border-[#D92525] sm:self-auto"
            >
              <span>View All Packages &amp; Pricing</span>
              <ArrowUpRight className="h-4 w-4 text-[#D92525]" />
            </button>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 border-l border-t border-[#222630] md:grid-cols-2 lg:grid-cols-3">
            {SERVICE_CATEGORIES.map((service, idx) => (
              <Reveal
                key={service.id}
                delayMs={idx * 50}
                className="group relative flex flex-col justify-between border-b border-r border-[#222630] bg-[#07080A] transition-colors hover:bg-[#101216]"
              >
                <div>
                  <div className="relative aspect-[16/9] overflow-hidden border-b border-[#222630]">
                    <img
                      src={service.heroImage}
                      alt={service.imageAlt}
                      loading="lazy"
                      className="image-zoom-smooth h-full w-full object-cover brightness-90 group-hover:scale-105 group-hover:brightness-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07080A]/80 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 border border-white/15 bg-[#07080A]/80 px-2.5 py-1 font-mono text-[11px] tracking-[0.18em] text-[#F2F4F7]">
                      {service.index}
                    </span>
                  </div>

                  <div className="p-6 sm:p-8">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#646B78]">
                      {service.engineeringFocus}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-semibold uppercase tracking-tight text-[#F2F4F7]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#A3AAB5]">
                      {service.subtitle}.
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#222630] px-6 py-4 sm:px-8">
                  <span className="font-mono text-[11px] text-[#646B78]">
                    Illustrative from{" "}
                    <strong className="font-normal text-[#F2F4F7]">
                      {service.illustrativeStartingFrom}
                    </strong>
                  </span>

                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F2F4F7] transition-colors group-hover:text-[#D92525]"
                  >
                    <span>Explore</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PERFORMANCE PHILOSOPHY */}
      <section className="border-b border-[#222630] bg-[#101216] py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-6 bg-[#D92525]" />
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#A3AAB5]">
                  04 // Engineering Philosophy
                </span>
              </div>

              <h2 className="mt-4 font-display text-3xl font-bold uppercase leading-[1.05] tracking-[-0.02em] text-[#F2F4F7] sm:text-5xl">
                Crafted Like Aerospace. <br />
                Finished Like Horology.
              </h2>

              <p className="mt-6 text-sm leading-relaxed text-[#A3AAB5] sm:text-base">
                Our design ethos rejects disposable aftermarket trends. Whether
                calibrating a twin-turbocharged grand tourer or re-trimming a
                lightweight heritage chassis, every modification is engineered
                for coherence, longevity, and driver connection.
              </p>

              <div className="mt-8 overflow-hidden border border-[#222630]">
                <img
                  src="https://images.pexels.com/photos/36281956/pexels-photo-36281956.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                  alt="Technician inspecting performance vehicle inside clean modern studio bay"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onNavigate("about")}
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#F2F4F7] transition-colors hover:text-[#D92525]"
                >
                  <span>Read Studio Philosophy &amp; Process</span>
                  <ArrowRight className="h-4 w-4 text-[#D92525]" />
                </button>
              </div>
            </Reveal>

            <div className="space-y-6 lg:col-span-7 lg:pl-8">
              {PHILOSOPHY_PILLARS.map((pillar, idx) => (
                <Reveal
                  key={pillar.index}
                  delayMs={idx * 80}
                  className="border border-[#222630] bg-[#07080A] p-7 sm:p-9"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tracking-[0.2em] text-[#D92525]">
                      PILLAR // {pillar.index}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#646B78]">
                      {pillar.subtitle}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold uppercase tracking-tight text-[#F2F4F7]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A3AAB5]">
                    {pillar.description}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. SELECTED TRANSFORMATIONS (INTERACTIVE SPEC & CONCEPT INSPECTOR) */}
      <section className="border-b border-[#222630] bg-[#07080A] py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-6 bg-[#D92525]" />
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#A3AAB5]">
                  05 // Selected Transformations
                </span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-bold uppercase tracking-[-0.02em] text-[#F2F4F7] sm:text-5xl">
                Engineering Delta Studies
              </h2>
            </div>

            {/* Study Selector Tabs */}
            <div
              role="tablist"
              aria-label="Select conceptual transformation study"
              className="flex flex-wrap gap-2"
            >
              {TRANSFORMATION_STUDIES.map((study, idx) => {
                const active = idx === activeStudyIdx;
                return (
                  <button
                    key={study.id}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => setActiveStudyIdx(idx)}
                    className={`border px-4 py-2.5 font-mono text-xs uppercase tracking-[0.16em] transition-colors ${
                      active
                        ? "border-[#D92525] bg-[#181B22] text-[#F2F4F7]"
                        : "border-[#222630] bg-[#101216] text-[#A3AAB5] hover:text-[#F2F4F7]"
                    }`}
                  >
                    {study.code}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal delayMs={60} className="mt-12 border border-[#222630] bg-[#101216]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Visual Split */}
              <div className="grid grid-cols-1 border-b border-[#222630] sm:grid-cols-12 lg:col-span-7 lg:border-b-0 lg:border-r">
                <div className="relative aspect-[16/11] overflow-hidden sm:col-span-8 sm:aspect-auto">
                  <img
                    key={currentStudy.primaryImage}
                    src={currentStudy.primaryImage}
                    alt={currentStudy.title}
                    className="h-full w-full object-cover animate-fade"
                  />
                  <div className="absolute left-4 top-4 border border-white/15 bg-[#07080A]/80 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F2F4F7]">
                    {currentStudy.platform}
                  </div>
                </div>
                <div className="relative aspect-[16/10] overflow-hidden border-t border-[#222630] sm:col-span-4 sm:aspect-auto sm:border-l sm:border-t-0">
                  <img
                    key={currentStudy.detailImage}
                    src={currentStudy.detailImage}
                    alt={`${currentStudy.title} component detail`}
                    className="h-full w-full object-cover animate-fade"
                  />
                  <div className="absolute bottom-3 left-3 right-3 bg-[#07080A]/85 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#A3AAB5]">
                    Hardware Focus
                  </div>
                </div>
              </div>

              {/* Specification Delta Panel */}
              <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D92525]">
                      {currentStudy.code} // CONCEPT DELTA
                    </span>

                    {/* Interactive Baseline vs VOLTAGE Toggle */}
                    <div className="inline-flex border border-[#222630] bg-[#07080A] p-0.5">
                      <button
                        type="button"
                        onClick={() => setSpecMode("baseline")}
                        className={`px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] transition-colors ${
                          specMode === "baseline"
                            ? "bg-[#222630] text-[#F2F4F7]"
                            : "text-[#646B78] hover:text-[#A3AAB5]"
                        }`}
                      >
                        Stock Baseline
                      </button>
                      <button
                        type="button"
                        onClick={() => setSpecMode("voltage")}
                        className={`px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] transition-colors ${
                          specMode === "voltage"
                            ? "bg-[#D92525] text-white"
                            : "text-[#646B78] hover:text-[#A3AAB5]"
                        }`}
                      >
                        VOLTAGE Spec
                      </button>
                    </div>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-semibold uppercase tracking-tight text-[#F2F4F7]">
                    {currentStudy.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#A3AAB5]">
                    {specMode === "voltage"
                      ? currentStudy.voltageSummary
                      : currentStudy.baselineSummary}
                  </p>

                  {/* Spec Comparison Rows */}
                  <div className="mt-6 divide-y divide-[#222630] border-y border-[#222630]">
                    {specMode === "voltage"
                      ? currentStudy.conceptSpecs.map((row) => (
                          <div
                            key={row.label}
                            className="flex items-center justify-between py-3 text-xs"
                          >
                            <span className="text-[#A3AAB5]">{row.label}</span>
                            <div className="flex items-center gap-2.5">
                              <span className="font-mono font-medium text-[#F2F4F7]">
                                {row.value}
                              </span>
                              <span className="border border-[#D92525]/40 bg-[#D92525]/10 px-2 py-0.5 font-mono text-[10px] text-[#F2F4F7]">
                                {row.delta}
                              </span>
                            </div>
                          </div>
                        ))
                      : currentStudy.baselineSpecs.map((row) => (
                          <div
                            key={row.label}
                            className="flex items-center justify-between py-3 text-xs"
                          >
                            <span className="text-[#A3AAB5]">{row.label}</span>
                            <span className="font-mono text-[#646B78]">
                              {row.value}
                            </span>
                          </div>
                        ))}
                  </div>
                </div>

                <div className="mt-7 flex items-center justify-between pt-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#646B78]">
                    Illustrative Engineering Study
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectVehicle(currentStudy.linkedVehicleId)}
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F2F4F7] transition-colors hover:text-[#D92525]"
                  >
                    <span>Open Vehicle Showcase</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#D92525]" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. GALLERY PREVIEW */}
      <section className="border-b border-[#222630] bg-[#0B0D11] py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-6 bg-[#D92525]" />
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#A3AAB5]">
                  06 // Visual Archive
                </span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-bold uppercase tracking-[-0.02em] text-[#F2F4F7] sm:text-5xl">
                Studio &amp; Detail Photography
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate("gallery")}
              className="inline-flex items-center gap-2 self-start border border-[#222630] bg-[#101216] px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#F2F4F7] transition-colors hover:border-[#D92525] sm:self-auto"
            >
              <span>Open Full 16-Frame Archive</span>
              <ArrowUpRight className="h-4 w-4 text-[#D92525]" />
            </button>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
            {previewGallery.map((frame, idx) => {
              const spanClass =
                idx === 0
                  ? "lg:col-span-6 lg:row-span-2"
                  : "lg:col-span-3";
              return (
                <Reveal
                  key={frame.id}
                  delayMs={idx * 50}
                  className={spanClass}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    aria-label={`Inspect image: ${frame.title}`}
                    className={`group relative block w-full overflow-hidden border border-[#222630] bg-[#07080A] text-left ${
                      idx === 0 ? "aspect-[16/11] lg:h-full" : "aspect-[4/3]"
                    }`}
                  >
                    <img
                      src={frame.imageUrl}
                      alt={frame.alt}
                      loading="lazy"
                      className="image-zoom-smooth h-full w-full object-cover group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07080A]/90 via-transparent to-transparent opacity-85 transition-opacity group-hover:opacity-100" />

                    <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center border border-white/15 bg-[#07080A]/75 text-[#F2F4F7] opacity-0 transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D92525]">
                        {frame.frameCode} // {frame.category}
                      </span>
                      <p className="mt-1 font-display text-sm font-semibold uppercase tracking-wide text-[#F2F4F7]">
                        {frame.title}
                      </p>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. CONSULTATION CTA */}
      <section className="relative overflow-hidden bg-[#07080A] py-24 lg:py-32">
        <div className="studio-grid-bg absolute inset-0 opacity-60 pointer-events-none" />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal className="border border-[#222630] bg-gradient-to-br from-[#101216] via-[#0B0D11] to-[#07080A] p-8 sm:p-14 lg:p-20">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-6 bg-[#D92525]" />
                  <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#A3AAB5]">
                    07 // Private Studio Briefing
                  </span>
                </div>
                <h2 className="mt-5 font-display text-3xl font-bold uppercase leading-[1.02] tracking-[-0.02em] text-[#F2F4F7] sm:text-5xl">
                  Configure Your Conceptual Specification.
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A3AAB5]">
                  Select a target platform, performance discipline, and
                  investment tier using our interactive demonstration
                  consultation brief.
                </p>

                <div className="mt-8 flex flex-wrap gap-6 text-xs text-[#646B78]">
                  <span className="inline-flex items-center gap-2 font-mono uppercase tracking-[0.14em]">
                    <Sliders className="h-3.5 w-3.5 text-[#D92525]" />
                    Tailored Scope Selection
                  </span>
                  <span className="inline-flex items-center gap-2 font-mono uppercase tracking-[0.14em]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#A3AAB5]" />
                    Zero Personal Data Stored
                  </span>
                  <span className="inline-flex items-center gap-2 font-mono uppercase tracking-[0.14em]">
                    <Sparkles className="h-3.5 w-3.5 text-[#A3AAB5]" />
                    Instant Specification Dossier
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-4 lg:col-span-4 lg:items-end">
                <button
                  type="button"
                  onClick={() => onNavigate("consultation")}
                  className="inline-flex w-full items-center justify-center gap-3 bg-[#D92525] px-8 py-4 font-mono text-xs font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#B81D1D] lg:w-auto"
                >
                  <span>Begin Consultation Brief</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("services")}
                  className="inline-flex w-full items-center justify-center gap-3 border border-[#2A2F3C] bg-[#07080A] px-8 py-4 font-mono text-xs uppercase tracking-[0.18em] text-[#F2F4F7] transition-colors hover:border-[#A3AAB5] lg:w-auto"
                >
                  <span>Review Service Tiers</span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Lightbox Modal for Homepage Gallery Strip */}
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
