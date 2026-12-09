'use client';

import React, { useEffect, useRef } from 'react';
import { usePortfolioPrefs } from './ThemeProvider';

/**
 * Lightweight Custom Futuristic Holographic Cursor:
 * - Uses pure SVG/HTML refs + requestAnimationFrame transform-only positioning
 * - Zero React rerenders on pointermove, zero forced layout reflows
 * - Auto-disabled on touch devices, reduced motion, or text inputs
 */
export function HolographicCursor() {
  const { reducedMotion } = usePortfolioPrefs();
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);
  const rippleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    if (isCoarse) return;

    const root = rootRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const labelEl = labelRef.current;
    const arrowEl = arrowRef.current;
    const rippleEl = rippleRef.current;
    if (!root || !dot || !ring || !labelEl || !arrowEl || !rippleEl) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let mode: 'default' | 'interactive' | 'project' | 'text' = 'default';
    let rafId = 0;

    const applyModeClasses = (nextMode: typeof mode) => {
      if (mode === nextMode) return;
      mode = nextMode;

      if (mode === 'text') {
        root.style.opacity = '0';
        return;
      }

      root.style.opacity = visible ? '1' : '0';
      if (mode === 'project') {
        ring.style.width = '74px';
        ring.style.height = '32px';
        ring.style.borderRadius = '8px';
        ring.style.borderColor = '#00e5ff';
        ring.style.backgroundColor = 'rgba(0, 229, 255, 0.14)';
        labelEl.style.opacity = '1';
        arrowEl.style.opacity = '0';
        dot.style.opacity = '0';
      } else if (mode === 'interactive') {
        ring.style.width = '42px';
        ring.style.height = '42px';
        ring.style.borderRadius = '9999px';
        ring.style.borderColor = '#00e5ff';
        ring.style.backgroundColor = 'rgba(0, 229, 255, 0.08)';
        labelEl.style.opacity = '0';
        arrowEl.style.opacity = '1';
        dot.style.opacity = '1';
      } else {
        ring.style.width = '30px';
        ring.style.height = '30px';
        ring.style.borderRadius = '9999px';
        ring.style.borderColor = 'rgba(0, 229, 255, 0.72)';
        ring.style.backgroundColor = 'transparent';
        labelEl.style.opacity = '0';
        arrowEl.style.opacity = '0';
        dot.style.opacity = '1';
      }
    };

    const tick = () => {
      rafId = 0;
      if (!visible || mode === 'text') return;

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      ringX += (mouseX - ringX) * 0.28;
      ringY += (mouseY - ringY) * 0.28;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;

      if (Math.abs(mouseX - ringX) > 0.35 || Math.abs(mouseY - ringY) > 0.35) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const scheduleTick = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        visible = true;
        ringX = mouseX;
        ringY = mouseY;
        root.style.opacity = '1';
      }
      const target = e.target as Element | null;
      if (target) {
        if (target.closest('input, textarea, select, [contenteditable="true"]')) {
          applyModeClasses('text');
        } else if (target.closest('[data-cursor="project"]')) {
          applyModeClasses('project');
        } else if (target.closest('a, button, [role="tab"], [role="button"]')) {
          applyModeClasses('interactive');
        } else {
          applyModeClasses('default');
        }
      }
      scheduleTick();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || mode === 'text') return;
      rippleEl.style.transition = 'none';
      rippleEl.style.opacity = '0.8';
      rippleEl.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%) scale(0.45)`;
      // Force one style read cleanly outside scroll path so ripple restarts immediately
      void rippleEl.offsetWidth;
      rippleEl.style.transition = 'transform 300ms ease-out, opacity 300ms ease-out';
      rippleEl.style.opacity = '0';
      rippleEl.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%) scale(1.75)`;
    };

    const onLeave = () => {
      visible = false;
      root.style.opacity = '0';
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('blur', onLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('blur', onLeave);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[95] hidden opacity-0 transition-opacity duration-150 lg:block"
    >
      {/* Central Precision Photon Dot (0ms lag) */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#00e5ff] shadow-[0_0_8px_#00e5ff]"
        style={{ willChange: 'transform' }}
      />

      {/* Outer Holographic Targeting Reticle / Project Frame */}
      <div
        ref={ringRef}
        className="fixed left-0 top-0 flex h-[30px] w-[30px] items-center justify-center rounded-full border border-[#00e5ff]/75 transition-[width,height,border-radius,background-color] duration-150"
        style={{ willChange: 'transform' }}
      >
        <span
          ref={labelRef}
          className="font-mono-code text-[10px] font-bold tracking-[0.2em] text-[#78e8ff] opacity-0 transition-opacity duration-100"
        >
          VIEW
        </span>
        <span
          ref={arrowRef}
          className="absolute -right-2 -top-2 font-mono-code text-[10px] font-bold text-[#00e5ff] opacity-0 transition-opacity duration-100"
        >
          ↗
        </span>
      </div>

      {/* Click Pulse Ripple */}
      <div
        ref={rippleRef}
        className="fixed left-0 top-0 h-8 w-8 rounded-full border border-[#00e5ff] opacity-0"
        style={{ willChange: 'transform, opacity' }}
      />
    </div>
  );
}
