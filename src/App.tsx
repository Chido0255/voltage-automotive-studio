import { useCallback, useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { ServicesPage } from "./pages/ServicesPage";
import { VehiclesPage } from "./pages/VehiclesPage";
import { AboutPage } from "./pages/AboutPage";
import { GalleryPage } from "./pages/GalleryPage";
import {
  ConsultationPage,
  ConsultationPrefill,
} from "./pages/ConsultationPage";
import { CONCEPTUAL_VEHICLES, PageRoute } from "./data/voltageData";

function parseHashRoute(hashStr: string): {
  page: PageRoute;
  subId: string | null;
} {
  const cleaned = hashStr.replace(/^#\/?/, "").trim();
  if (!cleaned) {
    return { page: "home", subId: null };
  }

  const [segment, sub] = cleaned.split("/");
  switch (segment) {
    case "services":
      return { page: "services", subId: sub || null };
    case "vehicles":
      return { page: "vehicles", subId: sub || null };
    case "about":
      return { page: "about", subId: null };
    case "gallery":
      return { page: "gallery", subId: null };
    case "consultation":
    case "contact":
      return { page: "consultation", subId: null };
    default:
      return { page: "home", subId: null };
  }
}

const PAGE_TITLES: Record<PageRoute, string> = {
  home: "VOLTAGE — Automotive Performance Studio | Engineering the Extraordinary",
  services: "Services & Disciplines | VOLTAGE Automotive Performance Studio",
  vehicles: "Conceptual Vehicles Showcase | VOLTAGE Performance Studio",
  about: "Philosophy & Craftsmanship | VOLTAGE Performance Studio",
  gallery: "Visual Archive & Lightbox | VOLTAGE Performance Studio",
  consultation: "Studio Consultation Brief | VOLTAGE Performance Studio",
};

export function App() {
  const initial = parseHashRoute(
    typeof window !== "undefined" ? window.location.hash : ""
  );

  const [currentPage, setCurrentPage] = useState<PageRoute>(initial.page);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(
    initial.page === "services" ? initial.subId : null
  );
  const [selectedVehicleId, setSelectedVehicleId] = useState<string | null>(
    initial.page === "vehicles" && initial.subId
      ? initial.subId
      : CONCEPTUAL_VEHICLES[0].id
  );
  const [consultationPrefill, setConsultationPrefill] =
    useState<ConsultationPrefill | null>(null);

  // Sync with browser hash navigation (back / forward / direct URL)
  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute(window.location.hash);
      setCurrentPage(parsed.page);
      if (parsed.page === "services") {
        setSelectedServiceId(parsed.subId);
      } else if (parsed.page === "vehicles" && parsed.subId) {
        setSelectedVehicleId(parsed.subId);
      }
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    };

    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // Dynamic document title
  useEffect(() => {
    document.title = PAGE_TITLES[currentPage] || PAGE_TITLES.home;
  }, [currentPage]);

  const navigateTo = useCallback((page: PageRoute) => {
    if (page === "services") {
      setSelectedServiceId(null);
    }
    const targetHash = page === "home" ? "#/" : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const handleSelectService = useCallback((serviceId: string) => {
    setSelectedServiceId(serviceId);
    const targetHash = `#/services/${serviceId}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setCurrentPage("services");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const handleSelectVehicle = useCallback((vehicleId: string) => {
    setSelectedVehicleId(vehicleId);
    const targetHash = `#/vehicles/${vehicleId}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setCurrentPage("vehicles");
    }
  }, []);

  const handleStartEnquiry = useCallback((prefill: ConsultationPrefill) => {
    setConsultationPrefill(prefill);
    const targetHash = "#/consultation";
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setCurrentPage("consultation");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#07080A] text-[#F2F4F7]">
      <Navbar currentPage={currentPage} onNavigate={navigateTo} />

      <main id="main-content" key={currentPage} className="flex-1 animate-fade">
        {currentPage === "home" && (
          <HomePage
            onNavigate={navigateTo}
            onSelectService={handleSelectService}
            onSelectVehicle={handleSelectVehicle}
            onStartEnquiry={handleStartEnquiry}
          />
        )}

        {currentPage === "services" && (
          <ServicesPage
            initialServiceId={selectedServiceId}
            onStartEnquiry={handleStartEnquiry}
          />
        )}

        {currentPage === "vehicles" && (
          <VehiclesPage
            selectedVehicleId={selectedVehicleId}
            onSelectVehicleId={handleSelectVehicle}
            onStartEnquiry={handleStartEnquiry}
          />
        )}

        {currentPage === "about" && <AboutPage onNavigate={navigateTo} />}

        {currentPage === "gallery" && (
          <GalleryPage onSelectVehicle={handleSelectVehicle} />
        )}

        {currentPage === "consultation" && (
          <ConsultationPage prefill={consultationPrefill} />
        )}
      </main>

      <Footer
        onNavigate={navigateTo}
        onSelectService={handleSelectService}
        onSelectVehicle={handleSelectVehicle}
      />
    </div>
  );
}

export default App;
