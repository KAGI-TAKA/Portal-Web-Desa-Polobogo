"use client";

import { useEffect, useRef } from "react";

export default function ScrollRevealWrapper({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.10, rootMargin: "0px 0px -32px 0px" }
    );

    const el = ref.current;
    if (el) {
      // Observe both the wrapper itself and all .reveal children
      if (el.classList.contains("reveal")) observer.observe(el);
      el.querySelectorAll(".reveal").forEach((r) => observer.observe(r));
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
