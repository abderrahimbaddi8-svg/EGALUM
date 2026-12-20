import { ArrowRight, Calculator, MessageCircle } from 'lucide-react';
import {
  CERTIFIED_PROFILES,
  COMPANY_INFO,
  SERVICES_LIST,
  type ProductId,
} from '../data/egalumData';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  onOpenCalculator: (productId: ProductId) => void;
}

export function ServicesSection({ onOpenCalculator }: ServicesSectionProps) {
  return (
    <section id="services" className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-egalum-red mb-2">Services &amp; Marques</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-slate-950 [text-wrap:balance]">
              Solutions de menuiserie aluminium, vitrage, Inox &amp; construction
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            De la moustiquaire de luxe à la façade vitrée commerciale, chaque réalisation est
            fabriquée sur mesure avec des profilés certifiés.
          </p>
        </div>

        {/* Asymmetric Bento Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch">
          {SERVICES_LIST.map((service, idx) => {
            const spanClass =
              idx === 0
                ? 'lg:col-span-7'
                : idx === 1
                ? 'lg:col-span-5'
                : idx === 2
                ? 'lg:col-span-5'
                : 'lg:col-span-7';

            const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
              `Bonjour ${COMPANY_INFO.name}, je souhaite un devis gratuit pour : ${service.title}.`
            )}`;

            return (
              <article
                key={service.id}
                className={`${spanClass} group bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col hover:border-slate-300 transition-colors`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <SafeImage
                    src={service.image}
                    alt={service.alt}
                    fallbackTitle={service.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                      <span>
                        <strong className="font-mono text-egalum-red font-semibold">
                          {service.index}.
                        </strong>{' '}
                        {service.subtitle}
                      </span>
                      <span className="font-mono font-semibold text-slate-950 tabular-nums whitespace-nowrap">
                        {service.startingPrice}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-950 tracking-tight">
                      {service.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">{service.description}</p>

                    <ul className="pt-2 space-y-1.5 text-sm text-slate-700">
                      {service.specs.map((spec) => (
                        <li key={spec} className="flex items-center gap-2">
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-egalum-red shrink-0"
                            aria-hidden="true"
                          />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenCalculator(service.calculatorProductId)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-slate-950 hover:text-egalum-red transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-egalum-red rounded"
                    >
                      <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Calculer le prix</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-egalum-green hover:text-egalum-green-hover transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Devis WhatsApp</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Partner Brands Strip */}
        <div className="mt-14 pt-10 border-t border-slate-200">
          <p className="text-xs font-semibold text-slate-500 text-center mb-5">
            Nos partenaires &amp; marques de profilés certifiés
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {CERTIFIED_PROFILES.map((brand) => (
              <div
                key={brand}
                className="flex items-center justify-center px-4 py-4 rounded-lg bg-slate-50 border border-slate-200 font-display font-bold text-sm sm:text-base text-slate-950 text-center"
              >
                {brand}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
