'use client';

import { useEffect, useRef, useState } from 'react';

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    // Only enable on devices with fine pointer
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine) {
      document.documentElement.classList.remove('has-custom-cursor');
      return;
    }
    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId: number;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
    };

    const tick = () => {
      // Lerp ring toward mouse
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    // Use event delegation instead of a MutationObserver — safer, no re-render side effects.
    const isHoverable = (el: Element | null): boolean => {
      if (!el) return false;
      if (el.matches?.('[data-cursor="hover"], a, button, [role="button"]')) return true;
      return false;
    };

    const onOver = (e: MouseEvent) => {
      const target = (e.target as Element | null)?.closest?.(
        '[data-cursor="hover"], a, button, [role="button"]'
      );
      if (target) {
        ringRef.current?.classList.add('vx-cursor-hover');
        dotRef.current?.classList.add('vx-cursor-dot-hover');
      }
    };
    const onOut = (e: MouseEvent) => {
      const target = (e.target as Element | null)?.closest?.(
        '[data-cursor="hover"], a, button, [role="button"]'
      );
      const related = (e.relatedTarget as Element | null)?.closest?.(
        '[data-cursor="hover"], a, button, [role="button"]'
      );
      if (target && target !== related) {
        ringRef.current?.classList.remove('vx-cursor-hover');
        dotRef.current?.classList.remove('vx-cursor-dot-hover');
      }
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <style jsx>{`
        .vx-cursor-ring {
          position: fixed;
          top: 0;
          left: 0;
          width: 40px;
          height: 40px;
          border: 1.5px solid #ff5b1f;
          border-radius: 50%;
          pointer-events: none;
          z-index: 9999;
          mix-blend-mode: difference;
          transition: width 0.3s cubic-bezier(0.16, 1, 0.3, 1),
            height 0.3s cubic-bezier(0.16, 1, 0.3, 1),
            background 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .vx-cursor-dot {
          position: fixed;
          top: 0;
          left: 0;
          width: 6px;
          height: 6px;
          background: #ff5b1f;
          border-radius: 50%;
          pointer-events: none;
          z-index: 9999;
        }
        .vx-cursor-ring.vx-cursor-hover {
          width: 80px;
          height: 80px;
          background: rgba(255, 91, 31, 0.15);
          border-color: #ff5b1f;
        }
        .vx-cursor-dot.vx-cursor-dot-hover {
          opacity: 0;
        }
      `}</style>
      <div ref={ringRef} className="vx-cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="vx-cursor-dot" aria-hidden="true" />
    </>
  );
}
