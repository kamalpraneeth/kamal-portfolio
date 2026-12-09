# Batchu Kamal Praneeth — Engineering Universe (3D Portfolio)

Full-screen interactive 3D engineering exhibition presenting verified AI/ML platforms, Hybrid RAG & Agentic AI architectures, cloud & DevOps automation, Microsoft Power BI analytics, ServiceNow AIOps, and Spring Boot microservices — engineered on a strict **₹0 additional budget**.

Live Production URL: [https://kamal-portfolio-one-beta.vercel.app/](https://kamal-portfolio-one-beta.vercel.app/)

## Architecture & Creative Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript (`strict`), Tailwind CSS v4
- **Persistent 3D Engine (`EngineeringUniverseCanvas`):** Lean procedural `Three.js` WebGL environment across `100dvh` featuring brushed metallic gimbal rings, an inner octahedral core with a custom GLSL Fresnel/scanline shader, 6 spatial domain assemblies connected via curved `TubeGeometry` pathways with animated data packets, and an instanced 3D coordinate lattice — synchronized smoothly with scroll progress & pointer parallax without blocking native scrolling
- **Interactive Motion (`GSAP` + `ScrollTrigger`):** Non-blocking chapter progress tracking (`CHAPTER 01`–`07`) with `visibilitychange`, `webglcontextlost`, adaptive DPR, GPU resource disposal, and static SVG architectural fallback (`Reduced Motion` / WebGL unavailable)
- **Chapter 04 Interactive Topologies (`ArchitectureScene3D`):** Orbit-controllable Three.js service (`Octahedron`), database (`Cylinder`), AI model (`Icosahedron`), and cloud/infra (`Hexagonal Prism`) visualizer with directional packet flow + 2D schematic switcher
- **Dual Themes & Accessibility:** Obsidian Dark & Light Silver Studio (`html[data-theme]`), WCAG 2.2 AA semantics, `Ctrl+K` Command Palette, Recruiter Executive Mode, Reduce Motion toggle
- **Ask KAI (`/api/kai`):** Grounded server endpoint supporting optional Groq free-tier API (`GROQ_API_KEY`) with prompt-injection screening, IP rate limits, caching, timeout handling, and deterministic local fallback

## Verification Commands

```bash
npm install
npm run typecheck
npm run lint
npm run test
npm run build
```
