'use client';
import {useEffect} from 'react';

export default function Motion() {
  useEffect(() => {
    // Spotlight that follows the cursor on cards (cheap: two CSS variables).
    const onMove = e => {
      const card = e.target.closest?.('.spot'); if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointermove', onMove, {passive: true});

    // Header gets a solid glass background after scrolling.
    const header = document.querySelector('.header, .detail-header');
    const onScroll = () => header?.classList.toggle('scrolled', window.scrollY > 24);
    onScroll(); window.addEventListener('scroll', onScroll, {passive: true});

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis, frame, ctx, disposed = false;
    if (!reduce) {
      document.documentElement.classList.add('js-motion');
      Promise.all([import('lenis'), import('gsap'), import('gsap/ScrollTrigger')]).then(([{default: Lenis}, {gsap}, {ScrollTrigger}]) => {
        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);
        lenis = new Lenis({duration: 1.05, anchors: {offset: -80}});
        lenis.on('scroll', ScrollTrigger.update);
        const tick = t => { lenis.raf(t); frame = requestAnimationFrame(tick); };
        frame = requestAnimationFrame(tick);
        ctx = gsap.context(() => {
          if (document.querySelector('[data-hero]')) gsap.from('[data-hero] > *', {y: 34, opacity: 0, duration: 1, stagger: .09, ease: 'power3.out', delay: .1});
          gsap.utils.toArray('[data-reveal]').forEach(el => {
            gsap.fromTo(el, {y: 46, opacity: 0}, {y: 0, opacity: 1, duration: .95, ease: 'power3.out', scrollTrigger: {trigger: el, start: 'top 88%', once: true}});
          });
          gsap.utils.toArray('[data-stagger]').forEach(list => {
            gsap.fromTo(list.children, {y: 40, opacity: 0}, {y: 0, opacity: 1, duration: .8, stagger: .07, ease: 'power3.out', scrollTrigger: {trigger: list, start: 'top 85%', once: true}});
          });
          gsap.utils.toArray('[data-count]').forEach(el => {
            const end = parseFloat(el.dataset.count), o = {v: 0};
            gsap.to(o, {v: end, duration: 1.6, ease: 'power2.out', delay: .5, onUpdate: () => { el.textContent = Math.round(o.v); }});
          });
          gsap.utils.toArray('[data-parallax]').forEach(el => {
            gsap.to(el, {yPercent: -12, ease: 'none', scrollTrigger: {trigger: el, start: 'top bottom', end: 'bottom top', scrub: true}});
          });
        });
      });
    }
    return () => {
      disposed = true; cancelAnimationFrame(frame); lenis?.destroy(); ctx?.revert();
      document.removeEventListener('pointermove', onMove); window.removeEventListener('scroll', onScroll);
    };
  }, []);
  return null;
}
