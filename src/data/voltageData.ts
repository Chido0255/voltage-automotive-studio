export type PageRoute =
  | "home"
  | "services"
  | "vehicles"
  | "about"
  | "gallery"
  | "consultation";

export interface ServiceTier {
  name: string;
  code: string;
  summary: string;
  deliverables: string[];
  illustrativePrice: string;
  estimatedDuration: string;
}

export interface ServiceCategory {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  engineeringFocus: string;
  heroImage: string;
  imageAlt: string;
  illustrativeStartingFrom: string;
  highlights: string[];
  tiers: ServiceTier[];
}

export interface VehicleTechnicalSpec {
  label: string;
  value: string;
  note?: string;
}

export interface VehicleGalleryFrame {
  url: string;
  alt: string;
  caption: string;
  aspect?: "wide" | "detail";
}

export interface ConceptualVehicle {
  id: string;
  code: string;
  name: string;
  modelPlatform: string;
  category: string;
  conceptHeadline: string;
  conceptSummary: string;
  architecturalNarrative: string;
  heroImage: string;
  heroAlt: string;
  featuredBadge?: string;
  visualHighlights: string[];
  technicalSpecs: VehicleTechnicalSpec[];
  modificationsByDiscipline: {
    discipline: string;
    detail: string;
  }[];
  gallery: VehicleGalleryFrame[];
}

export interface TransformationStudy {
  id: string;
  code: string;
  title: string;
  platform: string;
  focus: string;
  baselineSummary: string;
  voltageSummary: string;
  baselineSpecs: { label: string; value: string }[];
  conceptSpecs: { label: string; value: string; delta: string }[];
  primaryImage: string;
  detailImage: string;
  linkedVehicleId: string;
}

export type GalleryCategory =
  | "All"
  | "Conceptual Builds"
  | "Wheels & Brakes"
  | "Atelier Interiors"
  | "Powertrain & Workshop"
  | "Night & Track";

export interface GalleryItem {
  id: string;
  frameCode: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  caption: string;
  technicalNote: string;
  imageUrl: string;
  alt: string;
  featuredSpan?: "wide" | "tall" | "standard";
  relatedVehicleId?: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "performance-upgrades",
    index: "01",
    title: "Performance Upgrades",
    shortTitle: "Performance",
    subtitle: "Calibrated powertrain output, thermal stability & acoustic engineering",
    description:
      "Powertrain calibration approached as precision thermodynamics rather than peak dyno theatre. Every conceptual stage pairs bespoke ECU/TCU torque mapping with high-efficiency heat exchangers, mandrel-formed titanium exhaust architecture, and linear throttle calibration.",
    engineeringFocus: "Thermodynamic Efficiency // Linear Torque Delivery",
    heroImage:
      "https://images.pexels.com/photos/32725838/pexels-photo-32725838.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    imageAlt: "High-performance engine bay components photographed in low-key studio lighting",
    illustrativeStartingFrom: "£6,800",
    highlights: [
      "Multi-map bespoke ECU & dual-clutch transmission calibration",
      "Thin-wall Grade 2 titanium & Inconel valved exhaust fabrication",
      "CNC end-tank intercooling & auxiliary oil thermal management",
      "High-flow carbon airboxes with computational airflow routing",
    ],
    tiers: [
      {
        name: "Stage I — Calibration & Acoustic Architecture",
        code: "PRF-S1",
        summary:
          "Refined torque curve optimization paired with a valved cat-back titanium exhaust system and high-flow carbon intake.",
        deliverables: [
          "Bespoke engine & transmission calibration concept",
          "Acoustic-valved titanium rear silencer assembly",
          "Pre-preg carbon sealed air intake housing",
          "Baseline & post-calibration telemetry report",
        ],
        illustrativePrice: "£6,800 – £11,500",
        estimatedDuration: "5–7 Studio Days",
      },
      {
        name: "Stage II — Thermal & Forced Induction Package",
        code: "PRF-S2",
        summary:
          "Upgraded billet-wheel turbochargers or supercharger drive ratios supported by uprated charge-cooling and motorsport catalysts.",
        deliverables: [
          "Hybrid CNC-machined compressor assembly",
          "High-density bar-and-plate chargecooler cores",
          "Heat-shielded 200-cell metallic sport downpipes",
          "Endurance thermal soak validation protocol",
        ],
        illustrativePrice: "£18,500 – £32,000",
        estimatedDuration: "3–4 Weeks",
      },
    ],
  },
  {
    id: "exterior-customization",
    index: "02",
    title: "Exterior Customization",
    shortTitle: "Exterior Aero",
    subtitle: "Autoclave pre-preg carbon bodywork & balanced downforce geometry",
    description:
      "Sculpted aerodynamic surfaces designed to respect original factory shutlines while reducing front-axle lift and channeling cooling air to critical braking and drivetrain assemblies. Zero decorative clutter; every louvre and diffuser strake serves airflow.",
    engineeringFocus: "CFD-Informed Aero Balance // OEM-Grade Shutlines",
    heroImage:
      "https://images.pexels.com/photos/20354945/pexels-photo-20354945.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    imageAlt: "Matte black aerodynamic performance coupe in dark studio lighting",
    illustrativeStartingFrom: "£9,200",
    highlights: [
      "Autoclave-cured 2x2 twill & forged pre-preg carbon composites",
      "Functional front splitters, flat underfloors & multi-element diffusers",
      "Vented front fenders for wheel-arch pressure evacuation",
      "UV-inhibited satin or optical high-gloss clearcoat finishing",
    ],
    tiers: [
      {
        name: "Aero Programme I — Lower Perimeter Architecture",
        code: "EXT-A1",
        summary:
          "Cohesive carbon splitter, side sill extensions, and rear underbody diffuser engineered for neutral high-speed stability.",
        deliverables: [
          "Pre-preg carbon front splitter with integrated brake ducts",
          "Sculpted aerodynamic sill blades",
          "Twin-channel rear diffuser assembly",
          "3D-scanned mounting brackets using factory pick-up points",
        ],
        illustrativePrice: "£9,200 – £15,800",
        estimatedDuration: "10–14 Studio Days",
      },
      {
        name: "Aero Programme II — Widebody & Track Downforce",
        code: "EXT-A2",
        summary:
          "Full carbon panel conversion featuring widened arches, vented bonnet, and swan-neck rear wing geometry.",
        deliverables: [
          "Widened front & rear carbon quarter architecture",
          "Heat-extracting carbon bonnet & fender louvres",
          "CNC-stanchion aerodynamic rear wing profile",
          "Full-body alignment & paint-to-sample integration",
        ],
        illustrativePrice: "£28,000 – £54,000",
        estimatedDuration: "5–7 Weeks",
      },
    ],
  },
  {
    id: "interior-customization",
    index: "03",
    title: "Interior Customization",
    shortTitle: "Atelier Cabin",
    subtitle: "Bespoke saddlery, Alcantara architecture & machined billet switchgear",
    description:
      "The cabin is the primary mechanical interface between driver and chassis. Our conceptual interior studio strips away synthetic gloss plastics in favour of full-grain aniline hides, technical Alcantara, matte carbon shells, and knurled CNC-machined aluminium controls.",
    engineeringFocus: "Driver Ergonomics // Tactile Material Honesty",
    heroImage:
      "https://images.pexels.com/photos/13155783/pexels-photo-13155783.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    imageAlt: "Sculpted sports car cockpit featuring dark Alcantara, carbon fiber, and precision controls",
    illustrativeStartingFrom: "£7,500",
    highlights: [
      "Full-grain European aniline leather & perforated Alcantara hides",
      "Custom ergonomic steering wheels with billet magnetic shift paddles",
      "Lightweight carbon-shell bucket seats tailored to driver posture",
      "Acoustic damping layers paired with restrained contrast stitching",
    ],
    tiers: [
      {
        name: "Driver Interface Package",
        code: "INT-D1",
        summary:
          "Focused upgrade of primary touchpoints: steering wheel, shift paddles, centre console, and instrument binnacle.",
        deliverables: [
          "Re-sculpted Alcantara/leather steering wheel & 12-o'clock index",
          "Anodized billet aluminium magnetic paddle shifters",
          "Matte open-weave carbon console & door inlays",
          "Precision contrast twin-needle stitch detailing",
        ],
        illustrativePrice: "£7,500 – £12,400",
        estimatedDuration: "2 Weeks",
      },
      {
        name: "Full Atelier Cabin Commission",
        code: "INT-D2",
        summary:
          "Complete cabin transformation from headliner to floor pan, finished in bespoke hides and numbered chassis badging.",
        deliverables: [
          "Complete upper/lower dashboard, door cards & pillar re-trim",
          "Bespoke bolstered carbon seats with tailored foam density",
          "Quilted luggage shelf & tailored wool/leather floor mats",
          "Laser-engraved anodized titanium commission plaque",
        ],
        illustrativePrice: "£24,000 – £46,000",
        estimatedDuration: "4–6 Weeks",
      },
    ],
  },
  {
    id: "wheel-and-suspension",
    index: "04",
    title: "Wheel & Suspension Packages",
    shortTitle: "Chassis & Wheels",
    subtitle: "Aerospace 6061-T6 forged wheels, coilover kinematics & ceramic braking",
    description:
      "Reducing unsprung and rotational mass transforms turn-in immediacy, ride compliance, and braking repeatability. Each chassis package pairs custom-offset forged wheels with corner-weighted suspension geometry and endurance-grade braking hardware.",
    engineeringFocus: "Unsprung Mass Reduction // Kinematic Precision",
    heroImage:
      "https://images.pexels.com/photos/833320/pexels-photo-833320.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    imageAlt: "Close-up of red performance brake caliper and ventilated rotor behind forged wheel",
    illustrativeStartingFrom: "£8,400",
    highlights: [
      "FE-optimised 6061-T6 forged monoblock & modular 3-piece wheels",
      "2-way and 3-way adjustable damper systems with nose-lift integration",
      "Carbon-ceramic rotor & 6-piston monoblock caliper conversions",
      "Laser 4-wheel kinematic alignment & digital corner-weight balancing",
    ],
    tiers: [
      {
        name: "Forged Stance & Damper Calibration",
        code: "CHS-W1",
        summary:
          "Bespoke-offset forged monoblock wheel set paired with height- and damping-adjustable suspension and full kinematic setup.",
        deliverables: [
          "Set of 4 bespoke CNC-machined 6061-T6 forged monoblock wheels",
          "Titanium wheel hardware & Ultra-High-Performance tyres",
          "Adjustable coilover spring/damper system (OEM EDC compatible)",
          "Corner-weighted road/track geometry sheet",
        ],
        illustrativePrice: "£8,400 – £14,900",
        estimatedDuration: "7–10 Studio Days",
      },
      {
        name: "Track Kinematics & Carbon-Ceramic Brake Suite",
        code: "CHS-W2",
        summary:
          "Comprehensive chassis overhaul incorporating spherical uniball arms, 3-way motorsport dampers, and oversized ceramic rotors.",
        deliverables: [
          "Lightweight center-lock or 5-lug forged track wheel specification",
          "3-way independent reservoir coilover suspension",
          "410mm front / 390mm rear carbon-ceramic brake package",
          "Stainless braided lines & high-boiling-point racing fluid",
        ],
        illustrativePrice: "£22,500 – £38,000",
        estimatedDuration: "3 Weeks",
      },
    ],
  },
  {
    id: "detailing-and-finishing",
    index: "05",
    title: "Detailing & Finishing",
    shortTitle: "Surface & Finish",
    subtitle: "Multi-stage optical paint correction, stealth PPF & molecular coatings",
    description:
      "Executed inside color-calibrated inspection bays, our surface finishing division restores clearcoat clarity at the micron level before encapsulating bodywork in seamless self-healing polyurethane film and multi-layer ceramic matrices.",
    engineeringFocus: "Micron-Level Optical Clarity // Seamless Encapsulation",
    heroImage:
      "https://images.pexels.com/photos/14615262/pexels-photo-14615262.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    imageAlt: "Technician performing precision rotary paint correction on dark reflective bodywork",
    illustrativeStartingFrom: "£2,900",
    highlights: [
      "Ultrasonic paint depth mapping & 3-stage optical defect removal",
      "Bespoke-plotted, wrapped-edge gloss or satin stealth PPF",
      "High-temperature caliper, wheel barrel & suspension ceramic sealing",
      "Dry-ice undercarriage preservation & engine bay detailing",
    ],
    tiers: [
      {
        name: "Optical Correction & Molecular Ceramic Shield",
        code: "FIN-P1",
        summary:
          "Multi-stage machine polishing to eliminate swirl haze and orange-peel texture, sealed with multi-year fluoropolymer ceramic.",
        deliverables: [
          "pH-neutral decontamination & ultrasonic micron paint audit",
          "Three-stage jewelling polish under Scangrip daylight arrays",
          "Dual-layer bodywork, glass & forged wheel ceramic coating",
          "Interior leather matte-finish UV barrier treatment",
        ],
        illustrativePrice: "£2,900 – £4,800",
        estimatedDuration: "4–6 Studio Days",
      },
      {
        name: "Full-Body Stealth Satin or Optical PPF Conversion",
        code: "FIN-P2",
        summary:
          "Disassembly-assisted full-vehicle paint protection film wrap transforming gloss paintwork into architectural satin or deep wet-gloss.",
        deliverables: [
          "Trim, badge & lamp removal for invisible wrapped-edge seams",
          "Full-vehicle 8.5-mil self-healing polyurethane film installation",
          "Hydrophobic top-coat infusion & windscreen exo-film",
          "Dry-ice chassis & wheel-well preservation detail",
        ],
        illustrativePrice: "£6,400 – £9,800",
        estimatedDuration: "8–12 Studio Days",
      },
    ],
  },
  {
    id: "custom-builds",
    index: "06",
    title: "Custom Builds",
    shortTitle: "Bespoke Commissions",
    subtitle: "Numbered full-vehicle commissions integrating every studio discipline",
    description:
      "For discerning collectors envisioning a singular machine. A VOLTAGE Custom Build unifies chassis stiffening, bespoke powertrain engineering, autoclave carbon bodywork, custom-milled wheels, and a tailored cabin under one cohesive design specification.",
    engineeringFocus: "Unified Design Language // Singular Chassis Commission",
    heroImage:
      "https://images.pexels.com/photos/6872595/pexels-photo-6872595.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    imageAlt: "Bespoke black performance vehicle illuminated inside architectural studio bay",
    illustrativeStartingFrom: "£85,000",
    highlights: [
      "Dedicated lead design engineer & 3D digital twin visualization",
      "Coordinated powertrain, chassis, aero & interior fabrication",
      "Custom paint-to-sample formulation & anodized billet hardware",
      "Comprehensive build book & conceptual specification dossier",
    ],
    tiers: [
      {
        name: "Signature Series Conversion",
        code: "CMS-B1",
        summary:
          "Integrated multi-discipline conversion combining VOLTAGE Aero, Forged Chassis, Powertrain Stage II, and Atelier Cabin.",
        deliverables: [
          "Digital render specification & material sample box",
          "Complete carbon exterior, forged wheel & coilover integration",
          "Powertrain calibration & valved titanium exhaust",
          "Full cabin re-trim & serialized VLT chassis plaque",
        ],
        illustrativePrice: "£85,000 – £140,000",
        estimatedDuration: "10–14 Weeks",
      },
      {
        name: "One-of-One Bespoke Commission",
        code: "CMS-B2",
        summary:
          "Bare-shell restomod or flagship supercar transformation featuring bespoke tooling, one-off bodywork, and collector documentation.",
        deliverables: [
          "Complete strip-down, metrology scan & corrosion/seam preparation",
          "One-off composite panel tooling & bespoke billet switchgear",
          "Custom powertrain build, standalone telemetry & brake suite",
          "Private studio unveiling & bound engineering build archive",
        ],
        illustrativePrice: "£165,000+",
        estimatedDuration: "5–8 Months",
      },
    ],
  },
];

export const CONCEPTUAL_VEHICLES: ConceptualVehicle[] = [
  {
    id: "vlt-01-obsidian-gt",
    code: "VLT-01",
    name: "OBSIDIAN GT-RS",
    modelPlatform: "Rear-Engine Track Grand Tourer Concept",
    category: "Full Signature Commission",
    conceptHeadline: "Monolithic satin carbon aerodynamics paired with a naturally aspirated track soul.",
    conceptSummary:
      "Conceived as VOLTAGE's flagship architectural statement, the VLT-01 strips visual excess from the modern track coupe—replacing gloss trim with satin dry-carbon, forged center-lock wheels, and a titanium acoustic system.",
    architecturalNarrative:
      "Every exterior surface on the VLT-01 Obsidian GT-RS was modelled to manage high-velocity boundary air while maintaining a sinister, monochromatic silhouette. Vented front fenders evacuate wheel-house turbulence, while a flat carbon underfloor feeds a twin-strake rear diffuser. Inside, matte charcoal Alcantara meets knurled titanium controls and a subtle caliper-red 12-o'clock steering index.",
    heroImage:
      "https://images.pexels.com/photos/20354945/pexels-photo-20354945.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    heroAlt: "VLT-01 Obsidian GT-RS conceptual matte black performance coupe in dark studio",
    featuredBadge: "FLAGSHIP STUDIO CONCEPT",
    visualHighlights: [
      "Satin Obsidian exposed 2x2 dry-prepreg carbon front splitter, sills & rear aero",
      "20\"/21\" staggered 6061-T6 forged monoblock wheels in Brushed Dark Titanium",
      "410mm carbon-ceramic rotors with restrained Caliper Red 6-piston hardware",
      "Charcoal Alcantara cockpit with fixed carbon bucket shells & billet shifter",
    ],
    technicalSpecs: [
      { label: "Conceptual Output", value: "680 PS @ 8,400 RPM", note: "Illustrative" },
      { label: "Peak Torque", value: "615 Nm", note: "Illustrative" },
      { label: "Target Kerb Mass", value: "1,385 kg (-62 kg)", note: "Illustrative" },
      { label: "0–100 km/h", value: "2.9 Seconds", note: "Illustrative" },
      { label: "Aero Downforce", value: "+145 kg @ 240 km/h", note: "Illustrative" },
      { label: "Exhaust System", value: "Grade 2 Titanium Valved (-14.8 kg)", note: "Illustrative" },
    ],
    modificationsByDiscipline: [
      {
        discipline: "Powertrain",
        detail: "Individual throttle calibration, carbon plenum intake, and equal-length titanium headers.",
      },
      {
        discipline: "Aerodynamics",
        detail: "14-piece autoclave pre-preg carbon body package with integrated NACA cooling ducts.",
      },
      {
        discipline: "Chassis",
        detail: "3-way adjustable motorsport coilovers, uniball control arms, and custom forged center-locks.",
      },
      {
        discipline: "Atelier Cabin",
        detail: "Full Alcantara dash & roll-hoop trim, matte carbon inlays, and serialized VLT-01 plaque.",
      },
    ],
    gallery: [
      {
        url: "https://images.pexels.com/photos/20354945/pexels-photo-20354945.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        alt: "VLT-01 Obsidian GT-RS three-quarter dark studio view",
        caption: "Studio three-quarter profile — Satin Obsidian pre-preg aero geometry.",
        aspect: "wide",
      },
      {
        url: "https://images.pexels.com/photos/261986/pexels-photo-261986.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        alt: "Side silhouette of dark coupe on obsidian studio floor",
        caption: "Lowered kinematic ride height (-22mm) and rake calibration.",
        aspect: "wide",
      },
      {
        url: "https://images.pexels.com/photos/833320/pexels-photo-833320.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
        alt: "Red 6-piston brake caliper and ventilated rotor assembly",
        caption: "Endurance 6-piston monoblock braking assembly in signature Caliper Red.",
        aspect: "detail",
      },
      {
        url: "https://images.pexels.com/photos/13155783/pexels-photo-13155783.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
        alt: "Dark Alcantara and carbon fiber performance cockpit",
        caption: "Driver-focused Alcantara & matte carbon cockpit interface.",
        aspect: "detail",
      },
    ],
  },
  {
    id: "vlt-02-monolith-v8",
    code: "VLT-02",
    name: "MONOLITH V8 COUPÉ",
    modelPlatform: "Front-Mid V8 Grand Touring Concept",
    category: "Grand Touring Bespoke Build",
    conceptHeadline: "Continental velocity dressed in liquid gunmetal and deep oxblood saddlery.",
    conceptSummary:
      "A study in restrained grand touring authority: twin-turbocharged V8 torque paired with acoustic cabin serenity, liquid gunmetal paintwork, and diamond-turned forged alloy architecture.",
    architecturalNarrative:
      "Where track builds prioritize raw stiffness, the VLT-02 Monolith V8 is engineered for effortless transcontinental pace. Subtle carbon front splitters and a flush ducktail lip stabilize high-speed autobahn cruising without disrupting the coupe's classic long-bonnet proportions. Inside, hand-selected oxblood and anthracite aniline leather replaces factory trim.",
    heroImage:
      "https://images.pexels.com/photos/94272/sports-car-pkw-auto-vehicle-94272.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    heroAlt: "VLT-02 Monolith V8 Grand Touring Coupe in dark studio lighting",
    visualHighlights: [
      "Multi-layer Liquid Gunmetal paintwork under optical self-healing PPF",
      "21\" multi-spoke directional forged wheels in Smoked Palladium",
      "Bespoke Oxblood & Anthracite European aniline leather interior",
      "Dual-mode Inconel acoustic exhaust with silent grand-touring bypass",
    ],
    technicalSpecs: [
      { label: "Conceptual Output", value: "640 PS @ 6,500 RPM", note: "Illustrative" },
      { label: "Peak Torque", value: "780 Nm", note: "Illustrative" },
      { label: "Target Kerb Mass", value: "1,640 kg (-38 kg)", note: "Illustrative" },
      { label: "0–100 km/h", value: "3.3 Seconds", note: "Illustrative" },
      { label: "Top Track Speed", value: "322 km/h", note: "Illustrative" },
      { label: "Suspension", value: "Adaptive Semi-Active Touring Coilovers", note: "Illustrative" },
    ],
    modificationsByDiscipline: [
      {
        discipline: "Powertrain",
        detail: "Bespoke V8 torque-management map, upgraded chargecoolers, and Inconel valved exhaust.",
      },
      {
        discipline: "Exterior",
        detail: "Flush carbon front aero blade, machined mesh grille, and Liquid Gunmetal optical finish.",
      },
      {
        discipline: "Wheels & Brakes",
        detail: "Directional 21-inch forged monoblocks over high-carbon two-piece floating discs.",
      },
      {
        discipline: "Atelier Cabin",
        detail: "Oxblood aniline leather seats, acoustic floor insulation, and brushed titanium trim.",
      },
    ],
    gallery: [
      {
        url: "https://images.pexels.com/photos/94272/sports-car-pkw-auto-vehicle-94272.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        alt: "Front studio view of gray VLT-02 Monolith V8 coupe",
        caption: "Front architecture — machined intake mesh and Liquid Gunmetal finish.",
        aspect: "wide",
      },
      {
        url: "https://images.pexels.com/photos/6952776/pexels-photo-6952776.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        alt: "Swan-wing doors open in low-lit studio garage",
        caption: "Swan-door aperture revealing bespoke sill plates and grand touring cabin.",
        aspect: "wide",
      },
      {
        url: "https://images.pexels.com/photos/20435110/pexels-photo-20435110.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
        alt: "Multi-spoke precision forged alloy wheel closeup",
        caption: "FE-optimised multi-spoke forged wheel in Smoked Palladium.",
        aspect: "detail",
      },
      {
        url: "https://images.pexels.com/photos/34243853/pexels-photo-34243853.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
        alt: "Deep red leather seats and tailored sports cockpit",
        caption: "Hand-trimmed Oxblood aniline hides with anthracite twin-needle seams.",
        aspect: "detail",
      },
    ],
  },
  {
    id: "vlt-03-apex-carbon",
    code: "VLT-03",
    name: "APEX CARBON EDITION",
    modelPlatform: "Mid-Engine Aerodynamic Study",
    category: "Track & Aero Specification",
    conceptHeadline: "High-contrast Ceramic Alabaster bodywork bisected by functional dry-carbon aero.",
    conceptSummary:
      "Engineered around circuit thermal endurance and rapid directional response, contrasting clinical Ceramic Alabaster paintwork against raw autoclave carbon aerodynamic channels.",
    architecturalNarrative:
      "The VLT-03 Apex Carbon Edition demonstrates how contrasting light-and-shadow surfacing highlights aerodynamic airflow paths. Enlarged side intakes feed twin high-efficiency intercoolers, while lightweight forged wheels reduce rotational inertia across all four corners.",
    heroImage:
      "https://images.pexels.com/photos/33268786/pexels-photo-33268786.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    heroAlt: "White VLT-03 Apex Carbon Edition sports car in dark architectural studio",
    visualHighlights: [
      "Ceramic Alabaster tri-coat contrasted with exposed satin carbon aero channels",
      "Lightweight 10-spoke satin black forged track wheels with titanium lug hardware",
      "Stripped-weight carbon tub cabin with telemetry steering interface",
      "High-mount titanium exhaust exit with ceramic gold-lined thermal shielding",
    ],
    technicalSpecs: [
      { label: "Conceptual Output", value: "745 PS @ 7,800 RPM", note: "Illustrative" },
      { label: "Peak Torque", value: "760 Nm", note: "Illustrative" },
      { label: "Target Kerb Mass", value: "1,330 kg (-75 kg)", note: "Illustrative" },
      { label: "0–100 km/h", value: "2.7 Seconds", note: "Illustrative" },
      { label: "Lateral Grip Target", value: "1.42 G (Semi-Slick)", note: "Illustrative" },
      { label: "Braking 100–0 km/h", value: "28.4 Metres", note: "Illustrative" },
    ],
    modificationsByDiscipline: [
      {
        discipline: "Powertrain",
        detail: "Billet compressor upgrade, motorsport chargecoolers, and straight-flow titanium exhaust.",
      },
      {
        discipline: "Aerodynamics",
        detail: "Front dive-planes, side intake blades, and ground-effect rear diffuser assembly.",
      },
      {
        discipline: "Chassis",
        detail: "External-reservoir track dampers, anti-roll blade links, and carbon-ceramic rotors.",
      },
      {
        discipline: "Atelier Cabin",
        detail: "Minimalist carbon-shell seating, fire-retardant Alcantara trim, and shift-light wheel.",
      },
    ],
    gallery: [
      {
        url: "https://images.pexels.com/photos/33268786/pexels-photo-33268786.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        alt: "White VLT-03 coupe in dark studio garage",
        caption: "Ceramic Alabaster body surfaces framed in low-key architectural lighting.",
        aspect: "wide",
      },
      {
        url: "https://images.pexels.com/photos/27274745/pexels-photo-27274745.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
        alt: "White sports car forged black wheel and red caliper",
        caption: "Ultra-lightweight forged wheel assembly clearing 6-piston ceramic brakes.",
        aspect: "detail",
      },
      {
        url: "https://images.pexels.com/photos/12313613/pexels-photo-12313613.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
        alt: "Mid-engine supercar carbon cockpit interior",
        caption: "ergonomic mid-engine cockpit trimmed in technical Alcantara and carbon.",
        aspect: "detail",
      },
      {
        url: "https://images.pexels.com/photos/36417481/pexels-photo-36417481.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        alt: "Performance validation testing on closed circuit",
        caption: "High-speed damper and thermal validation protocol on closed circuit.",
        aspect: "wide",
      },
    ],
  },
  {
    id: "vlt-04-spectre-tourer",
    code: "VLT-04",
    name: "SPECTRE NIGHT TOURER",
    modelPlatform: "Bi-Turbo Executive Performance Concept",
    category: "Stealth Street & Powertrain Build",
    conceptHeadline: "Zero chrome. Stealth satin encapsulation and relentless bi-turbo reserve.",
    conceptSummary:
      "Designed for nocturnal grand touring, the VLT-04 eliminates every reflective chrome element in favour of anodized shadow trim, stealth satin PPF, and a 710 PS bi-turbo powertrain.",
    architecturalNarrative:
      "The VLT-04 Spectre Night Tourer proves that executive usability and supercar acceleration need not shout. Disassembled for a full wrapped-edge satin polyurethane conversion, the bodywork absorbs harsh street glare while accentuating shoulder creases.",
    heroImage:
      "https://images.pexels.com/photos/6872595/pexels-photo-6872595.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    heroAlt: "Black VLT-04 Spectre Night Tourer under linear LED studio ceiling",
    visualHighlights: [
      "Full-body Stealth Satin PPF with shadow-anodized exterior brightwork delete",
      "Smoked optical headlamp & crimson blade taillight finishing",
      "21\" concave forged monoblock wheels in Satin Obsidian",
      "Acoustic-insulated charcoal Nappa cabin with knurled gunmetal controls",
    ],
    technicalSpecs: [
      { label: "Conceptual Output", value: "710 PS @ 6,200 RPM", note: "Illustrative" },
      { label: "Peak Torque", value: "880 Nm", note: "Illustrative" },
      { label: "0–100 km/h", value: "2.8 Seconds", note: "Illustrative" },
      { label: "0–200 km/h", value: "9.4 Seconds", note: "Illustrative" },
      { label: "Surface Finish", value: "8.5-mil Stealth Satin + Ceramic", note: "Illustrative" },
      { label: "Drivetrain", value: "Torque-Vectoring AWD Calibration", note: "Illustrative" },
    ],
    modificationsByDiscipline: [
      {
        discipline: "Powertrain",
        detail: "Stage II bi-turbo calibration, upgraded intercooling, and stealth-tip valved exhaust.",
      },
      {
        discipline: "Surface & Finish",
        detail: "3-stage paint correction followed by wrapped-edge Stealth Satin PPF encapsulation.",
      },
      {
        discipline: "Chassis",
        detail: "Electronic lowering module, stiffer anti-roll bars, and concave forged monoblocks.",
      },
      {
        discipline: "Atelier Cabin",
        detail: "Perforated Nappa leather, open-pore dark ash/carbon trim, and ambient glare reduction.",
      },
    ],
    gallery: [
      {
        url: "https://images.pexels.com/photos/6872595/pexels-photo-6872595.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        alt: "VLT-04 Spectre Night Tourer inside linear-lit inspection bay",
        caption: "Inspection bay lighting check across Stealth Satin polyurethane surfaces.",
        aspect: "wide",
      },
      {
        url: "https://images.pexels.com/photos/6872165/pexels-photo-6872165.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        alt: "Illuminated crimson rear taillight signature on black bodywork",
        caption: "Rear optical signature paired with shadow-anodized emblem finishing.",
        aspect: "detail",
      },
      {
        url: "https://images.pexels.com/photos/39004462/pexels-photo-39004462.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
        alt: "Dark tailored steering wheel and digital instrument binnacle",
        caption: "Re-contoured driver wheel with tactile billet switchgear.",
        aspect: "detail",
      },
      {
        url: "https://images.pexels.com/photos/35319488/pexels-photo-35319488.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        alt: "Black performance car in motion on night urban boulevard",
        caption: "Nocturnal street validation — effortless torque reserve and acoustic poise.",
        aspect: "wide",
      },
    ],
  },
  {
    id: "vlt-05-silhouette-restomod",
    code: "VLT-05",
    name: "SILHOUETTE HERITAGE",
    modelPlatform: "Analogue Lightweight Restomod Concept",
    category: "Bespoke Restomod Study",
    conceptHeadline: "Classic mechanical proportions re-engineered with modern billet and composite precision.",
    conceptSummary:
      "A celebration of analogue driver engagement: seam-welded heritage coupe architecture enhanced with individual throttle bodies, carbon body panels, and CNC-machined instrumentation.",
    architecturalNarrative:
      "The VLT-05 Silhouette Heritage honours classic three-box coupe lines while modernizing every nut, bushing, and electrical loom. Carbon-kevlar panels shed over 140 kg from the donor silhouette, allowing a high-revving naturally aspirated powertrain to deliver razor-sharp throttle fidelity.",
    heroImage:
      "https://images.pexels.com/photos/8310758/pexels-photo-8310758.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    heroAlt: "Classic black restomod coupe with open bonnet inside studio workshop",
    visualHighlights: [
      "Seam-welded chassis with carbon-kevlar bonnet, wings & roof skin",
      "Individual throttle bodies with CNC billet velocity stacks in shaved bay",
      "Modernized projector optics housed within heritage chrome-shadow bezels",
      "Woven basketweave leather cabin with solid-milled aluminium switchgear",
    ],
    technicalSpecs: [
      { label: "Conceptual Output", value: "430 PS @ 8,100 RPM", note: "Illustrative" },
      { label: "Peak Torque", value: "410 Nm", note: "Illustrative" },
      { label: "Target Kerb Mass", value: "1,140 kg", note: "Illustrative" },
      { label: "Power-to-Weight", value: "377 PS / Tonne", note: "Illustrative" },
      { label: "Transmission", value: "6-Speed Dog-Leg Manual + LSD", note: "Illustrative" },
      { label: "Electrical Architecture", value: "Motorsport PDM Solid-State Loom", note: "Illustrative" },
    ],
    modificationsByDiscipline: [
      {
        discipline: "Powertrain",
        detail: "Blueprinted high-compression engine, billet ITBs, standalone ECU, and stainless headers.",
      },
      {
        discipline: "Body & Chassis",
        detail: "Bare-metal rotisserie restoration, stitch-welded shell, and bespoke coilover geometry.",
      },
      {
        discipline: "Hardware",
        detail: "3-piece modular forged heritage wheels hiding 4-piston anodized monoblock calipers.",
      },
      {
        discipline: "Atelier Cabin",
        detail: "Woven leather bucket seats, billet gated shifter, and custom analogue gauge cluster.",
      },
    ],
    gallery: [
      {
        url: "https://images.pexels.com/photos/8310758/pexels-photo-8310758.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        alt: "Classic black coupe in studio garage during mechanical assembly",
        caption: "Bespoke bay packaging and bare-shell alignment inside the assembly room.",
        aspect: "wide",
      },
      {
        url: "https://images.pexels.com/photos/27993133/pexels-photo-27993133.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        alt: "Close-up of classic optical headlamps and precision grille",
        caption: "Modernized optical assemblies integrated into classic front fascia.",
        aspect: "detail",
      },
      {
        url: "https://images.pexels.com/photos/31875657/pexels-photo-31875657.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
        alt: "Intricate mechanical engine components closeup",
        caption: "Hand-assembled mechanical valvetrain and machined alloy hardware.",
        aspect: "detail",
      },
      {
        url: "https://images.pexels.com/photos/261985/pexels-photo-261985.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        alt: "Finished dark coupe in minimalist studio reflection",
        caption: "Final optical paint finishing in Piano Obsidian clearcoat.",
        aspect: "wide",
      },
    ],
  },
];

export const TRANSFORMATION_STUDIES: TransformationStudy[] = [
  {
    id: "trf-01",
    code: "TRF // 01",
    title: "Track Coupe Aero & Kinematic Re-Engineering",
    platform: "VLT-01 Obsidian GT-RS Study",
    focus: "Unsprung Mass, Downforce Balance & Titanium Acoustics",
    baselineSummary:
      "Factory road specification with cast alloy wheels, passive elastomeric bushings, standard stamped steel exhaust, and conservative aero balance.",
    voltageSummary:
      "Full 14-piece dry-carbon aero conversion, 6061-T6 forged center-locks, 3-way coilover kinematics, and Grade 2 titanium valved exhaust.",
    baselineSpecs: [
      { label: "Power Output", value: "525 PS (Factory Baseline)" },
      { label: "Kerb Mass", value: "1,447 kg" },
      { label: "Aero Downforce", value: "Baseline Neutral" },
      { label: "Rotational Wheel Mass", value: "48.4 kg Combined" },
    ],
    conceptSpecs: [
      { label: "Power Output", value: "680 PS", delta: "+155 PS Illustrative" },
      { label: "Kerb Mass", value: "1,385 kg", delta: "-62 kg Mass Saved" },
      { label: "Aero Downforce", value: "+145 kg @ 240 km/h", delta: "CFD Balanced" },
      { label: "Rotational Wheel Mass", value: "35.6 kg Combined", delta: "-12.8 kg Unsprung" },
    ],
    primaryImage:
      "https://images.pexels.com/photos/20354945/pexels-photo-20354945.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    detailImage:
      "https://images.pexels.com/photos/833320/pexels-photo-833320.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    linkedVehicleId: "vlt-01-obsidian-gt",
  },
  {
    id: "trf-02",
    code: "TRF // 02",
    title: "Grand Tourer Atelier & V8 Thermal Commission",
    platform: "VLT-02 Monolith V8 Study",
    focus: "Bespoke Aniline Cabin, Forged Stance & Inconel Exhaust",
    baselineSummary:
      "Standard production leather trim, high-gloss plastic switchgear, conservative wheel offsets, and thermally constrained factory chargecoolers.",
    voltageSummary:
      "Hand-trimmed Oxblood aniline cockpit, machined billet paddle assembly, Liquid Gunmetal PPF shield, and uprated 640 PS V8 calibration.",
    baselineSpecs: [
      { label: "Power Output", value: "510 PS (Factory Baseline)" },
      { label: "Peak Torque", value: "675 Nm" },
      { label: "Cabin Specification", value: "OEM Synthetic / Split Hide" },
      { label: "Acoustic Profile", value: "Fixed Baffled Steel" },
    ],
    conceptSpecs: [
      { label: "Power Output", value: "640 PS", delta: "+130 PS Illustrative" },
      { label: "Peak Torque", value: "780 Nm", delta: "+105 Nm Linear" },
      { label: "Cabin Specification", value: "Full-Grain Aniline & Billet", delta: "Bespoke Atelier" },
      { label: "Acoustic Profile", value: "Dual-Mode Inconel", delta: "-11.4 kg Mass" },
    ],
    primaryImage:
      "https://images.pexels.com/photos/94272/sports-car-pkw-auto-vehicle-94272.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    detailImage:
      "https://images.pexels.com/photos/34243853/pexels-photo-34243853.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    linkedVehicleId: "vlt-02-monolith-v8",
  },
  {
    id: "trf-03",
    code: "TRF // 03",
    title: "Analogue Heritage Chassis & ITB Re-Creation",
    platform: "VLT-05 Silhouette Heritage Study",
    focus: "Bare-Shell Restoration, Carbon-Kevlar Panels & Solid-State Loom",
    baselineSummary:
      "Ageing steel bodyshell with tired elastomeric suspension bushes, restrictive factory intake manifold, and legacy relay electrical harness.",
    voltageSummary:
      "Stitch-welded shell with carbon-kevlar panels, billet individual throttle bodies, PDM solid-state wiring, and 3-piece forged hardware.",
    baselineSpecs: [
      { label: "Power Output", value: "235 PS (Donor Baseline)" },
      { label: "Kerb Mass", value: "1,285 kg" },
      { label: "Torsional Rigidity", value: "Standard Spot-Welded" },
      { label: "Induction", value: "Single Plenum Cast" },
    ],
    conceptSpecs: [
      { label: "Power Output", value: "430 PS", delta: "+195 PS Illustrative" },
      { label: "Kerb Mass", value: "1,140 kg", delta: "-145 kg Composite" },
      { label: "Torsional Rigidity", value: "Seam-Welded + Gusseted", delta: "+42% Stiffness" },
      { label: "Induction", value: "CNC Billet ITBs + Carbon Airbox", delta: "8,100 RPM Limit" },
    ],
    primaryImage:
      "https://images.pexels.com/photos/8310758/pexels-photo-8310758.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    detailImage:
      "https://images.pexels.com/photos/31875657/pexels-photo-31875657.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    linkedVehicleId: "vlt-05-silhouette-restomod",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-01",
    frameCode: "FRM // 01",
    title: "VLT-01 Obsidian Studio Profile",
    category: "Conceptual Builds",
    caption: "Satin Obsidian dry-carbon front architecture photographed in low-key studio bay.",
    technicalNote: "50mm Prime // Studio Key Bank // VLT-01 Concept",
    imageUrl:
      "https://images.pexels.com/photos/20354945/pexels-photo-20354945.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Matte black VLT-01 performance car in dark studio",
    featuredSpan: "wide",
    relatedVehicleId: "vlt-01-obsidian-gt",
  },
  {
    id: "gal-02",
    frameCode: "FRM // 02",
    title: "6-Piston Endurance Caliper & Ventilated Rotor",
    category: "Wheels & Brakes",
    caption: "Signature Caliper Red monoblock brake hardware behind forged multi-spoke wheel.",
    technicalNote: "Macro 90mm // Braking Hardware // Illustrative Spec",
    imageUrl:
      "https://images.pexels.com/photos/833320/pexels-photo-833320.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Red automotive brake caliper and rotor close-up",
    relatedVehicleId: "vlt-01-obsidian-gt",
  },
  {
    id: "gal-03",
    frameCode: "FRM // 03",
    title: "Sculpted Alcantara & Carbon Cockpit",
    category: "Atelier Interiors",
    caption: "Matte open-weave carbon center console paired with perforated technical Alcantara.",
    technicalNote: "35mm Interior // Atelier Division // VLT-01 Concept",
    imageUrl:
      "https://images.pexels.com/photos/13155783/pexels-photo-13155783.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Luxury dark Alcantara and carbon fiber sports car cockpit",
    relatedVehicleId: "vlt-01-obsidian-gt",
  },
  {
    id: "gal-04",
    frameCode: "FRM // 04",
    title: "High-Output Powertrain Architecture",
    category: "Powertrain & Workshop",
    caption: "Precision routing, thermal shielding, and calibrated intake plenum geometry.",
    technicalNote: "Engine Bay // Thermodynamics Division",
    imageUrl:
      "https://images.pexels.com/photos/32725838/pexels-photo-32725838.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "High-performance car engine bay mechanical components",
  },
  {
    id: "gal-05",
    frameCode: "FRM // 05",
    title: "VLT-02 Monolith V8 Front Fascia",
    category: "Conceptual Builds",
    caption: "Liquid Gunmetal surfacing and custom CNC-machined intake mesh architecture.",
    technicalNote: "85mm Studio // Grand Touring Concept",
    imageUrl:
      "https://images.pexels.com/photos/94272/sports-car-pkw-auto-vehicle-94272.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Front studio view of Liquid Gunmetal grand touring sports coupe",
    relatedVehicleId: "vlt-02-monolith-v8",
  },
  {
    id: "gal-06",
    frameCode: "FRM // 06",
    title: "Monochrome Ceramic Brake Assembly",
    category: "Wheels & Brakes",
    caption: "Cross-drilled rotor and multi-piston caliper studied in high-contrast monochrome.",
    technicalNote: "Unsprung Mass Study // Forged Hardware",
    imageUrl:
      "https://images.pexels.com/photos/14836042/pexels-photo-14836042.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Monochrome close-up of sports car wheel and brake assembly",
  },
  {
    id: "gal-07",
    frameCode: "FRM // 07",
    title: "VLT-03 Ceramic Alabaster Studio Bay",
    category: "Conceptual Builds",
    caption: "High-contrast Ceramic Alabaster bodywork contrasted against dark architectural concrete.",
    technicalNote: "24mm Architectural // VLT-03 Concept",
    imageUrl:
      "https://images.pexels.com/photos/33268786/pexels-photo-33268786.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "White sports coupe parked in dark modern studio garage",
    featuredSpan: "wide",
    relatedVehicleId: "vlt-03-apex-carbon",
  },
  {
    id: "gal-08",
    frameCode: "FRM // 08",
    title: "Oxblood Aniline Saddlery Commission",
    category: "Atelier Interiors",
    caption: "Full-grain European aniline hides hand-trimmed with anthracite contrast stitching.",
    technicalNote: "Saddlery Bench // Atelier Cabin",
    imageUrl:
      "https://images.pexels.com/photos/34243853/pexels-photo-34243853.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Red aniline leather seats inside bespoke sports car interior",
    relatedVehicleId: "vlt-02-monolith-v8",
  },
  {
    id: "gal-09",
    frameCode: "FRM // 09",
    title: "Optical Clearcoat Jewelling Protocol",
    category: "Powertrain & Workshop",
    caption: "Multi-stage rotary and dual-action refinement inside color-calibrated finishing bay.",
    technicalNote: "Surface Division // Micron Paint Audit",
    imageUrl:
      "https://images.pexels.com/photos/14615262/pexels-photo-14615262.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Technician polishing reflective dark car surface with machine polisher",
  },
  {
    id: "gal-10",
    frameCode: "FRM // 10",
    title: "Nocturnal Street Velocity Validation",
    category: "Night & Track",
    caption: "Night-time urban dynamic shakedown evaluating damper compliance and acoustic poise.",
    technicalNote: "Panning 1/30s // VLT-04 Spectre Study",
    imageUrl:
      "https://images.pexels.com/photos/35319488/pexels-photo-35319488.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Sleek black performance coupe in motion on illuminated city street at night",
    featuredSpan: "wide",
    relatedVehicleId: "vlt-04-spectre-tourer",
  },
  {
    id: "gal-11",
    frameCode: "FRM // 11",
    title: "Smoked Palladium Directional Forging",
    category: "Wheels & Brakes",
    caption: "CNC-pocketed spoke architecture machined from aerospace-grade 6061-T6 aluminium.",
    technicalNote: "Forged Monoblock // VLT-02 Spec",
    imageUrl:
      "https://images.pexels.com/photos/20435110/pexels-photo-20435110.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Detailed close-up of forged multi-spoke alloy wheel rim",
    relatedVehicleId: "vlt-02-monolith-v8",
  },
  {
    id: "gal-12",
    frameCode: "FRM // 12",
    title: "Closed-Circuit Thermal Endurance Run",
    category: "Night & Track",
    caption: "Sustained high-load track testing verifying charge-air temperatures and brake fade resistance.",
    technicalNote: "200mm Telephoto // Track Validation",
    imageUrl:
      "https://images.pexels.com/photos/36417481/pexels-photo-36417481.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Performance supercar at speed on race track",
    relatedVehicleId: "vlt-03-apex-carbon",
  },
  {
    id: "gal-13",
    frameCode: "FRM // 13",
    title: "Tactile Driver Steering Interface",
    category: "Atelier Interiors",
    caption: "Re-contoured steering rim with anodized billet rotary dials and magnetic paddles.",
    technicalNote: "Driver Ergonomics // Cockpit Detail",
    imageUrl:
      "https://images.pexels.com/photos/39004462/pexels-photo-39004462.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Close-up of luxury sports car steering wheel and cockpit controls",
    relatedVehicleId: "vlt-04-spectre-tourer",
  },
  {
    id: "gal-14",
    frameCode: "FRM // 14",
    title: "Linear-Lit Inspection Studio Bay",
    category: "Conceptual Builds",
    caption: "VLT-04 Spectre Night Tourer undergoing final panel-gap and satin PPF inspection.",
    technicalNote: "Inspection Bay 02 // Stealth Satin PPF",
    imageUrl:
      "https://images.pexels.com/photos/6872595/pexels-photo-6872595.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Black performance car parked beneath bright geometric garage lights",
    relatedVehicleId: "vlt-04-spectre-tourer",
  },
  {
    id: "gal-15",
    frameCode: "FRM // 15",
    title: "Precision Mechanical Inspection",
    category: "Powertrain & Workshop",
    caption: "Torque-sequenced fastener verification and pre-delivery mechanical audit.",
    technicalNote: "Assembly Room // Metrology & Calibration",
    imageUrl:
      "https://images.pexels.com/photos/36281956/pexels-photo-36281956.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Technician inspecting luxury sports car inside modern clean workshop",
  },
  {
    id: "gal-16",
    frameCode: "FRM // 16",
    title: "Crimson Optical Blade Signature",
    category: "Night & Track",
    caption: "Restrained LED rear light blade cutting through obsidian bodywork at night.",
    technicalNote: "Nocturnal Study // Optical Detail",
    imageUrl:
      "https://images.pexels.com/photos/6872165/pexels-photo-6872165.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Illuminated red rear taillight on black sports car in dark setting",
    relatedVehicleId: "vlt-04-spectre-tourer",
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    index: "01",
    title: "Mechanical Integrity First",
    subtitle: "Powertrain & Chassis Harmony",
    description:
      "Output figures mean nothing without thermal headroom, predictable damping, and linear braking modulation. Every power upgrade is matched by corresponding cooling and kinematic reinforcement.",
  },
  {
    index: "02",
    title: "Aerodynamic Restraint",
    subtitle: "Form Guided by Boundary Airflow",
    description:
      "We reject theatrical wings and non-functional vents. Every composite splitter, louvre, and diffuser strake is proportioned to respect the donor silhouette while measurably improving high-speed stability.",
  },
  {
    index: "03",
    title: "Material Honesty",
    subtitle: "Authentic Metals, Carbon & Hides",
    description:
      "If a component looks like titanium, it is Grade 2 titanium. If a paddle feels cool to the touch, it is CNC-milled billet aluminium. Zero hydro-dipped imitations; zero synthetic shortcuts.",
  },
];

export const STUDIO_PROCESS_STAGES = [
  {
    step: "PHASE 01",
    title: "3D Metrology & Baseline Audit",
    description:
      "Every conceptual commission begins with sub-millimetre white-light 3D scanning, ultrasonic paint mapping, and baseline chassis/powertrain diagnostics to establish an exact engineering datum.",
  },
  {
    step: "PHASE 02",
    title: "Digital Twin & Material Specification",
    description:
      "Exterior aero geometry, forged wheel offsets, and interior hide palettes are rendered on a 1:1 digital twin alongside physical carbon weaves, anodized metal tokens, and leather swatches.",
  },
  {
    step: "PHASE 03",
    title: "Autoclave, CNC & Atelier Fabrication",
    description:
      "Pre-preg carbon components cure under vacuum pressure while 5-axis mills machine bespoke brackets and wheels. Simultaneously, master trimmers pattern hides and stitch cockpit panels.",
  },
  {
    step: "PHASE 04",
    title: "Kinematic Setup & Optical Encapsulation",
    description:
      "Following torque-sequenced assembly, the vehicle undergoes corner-weight balancing, multi-map dyno/track calibration, and multi-stage optical clearcoat finishing inside inspection bays.",
  },
];
