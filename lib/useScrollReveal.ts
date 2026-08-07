"use client";

import { useEffect, useRef } from "react";

/**
 * Hook untuk scroll reveal animation.
 * Tambahkan class "reveal" ke elemen, hook ini akan menambahkan
 * "is-visible" saat elemen masuk viewport.
 */
export function useScrollReveal() {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            // Unobserve setelah visible agar tidak re-trigger
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    // Observe semua elemen .reveal di dalam ref
    const el = ref.current;
    if (el) {
      const reveals = el.querySelectorAll(".reveal");
      reveals.forEach((r) => observer.observe(r));
    }

    return () => observer.disconnect();
  }, []);

  return ref;
}
