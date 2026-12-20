import { ArrowRight, Award, Calculator, CheckCircle2, Phone } from 'lucide-react';
import { COMPANY_INFO, IMAGES, type ProductId } from '../data/egalumData';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onOpenCalculator: (productId: ProductId) => void;
}

export function Hero({ onOpenCalculator }: HeroProps) {
  return (
    <section
      id="accueil"
      className="relative bg-slate-950 text-white overflow-hidden"
    >
      {/* Background Architectural Photograph + Measured Contrast Scrim */}
      <div className="absolute inset-0">
        <SafeImage
          src={IMAGES.heroFacade}
          alt="Villa contemporaine avec façade vitrée en aluminium réalisée par Société EGALUM SARL AU"
          fallbackTitle="Société EGALUM SARL AU"
          className="w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/85 to-slate-950/55"
          aria-hidden="true"
        />
      </div>

      {/* Main Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Headline, Qualification Card & Actions */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-sm font-medium text-white/85">
              Société <span className="text-red-400 font-semibold">EGALUM</span> SARL AU{' '}
              <span className="text-egalum-red mx-1.5">·</span> +10 ans d’expérience
            </p>

            <h1 className="font-display font-bold tracking-tight text-white text-[clamp(2.1rem,4vw,3.5rem)] leading-[1.1] [text-wrap:balance]">
              Menuiserie Aluminium, Vitrage, Inox &amp; Construction
            </h1>

            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
              Spécialiste en Menuiserie Aluminium, Façades Vitrées, Inox, Construction &amp; Vente
              d’accessoires au Maroc. Des réalisations sur mesure, durables et esthétiques à
              Imintanout, Chichaoua, Marrakech et partout au Maroc.
            </p>

            {/* Official Qualification & Classification Card (Ministère de l'Équipement) */}
            <div className="bg-white text-slate-950 rounded-xl p-5 border border-slate-200 shadow-lg max-w-2xl">
              <div className="flex items-start gap-3">
                <Award className="w-6 h-6 text-egalum-red shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-3 flex-1">
                  <div>
                    <div className="text-xs font-semibold text-egalum-red">
                      Qualification &amp; Classification Officielle
                    </div>
                    <h2 className="font-display font-bold text-base sm:text-lg text-slate-950 leading-snug">
                      {COMPANY_INFO.qualificationTitle}
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-200">
                    {COMPANY_INFO.qualifications.map((item) => (
                      <div key={item.sector} className="space-y-0.5">
                        <div className="font-display font-bold text-sm text-slate-950">
                          {item.sector}
                        </div>
                        <div className="text-xs text-slate-600 leading-snug">{item.detail}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenCalculator('fenetre')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-egalum-red hover:bg-egalum-red-hover text-white text-sm sm:text-base font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 focus-visible:ring-egalum-red"
              >
                <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Estimer mon prix</span>
              </button>

              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm sm:text-base font-semibold transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right: Special Offer Card — Moustiquaire Aluminium de Luxe 500 DH/m² */}
          <div className="lg:col-span-5">
            <div className="bg-white text-slate-950 rounded-xl overflow-hidden shadow-2xl border border-slate-200">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <SafeImage
                  src={IMAGES.moustiquaire}
                  alt="Moustiquaire Aluminium de Luxe installée sur une fenêtre"
                  fallbackTitle="Moustiquaire Aluminium de Luxe"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-3 left-5 right-5 flex items-end justify-between gap-2 text-white">
                  <span className="text-xs font-semibold tracking-wide">Offre Spéciale</span>
                  <span className="text-xs text-white/90">Pose sur mesure</span>
                </div>
              </div>

              <div className="p-6 space-y-5">
                <div>
                  <h2 className="font-display font-bold text-2xl text-slate-950 tracking-tight leading-snug">
                    Moustiquaire Aluminium de Luxe
                  </h2>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    Moustiquaires robustes, étanches et faciles à manipuler pour protéger votre
                    maison des insectes avec élégance.
                  </p>
                </div>

                <div className="flex items-baseline justify-between gap-4 py-3.5 px-4 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-xs font-medium text-slate-600">Prix spécial</span>
                  <div className="font-display font-bold text-3xl text-egalum-red tabular-nums whitespace-nowrap">
                    500 <span className="text-base font-semibold text-slate-950">DH/m²</span>
                  </div>
                </div>

                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-egalum-red shrink-0"
                      aria-hidden="true"
                    />
                    <span>Coulissement silencieux et entretien facile</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-egalum-red shrink-0"
                      aria-hidden="true"
                    />
                    <span>Installation rapide à Imintanout, Chichaoua &amp; Marrakech</span>
                  </li>
                </ul>

                <button
                  type="button"
                  onClick={() => onOpenCalculator('moustiquaire')}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-egalum-red hover:bg-egalum-red-hover text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-egalum-red"
                >
                  <span>Calculer</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
