"use client";

import { useEffect, useRef } from "react";
import { partners } from "@/lib/siteData";

export default function PartnersSection() {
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
      id="markalar"
      ref={sectionRef}
      className="py-16 bg-gray-50"
      aria-label="Çözüm ortakları ve markalar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-3">
            Markalar & Çözüm Ortakları
          </h2>
          <p className="text-gray-600">
            Aşağıdaki alan yer tutucu olarak eklenmiştir. Çalıştığınız markaları
            ekleyince kurumsal güven algısı ciddi artar.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {partners.map((name) => (
            <div
              key={name}
              className="rounded-xl border border-gray-200 bg-white px-4 py-6 text-center text-sm font-semibold text-gray-700 hover:border-accent/40 transition-colors"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
