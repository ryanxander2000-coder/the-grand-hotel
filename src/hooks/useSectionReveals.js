import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

function useSectionReveals(experienceRef, menuSectionRef) {
  useGSAP(() => {
    const section = experienceRef.current;
    if (!section) return;

    gsap.from(section.querySelectorAll('.experience-reveal'), {
      y: 18,
      opacity: 0,
      duration: 0.7,
      stagger: 0.12,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        once: true
      }
    });
  }, { scope: experienceRef });

  useGSAP(() => {
    const section = menuSectionRef.current;
    if (!section) return;

    const timeline = gsap.timeline({
      defaults: { ease: 'power2.out' },
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        once: true
      }
    });

    timeline
      .from(section.querySelectorAll('.menu-reveal-copy'), {
        y: 18,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12
      })
      .from(section.querySelector('.menu-reveal-image'), {
        y: 18,
        opacity: 0,
        duration: 0.8
      }, '<0.12');
  }, { scope: menuSectionRef });
}

export default useSectionReveals;
