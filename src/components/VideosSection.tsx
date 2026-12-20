import { useEffect, useState } from 'react';
import { Calculator, MapPin, Pause, Play, X } from 'lucide-react';
import {
  VIDEO_SHOWCASE,
  type ProductId,
  type VideoShowcaseItem,
} from '../data/egalumData';
import { SafeImage } from './SafeImage';

interface VideosSectionProps {
  onOpenCalculator: (productId: ProductId) => void;
}

export function VideosSection({ onOpenCalculator }: VideosSectionProps) {
  const [activeVideo, setActiveVideo] = useState<VideoShowcaseItem | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeStep, setActiveStep] = useState<number>(0);

  useEffect(() => {
    if (!activeVideo) {
      setIsPlaying(false);
      setActiveStep(0);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeVideo]);

  useEffect(() => {
    if (!activeVideo || !isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % activeVideo.highlights.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [activeVideo, isPlaying]);

  const handleOpenVideo = (video: VideoShowcaseItem) => {
    setActiveVideo(video);
    setActiveStep(0);
    setIsPlaying(true);
  };

  return (
    <section id="videos" className="py-20 bg-egalum-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-egalum-red mb-2">Vidéos &amp; Réalisations</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-white [text-wrap:balance]">
              Nos chantiers et démonstrations en images
            </h2>
          </div>
          <p className="text-sm sm:text-base text-white/75 max-w-md leading-relaxed">
            Découvrez la précision de nos découpes, le glissement de nos moustiquaires de luxe et
            l’esthétique de nos façades vitrées.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {VIDEO_SHOWCASE.map((video) => (
            <button
              key={video.id}
              type="button"
              onClick={() => handleOpenVideo(video)}
              className="group text-left bg-egalum-navy-light border border-white/10 rounded-xl overflow-hidden flex flex-col hover:border-white/30 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-egalum-red"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <SafeImage
                  src={video.thumbnail}
                  alt={video.alt}
                  fallbackTitle={video.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#061326]/85 via-[#061326]/25 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-14 h-14 rounded-full bg-egalum-red text-white flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-105">
                    <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                </div>
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white/90 font-medium">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-egalum-red" aria-hidden="true" />
                    {video.location}
                  </span>
                  <span className="font-mono tabular-nums">{video.duration}</span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="text-xs text-white/65 mb-1.5">
                    {video.category} · {video.areaLabel}
                  </div>
                  <h3 className="font-display font-semibold text-lg text-white leading-snug">
                    {video.title}
                  </h3>
                </div>
                <p className="text-sm text-white/75 leading-relaxed line-clamp-2">
                  {video.summary}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Video Storyboard Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="modal-enter bg-egalum-navy-deep border border-white/15 rounded-xl overflow-hidden max-w-3xl w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10">
              <div>
                <p className="text-xs text-white/65">
                  {activeVideo.category} · {activeVideo.location} · {activeVideo.areaLabel}
                </p>
                <h3 className="font-display font-semibold text-lg text-white">
                  {activeVideo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Fermer l’aperçu vidéo"
                className="w-10 h-10 rounded-lg flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
              <SafeImage
                src={activeVideo.thumbnail}
                alt={activeVideo.alt}
                fallbackTitle={activeVideo.title}
                className={`w-full h-full object-cover transition-transform duration-700 ${
                  isPlaying ? 'scale-105' : 'scale-100'
                }`}
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#061326]/95 via-[#061326]/30 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-5 left-5 right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="max-w-lg">
                  <div className="font-mono text-xs text-egalum-red font-semibold mb-1 tabular-nums">
                    Étape {activeStep + 1} / {activeVideo.highlights.length} ·{' '}
                    {activeVideo.highlights[activeStep].time}
                  </div>
                  <div className="font-display text-xl font-semibold text-white">
                    {activeVideo.highlights[activeStep].label}
                  </div>
                  <p className="text-sm text-white/80 mt-1">
                    {activeVideo.highlights[activeStep].detail}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white/15 hover:bg-white/25 border border-white/25 text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-4 h-4" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                      <span>Lire</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="p-5 space-y-4">
              {/* Interactive Chapter Selector */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {activeVideo.highlights.map((chapter, idx) => {
                  const isCurrent = idx === activeStep;
                  return (
                    <button
                      key={chapter.time}
                      type="button"
                      onClick={() => {
                        setActiveStep(idx);
                        setIsPlaying(false);
                      }}
                      className={`text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                        isCurrent
                          ? 'border-egalum-red bg-white/10 text-white'
                          : 'border-white/10 bg-white/5 text-white/75 hover:bg-white/10'
                      }`}
                    >
                      <div className="font-mono text-xs text-egalum-red tabular-nums">
                        {chapter.time}
                      </div>
                      <div className="text-sm font-semibold mt-0.5">{chapter.label}</div>
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-sm text-white/75">{activeVideo.summary}</p>
                <button
                  type="button"
                  onClick={() => {
                    const pid = activeVideo.calculatorProductId;
                    setActiveVideo(null);
                    onOpenCalculator(pid);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-egalum-red hover:bg-egalum-red-hover text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Calculator className="w-4 h-4" aria-hidden="true" />
                  <span>Estimer ce projet</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
