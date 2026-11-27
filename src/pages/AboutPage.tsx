import React from "react";
import { ArrowRight, Compass, Cpu, Layers, Shield } from "lucide-react";
import {
  PHILOSOPHY_PILLARS,
  PageRoute,
  STUDIO_PROCESS_STAGES,
} from "../data/voltageData";
import { Reveal } from "../components/Reveal";

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#07080A] pt-20 text-[#F2F4F7]">
      {/* Editorial Hero */}
      <section className="studio-grid-bg border-b border-[#222630] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end animate-reveal">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-6 bg-[#D92525]" />
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#A3AAB5]">
                  Studio Identity // Philosophy &amp; Craftsmanship
                </span>
              </div>

              <h1 className="mt-5 font-display text-3xl min-[400px]:text-4xl font-bold uppercase leading-[0.98] tracking-[-0.03em] text-[#F2F4F7] sm:text-6xl">
                Where Mechanical Discipline Meets Bespoke Design.
              </h1>
            </div>

            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-[#A3AAB5] sm:text-base">
                VOLTAGE was conceived around a singular premise: performance
                upgrades and visual customization should elevate an
                automobile&apos;s engineering coherence—never compromise it.
              </p>
            </div>
          </div>

          {/* Wide Studio Environment Frame */}
          <div className="mt-14 overflow-hidden border border-[#222630] bg-[#101216] animate-reveal">
            <div className="relative aspect-[21/9] min-h-[260px] w-full">
              <img
                src="https://images.pexels.com/photos/33814732/pexels-photo-33814732.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                alt="Clean architectural automotive studio and calibration bay"
                className="h-full w-full object-cover brightness-[0.82] contrast-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07080A] via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-4 sm:bottom-8 sm:left-8 sm:right-8">
                <span className="border border-white/15 bg-[#07080A]/85 px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-[#F2F4F7]">
                  Architectural Studio Environment
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#A3AAB5]">
                  Engineering the Extraordinary
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Ethos Split */}
      <section className="border-b border-[#222630] bg-[#0B0D11] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#D92525]">
                01 // The VOLTAGE Ethos
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-[#F2F4F7]">
                Form Follows Mechanical Truth.
              </h2>
            </div>

            <div className="space-y-6 text-base leading-relaxed text-[#A3AAB5] lg:col-span-8">
              <p className="text-lg font-normal text-[#F2F4F7]">
                Modern performance cars leave the factory governed by global
                homologation compromises, mass-production material budgets, and
                conservative visual restraint. Yet aftermarket modification too
                often swings to the opposite extreme—sacrificing drivability and
                structural poise for noise and visual excess.
              </p>
              <p>
                VOLTAGE occupies the disciplined middle ground inspired by
                coachbuilders and motorsport engineering houses. Every
                conceptual specification begins with the vehicle as a complete
                dynamic system: airflow over the splitter must balance airflow
                exiting the diffuser; increased turbocharger mass-flow must be
                supported by charge-air cooling and braking thermal capacity;
                and cabin touchpoints must communicate mechanical precision
                before the engine is even started.
              </p>
            </div>
          </Reveal>

          {/* Three Core Pillars */}
          <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PHILOSOPHY_PILLARS.map((pillar, idx) => (
              <Reveal
                key={pillar.index}
                delayMs={idx * 70}
                className="flex flex-col justify-between border border-[#222630] bg-[#101216] p-7 sm:p-9"
              >
                <div>
                  <span className="font-mono text-xs tracking-[0.2em] text-[#D92525]">
                    {pillar.index} // {pillar.subtitle}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-semibold uppercase tracking-tight text-[#F2F4F7]">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#A3AAB5]">
                    {pillar.description}
                  </p>
                </div>
                <div className="mt-8 h-[1px] w-12 bg-[#2A2F3C]" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Material Craftsmanship Matrix */}
      <section className="border-b border-[#222630] bg-[#07080A] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#D92525]">
              02 // Material Palette
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-[#F2F4F7] sm:text-5xl">
              Craftsmanship Without Imitation
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 border-l border-t border-[#222630] sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Layers,
                code: "MAT // 01",
                title: "Pre-Preg Carbon",
                detail:
                  "Autoclave-cured dry carbon composites engineered for high stiffness-to-weight ratios, consistent 2x2 weave alignment, and UV-stable satin or optical clearcoats.",
              },
              {
                icon: Cpu,
                code: "MAT // 02",
                title: "6061-T6 & Titanium",
                detail:
                  "Aerospace-grade forged aluminium wheel blanks, CNC-milled billet paddle switchgear, and thin-wall Grade 2 titanium acoustic exhaust assemblies.",
              },
              {
                icon: Compass,
                code: "MAT // 03",
                title: "Aniline & Alcantara",
                detail:
                  "Unblemished full-grain hides paired with technical perforated Alcantara, twin-needle contrast stitching, and tailored multi-density seat bolstering.",
              },
              {
                icon: Shield,
                code: "MAT // 04",
                title: "Optical Protection",
                detail:
                  "Multi-stage clearcoat jewelling sealed beneath 8.5-mil self-healing stealth satin or wet-gloss polyurethane film and fluoropolymer ceramic coatings.",
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal
                  key={item.code}
                  delayMs={idx * 60}
                  className="border-b border-r border-[#222630] bg-[#101216] p-7 sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tracking-[0.18em] text-[#646B78]">
                      {item.code}
                    </span>
                    <Icon className="h-4 w-4 text-[#D92525]" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold uppercase tracking-tight text-[#F2F4F7]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A3AAB5]">
                    {item.detail}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4-Stage Studio Methodology */}
      <section className="border-b border-[#222630] bg-[#0B0D11] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#D92525]">
                03 // Commission Workflow
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-[#F2F4F7] sm:text-4xl">
                Four-Phase Studio Methodology
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#A3AAB5] sm:text-base">
                A structured engineering sequence governs every conceptual
                transformation from initial metrology scan to final optical
                inspection.
              </p>

              <div className="mt-8 overflow-hidden border border-[#222630]">
                <img
                  src="https://images.pexels.com/photos/12658302/pexels-photo-12658302.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                  alt="Intricate high-performance mechanical assembly detail"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              {STUDIO_PROCESS_STAGES.map((stage, idx) => (
                <Reveal
                  key={stage.step}
                  delayMs={idx * 70}
                  className="border border-[#222630] bg-[#101216] p-6 sm:p-8"
                >
                  <span className="font-mono text-xs tracking-[0.2em] text-[#D92525]">
                    {stage.step}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold uppercase tracking-tight text-[#F2F4F7]">
                    {stage.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A3AAB5]">
                    {stage.description}
                  </p>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Transparent IAD Portfolio Context & CTA */}
      <section className="bg-[#07080A] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal className="border border-[#222630] bg-[#101216] p-8 sm:p-12 lg:p-16">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#A3AAB5]">
                  Portfolio Context // IAD Tech Limited
                </span>
                <h2 className="mt-3 font-display text-2xl font-bold uppercase tracking-tight text-[#F2F4F7] sm:text-4xl">
                  A Conceptual Digital Flagship for Premium Automotive Brands.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#A3AAB5] sm:text-base">
                  VOLTAGE is a fictional automotive performance and
                  customization studio created by{" "}
                  <strong className="font-medium text-[#F2F4F7]">
                    IAD Tech Limited
                  </strong>{" "}
                  to demonstrate cinematic art direction, editorial brand
                  architecture, and responsive frontend engineering for luxury
                  service businesses. All builds, specifications, and pricing
                  models are conceptual demonstrations; no real customer
                  commissions or third-party OEM certifications are claimed.
                </p>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
                <button
                  type="button"
                  onClick={() => onNavigate("vehicles")}
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#D92525] px-7 py-4 font-mono text-xs font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#B81D1D] lg:w-auto"
                >
                  <span>Inspect Conceptual Builds</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("consultation")}
                  className="inline-flex w-full items-center justify-center gap-2 border border-[#2A2F3C] bg-[#07080A] px-7 py-4 font-mono text-xs uppercase tracking-[0.18em] text-[#F2F4F7] transition-colors hover:border-[#A3AAB5] lg:w-auto"
                >
                  <span>Try Consultation Demo</span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
