import React, { useState, useEffect, useCallback } from 'react';
import { CircuitBackground } from './components/CircuitBackground';
import { PresentationControls } from './components/PresentationControls';
import { SLIDES } from './types/presentation';
import { Slide01Capa } from './components/slides/Slide01Capa';
import { Slide02Identidade } from './components/slides/Slide02Identidade';
import { Slide03ModeloNegocio } from './components/slides/Slide03ModeloNegocio';
import { Slide04Mercado } from './components/slides/Slide04Mercado';
import { Slide05DiferenciaisMarketing } from './components/slides/Slide05DiferenciaisMarketing';
import { Slide06EngenhariaOperacional } from './components/slides/Slide06EngenhariaOperacional';
import { Slide07EquipeSocietaria } from './components/slides/Slide07EquipeSocietaria';
import { Slide08ViabilidadeFinanceira } from './components/slides/Slide08ViabilidadeFinanceira';
import { Slide09PerspectivasCrescimento } from './components/slides/Slide09PerspectivasCrescimento';
import { Slide10Encerramento } from './components/slides/Slide10Encerramento';

const SLIDE_COMPONENTS: React.FC[] = [
  Slide01Capa,
  Slide02Identidade,
  Slide03ModeloNegocio,
  Slide04Mercado,
  Slide05DiferenciaisMarketing,
  Slide06EngenhariaOperacional,
  Slide07EquipeSocietaria,
  Slide08ViabilidadeFinanceira,
  Slide09PerspectivasCrescimento,
  Slide10Encerramento,
];

export function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const totalSlides = SLIDES.length;

  const goToNext = useCallback(() => {
    setCurrentSlide((prev) => Math.min(prev + 1, totalSlides - 1));
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  }, []);

  const goToSlide = useCallback(
    (index: number) => {
      if (index >= 0 && index < totalSlides) {
        setCurrentSlide(index);
      }
    },
    [totalSlides]
  );

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen errors if blocked by browser policy
    }
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if modifier keys are held
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
          e.preventDefault();
          goToNext();
          break;
        case ' ':
          e.preventDefault();
          goToNext();
          break;
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault();
          goToPrev();
          break;
        case 'Home':
          e.preventDefault();
          goToSlide(0);
          break;
        case 'End':
          e.preventDefault();
          goToSlide(totalSlides - 1);
          break;
        case 'f':
        case 'F':
          e.preventDefault();
          void toggleFullscreen();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNext, goToPrev, goToSlide, totalSlides, toggleFullscreen]);

  const ActiveSlide = SLIDE_COMPONENTS[currentSlide] ?? Slide01Capa;

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#050b18] text-white select-none">
      <CircuitBackground />

      <div key={currentSlide} className="animate-fade-in h-full w-full">
        <ActiveSlide />
      </div>

      <PresentationControls
        currentSlide={currentSlide}
        totalSlides={totalSlides}
        isFullscreen={isFullscreen}
        onPrev={goToPrev}
        onNext={goToNext}
        onGoTo={goToSlide}
        onToggleFullscreen={toggleFullscreen}
      />
    </div>
  );
}

export default App;
