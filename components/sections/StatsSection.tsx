"use client";

import { useEffect, useRef } from "react";
import { stats } from "@/lib/siteData";

export default function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("opacity-0");
            entry.target.classList.add("animate-fade-in-up");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="istatistik"
      ref={sectionRef}
      className="py-14 bg-white"
      aria-label="Öne çıkan istatistikler"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-gray-100 bg-gray-50 p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-2xl md:text-3xl font-bold text-primary">
                {s.value}
              </div>
              <div className="mt-2 text-sm font-semibold text-gray-700">
                {s.label}
              </div>
              {s.note && <div className="mt-1 text-xs text-gray-500">{s.note}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
