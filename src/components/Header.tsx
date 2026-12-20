import { useState } from 'react';
import { Calculator, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/egalumData';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  onOpenCalculator: () => void;
}

const NAV_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Calculateur', href: '#calculateur' },
  { label: 'Services', href: '#services' },
  { label: 'Vidéos', href: '#videos' },
  { label: 'À Propos', href: '#a-propos' },
  { label: 'Agences', href: '#agences' },
];

export function Header({ onOpenCalculator }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Top Bar: dual phones, email, branches */}
      <div className="bg-slate-950 text-white text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col md:flex-row md:items-center md:justify-between gap-1.5 md:gap-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 text-white hover:text-red-300 transition-colors font-medium tabular-nums whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-egalum-red shrink-0" aria-hidden="true" />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>
            <span className="text-white/30" aria-hidden="true">
              /
            </span>
            <a
              href={COMPANY_INFO.landlineHref}
              className="inline-flex items-center gap-1.5 text-white/95 hover:text-red-300 transition-colors font-medium tabular-nums whitespace-nowrap"
            >
              <span>{COMPANY_INFO.landlineDisplay}</span>
            </a>
            <a
              href={COMPANY_INFO.emailHref}
              className="inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-colors whitespace-nowrap md:ml-2"
            >
              <Mail className="w-3.5 h-3.5 text-egalum-red shrink-0" aria-hidden="true" />
              <span>{COMPANY_INFO.email}</span>
            </a>
          </div>
          <div className="inline-flex items-center gap-1.5 text-white/85 whitespace-nowrap">
            <MapPin className="w-3.5 h-3.5 text-egalum-red shrink-0" aria-hidden="true" />
            <span>{COMPANY_INFO.branchesSummary}</span>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* Brand Wordmark */}
          <a
            href="#accueil"
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-egalum-red rounded-md"
          >
            <BrandMark variant="light" />
            <span className="font-display font-bold text-base sm:text-lg tracking-tight text-slate-950">
              Société <span className="text-egalum-red">EGALUM</span>{' '}
              <span className="hidden sm:inline text-xs font-semibold text-slate-500">
                SARL AU
              </span>
            </span>
          </a>

          {/* Navigation Links */}
          <nav
            aria-label="Navigation principale"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-700"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 hover:text-egalum-red transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-0.5 after:bg-egalum-red hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenCalculator}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-egalum-red hover:bg-egalum-red-hover text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-egalum-red"
            >
              <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Estimer mon prix</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden w-11 h-11 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-950 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-1 shadow-lg">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-3 rounded-lg text-sm font-medium text-slate-900 hover:bg-slate-50 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCalculator();
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-egalum-red hover:bg-egalum-red-hover text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Estimer mon prix</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
