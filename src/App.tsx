import { useEffect, useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { AgenciesSection } from './components/AgenciesSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PriceCalculator } from './components/PriceCalculator';
import { ServicesSection } from './components/ServicesSection';
import { VideosSection } from './components/VideosSection';
import { COMPANY_INFO, type ProductId } from './data/egalumData';

export default function App() {
  const [calculatorModalOpen, setCalculatorModalOpen] = useState(false);
  const [calculatorProductId, setCalculatorProductId] = useState<ProductId>('moustiquaire');

  const openCalculator = (productId: ProductId = 'moustiquaire') => {
    setCalculatorProductId(productId);
    setCalculatorModalOpen(true);
  };

  useEffect(() => {
    if (!calculatorModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCalculatorModalOpen(false);
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [calculatorModalOpen]);

  const mobileWhatsappHref = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Bonjour ${COMPANY_INFO.name}, je souhaite un devis gratuit.`
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-950 pb-14 lg:pb-0">
      <Header onOpenCalculator={() => openCalculator('moustiquaire')} />

      <main className="flex-1">
        <Hero onOpenCalculator={openCalculator} />

        {/* Interactive Calculator Section */}
        <section id="calculateur" className="py-20 bg-slate-50 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-sm font-semibold text-egalum-red mb-2">Calculateur de Devis</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-slate-950 [text-wrap:balance]">
                Estimez votre prix instantanément en DH
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                Sélectionnez votre produit, renseignez la largeur, la longueur et la quantité, puis
                envoyez le détail directement sur notre WhatsApp.
              </p>
            </div>

            <PriceCalculator mode="embedded" initialProductId={calculatorProductId} />
          </div>
        </section>

        <ServicesSection onOpenCalculator={openCalculator} />
        <VideosSection onOpenCalculator={openCalculator} />
        <AboutSection />
        <AgenciesSection />
      </main>

      <Footer onOpenCalculator={() => openCalculator('moustiquaire')} />

      {/* Mobile Sticky Bottom Contact Bar */}
      <div
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-white border-t border-slate-200 grid grid-cols-2 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]"
        role="region"
        aria-label="Contact rapide"
      >
        <a
          href={COMPANY_INFO.phoneHref}
          className="inline-flex items-center justify-center gap-2 bg-egalum-red hover:bg-egalum-red-hover text-white text-sm font-semibold transition-colors"
        >
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Appeler</span>
        </a>
        <a
          href={mobileWhatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-egalum-green hover:bg-egalum-green-hover text-white text-sm font-semibold transition-colors"
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>

      {/* Interactive Calculator Modal */}
      {calculatorModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Calculateur de Devis Société EGALUM SARL AU"
          onClick={() => setCalculatorModalOpen(false)}
        >
          <div
            className="modal-enter w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <PriceCalculator
              mode="modal"
              initialProductId={calculatorProductId}
              onClose={() => setCalculatorModalOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
