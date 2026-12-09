'use client';

import { useSyncExternalStore } from 'react';
import type * as ThreeNS from 'three';
import type { ResolvedGraphicsQuality } from '@/components/ThemeProvider';

function hasWebGLFeature(): boolean {
  if (typeof window === 'undefined') return false;
  return 'WebGLRenderingContext' in window || 'WebGL2RenderingContext' in window;
}

const emptySubscribe = () => () => {};

/**
 * Lightweight SSR-safe capability check during hydration so WebGL contexts are
 * never synchronously initialized on the main thread during initial React render.
 */
export function useWebGLSupport(): boolean {
  return useSyncExternalStore(emptySubscribe, hasWebGLFeature, () => false);
}

export interface QualityPresetConfig {
  dprCap: number;
  frameIntervalMs: number;
  particleFactor: number;
  antialias: boolean;
}

export function getQualityPreset(quality: ResolvedGraphicsQuality): QualityPresetConfig {
  switch (quality) {
    case 'ultra':
      return { dprCap: 1.75, frameIntervalMs: 16, particleFactor: 1.0, antialias: true };
    case 'high':
      return { dprCap: 1.4, frameIntervalMs: 22, particleFactor: 0.75, antialias: true };
    case 'balanced':
      return { dprCap: 1.15, frameIntervalMs: 32, particleFactor: 0.5, antialias: false };
    case 'performance':
    default:
      return { dprCap: 1.0, frameIntervalMs: 48, particleFactor: 0.28, antialias: false };
  }
}

/**
 * Explicitly dispose WebGLRenderer and release GPU context slot when unmounting offscreen 3D sections.
 */
export function disposeRendererSafely(renderer: ThreeNS.WebGLRenderer) {
  try {
    const gl = renderer.getContext();
    renderer.dispose();
    if (gl && typeof gl.getExtension === 'function') {
      const ext = gl.getExtension('WEBGL_lose_context');
      if (ext) ext.loseContext();
    }
    if (renderer.domElement.parentNode) {
      renderer.domElement.parentNode.removeChild(renderer.domElement);
    }
  } catch {
    // Ignore context teardown errors during unmount
  }
}
