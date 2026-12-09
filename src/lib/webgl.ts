'use client';

import { useSyncExternalStore } from 'react';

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
