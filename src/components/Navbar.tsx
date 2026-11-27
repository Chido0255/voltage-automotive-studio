import React, { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { PageRoute } from "../data/voltageData";

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_ITEMS: { label: string; route: PageRoute; index: string }[] = [
  { label: "Studio", route: "home", index: "01" },
  { label: "Services", route: "services", index: "02" },
  { label: "Vehicles", route: "vehicles", index: "03" },
  { label: "About", route: "about", index: "04" },
  { label: "Gallery", route: "gallery", index: "05" },
];

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const handleSelect = (route: PageRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-[#D92525] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest focus:text-white"
      >
        Skip to main content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled || mobileOpen
            ? "border-b border-[#222630] bg-[#07080A]/92 backdrop-blur-md"
            : "border-b border-white/10 bg-gradient-to-b from-[#07080A]/85 to-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleSelect("home")}
            aria-label="VOLTAGE Automotive Performance Studio — Home"
            className="group flex items-center gap-3 text-left"
          >
            <span className="relative flex h-9 w-9 items-center justify-center border border-[#2A2F3C] bg-[#101216] transition-colors group-hover:border-[#A3AAB5]">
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

            <div className="flex flex-col">
              <span className="font-display text-lg font-bold tracking-[0.22em] text-[#F2F4F7]">
                VOLTAGE
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#646B78]">
                Performance Studio
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary studio navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleSelect(item.route)}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-2 font-mono text-xs uppercase tracking-[0.18em] transition-colors ${
                    active
                      ? "text-[#F2F4F7]"
                      : "text-[#A3AAB5] hover:text-[#F2F4F7]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#D92525] transition-transform duration-300 origin-left ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right Action CTA + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleSelect("consultation")}
              aria-current={currentPage === "consultation" ? "page" : undefined}
              className={`hidden items-center gap-2 border px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] transition-all sm:inline-flex ${
                currentPage === "consultation"
                  ? "border-[#D92525] bg-[#D92525] text-white"
                  : "border-[#2A2F3C] bg-[#101216] text-[#F2F4F7] hover:border-[#D92525] hover:bg-[#D92525] hover:text-white"
              }`}
            >
              <span>Consultation</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-studio-menu"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center border border-[#222630] bg-[#101216] text-[#F2F4F7] transition-colors hover:border-[#A3AAB5] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Architectural Drawer */}
      {mobileOpen && (
        <div
          id="mobile-studio-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile studio navigation"
          className="fixed inset-0 z-30 flex flex-col justify-between bg-[#07080A] px-6 pb-8 pt-28 lg:hidden animate-fade"
        >
          <nav aria-label="Mobile primary navigation" className="flex flex-col divide-y divide-[#222630] border-y border-[#222630]">
            {[
              ...NAV_ITEMS,
              { label: "Consultation", route: "consultation" as PageRoute, index: "06" },
            ].map((item) => {
              const active = currentPage === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleSelect(item.route)}
                  className="group flex items-center justify-between py-5 text-left"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs tracking-[0.2em] text-[#646B78]">
                      {item.index}
                    </span>
                    <span
                      className={`font-display text-2xl font-semibold uppercase tracking-tight transition-colors ${
                        active
                          ? "text-[#F2F4F7]"
                          : "text-[#A3AAB5] group-hover:text-[#F2F4F7]"
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                  <span
                    className={`h-2 w-2 ${
                      active ? "bg-[#D92525]" : "bg-[#222630] group-hover:bg-[#A3AAB5]"
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          <div className="space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#646B78]">
              Engineering the extraordinary.
            </p>
            <p className="text-xs leading-relaxed text-[#646B78]">
              Conceptual automotive performance &amp; bespoke studio experience by IAD Tech Limited.
            </p>
          </div>
        </div>
      )}
    </>
  );
};
