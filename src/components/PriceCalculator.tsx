import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, MessageCircle, Ruler, ShieldCheck, X } from 'lucide-react';
import {
  CALCULATOR_PRODUCTS,
  COMPANY_INFO,
  FINISH_OPTIONS,
  formatDH,
  type ProductId,
} from '../data/egalumData';

interface PriceCalculatorProps {
  initialProductId?: ProductId;
  mode: 'modal' | 'embedded';
  onClose?: () => void;
}

export function PriceCalculator({
  initialProductId = 'moustiquaire',
  mode,
  onClose,
}: PriceCalculatorProps) {
  const [productId, setProductId] = useState<ProductId>(initialProductId);
  const [unit, setUnit] = useState<'m' | 'cm'>('m');
  const [widthInput, setWidthInput] = useState<string>('1.40');
  const [heightInput, setHeightInput] = useState<string>('1.50');
  const [quantity, setQuantity] = useState<number>(1);
  const [finishId, setFinishId] = useState<string>('anthracite');
  const [copied, setCopied] = useState<boolean>(false);

  const selectedProduct = useMemo(
    () => CALCULATOR_PRODUCTS.find((p) => p.id === productId) ?? CALCULATOR_PRODUCTS[0],
    [productId]
  );

  useEffect(() => {
    setProductId(initialProductId);
  }, [initialProductId]);

  useEffect(() => {
    const product = CALCULATOR_PRODUCTS.find((p) => p.id === productId) ?? CALCULATOR_PRODUCTS[0];
    if (unit === 'm') {
      setWidthInput(product.defaultWidthM.toFixed(2));
      setHeightInput(product.defaultHeightM.toFixed(2));
    } else {
      setWidthInput(Math.round(product.defaultWidthM * 100).toString());
      setHeightInput(Math.round(product.defaultHeightM * 100).toString());
    }
    setCopied(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId]);

  const handleUnitChange = (nextUnit: 'm' | 'cm') => {
    if (nextUnit === unit) return;
    const w = parseFloat(widthInput.replace(',', '.'));
    const h = parseFloat(heightInput.replace(',', '.'));
    if (!Number.isNaN(w) && w > 0) {
      setWidthInput(nextUnit === 'cm' ? Math.round(w * 100).toString() : (w / 100).toFixed(2));
    }
    if (!Number.isNaN(h) && h > 0) {
      setHeightInput(nextUnit === 'cm' ? Math.round(h * 100).toString() : (h / 100).toFixed(2));
    }
    setUnit(nextUnit);
  };

  const selectedFinish = useMemo(
    () => FINISH_OPTIONS.find((f) => f.id === finishId) ?? FINISH_OPTIONS[0],
    [finishId]
  );

  const calculation = useMemo(() => {
    const rawW = parseFloat(widthInput.replace(',', '.'));
    const rawH = parseFloat(heightInput.replace(',', '.'));
    const validW = Number.isFinite(rawW) && rawW > 0 ? rawW : 0;
    const validH = Number.isFinite(rawH) && rawH > 0 ? rawH : 0;
    const widthM = unit === 'cm' ? validW / 100 : validW;
    const heightM = unit === 'cm' ? validH / 100 : validH;
    const clampedQty = Math.max(1, Math.min(99, Number.isFinite(quantity) ? Math.floor(quantity) : 1));
    const unitArea = widthM * heightM;
    const totalArea = unitArea * clampedQty;
    const pricePerM2 = selectedProduct.basePricePerM2 + selectedFinish.extraPerM2;
    const totalPrice = totalArea * pricePerM2;

    return {
      widthM,
      heightM,
      unitArea,
      totalArea,
      quantity: clampedQty,
      pricePerM2,
      totalPrice,
      isValid: widthM > 0 && heightM > 0 && widthM <= 25 && heightM <= 25,
    };
  }, [widthInput, heightInput, unit, quantity, selectedProduct, selectedFinish]);

  const quoteMessage = useMemo(() => {
    return [
      `Bonjour ${COMPANY_INFO.name},`,
      `Je souhaite un devis pour : ${selectedProduct.name}`,
      `Finition : ${selectedFinish.label}`,
      `Dimensions : ${calculation.widthM.toFixed(2)} m (L) x ${calculation.heightM.toFixed(2)} m (H)`,
      `Quantité : ${calculation.quantity}`,
      `Surface totale : ${calculation.totalArea.toFixed(2)} m²`,
      `Tarif appliqué : ${formatDH(calculation.pricePerM2)}/m²`,
      `Prix estimatif : ${formatDH(calculation.totalPrice)}`,
    ].join('\n');
  }, [selectedProduct, selectedFinish, calculation]);

  const whatsappHref = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    quoteMessage
  )}`;

  const handleCopyEstimate = async () => {
    if (!calculation.isValid) return;
    try {
      await navigator.clipboard.writeText(quoteMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const previewRect = useMemo(() => {
    const maxW = 190;
    const maxH = 128;
    const ratio =
      calculation.widthM > 0 && calculation.heightM > 0
        ? calculation.widthM / calculation.heightM
        : 1.25;
    let w = maxW;
    let h = w / ratio;
    if (h > maxH) {
      h = maxH;
      w = h * ratio;
    }
    w = Math.max(54, w);
    h = Math.max(46, h);
    const x = (240 - w) / 2;
    const y = (160 - h) / 2 - 4;
    return { x, y, w, h };
  }, [calculation.widthM, calculation.heightM]);

  return (
    <div
      className={
        mode === 'modal'
          ? 'bg-white rounded-xl overflow-hidden shadow-2xl border border-slate-200 max-h-[92vh] flex flex-col'
          : 'bg-white rounded-xl overflow-hidden border border-slate-200'
      }
    >
      {/* Header bar */}
      <div className="flex items-center justify-between gap-4 px-6 py-4 bg-slate-950 text-white border-b border-white/10">
        <div>
          <p className="text-xs font-medium text-white/75">
            {mode === 'modal' ? 'Estimation instantanée en DH' : 'Outil d’estimation en ligne'}
          </p>
          <h3 className="font-display text-xl font-semibold tracking-tight text-white">
            Calculateur de Devis
          </h3>
        </div>
        {mode === 'modal' && onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le calculateur"
            className="w-10 h-10 rounded-lg flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Body */}
      <div
        className={`grid grid-cols-1 lg:grid-cols-12 ${
          mode === 'modal' ? 'overflow-y-auto' : ''
        }`}
      >
        {/* Left: Interactive Inputs */}
        <div className="lg:col-span-7 p-6 space-y-6">
          {/* 1. 5 Exact Product Options */}
          <div>
            <label className="block text-sm font-semibold text-slate-950 mb-2.5">
              1. Choisissez le produit
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {CALCULATOR_PRODUCTS.map((item) => {
                const active = item.id === productId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setProductId(item.id)}
                    className={`text-left p-3 rounded-lg border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-egalum-red ${
                      active
                        ? 'border-egalum-red bg-red-50/70 text-slate-950'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="font-semibold text-sm leading-snug">{item.shortLabel}</div>
                    <div className="mt-1.5 font-mono text-xs font-semibold tabular-nums text-egalum-red">
                      {item.basePricePerM2.toLocaleString('fr-FR')} DH/m²
                    </div>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-slate-600 mt-2">{selectedProduct.spec}</p>
          </div>

          {/* 2. Dimensions & Quantity */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-2.5">
              <label className="text-sm font-semibold text-slate-950 flex items-center gap-1.5">
                <Ruler className="w-4 h-4 text-egalum-red" aria-hidden="true" />
                2. Dimensions &amp; Quantité
              </label>
              <div className="flex items-center bg-slate-100 p-0.5 rounded-lg">
                <button
                  type="button"
                  onClick={() => handleUnitChange('m')}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    unit === 'm'
                      ? 'bg-slate-950 text-white'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  Mètres (m)
                </button>
                <button
                  type="button"
                  onClick={() => handleUnitChange('cm')}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    unit === 'cm'
                      ? 'bg-slate-950 text-white'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  Centimètres (cm)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label
                  htmlFor={`width-${mode}`}
                  className="block text-xs font-medium text-slate-600 mb-1"
                >
                  Largeur ({unit})
                </label>
                <input
                  id={`width-${mode}`}
                  type="number"
                  min={unit === 'm' ? 0.2 : 20}
                  max={unit === 'm' ? 25 : 2500}
                  step={unit === 'm' ? 0.05 : 5}
                  value={widthInput}
                  onChange={(e) => setWidthInput(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg border border-slate-300 font-mono text-sm tabular-nums text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-egalum-red"
                />
              </div>

              <div>
                <label
                  htmlFor={`height-${mode}`}
                  className="block text-xs font-medium text-slate-600 mb-1"
                >
                  Longueur / Hauteur ({unit})
                </label>
                <input
                  id={`height-${mode}`}
                  type="number"
                  min={unit === 'm' ? 0.2 : 20}
                  max={unit === 'm' ? 25 : 2500}
                  step={unit === 'm' ? 0.05 : 5}
                  value={heightInput}
                  onChange={(e) => setHeightInput(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg border border-slate-300 font-mono text-sm tabular-nums text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-egalum-red"
                />
              </div>

              <div>
                <label
                  htmlFor={`qty-${mode}`}
                  className="block text-xs font-medium text-slate-600 mb-1"
                >
                  Quantité
                </label>
                <input
                  id={`qty-${mode}`}
                  type="number"
                  min={1}
                  max={99}
                  step={1}
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value, 10) || 1)}
                  className="w-full h-11 px-3.5 rounded-lg border border-slate-300 font-mono text-sm tabular-nums text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-egalum-red"
                />
              </div>
            </div>
            {!calculation.isValid && (
              <p className="text-xs font-medium text-egalum-red mt-2">
                Veuillez saisir des dimensions valides comprises entre 0,01 m et 25 m.
              </p>
            )}
          </div>

          {/* 3. Color Finish */}
          <div>
            <span className="block text-sm font-semibold text-slate-950 mb-2.5">
              3. Finition aluminium (optionnel)
            </span>
            <div className="flex flex-wrap gap-2">
              {FINISH_OPTIONS.map((finish) => {
                const active = finish.id === finishId;
                return (
                  <button
                    key={finish.id}
                    type="button"
                    onClick={() => setFinishId(finish.id)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'border-slate-950 bg-slate-950 text-white'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-sm border border-black/20 shrink-0"
                      style={{ backgroundColor: finish.swatchHex }}
                      aria-hidden="true"
                    />
                    <span>{finish.label}</span>
                    {finish.extraPerM2 > 0 && (
                      <span className={active ? 'text-white/75' : 'text-slate-500'}>
                        (+{finish.extraPerM2} DH/m²)
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Live Preview & Estimate Summary */}
        <div className="lg:col-span-5 bg-slate-50 border-t lg:border-t-0 lg:border-l border-slate-200 p-6 flex flex-col justify-between gap-6">
          {/* Technical SVG schematic */}
          <div>
            <div className="flex items-center justify-between text-xs text-slate-600 mb-2">
              <span className="font-semibold text-slate-950">Aperçu proportionnel</span>
              <span className="font-mono tabular-nums">
                {calculation.widthM.toFixed(2)} m × {calculation.heightM.toFixed(2)} m
              </span>
            </div>

            <div className="egalum-blueprint-grid bg-white border border-slate-200 rounded-lg p-3 flex items-center justify-center">
              <svg
                viewBox="0 0 240 164"
                className="w-full h-36"
                role="img"
                aria-label={`Schéma proportionnel ${selectedProduct.name}`}
              >
                <rect
                  x={previewRect.x}
                  y={previewRect.y}
                  width={previewRect.w}
                  height={previewRect.h}
                  fill={
                    productId === 'facade' || productId === 'double-vitrage'
                      ? '#E0F2FE'
                      : '#F1F5F9'
                  }
                  stroke={
                    selectedFinish.swatchHex === '#F1F5F9'
                      ? '#475569'
                      : selectedFinish.swatchHex
                  }
                  strokeWidth="6"
                />
                {productId === 'moustiquaire' && (
                  <>
                    <pattern
                      id={`mesh-${mode}`}
                      width="6"
                      height="6"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 6 0 L 0 0 0 6"
                        fill="none"
                        stroke="#64748B"
                        strokeWidth="0.6"
                        strokeOpacity="0.6"
                      />
                    </pattern>
                    <rect
                      x={previewRect.x + 3}
                      y={previewRect.y + 3}
                      width={Math.max(0, previewRect.w - 6)}
                      height={Math.max(0, previewRect.h - 6)}
                      fill={`url(#mesh-${mode})`}
                    />
                    <line
                      x1={previewRect.x + previewRect.w * 0.65}
                      y1={previewRect.y + 3}
                      x2={previewRect.x + previewRect.w * 0.65}
                      y2={previewRect.y + previewRect.h - 3}
                      stroke="#D32F2F"
                      strokeWidth="2"
                      strokeDasharray="3 2"
                    />
                  </>
                )}
                {(productId === 'fenetre' || productId === 'double-vitrage') && (
                  <>
                    <line
                      x1={previewRect.x + previewRect.w / 2}
                      y1={previewRect.y + 3}
                      x2={previewRect.x + previewRect.w / 2}
                      y2={previewRect.y + previewRect.h - 3}
                      stroke={
                        selectedFinish.swatchHex === '#F1F5F9'
                          ? '#475569'
                          : selectedFinish.swatchHex
                      }
                      strokeWidth="3.5"
                    />
                    {productId === 'double-vitrage' && (
                      <rect
                        x={previewRect.x + 6}
                        y={previewRect.y + 6}
                        width={Math.max(0, previewRect.w - 12)}
                        height={Math.max(0, previewRect.h - 12)}
                        fill="none"
                        stroke="#D32F2F"
                        strokeWidth="1.5"
                        strokeDasharray="4 2"
                      />
                    )}
                    <line
                      x1={previewRect.x + previewRect.w * 0.25 - 10}
                      y1={previewRect.y + previewRect.h / 2}
                      x2={previewRect.x + previewRect.w * 0.25 + 10}
                      y2={previewRect.y + previewRect.h / 2}
                      stroke="#111827"
                      strokeWidth="1.5"
                    />
                    <line
                      x1={previewRect.x + previewRect.w * 0.75 - 10}
                      y1={previewRect.y + previewRect.h / 2}
                      x2={previewRect.x + previewRect.w * 0.75 + 10}
                      y2={previewRect.y + previewRect.h / 2}
                      stroke="#D32F2F"
                      strokeWidth="1.5"
                    />
                  </>
                )}
                {productId === 'facade' && (
                  <>
                    {[0.25, 0.5, 0.75].map((f) => (
                      <line
                        key={`v-${f}`}
                        x1={previewRect.x + previewRect.w * f}
                        y1={previewRect.y + 3}
                        x2={previewRect.x + previewRect.w * f}
                        y2={previewRect.y + previewRect.h - 3}
                        stroke="#111827"
                        strokeWidth="2"
                      />
                    ))}
                    {[0.38, 0.7].map((f) => (
                      <line
                        key={`h-${f}`}
                        x1={previewRect.x + 3}
                        y1={previewRect.y + previewRect.h * f}
                        x2={previewRect.x + previewRect.w - 3}
                        y2={previewRect.y + previewRect.h * f}
                        stroke="#111827"
                        strokeWidth="2"
                      />
                    ))}
                  </>
                )}
                {productId === 'inox' && (
                  <>
                    <line
                      x1={previewRect.x + 3}
                      y1={previewRect.y + 8}
                      x2={previewRect.x + previewRect.w - 3}
                      y2={previewRect.y + 8}
                      stroke="#64748B"
                      strokeWidth="4"
                    />
                    {[0.25, 0.5, 0.75].map((f) => (
                      <line
                        key={`ix-${f}`}
                        x1={previewRect.x + previewRect.w * f}
                        y1={previewRect.y + 8}
                        x2={previewRect.x + previewRect.w * f}
                        y2={previewRect.y + previewRect.h - 3}
                        stroke="#475569"
                        strokeWidth="3"
                      />
                    ))}
                    {[0.35, 0.58, 0.8].map((f) => (
                      <line
                        key={`ir-${f}`}
                        x1={previewRect.x + 3}
                        y1={previewRect.y + previewRect.h * f}
                        x2={previewRect.x + previewRect.w - 3}
                        y2={previewRect.y + previewRect.h * f}
                        stroke="#D32F2F"
                        strokeWidth="1.5"
                      />
                    ))}
                  </>
                )}
                <text
                  x={previewRect.x + previewRect.w / 2}
                  y={previewRect.y + previewRect.h + 18}
                  textAnchor="middle"
                  fill="#111827"
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                  fontWeight="600"
                >
                  {calculation.widthM.toFixed(2)} m
                </text>
                <text
                  x={previewRect.x - 10}
                  y={previewRect.y + previewRect.h / 2}
                  textAnchor="middle"
                  fill="#111827"
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                  fontWeight="600"
                  transform={`rotate(-90 ${previewRect.x - 10} ${previewRect.y + previewRect.h / 2})`}
                >
                  {calculation.heightM.toFixed(2)} m
                </text>
              </svg>
            </div>
          </div>

          {/* Numeric Summary */}
          <div className="space-y-4">
            <div className="space-y-2 text-sm border-b border-slate-200 pb-4">
              <div className="flex items-center justify-between text-slate-600">
                <span>Surface unitaire</span>
                <span className="font-mono font-medium tabular-nums text-slate-950">
                  {calculation.unitArea.toFixed(2)} m²
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-600">
                <span>Surface totale (×{calculation.quantity})</span>
                <span className="font-mono font-medium tabular-nums text-slate-950">
                  {calculation.totalArea.toFixed(2)} m²
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-600">
                <span>Tarif appliqué</span>
                <span className="font-mono font-medium tabular-nums text-slate-950">
                  {formatDH(calculation.pricePerM2)}/m²
                </span>
              </div>
            </div>

            <div>
              <div className="text-xs font-medium text-slate-500">Estimation totale indicative</div>
              <div className="font-display text-3xl font-bold tracking-tight text-egalum-red tabular-nums mt-1">
                {calculation.isValid ? formatDH(calculation.totalPrice) : '—'}
              </div>
              <p className="text-xs text-slate-600 mt-1 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-slate-900 shrink-0" aria-hidden="true" />
                <span>Devis définitif gratuit après prise de mesures</span>
              </p>
            </div>

            {/* Green WhatsApp Send Button + Copy */}
            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-egalum-green hover:bg-egalum-green-hover text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-egalum-green"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Envoyer sur WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEstimate}
                disabled={!calculation.isValid}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-950 text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-egalum-green shrink-0" aria-hidden="true" />
                    <span>Copié</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Copier</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
