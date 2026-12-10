import { useLayoutEffect, useRef } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

const FLIGHT_DURATION_MS = 450;
const DESKTOP_QUERY = '(min-width: 768px)';
const ANCHOR_IDS = ['hero-cta-anchor', 'final-cta-anchor'];

// Anima il CTA della Navbar perché sembri "volare" da/verso gli altri CTA
// identici già visibili a schermo (Hero, sezione finale "Pronto a creare...")
// tramite tecnica FLIP, senza librerie. Il bottone in navbar resta nascosto
// finché uno di questi è in vista, e appare/vola quando nessuno lo è più.
// Attivo solo da tablet in su: su mobile il CTA vive nel menu hamburger,
// dove nasconderlo in base allo scroll confonderebbe più che aiutare.
export function useCtaFlip() {
  const navCtaRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const navCta = navCtaRef.current;
    const anchors = ANCHOR_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (!navCta || anchors.length === 0) return;

    const desktopQuery = window.matchMedia(DESKTOP_QUERY);
    const intersecting = new Map<Element, boolean>();
    let observer: IntersectionObserver | null = null;

    function flyTo(targetRect: DOMRect, visible: boolean) {
      const navRect = navCta!.getBoundingClientRect();
      const dx = targetRect.left - navRect.left;
      const dy = targetRect.top - navRect.top;
      const scaleX = targetRect.width / navRect.width;
      const scaleY = targetRect.height / navRect.height;

      navCta!.style.pointerEvents = visible ? '' : 'none';

      if (prefersReducedMotion) {
        navCta!.style.transition = 'none';
        navCta!.style.transform = 'none';
        navCta!.style.opacity = visible ? '1' : '0';
        return;
      }

      navCta!.style.transformOrigin = 'top left';

      if (visible) {
        // FLIP: salta istantaneamente alla posizione/misura del CTA appena
        // uscito dallo schermo, poi anima verso la posizione naturale in navbar.
        navCta!.style.transition = 'none';
        navCta!.style.transform = `translate(${dx}px, ${dy}px) scale(${scaleX}, ${scaleY})`;
        navCta!.style.opacity = '1';
        navCta!.getBoundingClientRect(); // forza il reflow prima di animare

        requestAnimationFrame(() => {
          navCta!.style.transition = `transform ${FLIGHT_DURATION_MS}ms ease`;
          navCta!.style.transform = 'none';
        });
      } else {
        // Anima dalla posizione naturale verso quella del CTA appena apparso, sparendo
        navCta!.style.transition = `transform ${FLIGHT_DURATION_MS}ms ease, opacity ${FLIGHT_DURATION_MS}ms ease`;
        navCta!.style.transform = `translate(${dx}px, ${dy}px) scale(${scaleX}, ${scaleY})`;
        navCta!.style.opacity = '0';
      }
    }

    function reset() {
      navCta!.style.transition = 'none';
      navCta!.style.transform = 'none';
      navCta!.style.opacity = '1';
      navCta!.style.pointerEvents = '';
    }

    function setup() {
      if (!desktopQuery.matches) {
        observer?.disconnect();
        observer = null;
        reset();
        return;
      }

      navCta!.style.transition = 'none';
      navCta!.style.transform = 'none';
      navCta!.style.opacity = '0';
      navCta!.style.pointerEvents = 'none';
      intersecting.clear();

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            intersecting.set(entry.target, entry.isIntersecting);
          }
          const anyVisible = Array.from(intersecting.values()).some(Boolean);
          const triggerEntry = entries[entries.length - 1];
          flyTo(triggerEntry.boundingClientRect, !anyVisible);
        },
        { threshold: 0 }
      );
      anchors.forEach((anchor) => observer!.observe(anchor));
    }

    setup();
    desktopQuery.addEventListener('change', setup);

    return () => {
      observer?.disconnect();
      desktopQuery.removeEventListener('change', setup);
    };
  }, [prefersReducedMotion]);

  return navCtaRef;
}
