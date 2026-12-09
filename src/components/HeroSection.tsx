'use client';

import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, ChevronDown, Download, GraduationCap, Mail, Play } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '@/data/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { usePortfolioPrefs } from './ThemeProvider';

export function HeroSection() {
  const { theme, reducedMotion } = usePortfolioPrefs();
  const isDark = theme === 'dark';
  const leftWingRef = useRef<HTMLDivElement>(null);
  const rightWingRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);

  // Smooth rAF pointer parallax mutating ONLY leaf GPU transforms (zero CSS variable cascade / styleLayout reflow!)
  useEffect(() => {
    if (reducedMotion) return;
    let disposed = false;
    let nx = 0;
    let ny = 0;
    let rafId = 0;

    const applyParallax = () => {
      rafId = 0;
      if (disposed || window.innerWidth < 1024) return;
      if (leftWingRef.current) {
        leftWingRef.current.style.transform = `perspective(1000px) rotateY(22deg) translate3d(${(nx * 8).toFixed(1)}px, ${(ny * 5).toFixed(1)}px, 0)`;
      }
      if (rightWingRef.current) {
        rightWingRef.current.style.transform = `perspective(1000px) rotateY(-22deg) translate3d(${(nx * 8).toFixed(1)}px, ${(ny * 5).toFixed(1)}px, 0)`;
      }
      if (centerRef.current) {
        centerRef.current.style.transform = `perspective(1400px) translate3d(${(nx * 4).toFixed(1)}px, ${(ny * 3).toFixed(1)}px, 0)`;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || window.innerWidth < 1024 || window.scrollY > window.innerHeight * 0.7) {
        return;
      }
      nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      if (!rafId) rafId = requestAnimationFrame(applyParallax);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [reducedMotion]);

  return (
    <section
      id="home"
      aria-label="Hero Holographic Laboratory"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-between overflow-hidden px-3 pt-20 pb-4 sm:px-6 lg:block lg:p-0"
    >
      <div
        className="relative mx-auto flex min-h-[calc(100dvh-5.5rem)] w-full max-w-[1680px] flex-col items-center justify-between lg:h-[100dvh] lg:min-h-[680px]"
      >
        {/* LEFT FLOATING HOLOGRAPHIC NEURAL BRAIN WING (Desktop coords: 1–17% X, 26–60% Y) */}
        <div
          ref={leftWingRef}
          aria-hidden="true"
          className="pointer-events-none hidden lg:block lg:absolute lg:left-[1%] lg:top-[26%] lg:h-[34%] lg:w-[16%]"
          style={{ transform: 'perspective(1000px) rotateY(22deg)', willChange: 'transform' }}
        >
          <div className="relative h-full w-full overflow-hidden rounded-xl border border-[#00e5ff]/50 bg-[#05182d]/62 p-2 shadow-[0_0_24px_rgba(0,229,255,0.2)]">
            <span className="pointer-events-none absolute left-1.5 top-1.5 h-3.5 w-3.5 border-l-2 border-t-2 border-[#78e8ff]" />
            <span className="pointer-events-none absolute right-1.5 top-1.5 h-3.5 w-3.5 border-r-2 border-t-2 border-[#00e5ff]" />
            <span className="pointer-events-none absolute bottom-1.5 left-1.5 h-3.5 w-3.5 border-b-2 border-l-2 border-[#00e5ff]" />
            <span className="pointer-events-none absolute bottom-1.5 right-1.5 h-3.5 w-3.5 border-b-2 border-r-2 border-[#8b5cf6]" />
            <img
              src="/assets/lab/neural-brain.webp"
              alt=""
              width={720}
              height={720}
              className={`h-full w-full object-contain ${
                isDark ? 'mix-blend-screen opacity-95' : 'opacity-85'
              } ${!reducedMotion ? 'animate-[pulse_5s_ease-in-out_infinite]' : ''}`}
            />
          </div>
        </div>

        {/* RIGHT FLOATING HOLOGRAPHIC EXPLODED AI PROCESSOR WING (Desktop coords: 85–99% X, 31–60% Y) */}
        <div
          ref={rightWingRef}
          aria-hidden="true"
          className="pointer-events-none hidden lg:block lg:absolute lg:right-[1%] lg:top-[30%] lg:h-[31%] lg:w-[15.5%]"
          style={{ transform: 'perspective(1000px) rotateY(-22deg)', willChange: 'transform' }}
        >
          <div className="relative h-full w-full overflow-hidden rounded-xl border border-[#8b5cf6]/45 bg-[#06152c]/62 p-2 shadow-[0_0_24px_rgba(139,92,246,0.2)]">
            <span className="pointer-events-none absolute left-1.5 top-1.5 h-3.5 w-3.5 border-l-2 border-t-2 border-[#00e5ff]" />
            <span className="pointer-events-none absolute right-1.5 top-1.5 h-3.5 w-3.5 border-r-2 border-t-2 border-[#78e8ff]" />
            <span className="pointer-events-none absolute bottom-1.5 left-1.5 h-3.5 w-3.5 border-b-2 border-l-2 border-[#8b5cf6]" />
            <span className="pointer-events-none absolute bottom-1.5 right-1.5 h-3.5 w-3.5 border-b-2 border-r-2 border-[#00e5ff]" />
            <img
              src="/assets/lab/ai-processor.webp"
              alt=""
              width={720}
              height={720}
              className={`h-full w-full object-contain ${
                isDark ? 'mix-blend-screen opacity-95' : 'opacity-85'
              } ${!reducedMotion ? 'animate-[pulse_6s_ease-in-out_infinite]' : ''}`}
            />
          </div>
        </div>

        {/* CENTRAL WIDE CURVED DOUBLE-LAYER HOLOGRAPHIC GLASS DISPLAY (Desktop coords: 15–85% X, 13–77% Y) */}
        <div
          ref={centerRef}
          className="relative z-10 flex w-full max-w-[660px] flex-1 flex-col items-center justify-center lg:absolute lg:left-[15%] lg:top-[13%] lg:h-[64%] lg:w-[70%] lg:max-w-none"
          style={{ willChange: 'transform' }}
        >
          {/* Chamfered Curved Double-Layer Glass Chassis (Matches Reference Bevels, Violet Corners & Inner Grid) */}
          <div className="relative flex w-full flex-col items-center justify-center px-6 pt-10 pb-8 sm:px-10 sm:py-9 lg:h-full lg:px-14 lg:py-8">
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 660"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            >
              <defs>
                <linearGradient id="glassPaneFill" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={isDark ? '#0b2b4d' : '#ffffff'} stopOpacity={isDark ? '0.42' : '0.78'} />
                  <stop offset="50%" stopColor={isDark ? '#061a32' : '#eef5fc'} stopOpacity={isDark ? '0.32' : '0.74'} />
                  <stop offset="100%" stopColor={isDark ? '#0a1b3d' : '#dbeafe'} stopOpacity={isDark ? '0.44' : '0.82'} />
                </linearGradient>
                <linearGradient id="glassRimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#78e8ff" stopOpacity="0.95" />
                  <stop offset="35%" stopColor="#00e5ff" stopOpacity="0.65" />
                  <stop offset="68%" stopColor="#8b5cf6" stopOpacity="0.88" />
                  <stop offset="100%" stopColor="#00e5ff" stopOpacity="0.95" />
                </linearGradient>
                <linearGradient id="glassOuterBevel" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.72" />
                  <stop offset="45%" stopColor="#4169e1" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#00e5ff" stopOpacity="0.85" />
                </linearGradient>
                <radialGradient id="bottomEmitterBloom" cx="50%" cy="100%" r="46%">
                  <stop offset="0%" stopColor="#00e5ff" stopOpacity={isDark ? '0.42' : '0.2'} />
                  <stop offset="60%" stopColor="#4169e1" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Outer Depth Double-Glass Silhouette (slightly curved top/bottom horizontal rails + chamfered corners) */}
              <path
                d="M 64,12 Q 600,32 1136,12 L 1188,64 L 1188,596 L 1136,648 Q 600,628 64,648 L 12,596 L 12,64 Z"
                fill="none"
                stroke="url(#glassOuterBevel)"
                strokeWidth="3.8"
              />

              {/* Primary Curved Chamfered Holographic Glass Slab */}
              <path
                d="M 74,24 Q 600,42 1126,24 L 1172,70 L 1172,590 L 1126,636 Q 600,618 74,636 L 28,590 L 28,70 Z"
                fill="url(#glassPaneFill)"
                stroke="url(#glassRimGrad)"
                strokeWidth="3.0"
              />

              {/* Subtle Bottom Projection Light Bloom onto Glass Surface */}
              <path
                d="M 74,24 Q 600,42 1126,24 L 1172,70 L 1172,590 L 1126,636 Q 600,618 74,636 L 28,590 L 28,70 Z"
                fill="url(#bottomEmitterBloom)"
              />

              {/* Diagonal Studio Glass Specular Reflection Sheen */}
              <polygon
                points="90,32 340,34 150,620 40,590"
                fill={isDark ? '#78e8ff' : '#ffffff'}
                fillOpacity={isDark ? '0.045' : '0.18'}
              />

              {/* Inner Corner Tech Brackets & Fine Grid Accents on Flanking Sides */}
              <path
                d="M 88,92 L 138,44 L 220,44 M 1112,92 L 1062,44 L 980,44 M 88,568 L 138,616 L 240,616 M 1112,568 L 1062,616 L 960,616"
                fill="none"
                stroke="#00e5ff"
                strokeOpacity="0.7"
                strokeWidth="2"
              />
              <g stroke="#78e8ff" strokeOpacity="0.16" strokeWidth="1">
                <line x1="65" y1="180" x2="185" y2="180" />
                <line x1="65" y1="240" x2="155" y2="240" />
                <line x1="65" y1="300" x2="175" y2="300" />
                <line x1="1015" y1="180" x2="1135" y2="180" />
                <line x1="1045" y1="240" x2="1135" y2="240" />
                <line x1="1025" y1="300" x2="1135" y2="300" />
              </g>
            </svg>

            {/* Real Accessible HTML Identity Overlay inside Central Glass Panel (§6 Exact Order) */}
            <div className="relative z-10 flex max-w-2xl flex-col items-center text-center">
              <p className="inline-flex items-center gap-2 font-mono-code text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)] sm:text-xs">
                <span aria-hidden="true" className="opacity-60">
                  (
                </span>
                {PORTFOLIO_PROFILE.availability}
                <span aria-hidden="true" className="opacity-60">
                  )
                </span>
              </p>

              <h1
                className={`mt-2 font-display text-3xl font-bold tracking-tight sm:text-5xl lg:text-[3.35rem] ${
                  isDark ? 'text-white' : 'text-[#041022]'
                }`}
                style={{
                  textShadow: isDark
                    ? '0 0 28px rgba(0, 229, 255, 0.25)'
                    : '0 2px 14px rgba(2, 132, 199, 0.14)',
                }}
              >
                {PORTFOLIO_PROFILE.name}
              </h1>

              <p className="mt-2 font-display text-lg font-semibold text-[var(--accent)] sm:text-2xl">
                {PORTFOLIO_PROFILE.title}
              </p>

              <p
                className={`mt-3 max-w-xl text-sm leading-relaxed sm:text-base ${
                  isDark ? 'text-[#e6f0fa]' : 'text-[#1e2f44]'
                }`}
              >
                {PORTFOLIO_PROFILE.heroStatement}
              </p>

              <p
                className={`mt-2.5 inline-flex max-w-lg items-start justify-center gap-2 text-xs leading-relaxed sm:text-sm ${
                  isDark ? 'text-[#cbd9ea]' : 'text-[#334863]'
                }`}
              >
                <GraduationCap
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>
                  2026 B.Tech Computer Science and Engineering
                  <br className="hidden sm:inline" /> (Artificial Intelligence &amp; Machine
                  Learning) Graduate.
                </span>
              </p>

              {/* Primary Action Buttons */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-[#00e5ff] px-5 py-2.5 text-xs font-bold text-[#030712] shadow-[0_0_24px_rgba(0,229,255,0.42)] transition hover:brightness-110 sm:px-6 sm:text-sm"
                >
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  Explore Projects
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={PORTFOLIO_PROFILE.resumeUrl}
                  download={PORTFOLIO_PROFILE.resumeFile}
                  className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold backdrop-blur-md transition sm:px-6 sm:text-sm ${
                    isDark
                      ? 'border-[#00e5ff]/60 bg-[#051428]/70 text-white hover:border-[#00e5ff] hover:bg-[#051428]'
                      : 'border-[#0369a1]/45 bg-white/85 text-[#030712] hover:border-[#0369a1]'
                  }`}
                >
                  <Download className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  Download Resume
                </a>
              </div>

              {/* Secondary Clean Icon Links */}
              <div
                className={`mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium sm:text-sm ${
                  isDark ? 'text-[#d5dce8]' : 'text-[#1e2f44]'
                }`}
              >
                <a
                  href={PORTFOLIO_PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-[var(--accent)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  GitHub
                </a>
                <span aria-hidden="true" className="opacity-35">
                  |
                </span>
                <a
                  href={PORTFOLIO_PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-[var(--accent)]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  LinkedIn
                </a>
                <span aria-hidden="true" className="opacity-35">
                  |
                </span>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 transition hover:text-[var(--accent)]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Contact
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Compact Twin Hologram Strip (< lg only, zero desktop clutter) */}
        <div className="relative z-10 mt-3 grid w-full max-w-[440px] grid-cols-2 gap-3 lg:hidden">
          <div className="flex items-center gap-2.5 rounded-xl border border-[#00e5ff]/35 bg-[#06182c]/65 p-2.5 backdrop-blur-md">
            <img
              src="/assets/lab/neural-brain.webp"
              alt="Holographic Neural Brain Topology"
              width={56}
              height={56}
              className="h-12 w-12 shrink-0 rounded-lg object-contain mix-blend-screen"
            />
            <div className="min-w-0">
              <p className="font-mono-code text-[10px] font-semibold uppercase text-[#78e8ff]">
                AI / Neural
              </p>
              <p className="text-[11px] font-medium text-white">ML &amp; RAG Systems</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 rounded-xl border border-[#8b5cf6]/35 bg-[#06182c]/65 p-2.5 backdrop-blur-md">
            <img
              src="/assets/lab/ai-processor.webp"
              alt="Holographic Exploded AI Processor Stack"
              width={56}
              height={56}
              className="h-12 w-12 shrink-0 rounded-lg object-contain mix-blend-screen"
            />
            <div className="min-w-0">
              <p className="font-mono-code text-[10px] font-semibold uppercase text-[#a78bfa]">
                Architecture
              </p>
              <p className="text-[11px] font-medium text-white">Cloud &amp; Full-Stack</p>
            </div>
          </div>
        </div>

        {/* METALLIC CIRCULAR HOLOGRAPHIC PROJECTION PLATFORM (Blender Eevee Render, Desktop: 18–82% X, 72–96% Y) */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-[5] -mt-4 w-[92vw] max-w-[680px] lg:absolute lg:left-[18%] lg:top-[72%] lg:mt-0 lg:h-[24%] lg:w-[64%] lg:max-w-none"
        >
          {/* Upward Volumetric Light Curtain Cone bridging Projector Deck seamlessly into Glass Bottom */}
          <div
            className="pointer-events-none absolute -top-[42%] left-[12%] right-[12%] h-[78%]"
            style={{
              background: isDark
                ? 'linear-gradient(to top, rgba(0, 229, 255, 0.34) 0%, rgba(120, 232, 255, 0.14) 55%, rgba(0, 229, 255, 0) 100%)'
                : 'linear-gradient(to top, rgba(2, 132, 199, 0.18) 0%, transparent 100%)',
              clipPath: 'polygon(0% 0%, 100% 0%, 84% 100%, 16% 100%)',
            }}
          />
          {/* Additive cyan/violet floor bounce halo under platform */}
          <div
            className="absolute inset-x-[10%] bottom-[6%] h-[72%] rounded-full blur-2xl"
            style={{
              background: isDark
                ? 'radial-gradient(ellipse at center, rgba(0, 229, 255, 0.48) 0%, rgba(139, 92, 246, 0.26) 55%, transparent 100%)'
                : 'radial-gradient(ellipse at center, rgba(2, 132, 199, 0.24) 0%, transparent 75%)',
            }}
          />
          <img
            src="/assets/lab/projector-platform.webp"
            alt=""
            width={1400}
            height={560}
            decoding="async"
            className="relative h-full w-full object-contain object-bottom"
          />
        </div>

        {/* SUBTLE ANIMATED SCROLL INDICATOR (Horizontally centered ~93% viewport height) */}
        <div className="relative z-20 -mt-3 pb-1 lg:absolute lg:bottom-[3%] lg:left-1/2 lg:mt-0 lg:-translate-x-1/2 lg:pb-0">
          <a
            href="#projects"
            aria-label="Scroll down to Projects"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#00e5ff]/55 bg-[#041020]/85 text-[#78e8ff] shadow-[0_0_20px_rgba(0,229,255,0.3)] backdrop-blur-md transition hover:scale-110 hover:border-[#00e5ff] hover:text-white"
          >
            <ChevronDown className="h-5 w-5 animate-bounce" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
