import React from 'react';
import { GraduationCap, MapPin, UserCheck, Users } from 'lucide-react';
import { MountainLogo } from '../MountainLogo';

const MEMBERS = [
  'Phillip Soares Pinheiro',
  'Kaleb Torres de Mesquita',
  'Wendel Peterson Canete da Silva',
  'Francisco Adriel Miranda Martins',
];

export const Slide01Capa: React.FC = () => {
  return (
    <div className="relative z-10 mx-auto flex h-full w-full max-w-[1500px] flex-col items-center justify-center px-6 pt-4 pb-16 sm:px-12">
      {/* Top Academic Pill */}
      <div className="animate-slide-up mb-5 flex flex-wrap items-center justify-center gap-2 rounded-full border border-sky-400/25 bg-sky-500/10 px-4 py-1.5 text-xs font-medium text-sky-300 backdrop-blur-md lg:mb-7 lg:text-sm">
        <GraduationCap className="h-4 w-4 text-sky-400" />
        <span>IFCE — Campus Maranguape</span>
        <span className="text-sky-500/60">•</span>
        <span>Disciplina: Empreendedorismo</span>
      </div>

      {/* Center Hero: Logo + Brand */}
      <div className="animate-scale-in flex flex-col items-center text-center">
        <div className="relative mb-3 lg:mb-4">
          <div className="absolute inset-0 rounded-full bg-sky-400/20 blur-2xl" />
          <MountainLogo size="xl" className="relative drop-shadow-[0_0_24px_rgba(0,180,255,0.35)]" />
        </div>

        <h1 className="font-display bg-gradient-to-b from-white via-slate-100 to-sky-200 bg-clip-text text-5xl font-bold tracking-tight text-transparent sm:text-6xl lg:text-7xl">
          MOUNTAIN T.I.
        </h1>

        <p className="mt-2 text-lg font-medium tracking-wide text-sky-400 sm:text-xl lg:mt-3 lg:text-2xl">
          A sua montanha de soluções.
        </p>

        <div className="mt-4 inline-flex items-center gap-2.5 rounded-xl border border-slate-700/60 bg-slate-900/70 px-5 py-2 text-sm font-semibold tracking-wider text-slate-200 uppercase lg:mt-5 lg:text-base">
          <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
          Plano de Negócios
        </div>
      </div>

      {/* Bottom Info Cards: Professor, Integrantes, Local */}
      <div className="animate-slide-up delay-225 mt-7 grid w-full max-w-5xl grid-cols-1 gap-3.5 sm:grid-cols-12 lg:mt-10 lg:gap-5">
        {/* Professor & Local */}
        <div className="glass-card flex flex-col justify-between rounded-2xl p-4 sm:col-span-5 lg:p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400">
              <UserCheck className="h-4.5 w-4.5" />
            </div>
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                Professor Orientador
              </p>
              <p className="mt-0.5 text-base font-semibold text-white lg:text-lg">
                Dijalma Freitas
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3 border-t border-slate-700/50 pt-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400">
              <MapPin className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                Localidade
              </p>
              <p className="text-sm font-medium text-slate-200 lg:text-base">
                Maranguape – CE
              </p>
            </div>
          </div>
        </div>

        {/* Integrantes */}
        <div className="glass-card rounded-2xl p-4 sm:col-span-7 lg:p-5">
          <div className="mb-2.5 flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400">
              <Users className="h-4 w-4" />
            </div>
            <p className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
              Integrantes da Equipe
            </p>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {MEMBERS.map((member) => (
              <div
                key={member}
                className="flex items-center gap-2 rounded-lg border border-slate-700/40 bg-slate-900/50 px-3 py-2 text-xs font-medium text-slate-100 lg:text-sm"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                <span className="truncate">{member}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
