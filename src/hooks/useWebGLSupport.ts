import { useEffect, useState } from 'react';

export function useWebGLSupport(): { supported: boolean; isMobile: boolean } {
  const [state, setState] = useState<{ supported: boolean; isMobile: boolean }>(() => {
    if (typeof window === 'undefined') {
      return { supported: true, isMobile: false };
    }
    let supported = false;
    try {
      const canvas = document.createElement('canvas');
      supported = Boolean(
        window.WebGLRenderingContext &&
          (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl')),
      );
    } catch {
      supported = false;
    }
    const isMobile = window.innerWidth < 768;
    return { supported, isMobile };
  });

  useEffect(() => {
    const onResize = () => {
      setState((prev) => {
        const isMobile = window.innerWidth < 768;
        return prev.isMobile === isMobile ? prev : { ...prev, isMobile };
      });
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return state;
}
