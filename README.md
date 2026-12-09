# Batchu Kamal Praneeth — AI/ML & Software Engineer Portfolio

Full-screen realistic 3D space portfolio built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, and Three.js using real public-domain NASA imagery on a strict **₹0 additional budget**.

Live Production URL: [https://kamal-portfolio-one-beta.vercel.app/](https://kamal-portfolio-one-beta.vercel.app/)

## Architecture & Visual Assets

- **Color Palette:** Deep Space `#02050C`, Midnight Navy `#081426`, Cosmic Blue `#244C78`, Ice Silver `#A7C7E7`, Starlight White `#F8FAFC`.
- **3D Orbital Horizon (`CosmicCanvas`):** Three.js WebGL full-viewport scene combining NASA Visible Earth terrain (`earth-day.webp`), satellite normal relief (`earth-normal.webp`), ocean specular mask (`earth-specular.webp`), transparent atmospheric cloud deck (`earth-clouds.webp`), Rayleigh ice-silver atmospheric scattering shader, Lunar Reconnaissance Orbiter Moon sphere (`moon-surface.webp`), Hubble Ultra Deep Field background plane (`deep-galaxies.webp`), and layered starfields.
- **Interactive 5-Planet Solar System (`ProjectSolarSystem`):** PBR textured planetary worlds for PredictIQ, EKIA, ServiceNow AIOps, AI Customer Support, and P2P & Payroll Microservices alongside accessible conventional navigation and real application screenshots.
- **System Architecture (`ArchitectureScene3D`):** Orbit-controllable Three.js topology visualizer (`Octahedron` Services, `Cylinder` Databases, `Icosahedron` AI Models, `Hexagonal Prism` Infra) + 2D schematic switcher.
- **Ask KAI (`/api/kai`):** Grounded portfolio assistant with optional Groq free-tier support (`GROQ_API_KEY`) and deterministic local fallback.

## Asset Licenses & Attribution (`₹0` Verified)

- **Earth Blue Marble, Normal, Specular, Cloud & Moon Maps:** NASA Visible Earth / Lunar Reconnaissance Orbiter imagery packaged under the [Three.js MIT License](https://github.com/mrdoob/three.js/blob/dev/LICENSE) (`examples/textures/planets/`).
- **Hubble Deep-Field Galaxies (`PIA12110`):** NASA, ESA, and the HUDF09 Team — Public Domain (`https://images.nasa.gov/details/PIA12110`).

## Verification Commands

```bash
npm install
npm run typecheck
npm run lint
npm run test
npm run build
```
