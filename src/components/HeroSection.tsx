import { useState } from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import { HERO_MEDIA, HERO_METRICS } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenDemo: () => void;
}

export function HeroSection({ onOpenDemo }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="home" className="pt-12 pb-16 md:pt-20 md:pb-24 px-6">
      <div className="max-w-[1160px] mx-auto">
        {/* 2-Column Split-Screen Hero with balanced equal-height alignment */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center py-2">
            <p className="text-sm font-medium tracking-wide text-slate-400 mb-4">
              Ali Ahmer <span aria-hidden="true" className="mx-2 text-slate-600">·</span> Web Design &amp; Engineering
            </p>

            <h1 className="font-display text-[clamp(2.35rem,4.4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white [text-wrap:balance] mb-6">
              Welcome to <span className="text-[#38bdf8]">Modern Web</span>
            </h1>

            <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-[54ch] mb-8">
              A clean, fast, and responsive website crafted with modern engineering, deliberate typography, and sub-second page transitions across desktop and mobile.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenDemo}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm md:text-base font-semibold rounded-lg bg-[#38bdf8] text-[#0f172a] hover:bg-[#7dd3fc] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
              >
                Explore Demo
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#work"
                className="inline-flex items-center justify-center px-6 py-3 text-sm md:text-base font-medium rounded-lg border border-slate-700 bg-[#1e293b]/70 text-slate-200 hover:border-[#38bdf8] hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
              >
                View Selected Work
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] md:min-h-[360px] rounded-2xl overflow-hidden border border-slate-800 bg-[#1e293b]">
              {!imgError ? (
                <img
                  src={HERO_MEDIA.src}
                  alt={HERO_MEDIA.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full lg:h-full object-cover"
                />
              ) : (
                <div className="w-full h-full min-h-[320px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#1e293b] to-[#0f172a]">
                  <Layers className="w-10 h-10 text-[#38bdf8] mb-3" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold text-white">Modern Web Studio</p>
                  <p className="text-sm text-slate-400 mt-1">Responsive Architecture &amp; Engineering</p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f172a]/70 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-slate-300">
                <span>AliAhmer.dev Studio Architecture</span>
                <span className="font-mono tabular-nums text-slate-300">1440px · 60fps</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Metrics Strip directly below Hero Split */}
        <div className="mt-12 pt-8 border-t border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <p className="font-display text-2xl md:text-3xl font-bold text-white tabular-nums tracking-tight">
                {metric.value}
              </p>
              <p className="text-sm font-medium text-slate-200">{metric.label}</p>
              <p className="text-xs text-slate-400">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
