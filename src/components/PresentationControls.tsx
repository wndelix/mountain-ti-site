import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  LayoutGrid,
  X,
} from 'lucide-react';
import { SLIDES } from '../types/presentation';

interface PresentationControlsProps {
  currentSlide: number;
  totalSlides: number;
  isFullscreen: boolean;
  onPrev: () => void;
  onNext: () => void;
  onGoTo: (index: number) => void;
  onToggleFullscreen: () => void;
}

export const PresentationControls: React.FC<PresentationControlsProps> = ({
  currentSlide,
  totalSlides,
  isFullscreen,
  onPrev,
  onNext,
  onGoTo,
  onToggleFullscreen,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const progress = ((currentSlide + 1) / totalSlides) * 100;
  const formattedCurrent = String(currentSlide + 1).padStart(2, '0');
  const formattedTotal = String(totalSlides).padStart(2, '0');

  return (
    <>
      {/* Discrete Section Navigation Drawer / Popover */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 flex items-end justify-center bg-slate-950/75 p-4 backdrop-blur-sm sm:items-center"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="glass-card animate-scale-in w-full max-w-3xl rounded-2xl p-5 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between border-b border-sky-500/20 pb-3">
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  Navegação da Apresentação
                </h3>
                <p className="text-xs text-slate-400">
                  Selecione uma seção ou use as setas (← / →), Espaço, Home, End ou F para tela cheia
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
                aria-label="Fechar menu de seções"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {SLIDES.map((slide) => {
                const isActive = slide.id === currentSlide;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => {
                      onGoTo(slide.id);
                      setMenuOpen(false);
                    }}
                    className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                      isActive
                        ? 'border-sky-400/60 bg-sky-500/15 text-white shadow-[0_0_20px_rgba(0,180,255,0.15)]'
                        : 'border-slate-700/50 bg-slate-900/50 text-slate-300 hover:border-sky-500/40 hover:bg-slate-800/70 hover:text-white'
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-display text-xs font-bold ${
                        isActive
                          ? 'bg-sky-400 text-slate-950'
                          : 'bg-slate-800 text-sky-400'
                      }`}
                    >
                      {slide.number}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">
                        {slide.title}
                      </p>
                      <p className="truncate text-xs text-slate-400">
                        {slide.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Bottom Floating Control Bar & Progress */}
      <footer className="fixed right-0 bottom-0 left-0 z-30">
        {/* Progress bar */}
        <div className="h-[3px] w-full bg-slate-800/80">
          <div
            className="h-full bg-gradient-to-r from-blue-500 via-sky-400 to-cyan-300 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Discrete control strip */}
        <div className="flex items-center justify-between bg-slate-950/75 px-4 py-2 backdrop-blur-md sm:px-8">
          {/* Left: Slide Menu + Current Title */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex items-center gap-2 rounded-lg border border-slate-700/60 bg-slate-900/80 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-sky-400/50 hover:text-white"
              title="Abrir menu de seções (M)"
            >
              <LayoutGrid className="h-3.5 w-3.5 text-sky-400" />
              <span className="hidden sm:inline">Seções</span>
            </button>

            <span className="hidden text-xs text-slate-400 md:inline">
              {SLIDES[currentSlide].title}
            </span>
          </div>

          {/* Center: Prev / Counter / Next */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onPrev}
              disabled={currentSlide === 0}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/60 bg-slate-900/80 text-slate-200 transition-all hover:border-sky-400/50 hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
              title="Slide anterior (←)"
              aria-label="Slide anterior"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="min-w-[68px] text-center font-display text-xs font-semibold tracking-wider text-slate-200 sm:text-sm">
              <span className="text-sky-400">{formattedCurrent}</span>
              <span className="mx-1 text-slate-500">/</span>
              <span className="text-slate-400">{formattedTotal}</span>
            </div>

            <button
              type="button"
              onClick={onNext}
              disabled={currentSlide === totalSlides - 1}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/60 bg-slate-900/80 text-slate-200 transition-all hover:border-sky-400/50 hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
              title="Próximo slide (→ ou Espaço)"
              aria-label="Próximo slide"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Right: Keyboard hint + Fullscreen */}
          <div className="flex items-center gap-3">
            <span className="hidden text-[11px] text-slate-500 lg:inline">
              ← → navegar • Espaço avançar • F tela cheia
            </span>

            <button
              type="button"
              onClick={onToggleFullscreen}
              className="flex items-center gap-1.5 rounded-lg border border-slate-700/60 bg-slate-900/80 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-sky-400/50 hover:text-white"
              title={isFullscreen ? 'Sair da tela cheia (F)' : 'Tela cheia (F)'}
              aria-label={isFullscreen ? 'Sair da tela cheia' : 'Ativar tela cheia'}
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5 text-sky-400" />
                  <span className="hidden sm:inline">Sair</span>
                </>
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5 text-sky-400" />
                  <span className="hidden sm:inline">Tela Cheia</span>
                </>
              )}
            </button>
          </div>
        </div>
      </footer>
    </>
  );
};
