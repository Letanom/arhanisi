"use client";

import { useEffect, useRef } from "react";

export default function About() {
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

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="hakkimizda"
      ref={sectionRef}
      className="py-20 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Güvenilir Mühendislik, Kaliteli Uygulama
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto"></div>
        </div>
        <div className="max-w-4xl mx-auto">
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed text-center">
            Arhan Isı & Sistemleri; Vaillant, Viessmann, Buderus, Eca, Bosch ve Termo Teknik marka ürünlerle mekanik tesisat ve ısı sistemleri alanında
            projelendirme, uygulama ve bakım hizmetleri sunan profesyonel bir
            mühendislik firmasıdır. Deneyimli teknik kadromuz ile projelerinizi
            zamanında, güvenli ve yönetmeliklere uygun şekilde tamamlıyoruz.
          </p>
        </div>
      </div>
    </section>
  );
}
