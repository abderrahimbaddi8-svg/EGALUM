import { CheckCircle2 } from 'lucide-react';
import { CERTIFIED_PROFILES, IMAGES } from '../data/egalumData';
import { SafeImage } from './SafeImage';

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Prise de mesures',
    description:
      'Déplacement à Imintanout, Chichaoua ou Marrakech pour un relevé exact et des conseils sur le vitrage.',
  },
  {
    number: '02',
    title: 'Fabrication sur mesure',
    description:
      'Découpe de précision des profilés aluminium, assemblage renforcé et contrôle d’équerrage en atelier.',
  },
  {
    number: '03',
    title: 'Contrôle des finitions',
    description:
      'Vérification de l’étanchéité, des joints EPDM, du coulissement et de la teinte thermolaquée.',
  },
  {
    number: '04',
    title: 'Pose propre & garantie',
    description:
      'Installation soignée sur chantier par nos poseurs qualifiés avec finitions propres et suivi après-pose.',
  },
];

const COMMITMENTS = [
  'Profilés aluminium sélectionnés pour leur rigidité et tenue aux UV',
  'Vitrage adapté à la chaleur et au bruit (simple, double ou contrôle solaire)',
  'Devis transparent détaillé en dirhams marocains (DH)',
  'Vente d’accessoires et quincaillerie certifiée pour professionnels et particuliers',
];

export function AboutSection() {
  return (
    <section id="a-propos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Workshop Photography */}
          <div className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <SafeImage
                src={IMAGES.workshop}
                alt="Atelier de fabrication Société EGALUM avec contrôle d’équerrage d’un châssis aluminium"
                fallbackTitle="Atelier Société EGALUM"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-slate-200">
              <div>
                <div className="font-display font-bold text-2xl text-egalum-navy tabular-nums">
                  +10 ans
                </div>
                <div className="text-xs text-slate-600 mt-0.5">Expérience aluminium &amp; Inox</div>
              </div>
              <div>
                <div className="font-display font-bold text-2xl text-egalum-red tabular-nums">
                  500 DH
                </div>
                <div className="text-xs text-slate-600 mt-0.5">Moustiquaire de luxe / m²</div>
              </div>
              <div>
                <div className="font-display font-bold text-2xl text-egalum-navy">Tout le Maroc</div>
                <div className="text-xs text-slate-600 mt-0.5">Livraison &amp; pose chantier</div>
              </div>
            </div>
          </div>

          {/* Right: Editorial Prose & Commitments */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-sm font-semibold text-egalum-red mb-2">À propos</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-egalum-navy [text-wrap:balance]">
                Un savoir-faire artisanal appuyé par la précision industrielle
              </h2>
            </div>

            <p className="text-base text-slate-600 leading-relaxed">
              Société EGALUM SARL AU est une entreprise qualifiée et classée par le Ministère de
              l’Équipement (Secteur L : Classe 3 · Secteur A : Classe 5). Avec plus de 10 ans
              d’expérience, nous accompagnons les particuliers, architectes et promoteurs
              immobiliers en Menuiserie Aluminium, Vitrage, Inox, Construction &amp; Vente
              d’accessoires au Maroc.
            </p>

            <ul className="space-y-3">
              {COMMITMENTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-800">
                  <CheckCircle2
                    className="w-5 h-5 text-egalum-red shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-slate-200">
              <div className="text-xs font-semibold text-slate-500 mb-2">
                Profilés aluminium certifiés
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-display font-semibold text-egalum-navy">
                {CERTIFIED_PROFILES.map((brand, idx) => (
                  <span key={brand} className="inline-flex items-center gap-4">
                    <span>{brand}</span>
                    {idx < CERTIFIED_PROFILES.length - 1 && (
                      <span className="text-egalum-red" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 4-Step Process Strip */}
        <div className="mt-16 pt-12 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROCESS_STEPS.map((step) => (
            <div key={step.number} className="space-y-2">
              <div className="font-mono text-sm font-semibold text-egalum-red tabular-nums">
                {step.number}.
              </div>
              <h3 className="font-display font-bold text-lg text-egalum-navy">{step.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
