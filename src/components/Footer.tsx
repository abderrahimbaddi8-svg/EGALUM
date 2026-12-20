import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/egalumData';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onOpenCalculator: () => void;
}

export function Footer({ onOpenCalculator }: FooterProps) {
  const whatsappFooter = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Bonjour ${COMPANY_INFO.name}, je souhaite un devis gratuit.`
  )}`;

  return (
    <footer className="bg-slate-950 text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <a href="#accueil" className="inline-flex items-center gap-2.5">
              <BrandMark variant="dark" />
              <span className="font-display font-bold text-xl tracking-tight text-white">
                Société <span className="text-red-500">EGALUM</span> SARL AU
              </span>
            </a>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              Entreprise Qualifiée &amp; Classée (Ministère de l’Équipement) : Secteur L Classe 3
              &amp; Secteur A Classe 5. Spécialiste en Menuiserie Aluminium, Vitrage, Inox &amp;
              Construction.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={whatsappFooter}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-egalum-green hover:bg-egalum-green-hover text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-egalum-red hover:bg-egalum-red-hover text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Appeler</span>
              </a>
            </div>
          </div>

          {/* Navigation & Socials */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display font-semibold text-sm text-white">Navigation</h3>
            <ul className="space-y-2 text-sm text-white/75">
              <li>
                <a href="#accueil" className="hover:text-white transition-colors">
                  Accueil
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCalculator}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Calculateur de Devis
                </button>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services &amp; Marques
                </a>
              </li>
              <li>
                <a href="#videos" className="hover:text-white transition-colors">
                  Vidéos
                </a>
              </li>
              <li>
                <a href="#a-propos" className="hover:text-white transition-colors">
                  À Propos
                </a>
              </li>
              <li>
                <a href="#agences" className="hover:text-white transition-colors">
                  Agences
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social Links */}
          <div className="md:col-span-4 space-y-5">
            <div className="space-y-3">
              <h3 className="font-display font-semibold text-sm text-white">Contact direct</h3>
              <div className="space-y-2 text-sm text-white/80">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex items-center gap-2.5 hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-egalum-red shrink-0" aria-hidden="true" />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={COMPANY_INFO.landlineHref}
                  className="flex items-center gap-2.5 hover:text-white transition-colors tabular-nums pl-6"
                >
                  <span>Fixe : {COMPANY_INFO.landlineDisplay}</span>
                </a>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-egalum-red shrink-0" aria-hidden="true" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-egalum-red shrink-0" aria-hidden="true" />
                  <span>{COMPANY_INFO.branchesSummary}</span>
                </div>
              </div>
            </div>

            <div className="space-y-2.5 pt-3 border-t border-white/10">
              <h3 className="font-display font-semibold text-sm text-white">Suivez-nous</h3>
              <div className="flex flex-wrap gap-3 text-sm text-white/85">
                <a
                  href={COMPANY_INFO.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-red-400 transition-colors"
                >
                  <span>Facebook</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <span className="text-white/25" aria-hidden="true">
                  ·
                </span>
                <a
                  href={COMPANY_INFO.socials.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-red-400 transition-colors"
                >
                  <span>TikTok</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <span className="text-white/25" aria-hidden="true">
                  ·
                </span>
                <a
                  href={COMPANY_INFO.socials.pinterest}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-red-400 transition-colors"
                >
                  <span>Pinterest</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-white/60">
          <p>© {new Date().getFullYear()} Société EGALUM SARL AU. Tous droits réservés.</p>
          <p>{COMPANY_INFO.hours}</p>
        </div>
      </div>
    </footer>
  );
}
