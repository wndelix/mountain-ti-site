import React from 'react';
import {
  Wallet,
  Users,
  TrendingUp,
  DollarSign,
  Percent,
  Info,
} from 'lucide-react';
import { SlideLayout } from '../SlideLayout';

const KPIS = [
  {
    icon: Wallet,
    label: 'Investimento Inicial',
    value: 'R$ 46.389,00',
    tag: 'Projeção de implantação',
    highlight: false,
  },
  {
    icon: Users,
    label: 'Capital por Sócio',
    value: 'R$ 11.597,25',
    tag: '4 sócios • participação igualitária',
    highlight: false,
  },
  {
    icon: TrendingUp,
    label: 'Faturamento Mensal Estimado',
    value: 'R$ 5.770,00',
    tag: 'Estimativa mensal',
    highlight: true,
  },
  {
    icon: DollarSign,
    label: 'Resultado Mensal Estimado',
    value: 'R$ 776,97',
    tag: 'Estimativa líquida mensal',
    highlight: true,
  },
  {
    icon: Percent,
    label: 'Lucratividade Estimada',
    value: '13,47%',
    tag: 'Sobre o faturamento estimado',
    highlight: false,
  },
];

export const Slide08ViabilidadeFinanceira: React.FC = () => {
  // Donut chart math: Serviços = 2770 (48.01%), Produtos = 3000 (51.99%)
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const servicesRatio = 2770 / 5770;
  const productsRatio = 3000 / 5770;
  const servicesDash = servicesRatio * circumference;
  const productsDash = productsRatio * circumference;

  return (
    <SlideLayout
      sectionNumber="08"
      sectionLabel="Dashboard de Viabilidade Financeira"
      title="Indicadores Financeiros Projetados"
      subtitle="Estimativas do Plano de Negócios"
    >
      <div className="flex flex-col gap-4">
        {/* Top Disclaimer Badge */}
        <div className="animate-slide-up flex items-center justify-between rounded-xl border border-sky-400/25 bg-sky-500/10 px-4 py-2 text-xs text-sky-200">
          <div className="flex items-center gap-2">
            <Info className="h-4 w-4 shrink-0 text-sky-400" />
            <span>
              <strong>Nota:</strong> Todos os valores apresentados são{' '}
              <strong>projeções financeiras (estimativas)</strong>, não
              resultados já realizados.
            </span>
          </div>
          <span className="hidden font-semibold tracking-wider text-sky-400 uppercase sm:inline">
            Dados Estimados
          </span>
        </div>

        {/* 5 KPI Cards */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {KPIS.map((kpi, idx) => {
            const Icon = kpi.icon;
            return (
              <div
                key={kpi.label}
                className={`${
                  kpi.highlight ? 'glass-card-highlight' : 'glass-card'
                } animate-slide-up flex flex-col justify-between rounded-2xl p-4`}
                style={{ animationDelay: `${(idx + 1) * 60}ms` }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold leading-tight text-slate-300 uppercase">
                    {kpi.label}
                  </span>
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <p className="font-display mt-2.5 text-xl font-bold tracking-tight text-white sm:text-2xl lg:text-[26px]">
                  {kpi.value}
                </p>
                <p className="mt-1 text-[11px] text-slate-400">{kpi.tag}</p>
              </div>
            );
          })}
        </div>

        {/* Bottom Charts Row */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Donut Chart: Revenue Composition */}
          <div className="glass-card animate-slide-up delay-225 flex flex-col justify-between rounded-2xl p-5 lg:col-span-6">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h3 className="font-display text-base font-bold text-white lg:text-lg">
                  Composição do Faturamento Estimado
                </h3>
                <p className="text-xs text-slate-400">
                  Total mensal estimado: R$ 5.770,00
                </p>
              </div>
              <span className="rounded-md bg-slate-800 px-2.5 py-1 text-[10px] font-semibold text-sky-300 uppercase">
                Estimativa
              </span>
            </div>

            <div className="flex flex-col items-center gap-6 sm:flex-row">
              {/* SVG Donut */}
              <div className="relative flex h-36 w-36 shrink-0 items-center justify-center">
                <svg className="h-full w-full -rotate-90" viewBox="0 0 144 144">
                  {/* Track */}
                  <circle
                    cx="72"
                    cy="72"
                    r={radius}
                    fill="none"
                    stroke="rgba(30, 41, 59, 0.8)"
                    strokeWidth="16"
                  />
                  {/* Products segment */}
                  <circle
                    cx="72"
                    cy="72"
                    r={radius}
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="16"
                    strokeDasharray={`${productsDash} ${circumference}`}
                    strokeDashoffset={0}
                    strokeLinecap="butt"
                  />
                  {/* Services segment */}
                  <circle
                    cx="72"
                    cy="72"
                    r={radius}
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="16"
                    strokeDasharray={`${servicesDash} ${circumference}`}
                    strokeDashoffset={-productsDash}
                    strokeLinecap="butt"
                  />
                </svg>
                <div className="absolute text-center">
                  <p className="text-[10px] font-medium text-slate-400 uppercase">
                    Total
                  </p>
                  <p className="font-display text-sm font-bold text-white">
                    R$ 5.770
                  </p>
                </div>
              </div>

              {/* Legend */}
              <div className="w-full space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-slate-700/50 bg-slate-900/60 px-3.5 py-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="h-3 w-3 rounded-sm bg-sky-400" />
                    <span className="text-sm font-medium text-slate-200">
                      Serviços
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-sm font-bold text-white">
                      R$ 2.770,00
                    </p>
                    <p className="text-[11px] text-sky-400">48,01%</p>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-slate-700/50 bg-slate-900/60 px-3.5 py-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="h-3 w-3 rounded-sm bg-blue-600" />
                    <span className="text-sm font-medium text-slate-200">
                      Comercialização de produtos
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-sm font-bold text-white">
                      R$ 3.000,00
                    </p>
                    <p className="text-[11px] text-blue-400">51,99%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Indicator: Investment vs Monthly Result */}
          <div className="glass-card animate-slide-up delay-300 flex flex-col justify-between rounded-2xl p-5 lg:col-span-6">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h3 className="font-display text-base font-bold text-white lg:text-lg">
                    Investimento e Retorno Mensal Estimado
                  </h3>
                  <p className="text-xs text-slate-400">
                    Comparativo entre aporte inicial e resultado projetado
                  </p>
                </div>
                <span className="rounded-md bg-slate-800 px-2.5 py-1 text-[10px] font-semibold text-sky-300 uppercase">
                  Projeção
                </span>
              </div>

              <div className="mt-4 space-y-4">
                {/* Bar 1: Initial Investment */}
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-xs sm:text-sm">
                    <span className="font-medium text-slate-300">
                      Investimento Inicial Total
                    </span>
                    <span className="font-display font-bold text-white">
                      R$ 46.389,00
                    </span>
                  </div>
                  <div className="h-3.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-600 to-sky-400"
                      style={{ width: '100%' }}
                    />
                  </div>
                  <p className="mt-1 text-[11px] text-slate-400">
                    Integralização prevista de R$ 11.597,25 por sócio (4 partes
                    iguais)
                  </p>
                </div>

                {/* Bar 2: Monthly Revenue vs Result */}
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-xs sm:text-sm">
                    <span className="font-medium text-slate-300">
                      Faturamento Mensal Estimado vs. Resultado Líquido
                    </span>
                    <span className="font-display font-bold text-sky-300">
                      R$ 776,97 (13,47%)
                    </span>
                  </div>
                  <div className="relative h-3.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-slate-600/70"
                      style={{ width: '100%' }}
                    />
                    <div
                      className="absolute top-0 left-0 h-full rounded-full bg-gradient-to-r from-sky-400 to-cyan-300"
                      style={{ width: '13.47%' }}
                    />
                  </div>
                  <p className="mt-1 text-[11px] text-slate-400">
                    Resultado mensal estimado de R$ 776,97 sobre faturamento de
                    R$ 5.770,00
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};
