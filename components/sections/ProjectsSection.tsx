"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { projects } from "@/lib/siteData";

const categories = ["Tümü", "Konut", "Ticari", "Endüstriyel", "Kamu"] as const;

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState<(typeof categories)[number]>("Tümü");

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

  const filtered = useMemo(() => {
    if (active === "Tümü") return projects;
    return projects.filter((p) => p.category === active);
  }, [active]);

  return (
    <section id="projeler" ref={sectionRef} className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Projelerimiz
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            30 yılı aşkın deneyimimizle tamamladığımız projeler.
          </p>
          <div className="w-24 h-1 bg-accent mx-auto mt-6" />
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
                active === c
                  ? "bg-primary text-white border-primary"
                  : "bg-white text-gray-700 border-gray-200 hover:border-accent/40"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((p) => (
            <article
              key={p.title}
              className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg transition-shadow overflow-hidden"
            >
              <div className="p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center rounded-full bg-accent/10 text-accent px-3 py-1 text-xs font-bold">
                    {p.category}
                  </span>
                  <span className="text-xs text-gray-500">{p.location}</span>
                </div>
                <h3 className="mt-4 text-xl font-bold text-primary">
                  {p.title}
                </h3>
                <p className="mt-3 text-gray-600 leading-relaxed">{p.scope}</p>
              </div>
            </article>
          ))}
        </div>


      </div>
    </section>
  );
}
