import React from 'react';
import {
  Clock,
  PackagePlus,
  Wrench,
  Monitor,
  Building2,
  UserPlus,
  AlertCircle,
} from 'lucide-react';
import { SlideLayout } from '../SlideLayout';

const FUTURE_STEPS = [
  {
    icon: PackagePlus,
    title: 'Variedade de Produtos',
    desc: 'Ampliar a variedade de produtos comercializados',
  },
  {
    icon: Wrench,
    title: 'Montagem Personalizada',
    desc: 'Oferecer montagem personalizada de computadores',
  },
  {
    icon: Monitor,
    title: 'Computadores Montados',
    desc: 'Comercializar computadores montados',
  },
  {
    icon: Building2,
    title: 'Atendimento Empresarial',
    desc: 'Expandir o atendimento para empresas',
  },
  {
    icon: UserPlus,
    title: 'Ampliação da Equipe',
    desc: 'Contratar novos técnicos conforme o crescimento da demanda',
  },
];

export const Slide09PerspectivasCrescimento: React.FC = () => {
  return (
    <SlideLayout
      sectionNumber="09"
      sectionLabel="Perspectivas e Crescimento"
      title="Retorno do Investimento e Expansão Gradual"
      subtitle="Visão de Longo Prazo"
    >
      <div className="flex flex-col gap-5 lg:gap-6">
        {/* Top Payback Highlight */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="glass-card-highlight animate-slide-up flex items-center gap-5 rounded-2xl p-5 lg:col-span-5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sky-400/20 text-sky-300">
              <Clock className="h-7 w-7" />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wider text-sky-300 uppercase">
                Retorno Estimado do Investimento
              </p>
              <p className="font-display text-3xl font-bold text-white lg:text-4xl">
                44 meses
              </p>
              <p className="text-sm font-medium text-sky-200">
                Aproximadamente 3 anos e 8 meses
              </p>
            </div>
          </div>

          <div className="glass-card animate-slide-up delay-150 flex items-center gap-4 rounded-2xl p-5 lg:col-span-7">
            <AlertCircle className="h-6 w-6 shrink-0 text-sky-400" />
            <p className="text-xs leading-relaxed text-slate-200 sm:text-sm lg:text-base">
              A viabilidade dependerá da{' '}
              <strong className="text-white">conquista de clientes</strong>, do{' '}
              <strong className="text-white">
                volume de serviços realizados
              </strong>
              , das{' '}
              <strong className="text-white">vendas de componentes</strong> e do{' '}
              <strong className="text-white">
                controle adequado dos custos operacionais
              </strong>
              .
            </p>
          </div>
        </div>

        {/* Circuit-inspired Future Timeline */}
        <div className="animate-slide-up delay-225">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-display text-sm font-bold tracking-wider text-sky-300 uppercase lg:text-base">
              Perspectivas Futuras (Implementação Gradual)
            </h3>
            <span className="text-xs text-slate-400">
              Sem prazos fixos definidos
            </span>
          </div>

          <div className="relative">
            {/* Horizontal circuit bus line on desktop */}
            <div className="absolute top-8 right-8 left-8 hidden h-0.5 bg-gradient-to-r from-sky-500/20 via-sky-400/60 to-sky-500/20 lg:block" />

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
              {FUTURE_STEPS.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.title}
                    className="glass-card relative flex flex-col items-start rounded-2xl p-4 lg:items-center lg:text-center"
                  >
                    {/* Circuit node */}
                    <div className="relative z-10 mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/40 bg-[#0a1628] text-sky-400 shadow-[0_0_16px_rgba(0,180,255,0.2)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="mb-1 text-[10px] font-bold tracking-widest text-sky-400 uppercase">
                      Etapa 0{idx + 1}
                    </span>
                    <h4 className="font-display text-sm font-bold text-white">
                      {step.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-snug text-slate-300">
                      {step.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom note */}
        <div className="glass-card animate-slide-up delay-375 rounded-2xl px-6 py-3.5 text-center">
          <p className="text-xs text-slate-300 sm:text-sm">
            Essas iniciativas serão implementadas{' '}
            <strong className="text-white">gradualmente</strong>, de acordo com
            a disponibilidade de recursos e a capacidade operacional.
          </p>
        </div>
      </div>
    </SlideLayout>
  );
};
