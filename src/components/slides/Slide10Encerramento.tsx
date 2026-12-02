import React from 'react';
import { Compass, Eye, HeartHandshake } from 'lucide-react';
import { SlideLayout } from '../SlideLayout';
import { MountainLogo } from '../MountainLogo';

const VALUES = [
  'Transparência',
  'Qualidade',
  'Compromisso',
  'Ética',
  'Agilidade',
  'Preço justo',
  'Confiança',
  'Inovação',
];

export const Slide10Encerramento: React.FC = () => {
  return (
    <SlideLayout
      sectionNumber="10"
      sectionLabel="Encerramento Institucional"
      title="Identidade Estratégica"
      subtitle="Missão, Visão e Valores"
    >
      <div className="flex flex-col gap-5 lg:gap-6">
        {/* Three Strategic Pillars */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-5">
          {/* Missão */}
          <div className="glass-card animate-slide-up flex flex-col justify-between rounded-2xl p-5 lg:p-6">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/15 text-sky-400">
                  <Compass className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  Missão
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                Oferecer soluções em informática com serviços eficientes e
                confiáveis, priorizando a qualidade, a transparência e o preço
                justo.
              </p>
            </div>
          </div>

          {/* Visão */}
          <div className="glass-card animate-slide-up delay-150 flex flex-col justify-between rounded-2xl p-5 lg:p-6">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/15 text-sky-400">
                  <Eye className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  Visão
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                Tornar-se uma empresa de referência em Maranguape no setor de
                informática, ampliando gradualmente sua atuação.
              </p>
            </div>
          </div>

          {/* Valores */}
          <div className="glass-card animate-slide-up delay-225 flex flex-col justify-between rounded-2xl p-5 lg:p-6">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/15 text-sky-400">
                  <HeartHandshake className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  Valores
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {VALUES.map((val) => (
                  <span
                    key={val}
                    className="rounded-lg border border-sky-400/25 bg-sky-500/10 px-3 py-1.5 text-xs font-semibold text-sky-200 sm:text-sm"
                  >
                    {val}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Final Brand Closing Banner */}
        <div className="glass-card-highlight animate-scale-in delay-300 flex flex-col items-center justify-center rounded-2xl px-6 py-6 text-center lg:py-8">
          <MountainLogo
            size="lg"
            className="mb-2 drop-shadow-[0_0_20px_rgba(0,180,255,0.3)]"
          />
          <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            MOUNTAIN T.I.
          </h3>
          <p className="mt-1.5 text-base font-medium text-sky-400 sm:text-lg lg:text-xl">
            A sua montanha de soluções.
          </p>
          <p className="mt-3 text-xs text-slate-400">
            IFCE — Campus Maranguape • Disciplina: Empreendedorismo • Obrigado
            pela atenção!
          </p>
        </div>
      </div>
    </SlideLayout>
  );
};
