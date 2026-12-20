import { useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { AGENCIES, COMPANY_INFO } from '../data/egalumData';

export function AgenciesSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Marrakech');
  const [projectType, setProjectType] = useState('Moustiquaire Aluminium (500 DH/m²)');
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.trim();

    if (cleanName.length < 2) {
      setError('Veuillez renseigner votre nom complet.');
      return;
    }
    if (!/^[+\d\s()-]{8,20}$/.test(cleanPhone)) {
      setError('Veuillez saisir un numéro de téléphone valide.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const whatsappDirect = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Bonjour ${COMPANY_INFO.name}, je suis ${name || 'intéressé(e)'} (${city}). Je souhaite un devis pour : ${projectType}.${
      details ? ` Détails : ${details}` : ''
    }`
  )}`;

  return (
    <section id="agences" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-egalum-red mb-2">Nos agences</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-slate-950 [text-wrap:balance]">
            Imintanout, Chichaoua et Marrakech
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            Nous intervenons dans toutes les villes du Maroc depuis nos trois sites industriels.
            Contactez l’agence la plus proche pour un devis gratuit.
          </p>
        </div>

        {/* 3 Agency Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {AGENCIES.map((agency) => (
            <div
              key={agency.id}
              className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="text-xs font-semibold text-egalum-red">{agency.role}</div>
                <h3 className="font-display font-bold text-2xl text-slate-950 tracking-tight">
                  {agency.city}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{agency.services}</p>

                <div className="pt-3 space-y-2.5 text-sm text-slate-800 border-t border-slate-100">
                  <div className="flex items-start gap-2.5">
                    <MapPin
                      className="w-4 h-4 text-egalum-red shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="font-medium">{agency.address}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-slate-600 shrink-0" aria-hidden="true" />
                    <span>{agency.hours}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-egalum-red shrink-0" aria-hidden="true" />
                    <div className="font-mono text-xs sm:text-sm font-semibold text-slate-950 tabular-nums">
                      <a href={agency.phoneHref} className="hover:text-egalum-red">
                        {agency.phone}
                      </a>
                      <span className="text-slate-400 mx-1.5">/</span>
                      <a href={COMPANY_INFO.landlineHref} className="hover:text-egalum-red">
                        {agency.landline}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <a
                href={`https://wa.me/${agency.whatsappNumber}?text=${encodeURIComponent(
                  `Bonjour ${COMPANY_INFO.name} (${agency.city}), je souhaite prendre rendez-vous pour un devis.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-egalum-green hover:bg-egalum-green-hover text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp {agency.city}</span>
              </a>
            </div>
          ))}
        </div>

        {/* Interactive Quote Request Form */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 bg-slate-950 text-white p-8 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-white">
                Demandez un devis gratuit
              </h3>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                Décrivez votre besoin (dimensions approximatives, type de menuiserie, vitrage, Inox
                ou construction). Réponse rapide par notre équipe technique.
              </p>
            </div>

            <div className="space-y-4 text-sm border-t border-white/15 pt-6">
              <div className="space-y-1.5">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex items-center gap-3 text-white hover:text-red-300 transition-colors tabular-nums font-medium"
                >
                  <Phone className="w-4 h-4 text-egalum-red shrink-0" aria-hidden="true" />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={COMPANY_INFO.landlineHref}
                  className="flex items-center gap-3 text-white/85 hover:text-red-300 transition-colors tabular-nums font-medium pl-7"
                >
                  <span>Fixe : {COMPANY_INFO.landlineDisplay}</span>
                </a>
              </div>
              <a
                href={COMPANY_INFO.emailHref}
                className="flex items-center gap-3 text-white hover:text-white/85 transition-colors font-medium"
              >
                <Mail className="w-4 h-4 text-egalum-red shrink-0" aria-hidden="true" />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <div className="flex items-center gap-3 text-white/80">
                <MapPin className="w-4 h-4 text-egalum-red shrink-0" aria-hidden="true" />
                <span>{COMPANY_INFO.branchesSummary}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 p-8">
            {submitted ? (
              <div className="h-full flex flex-col items-start justify-center space-y-4 py-6">
                <CheckCircle2 className="w-10 h-10 text-egalum-green" aria-hidden="true" />
                <h4 className="font-display font-bold text-2xl text-slate-950">
                  Demande enregistrée
                </h4>
                <p className="text-sm sm:text-base text-slate-600 max-w-lg leading-relaxed">
                  Merci <strong>{name}</strong>. Votre demande pour{' '}
                  <strong>{projectType}</strong> à <strong>{city}</strong> est prête. Transmettez-la
                  directement sur WhatsApp ou appelez le{' '}
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="font-semibold text-slate-950 underline tabular-nums"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                  .
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={whatsappDirect}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-egalum-green hover:bg-egalum-green-hover text-white text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Envoyer sur WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setDetails('');
                    }}
                    className="inline-flex items-center px-5 py-3 rounded-lg border border-slate-300 text-slate-950 text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Nouvelle demande
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-sm font-semibold text-slate-950 mb-1.5"
                    >
                      Nom complet
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex. Youssef El Amrani"
                      className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-egalum-red"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-sm font-semibold text-slate-950 mb-1.5"
                    >
                      Téléphone
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+212 6XX XXX XXX"
                      className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm font-mono tabular-nums text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-egalum-red"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="quote-city"
                      className="block text-sm font-semibold text-slate-950 mb-1.5"
                    >
                      Agence / Ville
                    </label>
                    <select
                      id="quote-city"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-egalum-red"
                    >
                      <option value="Imintanout">Imintanout (Zone Industrielle)</option>
                      <option value="Chichaoua">Chichaoua (Zone Industrielle)</option>
                      <option value="Marrakech">Marrakech (Sidi Ghanem)</option>
                      <option value="Autre ville">Autre ville (Maroc)</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="quote-product"
                      className="block text-sm font-semibold text-slate-950 mb-1.5"
                    >
                      Type de projet
                    </label>
                    <select
                      id="quote-product"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-egalum-red"
                    >
                      <option>Moustiquaire Aluminium (500 DH/m²)</option>
                      <option>Fenêtre Aluminium (1 200 DH/m²)</option>
                      <option>Double Vitrage (1 600 DH/m²)</option>
                      <option>Façade Vitrée (1 800 DH/m²)</option>
                      <option>Garde-corps Inox (1 400 DH/m²)</option>
                      <option>Construction &amp; Travaux Divers</option>
                      <option>Vente d’accessoires aluminium &amp; Inox</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-details"
                    className="block text-sm font-semibold text-slate-950 mb-1.5"
                  >
                    Détails ou dimensions (facultatif)
                  </label>
                  <textarea
                    id="quote-details"
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Nombre de fenêtres, dimensions approximatives ou chantier..."
                    className="w-full p-3.5 rounded-lg border border-slate-300 text-sm text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-egalum-red resize-y"
                  />
                </div>

                {error && (
                  <p className="text-sm font-medium text-egalum-red" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-egalum-red hover:bg-egalum-red-hover text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-egalum-red"
                >
                  <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Valider ma demande de devis</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
