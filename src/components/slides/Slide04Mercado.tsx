import React from 'react';
import {
  GraduationCap,
  Briefcase,
  Gamepad2,
  Home,
  Laptop,
  Store,
  Lightbulb,
  ShoppingBag,
} from 'lucide-react';
import { SlideLayout } from '../SlideLayout';

const TARGET_PROFILES = [
  {
    icon: GraduationCap,
    title: 'Estudantes',
    desc: 'Equipamentos para aulas, pesquisas e trabalhos acadêmicos',
  },
  {
    icon: Briefcase,
    title: 'Trabalhadores',
    desc: 'Computadores confiáveis para produtividade e home office',
  },
  {
    icon: Gamepad2,
    title: 'Jogadores',
    desc: 'Manutenção, limpeza térmica e upgrades de desempenho',
  },
  {
    icon: Home,
    title: 'Usuários Domésticos',
    desc: 'Suporte cotidiano para uso pessoal e familiar',
  },
  {
    icon: Laptop,
    title: 'Uso Cotidiano',
    desc: 'Pessoas que dependem do computador no dia a dia',
  },
];

const DIRECT_COMPETITORS = [
  'HD Informática',
  'Maquinar',
  'Kripton T.I.',
  'Dieguinho Informática',
];

export const Slide04Mercado: React.FC = () => {
  return (
    <SlideLayout
      sectionNumber="04"
      sectionLabel="Mapeamento de Mercado"
      title="Público-Alvo, Concorrência e Oportunidade"
      subtitle="Análise Local em Maranguape"
    >
      <div className="flex flex-col gap-4 lg:gap-5">
        {/* Top section: Target Audience */}
        <div className="animate-slide-up">
          <div className="mb-2.5 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-sky-400" />
            <h3 className="font-display text-sm font-bold tracking-wider text-sky-300 uppercase lg:text-base">
              Público Inicial — Pessoas Físicas
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {TARGET_PROFILES.map((profile) => {
              const Icon = profile.icon;
              return (
                <div
                  key={profile.title}
                  className="glass-card flex flex-col justify-between rounded-2xl p-3.5 lg:p-4"
                >
                  <div className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-white lg:text-base">
                      {profile.title}
                    </p>
                    <p className="mt-1 text-xs leading-snug text-slate-400">
                      {profile.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom section: Competitors & Opportunity */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Competitors block */}
          <div className="glass-card animate-slide-up delay-150 flex flex-col justify-between rounded-2xl p-5 lg:col-span-6">
            <div>
              <div className="mb-3 flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 text-sky-400">
                  <Store className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-white lg:text-lg">
                    Concorrentes Diretos Identificados
                  </h3>
                  <p className="text-xs text-slate-400">
                    Estabelecimentos do mesmo segmento na região
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {DIRECT_COMPETITORS.map((comp) => (
                  <div
                    key={comp}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-700/50 bg-slate-900/60 px-3.5 py-2.5 text-sm font-semibold text-slate-100"
                  >
                    <span className="h-2 w-2 rounded-full bg-sky-400/80" />
                    <span>{comp}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-3.5 flex items-center gap-2.5 rounded-xl border border-slate-700/40 bg-slate-900/40 px-3.5 py-2.5 text-xs text-slate-300 lg:text-sm">
              <ShoppingBag className="h-4 w-4 shrink-0 text-slate-400" />
              <span>
                Também existem{' '}
                <strong className="text-white">concorrentes indiretos</strong>{' '}
                que comercializam acessórios e produtos de informática.
              </span>
            </div>
          </div>

          {/* Opportunity Highlight */}
          <div className="glass-card-highlight animate-slide-up delay-225 flex flex-col justify-center rounded-2xl p-5 lg:col-span-6 lg:p-6">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-400/20 text-sky-300">
                <Lightbulb className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wider text-sky-300 uppercase">
                  Posicionamento Estratégico
                </p>
                <h3 className="font-display text-lg font-bold text-white lg:text-xl">
                  Oportunidade Identificada
                </h3>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-slate-100 sm:text-base lg:text-lg">
              Oferecer serviços com{' '}
              <span className="font-semibold text-sky-300">preços justos</span>,{' '}
              <span className="font-semibold text-sky-300">
                atendimento ágil
              </span>{' '}
              e{' '}
              <span className="font-semibold text-sky-300">
                transparência nos diagnósticos e orçamentos
              </span>
              , buscando conquistar a confiança dos consumidores locais.
            </p>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};
