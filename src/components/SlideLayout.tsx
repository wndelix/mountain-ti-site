import React from 'react';
import { MountainLogo } from './MountainLogo';

interface SlideLayoutProps {
  sectionNumber: string;
  sectionLabel: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export const SlideLayout: React.FC<SlideLayoutProps> = ({
  sectionNumber,
  sectionLabel,
  title,
  subtitle,
  children,
}) => {
  return (
    <div className="relative z-10 mx-auto flex h-full w-full max-w-[1600px] flex-col justify-between px-6 pt-5 pb-16 sm:px-10 lg:px-14 lg:pt-7 lg:pb-18">
      {/* Top Header */}
      <header className="animate-slide-up flex shrink-0 items-center justify-between border-b border-sky-500/15 pb-3 lg:pb-4">
        <div className="flex items-center gap-3.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/10 font-display text-sm font-bold text-sky-400 lg:h-11 lg:w-11 lg:text-base">
            {sectionNumber}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold tracking-widest text-sky-400 uppercase lg:text-xs">
                {sectionLabel}
              </span>
              {subtitle && (
                <>
                  <span className="text-slate-600">•</span>
                  <span className="text-[11px] text-slate-400 lg:text-xs">
                    {subtitle}
                  </span>
                </>
              )}
            </div>
            <h2 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl lg:text-3xl">
              {title}
            </h2>
          </div>
        </div>

        {/* Subtle brand mark on top right */}
        <div className="hidden items-center gap-2.5 sm:flex">
          <MountainLogo size="sm" />
          <div className="text-right">
            <p className="font-display text-xs font-bold tracking-wider text-white lg:text-sm">
              MOUNTAIN T.I.
            </p>
            <p className="text-[10px] text-slate-400 lg:text-[11px]">
              Plano de Negócios
            </p>
          </div>
        </div>
      </header>

      {/* Main Slide Body */}
      <main className="my-auto flex min-h-0 flex-1 flex-col justify-center py-3 lg:py-4">
        {children}
      </main>
    </div>
  );
};
