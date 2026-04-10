import Link from "next/link";
import { services } from "@/lib/siteData";

export const metadata = {
  title: "Hizmetler | Arhan Isı & Sistemleri",
  description:
    "Isıtma, doğalgaz, VRF, havalandırma, yangın, sıhhi tesisat ve endüstriyel mekanik çözümlerimiz.",
};

export default function ServicesIndexPage() {
  return (
    <main className="pt-28">
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Hizmetler
            </h1>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Konut, ticari ve endüstriyel projeler için projelendirme, uygulama ve
              bakım hizmetleri.
            </p>
            <div className="w-24 h-1 bg-accent mx-auto mt-6" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s) => (
              <article
                key={s.slug}
                className="rounded-xl border border-gray-100 bg-gray-50 p-8 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="text-5xl">{s.icon}</div>
                <h2 className="mt-4 text-2xl font-bold text-primary">{s.title}</h2>
                <p className="mt-3 text-gray-600 leading-relaxed">{s.description}</p>
                <Link
                  href={`/hizmetler/${s.slug}`}
                  className="mt-6 inline-flex items-center gap-2 text-accent font-semibold hover:underline"
                >
                  Detaylar
                  <span aria-hidden>→</span>
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/" className="text-primary font-semibold hover:underline">
              ← Ana sayfaya dön
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
