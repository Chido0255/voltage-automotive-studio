import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  Clock,
  Info,
  Layers,
  Plus,
} from "lucide-react";
import { SERVICE_CATEGORIES } from "../data/voltageData";
import { Reveal } from "../components/Reveal";

interface ServicesPageProps {
  initialServiceId?: string | null;
  onStartEnquiry: (prefill: {
    serviceId?: string;
    packageNotes?: string;
  }) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  initialServiceId,
  onStartEnquiry,
}) => {
  const [activeFilter, setActiveFilter] = useState<string>(
    initialServiceId || "all"
  );
  const [selectedCodes, setSelectedCodes] = useState<string[]>([]);

  useEffect(() => {
    if (initialServiceId) {
      setActiveFilter(initialServiceId);
    }
  }, [initialServiceId]);

  const togglePackage = (code: string) => {
    setSelectedCodes((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const visibleServices =
    activeFilter === "all"
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((s) => s.id === activeFilter);

  const selectedPackageDetails = SERVICE_CATEGORIES.flatMap((cat) =>
    cat.tiers
      .filter((t) => selectedCodes.includes(t.code))
      .map((t) => ({
        ...t,
        categoryId: cat.id,
        categoryTitle: cat.title,
      }))
  );

  const handleLaunchEnquiryWithSelected = () => {
    if (selectedPackageDetails.length === 0) {
      onStartEnquiry({});
      return;
    }
    const primaryServiceId = selectedPackageDetails[0].categoryId;
    const summaryLines = selectedPackageDetails
      .map(
        (pkg) =>
          `• [${pkg.code}] ${pkg.categoryTitle} — ${pkg.name} (Illustrative: ${pkg.illustrativePrice})`
      )
      .join("\n");

    onStartEnquiry({
      serviceId: primaryServiceId,
      packageNotes: `Selected Conceptual Packages:\n${summaryLines}\n\nAdditional Vehicle & Project Notes: `,
    });
  };

  return (
    <div className="min-h-screen bg-[#07080A] pt-20 text-[#F2F4F7]">
      {/* Page Header */}
      <section className="studio-grid-bg relative border-b border-[#222630] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-4xl animate-reveal">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-6 bg-[#D92525]" />
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#A3AAB5]">
                Studio Capabilities // 01 — 06
              </span>
            </div>

            <h1 className="mt-5 font-display text-3xl min-[400px]:text-4xl font-bold uppercase leading-[0.98] tracking-[-0.03em] text-[#F2F4F7] sm:text-6xl">
              Performance &amp; Customization Disciplines.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A3AAB5] sm:text-lg">
              Every VOLTAGE programme is engineered as a modular architectural
              system—allowing individual performance upgrades, surface
              encapsulation, or comprehensive bare-chassis commissions.
            </p>

            {/* Illustrative Pricing Notice */}
            <div className="mt-8 inline-flex items-start gap-3 border border-[#222630] bg-[#101216] px-4 py-3 text-xs text-[#A3AAB5]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D92525]" />
              <span>
                <strong className="font-mono uppercase tracking-wider text-[#F2F4F7]">
                  Illustrative Guide Pricing:
                </strong>{" "}
                All service descriptions, lead times, and investment figures are
                fictional conceptual demonstrations. Select any tier below to
                build a custom consultation brief.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Category Filter Bar */}
      <div className="sticky top-20 z-20 border-b border-[#222630] bg-[#07080A]/95 backdrop-blur-md">
        <div className="no-scrollbar mx-auto flex max-w-[1440px] items-center gap-2 overflow-x-auto px-5 py-3.5 sm:px-8 lg:px-12">
          <button
            type="button"
            onClick={() => setActiveFilter("all")}
            className={`shrink-0 border px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] transition-colors ${
              activeFilter === "all"
                ? "border-[#D92525] bg-[#181B22] text-[#F2F4F7]"
                : "border-[#222630] bg-[#101216] text-[#A3AAB5] hover:text-[#F2F4F7]"
            }`}
          >
            All Disciplines (06)
          </button>

          {SERVICE_CATEGORIES.map((cat) => {
            const active = activeFilter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveFilter(cat.id)}
                className={`shrink-0 border px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] transition-colors ${
                  active
                    ? "border-[#D92525] bg-[#181B22] text-[#F2F4F7]"
                    : "border-[#222630] bg-[#101216] text-[#A3AAB5] hover:text-[#F2F4F7]"
                }`}
              >
                <span className="mr-1.5 text-[#646B78]">{cat.index}</span>
                {cat.shortTitle}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Service Disciplines Ledger */}
      <div className="mx-auto max-w-[1440px] divide-y divide-[#222630] px-5 sm:px-8 lg:px-12">
        {visibleServices.map((category) => (
          <Reveal
            key={category.id}
            as="section"
            className="py-16 lg:py-24"
          >
            {/* Category Header + Hero Visual */}
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs tracking-[0.2em] text-[#D92525]">
                    DISCIPLINE // {category.index}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#646B78]">
                    {category.engineeringFocus}
                  </span>
                </div>

                <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-[-0.02em] text-[#F2F4F7] sm:text-4xl">
                  {category.title}
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-[#A3AAB5] sm:text-base">
                  {category.description}
                </p>

                {/* Core Capabilities */}
                <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {category.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2.5 border border-[#222630] bg-[#101216] p-3 text-xs leading-relaxed text-[#A3AAB5]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#D92525]" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] overflow-hidden border border-[#222630] bg-[#101216]">
                  <img
                    src={category.heroImage}
                    alt={category.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07080A]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="border border-white/15 bg-[#07080A]/85 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F2F4F7]">
                      Illustrative Guide From {category.illustrativeStartingFrom}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onStartEnquiry({ serviceId: category.id })
                      }
                      className="border border-[#D92525] bg-[#D92525] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#B81D1D]"
                    >
                      Direct Category Enquiry
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Selectable Conceptual Tiers */}
            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {category.tiers.map((tier) => {
                const isSelected = selectedCodes.includes(tier.code);
                return (
                  <div
                    key={tier.code}
                    className={`flex flex-col justify-between border p-6 transition-all sm:p-8 ${
                      isSelected
                        ? "border-[#D92525] bg-[#141720]"
                        : "border-[#222630] bg-[#101216] hover:border-[#373D4D]"
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#D92525]">
                          SPEC // {tier.code}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#646B78]">
                          <Clock className="h-3.5 w-3.5" />
                          {tier.estimatedDuration}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-semibold uppercase tracking-tight text-[#F2F4F7]">
                        {tier.name}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#A3AAB5]">
                        {tier.summary}
                      </p>

                      <div className="mt-5 border-t border-[#222630] pt-4">
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#646B78]">
                          Conceptual Deliverables
                        </p>
                        <ul className="mt-3 space-y-2">
                          {tier.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs text-[#A3AAB5]"
                            >
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A3AAB5]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-7 flex flex-col justify-between gap-4 border-t border-[#222630] pt-5 sm:flex-row sm:items-center">
                      <div>
                        <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#646B78]">
                          Illustrative Guide
                        </span>
                        <span className="font-mono text-sm font-medium text-[#F2F4F7]">
                          {tier.illustrativePrice}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => togglePackage(tier.code)}
                        aria-pressed={isSelected}
                        className={`inline-flex items-center justify-center gap-2 border px-4 py-2.5 font-mono text-xs uppercase tracking-[0.16em] transition-colors ${
                          isSelected
                            ? "border-[#D92525] bg-[#D92525] text-white"
                            : "border-[#2A2F3C] bg-[#07080A] text-[#F2F4F7] hover:border-[#F2F4F7]"
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Added to Brief</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5 text-[#D92525]" />
                            <span>Select Package</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        ))}
      </div>

      {/* Sticky Selected Specification Tray */}
      {selectedPackageDetails.length > 0 && (
        <div className="sticky bottom-0 z-30 border-t border-[#D92525]/60 bg-[#0B0D11]/96 px-5 py-4 shadow-2xl backdrop-blur-md sm:px-8 animate-reveal">
          <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#D92525] bg-[#D92525]/15 text-[#F2F4F7]">
                <Layers className="h-4 w-4 text-[#D92525]" />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#F2F4F7]">
                  {selectedPackageDetails.length} Conceptual Package
                  {selectedPackageDetails.length > 1 ? "s" : ""} Selected
                </p>
                <p className="text-xs text-[#A3AAB5]">
                  {selectedPackageDetails.map((p) => p.code).join(" + ")} — Ready
                  to pre-fill consultation brief
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSelectedCodes([])}
                className="border border-[#222630] bg-[#101216] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.15em] text-[#A3AAB5] hover:text-[#F2F4F7]"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={handleLaunchEnquiryWithSelected}
                className="inline-flex items-center gap-2 bg-[#D92525] px-6 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#B81D1D]"
              >
                <span>Proceed to Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
