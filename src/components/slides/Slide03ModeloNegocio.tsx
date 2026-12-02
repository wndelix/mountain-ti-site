import React from 'react';
import {
  Wrench,
  Cpu,
  HardDrive,
  ShieldCheck,
  MonitorCog,
  Sparkles,
  RefreshCw,
  Zap,
  Cable,
  ArrowLeftRight,
} from 'lucide-react';
import { SlideLayout } from '../SlideLayout';

const SERVICES = [
  {
    icon: MonitorCog,
    text: 'Diagnóstico e reparo de computadores',
  },
  {
    icon: Sparkles,
    text: 'Limpeza interna e manutenção preventiva',
  },
  {
    icon: RefreshCw,
    text: 'Formatação e instalação de sistemas operacionais',
  },
  {
    icon: ShieldCheck,
    text: 'Instalação de programas e remoção de softwares maliciosos',
  },
  {
    icon: Cpu,
    text: 'Substituição e atualização de componentes',
  },
];

const PRODUCTS = [
  {
    icon: HardDrive,
    title: 'SSDs e Memórias RAM',
    desc: 'Armazenamento rápido e expansão de desempenho',
  },
  {
    icon: Zap,
    title: 'Fontes de Alimentação',
    desc: 'Energia estável e segura para o sistema',
  },
  {
    icon: Cable,
    title: 'Cabos, Adaptadores e Periféricos',
    desc: 'Acessórios essenciais para conectividade e uso diário',
  },
];

export const Slide03ModeloNegocio: React.FC = () => {
  return (
    <SlideLayout
      sectionNumber="03"
      sectionLabel="Modelo de Negócio"
      title="Soluções Integradas em Um Só Lugar"
      subtitle="Serviços Técnicos + Comércio de Componentes"
    >
      <div className="flex flex-col gap-4 lg:gap-5">
        {/* Two main columns: Services & Products */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Services Area */}
          <div className="glass-card animate-slide-up flex flex-col justify-between rounded-2xl p-5 lg:col-span-6 lg:p-6">
            <div>
              <div className="mb-4 flex items-center gap-3 border-b border-sky-500/20 pb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/20 text-sky-400">
                  <Wrench className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white lg:text-xl">
                    Prestação de Serviços
                  </h3>
                  <p className="text-xs text-slate-400">
                    Assistência técnica especializada
                  </p>
                </div>
              </div>

              <ul className="space-y-2.5 lg:space-y-3">
                {SERVICES.map((service) => {
                  const Icon = service.icon;
                  return (
                    <li
                      key={service.text}
                      className="flex items-center gap-3 rounded-xl border border-slate-700/40 bg-slate-900/50 px-3.5 py-2.5 text-sm font-medium text-slate-100 lg:text-base"
                    >
                      <Icon className="h-4.5 w-4.5 shrink-0 text-sky-400" />
                      <span>{service.text}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Products Area */}
          <div className="glass-card animate-slide-up delay-150 flex flex-col justify-between rounded-2xl p-5 lg:col-span-6 lg:p-6">
            <div>
              <div className="mb-4 flex items-center gap-3 border-b border-sky-500/20 pb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/20 text-sky-400">
                  <Cpu className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white lg:text-xl">
                    Comercialização de Produtos
                  </h3>
                  <p className="text-xs text-slate-400">
                    Peças, componentes e acessórios
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                {PRODUCTS.map((product) => {
                  const Icon = product.icon;
                  return (
                    <div
                      key={product.title}
                      className="flex items-center gap-3.5 rounded-xl border border-slate-700/40 bg-slate-900/50 px-3.5 py-2.5"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400">
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white lg:text-base">
                          {product.title}
                        </p>
                        <p className="text-xs text-slate-400">{product.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Hardware showcase image */}
            <div className="mt-3.5 overflow-hidden rounded-xl border border-sky-500/20">
              <img
                src="./images/componentes-hardware.jpg"
                alt="Componentes de hardware: SSDs, memórias RAM, fonte e cabos"
                className="h-28 w-full object-cover sm:h-32 lg:h-36"
              />
            </div>
          </div>
        </div>

        {/* Bottom Unified Proposal Banner */}
        <div className="glass-card-highlight animate-slide-up delay-300 flex flex-col items-center justify-between gap-3 rounded-2xl px-6 py-3.5 sm:flex-row lg:py-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-400/20 text-sky-300">
              <ArrowLeftRight className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-white lg:text-base">
                Proposta Integrada em Um Único Estabelecimento
              </p>
              <p className="text-xs text-slate-300 lg:text-sm">
                O cliente realiza o diagnóstico, adquire o componente necessário
                e conclui o reparo ou upgrade no mesmo local.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2 rounded-lg border border-sky-400/30 bg-sky-500/15 px-3.5 py-1.5 text-xs font-semibold text-sky-300">
            <span>Assistência + Peças</span>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};
