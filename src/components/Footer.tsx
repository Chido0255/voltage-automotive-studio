import React from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import {
  CONCEPTUAL_VEHICLES,
  PageRoute,
  SERVICE_CATEGORIES,
} from "../data/voltageData";

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onSelectService: (serviceId: string) => void;
  onSelectVehicle: (vehicleId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onSelectService,
  onSelectVehicle,
}) => {
  return (
    <footer className="border-t border-[#222630] bg-[#07080A]">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        {/* Upper Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="relative flex h-9 w-9 items-center justify-center border border-[#2A2F3C] bg-[#101216]">
                <svg
                  viewBox="0 0 32 32"
                  className="h-4 w-4 text-[#F2F4F7]"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M6 7H11.2L16 20.5L20.8 7H26L18.1 26H13.9L6 7Z"
                    fill="currentColor"
                  />
                </svg>
                <span className="absolute bottom-0 left-1/2 h-[2px] w-3.5 -translate-x-1/2 bg-[#D92525]" />
              </span>
              <div>
                <p className="font-display text-lg font-bold tracking-[0.22em] text-[#F2F4F7]">
                  VOLTAGE
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#646B78]">
                  Automotive Performance Studio
                </p>
              </div>
            </div>

            <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#A3AAB5]">
              Engineering the extraordinary. Precision powertrain calibration,
              autoclave carbon aerodynamics, forged chassis hardware, and
              bespoke atelier interiors.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onNavigate("consultation")}
                className="inline-flex items-center gap-2 border border-[#2A2F3C] bg-[#101216] px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#F2F4F7] transition-colors hover:border-[#D92525] hover:bg-[#181B22]"
              >
                <span>Request Studio Briefing</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#D92525]" />
              </button>
            </div>
          </div>

          {/* Studio Index */}
          <div className="sm:col-span-1 lg:col-span-2">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#646B78]">
              Studio Index
            </h2>
            <ul className="mt-5 space-y-3">
              {[
                { label: "Homepage", route: "home" as PageRoute },
                { label: "Services", route: "services" as PageRoute },
                { label: "Vehicles Showcase", route: "vehicles" as PageRoute },
                { label: "About & Philosophy", route: "about" as PageRoute },
                { label: "Visual Archive", route: "gallery" as PageRoute },
                { label: "Consultation", route: "consultation" as PageRoute },
              ].map((item) => (
                <li key={item.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.route)}
                    className="text-sm text-[#A3AAB5] transition-colors hover:text-[#F2F4F7]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Disciplines */}
          <div className="sm:col-span-1 lg:col-span-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#646B78]">
              Disciplines
            </h2>
            <ul className="mt-5 space-y-3">
              {SERVICE_CATEGORIES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className="text-left text-sm text-[#A3AAB5] transition-colors hover:text-[#F2F4F7]"
                  >
                    <span className="mr-2 font-mono text-[11px] text-[#646B78]">
                      {service.index}
                    </span>
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Conceptual Builds */}
          <div className="sm:col-span-1 lg:col-span-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#646B78]">
              Conceptual Builds
            </h2>
            <ul className="mt-5 space-y-3">
              {CONCEPTUAL_VEHICLES.map((v) => (
                <li key={v.id}>
                  <button
                    type="button"
                    onClick={() => onSelectVehicle(v.id)}
                    className="group flex items-center gap-2 text-left text-sm text-[#A3AAB5] transition-colors hover:text-[#F2F4F7]"
                  >
                    <span className="font-mono text-[11px] text-[#D92525]">
                      {v.code}
                    </span>
                    <span>{v.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Conceptual Notice & Discreet Portfolio Attribution */}
        <div className="mt-16 border-t border-[#222630] pt-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A3AAB5]">
                Conceptual Studio Demonstration Notice
              </p>
              <p className="text-xs leading-relaxed text-[#646B78]">
                VOLTAGE is a fictional automotive performance and customization
                brand. All vehicles, modifications, technical specifications,
                pricing guides, and consultation workflows are conceptual
                demonstrations created to showcase digital design and frontend
                engineering craftsmanship. No personal enquiry data is collected
                or transmitted.
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 lg:items-end">
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                aria-label="Scroll back to top"
                className="inline-flex items-center gap-2 border border-[#222630] bg-[#101216] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#A3AAB5] transition-colors hover:border-[#A3AAB5] hover:text-[#F2F4F7]"
              >
                <span>Back to Top</span>
                <ArrowUp className="h-3.5 w-3.5 text-[#D92525]" />
              </button>
              <div className="flex flex-col items-start gap-1 lg:items-end">
                <p className="font-mono text-xs tracking-[0.12em] text-[#A3AAB5]">
                  Concept digital experience by{" "}
                  <span className="text-[#F2F4F7]">IAD Tech Limited.</span>
                </p>
                <p className="font-mono text-[11px] text-[#646B78]">
                  &copy; {new Date().getFullYear()} VOLTAGE Concept Studio. All
                  rights reserved.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
