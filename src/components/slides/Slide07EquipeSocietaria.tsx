import React from 'react';
import {
  Briefcase,
  Calculator,
  Wrench,
  Megaphone,
  Network,
} from 'lucide-react';
import { SlideLayout } from '../SlideLayout';

const TEAM = [
  {
    name: 'Phillip Soares Pinheiro',
    role: 'Administração e Gestão',
    description: 'Organização administrativa e acompanhamento das atividades.',
    icon: Briefcase,
    initials: 'PS',
  },
  {
    name: 'Kaleb Torres de Mesquita',
    role: 'Financeiro e Planejamento',
    description: 'Controle financeiro e planejamento de despesas.',
    icon: Calculator,
    initials: 'KT',
  },
  {
    name: 'Wendel Peterson Canete da Silva',
    role: 'Operações e Manutenção Técnica',
    description: 'Execução dos serviços e organização das atividades técnicas.',
    icon: Wrench,
    initials: 'WP',
  },
  {
    name: 'Francisco Adriel Miranda Martins',
    role: 'Marketing e Atendimento',
    description:
      'Divulgação, relacionamento com clientes e atendimento ao público.',
    icon: Megaphone,
    initials: 'FA',
  },
];

export const Slide07EquipeSocietaria: React.FC = () => {
  return (
    <SlideLayout
      sectionNumber="07"
      sectionLabel="Equipe Societária"
      title="Estrutura Organizacional e Sócios"
      subtitle="Divisão de Responsabilidades"
    >
      <div className="flex flex-col gap-5">
        {/* Top Organization Hub */}
        <div className="animate-slide-up mx-auto flex flex-col items-center">
          <div className="glass-card-highlight flex items-center gap-3 rounded-2xl px-6 py-3">
            <Network className="h-5 w-5 text-sky-400" />
            <span className="font-display text-sm font-bold tracking-wider text-white uppercase lg:text-base">
              Gestão Integrada — Mountain T.I. LTDA.
            </span>
          </div>
          {/* Connector stem */}
          <div className="hidden h-5 w-px bg-sky-400/40 lg:block" />
          <div className="hidden h-px w-3/4 bg-gradient-to-r from-transparent via-sky-400/40 to-transparent lg:block" />
        </div>

        {/* 4 Partner Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {TEAM.map((member, idx) => {
            const Icon = member.icon;
            return (
              <div
                key={member.name}
                className="glass-card animate-slide-up flex flex-col justify-between rounded-2xl p-5"
                style={{ animationDelay: `${(idx + 1) * 75}ms` }}
              >
                <div>
                  {/* Header with initials badge + role icon */}
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/15 font-display text-base font-bold text-sky-300">
                      {member.initials}
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800/80 text-sky-400">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="font-display text-base font-bold leading-snug text-white lg:text-lg">
                    {member.name}
                  </h3>

                  <div className="mt-2 inline-block rounded-lg border border-sky-400/25 bg-sky-500/10 px-2.5 py-1 text-xs font-semibold text-sky-300">
                    {member.role}
                  </div>
                </div>

                <p className="mt-4 border-t border-slate-700/50 pt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {member.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Note */}
        <div className="glass-card animate-slide-up delay-375 rounded-2xl px-6 py-3.5 text-center">
          <p className="text-xs font-medium text-slate-200 sm:text-sm lg:text-base">
            A divisão de responsabilidades busca{' '}
            <span className="font-semibold text-sky-300">
              organizar o funcionamento da empresa
            </span>{' '}
            e{' '}
            <span className="font-semibold text-sky-300">
              facilitar a tomada de decisões
            </span>
            .
          </p>
        </div>
      </div>
    </SlideLayout>
  );
};
