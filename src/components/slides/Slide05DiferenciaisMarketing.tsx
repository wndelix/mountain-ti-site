import React from 'react';
import {
  BadgeDollarSign,
  Zap,
  Eye,
  Award,
  CheckCircle2,
  ArrowRight,
  Instagram,
  Facebook,
  Video,
  Megaphone,
  ShieldCheck,
} from 'lucide-react';
import { SlideLayout } from '../SlideLayout';

const DIFFERENTIALS = [
  {
    icon: BadgeDollarSign,
    title: 'Preços acessíveis e justos',
    desc: 'Orçamentos equilibrados para o público local',
  },
  {
    icon: Zap,
    title: 'Agilidade na realização dos serviços',
    desc: 'Processos organizados para entrega rápida',
  },
  {
    icon: Eye,
    title: 'Transparência nos diagnósticos e orçamentos',
    desc: 'Clareza antes da execução de qualquer reparo',
  },
  {
    icon: Award,
    title: 'Qualidade na manutenção e nos reparos',
    desc: 'Procedimentos técnicos cuidadosos e padronizados',
  },
  {
    icon: CheckCircle2,
    title: 'Testes após a conclusão dos serviços',
    desc: 'Verificação completa antes da entrega ao cliente',
  },
];

const SOCIAL_CHANNELS = [
  {
    icon: Instagram,
    name: 'Instagram',
    role: 'Divulgação visual de serviços, bastidores e produtos',
  },
  {
    icon: Facebook,
    name: 'Facebook',
    role: 'Alcance regional e comunicação direta com clientes',
  },
  {
    icon: Video,
    name: 'TikTok',
    role: 'Conteúdos curtos e dicas sobre informática e manutenção',
  },
];

export const Slide05DiferenciaisMarketing: React.FC = () => {
  return (
    <SlideLayout
      sectionNumber="05"
      sectionLabel="Diferenciais e Marketing"
      title="Proposta de Valor e Estratégia de Divulgação"
      subtitle="Estratégias Planejadas"
    >
      <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-12 lg:gap-5">
        {/* Left: Differentials */}
        <div className="glass-card animate-slide-up rounded-2xl p-4 lg:col-span-5 lg:p-5">
          <div className="mb-3 flex items-center gap-2.5 border-b border-sky-500/20 pb-2.5">
            <ShieldCheck className="h-5 w-5 text-sky-400" />
            <h3 className="font-display text-base font-bold text-white lg:text-lg">
              Diferenciais Competitivos
            </h3>
          </div>

          <div className="space-y-2.5">
            {DIFFERENTIALS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-xl border border-slate-700/40 bg-slate-900/55 px-3 py-2.5"
                >
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white sm:text-sm">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-slate-400 sm:text-xs">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Center Connector Diagram */}
        <div className="animate-scale-in delay-150 flex flex-col items-center justify-center gap-3 lg:col-span-2">
          <div className="glass-card-highlight flex w-full flex-col items-center rounded-2xl p-4 text-center">
            <p className="font-display text-[11px] font-bold tracking-widest text-sky-300 uppercase">
              Pilares
            </p>
            <div className="mt-2 flex flex-col gap-1.5 text-xs font-semibold text-white lg:text-sm">
              <span className="rounded-md bg-sky-500/20 px-2.5 py-1 text-sky-200">
                Confiança
              </span>
              <span className="rounded-md bg-sky-500/20 px-2.5 py-1 text-sky-200">
                Transparência
              </span>
              <span className="rounded-md bg-sky-500/20 px-2.5 py-1 text-sky-200">
                Qualidade
              </span>
            </div>
            <div className="my-2.5 hidden text-sky-400 lg:flex">
              <ArrowRight className="h-5 w-5" />
            </div>
            <p className="text-[11px] text-slate-300">
              Comunicação digital alinhada à entrega técnica
            </p>
          </div>
        </div>

        {/* Right: Marketing Channels */}
        <div className="glass-card animate-slide-up delay-225 flex flex-col justify-between rounded-2xl p-4 lg:col-span-5 lg:p-5">
          <div>
            <div className="mb-3 flex items-center gap-2.5 border-b border-sky-500/20 pb-2.5">
              <Megaphone className="h-5 w-5 text-sky-400" />
              <h3 className="font-display text-base font-bold text-white lg:text-lg">
                Canais de Marketing Digital
              </h3>
            </div>

            <div className="space-y-3">
              {SOCIAL_CHANNELS.map((channel) => {
                const Icon = channel.icon;
                return (
                  <div
                    key={channel.name}
                    className="flex items-center gap-3.5 rounded-xl border border-slate-700/40 bg-slate-900/55 px-3.5 py-3"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/15 text-sky-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-display text-sm font-bold text-white lg:text-base">
                        {channel.name}
                      </p>
                      <p className="text-xs text-slate-400">{channel.role}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-3.5 rounded-xl border border-sky-500/20 bg-sky-500/10 px-4 py-3 text-xs leading-relaxed text-slate-200 lg:text-sm">
            As redes sociais serão utilizadas para{' '}
            <strong className="text-white">divulgar serviços</strong>,{' '}
            <strong className="text-white">apresentar produtos</strong>,{' '}
            <strong className="text-white">
              publicar conteúdos sobre informática
            </strong>{' '}
            e <strong className="text-white">atrair novos clientes</strong>.
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};
