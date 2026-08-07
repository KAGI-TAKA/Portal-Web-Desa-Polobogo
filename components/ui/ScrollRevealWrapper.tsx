"use client";

import { useEffect, useRef } from "react";

export default function ScrollRevealWrapper({
  children,
  className = "reveal",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Direct fallback if IntersectionObserver is missing
    if (!("IntersectionObserver" in window)) {
      el.classList.add("is-visible");
      el.querySelectorAll(".reveal").forEach((r) => r.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "60px 0px 60px 0px" }
    );

    if (el.classList.contains("reveal")) observer.observe(el);
    el.querySelectorAll(".reveal").forEach((r) => observer.observe(r));

    // Safety timer: after 600ms, force visibility so content is NEVER hidden
    const timer = setTimeout(() => {
      if (el) {
        el.classList.add("is-visible");
        el.querySelectorAll(".reveal").forEach((r) => r.classList.add("is-visible"));
      }
    }, 600);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
