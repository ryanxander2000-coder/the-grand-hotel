import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

function useHeroAnimation(heroRef, navigationRef) {
  useGSAP(() => {
    if (!navigationRef.current) return;

    gsap.timeline({
      defaults: { ease: 'power2.out' }
    })
      .from(navigationRef.current, {
        y: -12,
        opacity: 0,
        duration: 0.7
      })
      .from('.hero-entrance-eyebrow', {
        opacity: 0,
        duration: 0.45
      })
      .from('.hero-entrance-title-line', {
        yPercent: 105,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out'
      })
      .from('.hero-entrance-description', {
        y: 12,
        opacity: 0,
        duration: 0.55
      })
      .from('.hero-entrance-cta', {
        y: 8,
        opacity: 0,
        duration: 0.5,
        stagger: 0.12
      });
  }, { scope: heroRef });
}

export default useHeroAnimation;
