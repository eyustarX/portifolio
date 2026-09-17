import { useEffect, useState } from 'react';

export interface DeviceCapabilities {
  canRender3D: boolean;
  isMobile: boolean;
  prefersReducedMotion: boolean;
}

function detectWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function useDeviceCapabilities(): DeviceCapabilities {
  const [capabilities, setCapabilities] = useState<DeviceCapabilities>({
    canRender3D: true,
    isMobile: false,
    prefersReducedMotion: false,
  });

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const webglSupported = detectWebGL();
    const lowCores = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2;

    const update = () => {
      const prefersReducedMotion = motionQuery.matches;
      const isMobile = mobileQuery.matches;
      // Use lightweight fallback if WebGL is missing, reduced motion is requested,
      // or device is a constrained mobile screen.
      const canRender3D = webglSupported && !prefersReducedMotion && !(isMobile && lowCores);
      setCapabilities({ canRender3D, isMobile, prefersReducedMotion });
    };

    update();
    motionQuery.addEventListener('change', update);
    mobileQuery.addEventListener('change', update);

    return () => {
      motionQuery.removeEventListener('change', update);
      mobileQuery.removeEventListener('change', update);
    };
  }, []);

  return capabilities;
}
