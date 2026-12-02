import React from 'react';
import {
  Users,
  Wrench,
  Briefcase,
  Package,
  Gauge,
  Flame,
  Shield,
  MonitorCheck,
  Zap,
  Sparkles,
  Activity,
} from 'lucide-react';
import { SlideLayout } from '../SlideLayout';

const SPACES = [
  { icon: Users, name: 'Atendimento' },
  { icon: Wrench, name: 'Manutenção técnica' },
  { icon: Briefcase, name: 'Administração' },
  { icon: Package, name: 'Armazenamento de produtos e equipamentos' },
];

const EQUIPMENTS = [
  { icon: Gauge, text: 'Ferramentas de precisão e multímetro digital' },
  { icon: Flame, text: 'Estação de solda e estação de ar quente' },
  { icon: Shield, text: 'Pulseira antiestática e ferramentas de desmontagem' },
  { icon: MonitorCheck, text: 'Computador de diagnóstico e pendrives de manutenção' },
  { icon: Zap, text: 'Testador de fonte ATX e placa de diagnóstico POST' },
  { icon: Sparkles, text: 'Materiais para limpeza e manutenção' },
];

export const Slide06EngenhariaOperacional: React.FC = () => {
  return (
    <SlideLayout
      sectionNumber="06"
      sectionLabel="Engenharia Operacional"
      title="Estrutura Física, Equipamentos e Capacidade"
      subtitle="Organização do Estabelecimento"
    >
      <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12 lg:gap-5">
        {/* Left: Structure + Equipments */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-7">
          {/* Physical spaces */}
          <div className="glass-card animate-slide-up rounded-2xl p-4">
            <p className="mb-2.5 text-xs font-semibold tracking-wider text-sky-400 uppercase">
              Ambientes do Estabelecimento
            </p>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {SPACES.map((space) => {
                const Icon = space.icon;
                return (
                  <div
                    key={space.name}
                    className="flex flex-col items-center rounded-xl border border-slate-700/50 bg-slate-900/60 p-3 text-center"
                  >
                    <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <p className="text-xs font-semibold leading-tight text-slate-100">
                      {space.name}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Equipments */}
          <div className="glass-card animate-slide-up delay-150 flex-1 rounded-2xl p-4">
            <p className="mb-2.5 text-xs font-semibold tracking-wider text-sky-400 uppercase">
              Equipamentos e Ferramentas de Bancada
            </p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {EQUIPMENTS.map((eq) => {
                const Icon = eq.icon;
                return (
                  <div
                    key={eq.text}
                    className="flex items-center gap-3 rounded-xl border border-slate-700/40 bg-slate-900/50 px-3.5 py-2.5"
                  >
                    <Icon className="h-4.5 w-4.5 shrink-0 text-sky-400" />
                    <span className="text-xs font-medium text-slate-100 sm:text-sm">
                      {eq.text}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Workbench Image + Capacity Indicator */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-5">
          <div className="glass-card animate-scale-in delay-150 relative flex-1 overflow-hidden rounded-2xl p-2">
            <div className="relative h-full min-h-[190px] overflow-hidden rounded-xl">
              <img
                src="./images/bancada-manutencao.jpg"
                alt="Bancada de manutenção técnica Mountain T.I."
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050b18] via-transparent to-transparent opacity-75" />
              <div className="absolute bottom-3 left-3 rounded-lg border border-sky-400/30 bg-slate-950/80 px-3 py-1.5 text-xs font-medium text-sky-300 backdrop-blur-md">
                Bancada técnica equipada para diagnóstico e reparo
              </div>
            </div>
          </div>

          {/* Estimated Operational Capacity */}
          <div className="glass-card-highlight animate-slide-up delay-300 rounded-2xl p-4 lg:p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-400/20 text-sky-300">
                  <Activity className="h-6 w-6" />
                </div>
                <div>
                  <span className="inline-block rounded-md border border-sky-400/30 bg-sky-500/15 px-2 py-0.5 text-[10px] font-bold tracking-wider text-sky-300 uppercase">
                    Estimativa Operacional
                  </span>
                  <p className="mt-1 text-xs text-slate-300">
                    Capacidade operacional estimada
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                  60 a 70
                </p>
                <p className="text-xs font-medium text-sky-300">
                  computadores / mês
                </p>
              </div>
            </div>

            {/* Visual gauge bar */}
            <div className="mt-3.5">
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 via-sky-400 to-cyan-300"
                  style={{ width: '78%' }}
                />
              </div>
              <p className="mt-1.5 text-[11px] text-slate-400">
                Volume estimado considerando a estrutura inicial e a complexidade
                dos atendimentos.
              </p>
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};
