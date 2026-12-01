import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let globalLenis = null;

export function getLenis() {
  return globalLenis;
}

export function stopLenis() {
  if (globalLenis) {
    globalLenis.stop();
  }
}

export function startLenis() {
  if (globalLenis) {
    globalLenis.start();
  }
}

export function resetLenis() {
  if (globalLenis) {
    globalLenis.stop();
    globalLenis.scrollTo(0, { immediate: true, force: true });
    globalLenis.start();
  }
}

export function useLenis() {
  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lenis = null;
    let update;

    const configureLenis = () => {
      if (lenis) {
        lenis.destroy();
        gsap.ticker.remove(update);
        if (globalLenis === lenis) globalLenis = null;
        window.__lenis = null;
        lenis = null;
      }

      // Native scrolling avoids smoothing motion when the user requests less motion.
      if (motionPreference.matches) return;

      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        smoothTouch: false,
        touchMultiplier: 2,
      });

      globalLenis = lenis;
      window.__lenis = lenis;

      lenis.on('scroll', ScrollTrigger.update);

      // Synchronize Lenis with GSAP's ticker when motion is allowed.
      update = (time) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(update);
      // Keep GSAP's default lag compensation. Calling lagSmoothing(0) disables
      // its catch-up behavior and can turn intermittent stalls into jumps.
    };

    configureLenis();
    motionPreference.addEventListener?.('change', configureLenis);

    return () => {
      motionPreference.removeEventListener?.('change', configureLenis);
      if (lenis) {
        if (globalLenis === lenis) {
          globalLenis = null;
          window.__lenis = null;
        }
        lenis.destroy();
        gsap.ticker.remove(update);
      }
    };
  }, []);
}
