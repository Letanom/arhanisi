import { faqs } from "@/lib/siteData";

export default function FAQSection() {
  return (
    <section id="sss" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Sık Sorulan Sorular
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto" />
        </div>

        <div className="space-y-4">
          {faqs.map((item) => (
            <details
              key={item.q}
              className="group rounded-xl border border-gray-200 bg-gray-50 p-6 open:bg-white open:shadow-sm transition-colors"
            >
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4">
                <h3 className="text-lg font-bold text-primary">{item.q}</h3>
                <span className="text-accent font-bold group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="mt-4 text-gray-600 leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
