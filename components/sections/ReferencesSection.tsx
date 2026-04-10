"use client";

import { useEffect, useRef } from "react";
import { references, referencesNote } from "@/lib/siteData";

export default function ReferencesSection() {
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
    <section id="referanslar" ref={sectionRef} className="py-20 bg-white transition-opacity duration-1000">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Referanslarımız
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Hizmet verdiğimiz değerli kurum ve müşterilerimizden bazıları.
          </p>
          <div className="w-24 h-1 bg-accent mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {references.map((ref, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-lg p-4 border border-gray-100 hover:border-accent/30 hover:shadow-md transition-all flex items-center gap-3"
            >
              <div className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
              <span className="text-sm font-semibold text-primary leading-tight">
                {ref}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center bg-gray-50 rounded-xl p-6 border border-gray-100">
          <p className="text-lg font-medium text-primary">
            {referencesNote}
          </p>
        </div>
      </div>
    </section>
  );
}
