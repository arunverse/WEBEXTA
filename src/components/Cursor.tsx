import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Disable on touch devices/mobile to optimize performance
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    const dot = dotRef.current;
    const trail = trailRef.current;

    if (!dot || !trail) return;

    // Set initial position
    gsap.set(dot, { xPercent: -50, yPercent: -50 });
    gsap.set(trail, { xPercent: -50, yPercent: -50 });

    const moveCursor = (e: MouseEvent) => {
      // Fast dot
      gsap.to(dot, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: 'power2.out',
      });
      
      // Slower trail
      gsap.to(trail, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.5,
        ease: 'power2.out',
      });
    };

    const handleHover = () => document.body.classList.add('cursor-hover');
    const handleLeave = () => document.body.classList.remove('cursor-hover');

    window.addEventListener('mousemove', moveCursor);

    // Add hover effect to specific interactive elements
    const interactiveElements = document.querySelectorAll('a, button, [data-cursor="hover"]');
    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', handleHover);
      el.addEventListener('mouseleave', handleLeave);
    });

    // Mutation observer to handle dynamically added elements
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.addedNodes.length) {
          const newInteractiveElements = document.querySelectorAll('a, button, [data-cursor="hover"]');
          newInteractiveElements.forEach((el) => {
            el.removeEventListener('mouseenter', handleHover);
            el.removeEventListener('mouseleave', handleLeave);
            el.addEventListener('mouseenter', handleHover);
            el.addEventListener('mouseleave', handleLeave);
          });
        }
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleHover);
        el.removeEventListener('mouseleave', handleLeave);
      });
      observer.disconnect();
    };
  }, []);

  return createPortal(
    <>
      <div ref={trailRef} className="cursor-trail" />
      <div ref={dotRef} className="cursor-dot" />
    </>,
    document.body
  );
}
