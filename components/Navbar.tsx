"use client";

import { useState, useEffect } from "react";

const WHATSAPP_URL =
  "https://wa.me/905436315484?text=Merhaba%20Arhan%20Isı%20%26%20Sistemleri,%20teklif%20almak%20istiyorum";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen ? "bg-white shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0">
            <h1
              className={`text-xl sm:text-2xl font-bold transition-colors ${
                isScrolled || isMobileMenuOpen ? "text-primary" : "text-white"
              }`}
            >
              Arhan Isı & Sistemleri
            </h1>
          </div>

          <div className="hidden lg:flex space-x-6">
            <button
              onClick={() => scrollToSection("hakkimizda")}
              className={`transition-colors hover:text-accent font-medium text-sm xl:text-base ${
                isScrolled ? "text-gray-700" : "text-white"
              }`}
            >
              Hakkımızda
            </button>
            <button
              onClick={() => scrollToSection("hizmetler")}
              className={`transition-colors hover:text-accent font-medium text-sm xl:text-base ${
                isScrolled ? "text-gray-700" : "text-white"
              }`}
            >
              Hizmetlerimiz
            </button>
            <button
              onClick={() => scrollToSection("projeler")}
              className={`transition-colors hover:text-accent font-medium text-sm xl:text-base ${
                isScrolled ? "text-gray-700" : "text-white"
              }`}
            >
              Projeler & Referanslar
            </button>
            <button
              onClick={() => scrollToSection("neden-biz")}
              className={`transition-colors hover:text-accent font-medium text-sm xl:text-base ${
                isScrolled ? "text-gray-700" : "text-white"
              }`}
            >
              Neden Biz?
            </button>
            <button
              onClick={() => scrollToSection("sss")}
              className={`transition-colors hover:text-accent font-medium text-sm xl:text-base ${
                isScrolled ? "text-gray-700" : "text-white"
              }`}
            >
              SSS
            </button>
            <button
              onClick={() => scrollToSection("markalar")}
              className={`transition-colors hover:text-accent font-medium text-sm xl:text-base ${
                isScrolled ? "text-gray-700" : "text-white"
              }`}
            >
              Markalar
            </button>
            <button
              onClick={() => scrollToSection("iletisim")}
              className={`transition-colors hover:text-accent font-medium text-sm xl:text-base ${
                isScrolled ? "text-gray-700" : "text-white"
              }`}
            >
              İletişim
            </button>
          </div>

          <div className="flex items-center space-x-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:block bg-accent text-white px-4 sm:px-6 py-2 rounded-lg font-semibold hover:bg-opacity-90 transition-all hover:scale-105 text-sm sm:text-base"
            >
              Ücretsiz Teklif Al
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors ${
                isScrolled || isMobileMenuOpen ? "text-gray-700" : "text-white"
              }`}
              aria-label="Menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMobileMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}

        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 right-0 bg-white border-b border-gray-100 shadow-2xl animate-fade-in-up">
            <div className="flex flex-col px-6 py-6 space-y-5">
              <button
                onClick={() => scrollToSection("hakkimizda")}
                className="text-left text-lg font-semibold text-gray-800 hover:text-primary transition-colors py-2 border-b border-gray-50"
              >
                Hakkımızda
              </button>
              <button
                onClick={() => scrollToSection("hizmetler")}
                className="text-left text-lg font-semibold text-gray-800 hover:text-primary transition-colors py-2 border-b border-gray-50"
              >
                Hizmetlerimiz
              </button>
              <button
                onClick={() => scrollToSection("projeler")}
                className="text-left text-lg font-semibold text-gray-800 hover:text-primary transition-colors py-2 border-b border-gray-50"
              >
                Projeler & Referanslar
              </button>
              <button
                onClick={() => scrollToSection("neden-biz")}
                className="text-left text-lg font-semibold text-gray-800 hover:text-primary transition-colors py-2 border-b border-gray-50"
              >
                Neden Biz?
              </button>
              <button
                onClick={() => scrollToSection("sss")}
                className="text-left text-lg font-semibold text-gray-800 hover:text-primary transition-colors py-2 border-b border-gray-50"
              >
                Sıkça Sorulan Sorular
              </button>
              <button
                onClick={() => scrollToSection("markalar")}
                className="text-left text-lg font-semibold text-gray-800 hover:text-primary transition-colors py-2 border-b border-gray-50"
              >
                Çalıştığımız Markalar
              </button>
              <button
                onClick={() => scrollToSection("iletisim")}
                className="text-left text-lg font-semibold text-gray-800 hover:text-primary transition-colors py-2"
              >
                İletişim
              </button>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent text-white px-6 py-4 rounded-xl font-bold hover:bg-opacity-90 transition-all text-center mt-4 w-full text-lg shadow-md"
              >
                Hemen Ücretsiz Teklif Al
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
