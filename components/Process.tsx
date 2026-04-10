"use client";

import { useEffect, useRef } from "react";

const steps = [
  {
    number: "01",
    title: "Keşif & Analiz",
    description:
      "Proje alanını detaylı şekilde inceliyor, ihtiyaçları belirliyor ve teknik analiz yapıyoruz.",
  },
  {
    number: "02",
    title: "Projelendirme",
    description:
      "Uzman mühendislerimiz tarafından yönetmeliklere uygun, detaylı proje çizimleri hazırlanıyor.",
  },
  {
    number: "03",
    title: "Uygulama",
    description:
      "Kaliteli malzeme ve işçilik ile projenizi zamanında ve güvenli şekilde uyguluyoruz.",
  },
  {
    number: "04",
    title: "Test & Teslim",
    description:
      "Sistem testleri yapılıyor, gerekli belgeler hazırlanıyor ve proje anahtar teslim ediliyor.",
  },
];

export default function Process() {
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
    <section ref={sectionRef} className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Proje Süreci
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto"></div>
        </div>
        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gray-300"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-accent/20">
                  <div className="text-5xl font-bold text-accent mb-4 opacity-20">
                    {step.number}
                  </div>
                  <h3 className="text-2xl font-bold text-primary mb-4">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
                {/* Timeline Dot */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-24 -right-4 w-8 h-8 bg-accent rounded-full border-4 border-white shadow-lg"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
