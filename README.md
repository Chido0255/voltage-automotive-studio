# VOLTAGE — Automotive Performance Studio

> **"Engineering the extraordinary."**  
> Concept digital experience designed and engineered by **IAD Tech Limited**.

---

## 1. Project Overview

**VOLTAGE** is a fictional luxury automotive performance and bespoke customization studio website created as a flagship commercial portfolio demonstration for **IAD Tech Limited**.

The digital experience demonstrates architectural dark-studio art direction, disciplined typography, responsive engineering, and tactile conversion flows tailored for ultra-premium automotive, engineering, and specialist service brands.

### Conceptual & Ethical Transparency
- **Fictional Brand Showcase**: All vehicles (`VLT-01` through `VLT-05`), modifications, technical performance figures, lead times, and pricing guides are **illustrative conceptual demonstrations**.
- **No Fabricated Claims**: No real client commissions, third-party OEM certifications, or physical studio credentials are fabricated.
- **Zero Personal Data Collection**: The Consultation brief operates strictly in-memory on the client browser—no personal data is stored, persisted, or transmitted to any external server.

---

## 2. Visual & Brand Direction

- **Palette**: Deep Obsidian (`#07080A`), Architectural Graphite (`#101216`), Brushed Gunmetal (`#181B22`), Off-White Alabaster (`#F2F4F7`), Metallic Silver (`#A3AAB5`), and Restrained Caliper Red (`#D92525`).
- **Typography**:
  - **Display**: `Space Grotesk` — bold geometric proportions for monumental titles.
  - **Editorial Body**: `Inter` — high-legibility technical and narrative prose.
  - **Technical Metadata**: `JetBrains Mono` — chassis codes, frame counters, and illustrative specifications.

---

## 3. Technical Stack

- **Framework**: React 19 + TypeScript 5.9
- **Build Tool**: Vite 7 (`@vitejs/plugin-react` + `vite-plugin-singlefile`)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) + custom studio design tokens
- **Icons**: `lucide-react` + bespoke inline architectural SVGs
- **Routing**: Hash-synced client router (`#/`, `#/services`, `#/vehicles`, `#/about`, `#/gallery`, `#/consultation`) supporting browser history, deep-linking, static single-file previews, and zero-config CDN hosting

---

## 4. Key Pages & Interactive Features

1. **Homepage (`#/`)**
   - Full-bleed dark-studio hero with directional vignettes and discipline bar
   - Studio manifesto & precision engineering pillars
   - Interactive `VLT-01 Obsidian GT-RS` multi-angle spotlight
   - Six-discipline services overview with deep links
   - Interactive **Engineering Delta Studies** (`Stock Baseline` vs. `VOLTAGE Spec` toggle)
   - Curated 5-frame darkroom preview with Lightbox inspection
2. **Services (`#/services`)**
   - Six complete customization categories: *Performance Upgrades*, *Exterior Customization*, *Interior Customization*, *Wheel & Suspension Packages*, *Detailing & Finishing*, and *Custom Builds*
   - Clearly marked **Illustrative Guide Pricing**
   - Sticky discipline filter rail and multi-package **Specification Selector Tray** that carries selected packages directly into the Consultation brief
3. **Vehicles / Showcase (`#/vehicles`)**
   - Five fictional conceptual vehicle studies (`VLT-01` to `VLT-05`)
   - Interactive multi-frame vehicle gallery with full-screen Lightbox expansion
   - Architectural customization narratives, material highlights, and **Illustrative Technical Specifications**
4. **About (`#/about`)**
   - Studio philosophy (*Form Follows Mechanical Truth*), material craftsmanship matrix, four-phase studio workflow, and transparent IAD Tech Limited portfolio context
5. **Gallery (`#/gallery`)**
   - 16-frame curated automotive photography archive with live category filters (*Conceptual Builds*, *Wheels & Brakes*, *Atelier Interiors*, *Powertrain & Workshop*, *Night & Track*)
   - Keyboard-accessible full-screen Lightbox (`Escape`, `ArrowLeft`, `ArrowRight`) with direct links to related conceptual builds
6. **Consultation (`#/consultation`)**
   - Full client-side validation across Name, Email, Vehicle Type, Requested Service, Project Description, Illustrative Budget Range, and Preferred Contact Method
   - One-click sample brief populator + local in-memory reference dossier preview

---

## 5. Local Setup & Development

### Prerequisites
- **Node.js** `>= 18.x` (Node 20+ recommended)
- **npm** `>= 9.x`

### Installation & Commands

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Create optimized production bundle
npm run build

# 4. Preview production build locally
npm run preview
```

---

## 6. GitHub & Vercel Deployment Instructions

### Pushing to GitHub
```bash
git init
git add .
git commit -m "feat: initial release of VOLTAGE Automotive Performance Studio"
git branch -M main
git remote add origin https://github.com/<your-org>/voltage-performance-studio.git
git push -u origin main
```

### Deploying to Vercel
This repository includes a pre-configured `vercel.json` file.

1. Sign in to [Vercel](https://vercel.com/) and click **Add New → Project**.
2. Import your `voltage-performance-studio` GitHub repository.
3. Confirm the auto-detected settings:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**. Vercel will build and publish a live HTTPS URL automatically on every push to `main`.

---

*Concept digital experience by IAD Tech Limited.*
