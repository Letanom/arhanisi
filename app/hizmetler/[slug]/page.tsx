import Link from "next/link";
import { notFound } from "next/navigation";
import { services, WHATSAPP_OFFER_URL } from "@/lib/siteData";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: Props) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) return {};

  return {
    title: `${service.title} | Arhan Isı & Sistemleri`,
    description: service.description,
  };
}

export default function ServiceDetailPage({ params }: Props) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) notFound();

  return (
    <main className="pt-28">
      <section className="py-14 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <nav className="text-sm text-gray-500">
              <Link href="/" className="hover:underline">
                Ana Sayfa
              </Link>
              <span className="mx-2">/</span>
              <Link href="/hizmetler" className="hover:underline">
                Hizmetler
              </Link>
            </nav>
          </div>

          <header className="rounded-2xl border border-gray-100 bg-gray-50 p-8 md:p-10 shadow-sm">
            <div className="text-5xl">{service.icon}</div>
            <h1 className="mt-4 text-4xl md:text-5xl font-bold text-primary">
              {service.title}
            </h1>
            <p className="mt-4 text-gray-700 leading-relaxed">
              {service.description}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href={WHATSAPP_OFFER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent text-white px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all text-center"
              >
                Ücretsiz Teklif Al
              </a>
              <Link
                href="/#iletisim"
                className="border-2 border-primary text-primary px-6 py-3 rounded-lg font-semibold hover:bg-primary hover:text-white transition-all text-center"
              >
                İletişime Geç
              </Link>
            </div>
          </header>

          <section className="mt-12">
            <h2 className="text-2xl md:text-3xl font-bold text-primary">
              Bu hizmet kapsamında neler yapıyoruz?
            </h2>
            <div className="w-20 h-1 bg-accent mt-4" />

            <ul className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              {service.highlights.map((h) => (
                <li
                  key={h}
                  className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-accent/10 text-accent font-bold">
                      ✓
                    </span>
                    <p className="text-gray-700 font-medium">{h}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-12 rounded-2xl bg-primary text-white p-8 md:p-10">
            <h2 className="text-2xl md:text-3xl font-bold">
              Projeniz için en doğru çözümü birlikte planlayalım
            </h2>
            <p className="mt-3 text-gray-200">
              Keşif, projelendirme, uygulama ve test & teslim süreçlerini tek elden
              yönetiyoruz.
            </p>
            <div className="mt-6">
              <a
                href={WHATSAPP_OFFER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-accent text-white px-7 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all"
              >
                WhatsApp ile Teklif Al
              </a>
            </div>
          </section>

          <div className="mt-12">
            <Link href="/hizmetler" className="text-primary font-semibold hover:underline">
              ← Tüm hizmetlere dön
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
