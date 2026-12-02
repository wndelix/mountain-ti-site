import React from 'react';
import {
  MapPin,
  Building2,
  FileSpreadsheet,
  Users,
  Target,
} from 'lucide-react';
import { SlideLayout } from '../SlideLayout';

const INFO_CARDS = [
  {
    icon: MapPin,
    label: 'Endereço',
    value: 'Avenida Dr. Estênio Gomes, nº 60C',
    detail: 'Centro, Maranguape – CE',
  },
  {
    icon: Building2,
    label: 'Natureza Jurídica',
    value: 'Sociedade Empresária Limitada (LTDA.)',
    detail: 'Constituição societária formalizada',
  },
  {
    icon: FileSpreadsheet,
    label: 'Enquadramento Tributário Previsto',
    value: 'Simples Nacional',
    detail: 'Regime simplificado para serviços e comércio',
  },
  {
    icon: Users,
    label: 'Público Inicial',
    value: 'Pessoas físicas',
    detail: 'Moradores de Maranguape e regiões próximas',
  },
];

export const Slide02Identidade: React.FC = () => {
  return (
    <SlideLayout
      sectionNumber="02"
      sectionLabel="Identidade e Localização"
      title="Quem Somos e Onde Estamos"
      subtitle="Características Administrativas"
    >
      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12 lg:gap-6">
        {/* Left column: Description + 4 Info Cards + Objective */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-7">
          {/* Overview text */}
          <div className="glass-card animate-slide-up rounded-2xl p-4 lg:p-5">
            <p className="text-sm leading-relaxed text-slate-200 sm:text-base lg:text-lg">
              A <span className="font-semibold text-white">Mountain T.I.</span> é
              uma empresa voltada à prestação de serviços de{' '}
              <span className="font-medium text-sky-300">
                assistência técnica em informática
              </span>{' '}
              e à{' '}
              <span className="font-medium text-sky-300">
                comercialização de peças e componentes
              </span>{' '}
              para computadores.
            </p>
          </div>

          {/* 2x2 Info Cards */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:gap-4">
            {INFO_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.label}
                  className="glass-card animate-slide-up flex items-start gap-3.5 rounded-2xl p-4"
                  style={{ animationDelay: `${(idx + 1) * 75}ms` }}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/15 text-sky-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                      {card.label}
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-white lg:text-base">
                      {card.value}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {card.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Objective Banner */}
          <div className="glass-card-highlight animate-slide-up delay-375 flex items-center gap-4 rounded-2xl p-4 lg:p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-400/20 text-sky-300">
              <Target className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wider text-sky-300 uppercase">
                Objetivo
              </p>
              <p className="mt-0.5 text-sm font-medium text-white sm:text-base lg:text-lg">
                Oferecer soluções tecnológicas acessíveis, com qualidade,
                agilidade e transparência.
              </p>
            </div>
          </div>
        </div>

        {/* Right column: Store / Technical Assistance Image */}
        <div className="animate-scale-in delay-150 flex flex-col lg:col-span-5">
          <div className="glass-card relative flex h-full min-h-[260px] flex-col overflow-hidden rounded-2xl p-2.5">
            <div className="relative flex-1 overflow-hidden rounded-xl">
              <img
                src="./images/loja-assistencia.jpg"
                alt="Ambiente de assistência técnica e loja de informática Mountain T.I."
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050b18] via-transparent to-transparent opacity-80" />
              <div className="absolute right-3 bottom-3 left-3 rounded-xl border border-sky-400/25 bg-slate-950/80 px-4 py-3 backdrop-blur-md">
                <p className="font-display text-xs font-semibold tracking-wider text-sky-400 uppercase">
                  Estrutura Planejada
                </p>
                <p className="mt-0.5 text-sm font-medium text-white">
                  Atendimento presencial e assistência técnica especializada no
                  Centro de Maranguape
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};
