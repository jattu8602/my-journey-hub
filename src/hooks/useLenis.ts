import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let activeLenis: Lenis | undefined;

export function scrollToPageTarget(target?: HTMLElement, smooth = false) {
  if (activeLenis) {
    activeLenis.scrollTo(target ?? 0, { offset: target ? -86 : 0, immediate: !smooth, force: true });
  } else if (target) {
    target.scrollIntoView({ block: 'start' });
  } else {
    window.scrollTo(0, 0);
  }
}

export function useLenis() {
  useEffect(() => {
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({ lerp: 0.12, smoothWheel: true });
      activeLenis = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (seconds: number) => lenis.raf(seconds * 1000);
      gsap.ticker.add(tick);
      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        if (activeLenis === lenis) activeLenis = undefined;
      };
    });
    return () => motion.revert();
  }, []);
}
