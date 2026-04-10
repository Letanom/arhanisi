"use client";

import { useEffect, useRef, useState } from "react";

interface GalleryImage {
  id: number;
  filename: string;
}

export default function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [loadedImages, setLoadedImages] = useState<number[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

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

  const handleImageLoad = (imageId: number) => {
    setLoadedImages((prev) => [...prev, imageId]);
  };

  const getGalleryImages = (): GalleryImage[] => {
    const images: GalleryImage[] = [];
    for (let i = 11; i <= 36; i++) {
      if (i !== 18) {
        images.push({
          id: i,
          filename: `${i}.jpeg`,
        });
      }
    }
    return images;
  };

  const galleryImages = getGalleryImages();

  return (
    <>
      <section
        id="galeri"
        ref={sectionRef}
        className="py-20 bg-gray-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Proje Galerisi
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Tamamladığımız projelerden seçkiler ve saha çalışmaları.
            </p>
            <div className="w-24 h-1 bg-accent mx-auto mt-6" />
          </div>

          {/* Masonry Grid Layout */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.map((image) => (
              <div
                key={image.id}
                className={`relative group cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 ${
                  loadedImages.includes(image.id) ? "" : "bg-gray-200 animate-pulse"
                }`}
                onClick={() => setSelectedImage(image.filename)}
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={`/${image.filename}`}
                    alt={`Proje görseli ${image.id}`}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    onLoad={() => handleImageLoad(image.id)}
                    loading="lazy"
                  />
                </div>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-white font-semibold text-sm">
                      Projeyi İncele
                    </p>
                    <p className="text-gray-200 text-xs">
                      Büyütmek için tıklayın
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Total Count */}
          <div className="text-center mt-12">
            <p className="text-gray-600 text-sm">
              Toplam {galleryImages.length} proje görseli
            </p>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-accent transition-colors z-10"
            onClick={() => setSelectedImage(null)}
            aria-label="Kapat"
          >
            <svg
              className="w-10 h-10"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <button
            className="absolute left-4 text-white hover:text-accent transition-colors z-10"
            onClick={(e) => {
              e.stopPropagation();
              const currentIndex = galleryImages.findIndex(img => img.filename === selectedImage);
              const prevIndex = currentIndex > 0 ? currentIndex - 1 : galleryImages.length - 1;
              setSelectedImage(galleryImages[prevIndex].filename);
            }}
            aria-label="Önceki"
          >
            <svg
              className="w-10 h-10"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            className="absolute right-4 text-white hover:text-accent transition-colors z-10"
            onClick={(e) => {
              e.stopPropagation();
              const currentIndex = galleryImages.findIndex(img => img.filename === selectedImage);
              const nextIndex = currentIndex < galleryImages.length - 1 ? currentIndex + 1 : 0;
              setSelectedImage(galleryImages[nextIndex].filename);
            }}
            aria-label="Sonraki"
          >
            <svg
              className="w-10 h-10"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div
            className="max-w-5xl max-h-[90vh] p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={`/${selectedImage}`}
              alt="Proje görseli"
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
            />
          </div>
        </div>
      )}
    </>
  );
}
