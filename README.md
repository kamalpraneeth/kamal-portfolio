# Batchu Kamal Praneeth — 3D Engineering Portfolio

Interactive 3D engineering portfolio showcasing production-minded AI/ML systems, Hybrid RAG & Agentic AI platforms, cloud & DevOps automation, Microsoft Power BI analytics, ServiceNow AIOps, and polyglot backend microservices — engineered on a strict **₹0 additional budget**.

Live URL: [https://kamal-portfolio-one-beta.vercel.app/](https://kamal-portfolio-one-beta.vercel.app/)

## Architecture & Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS v4
- **Interactive 3D Graphics:** Three.js, `@react-three/fiber`, `@react-three/drei`, custom GLSL Fresnel shader (`EngineeringCore3D`), viewport `IntersectionObserver` + tab visibility lifecycle pause, adaptive DPR, and static fallback (`StaticEngineeringCore` / 2D SVG) for reduced motion or WebGL unavailability
- **UI & Access:** Dual Obsidian Dark / Light Studio theme, WCAG 2.2 AA semantics & keyboard navigation, `Ctrl+K` Command Palette, Recruiter Executive Summary Mode, Reduce Motion toggle
- **AI Assistant (Ask KAI):** Next.js serverless route (`/api/kai`) supporting optional Groq free-tier API (`GROQ_API_KEY`) with prompt-injection screening, IP rate limiting, response caching, timeout handling, and deterministic portfolio-grounded local fallback
- **Security Headers:** Configured in `vercel.json` (`CSP`, `HSTS`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`)
- **Zero-Cost Guarantee:** ₹0 extra hosting, font (`next/font/google`), icon (`lucide-react`), or 3D asset cost

## Projects Highlighted

1. **PredictIQ** — Enterprise Predictive Analytics & Cloud Intelligence Platform (`predictiq-cloud-analytics.onrender.com`)
2. **EKIA** — Enterprise Knowledge Intelligence Assistant (`enterprise-knowledge-intelligence-a.vercel.app`)
3. **Enterprise AI ServiceNow Operations Platform** (`enterprise-ai-servicenow-platform.vercel.app`)
4. **AI Customer Support Platform** (`ai-support-platform-2xnp.onrender.com`)
5. **P2P & Payroll Microservices Platform** (`p2p-payroll-platform.vercel.app`)

## Local Verification Commands

```bash
npm install
npm run typecheck
npm run lint
npm run test
npm run build
```
