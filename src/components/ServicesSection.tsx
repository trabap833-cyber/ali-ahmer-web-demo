import { ArrowRight, Check } from 'lucide-react';
import { SERVICES, TESTIMONIALS, type ServiceId } from '../data/portfolioData';

interface ServicesSectionProps {
  selectedService: ServiceId;
  onSelectService: (id: ServiceId) => void;
}

export function ServicesSection({ selectedService, onSelectService }: ServicesSectionProps) {
  const handleSelectAndScroll = (id: ServiceId) => {
    onSelectService(id);
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-16 md:py-24 px-6 border-t border-slate-800/70">
      <div className="max-w-[1160px] mx-auto">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#38bdf8] mb-2">Capabilities</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white [text-wrap:balance] mb-4">
            What We Offer
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">
            Focused web engineering services built around clarity, responsiveness, and measurable load speed.
          </p>
        </div>

        {/* 3-Column Services Grid honoring the user's original three offerings */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
            const isSelected = selectedService === service.id;

            return (
              <div
                key={service.id}
                className={`rounded-2xl p-7 bg-[#1e293b] border transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between ${
                  isSelected ? 'border-[#38bdf8]' : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-4">
                    <span className="font-mono tabular-nums text-[#38bdf8] font-medium">
                      {service.index}.
                    </span>
                    <span className="font-mono tabular-nums">Typical timeline · {service.turnaround}</span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-white mb-3">
                    {service.index}. {service.title}
                  </h3>

                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <ul className="space-y-3 pt-5 border-t border-slate-800 text-sm text-slate-300">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#38bdf8] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectAndScroll(service.id)}
                  className={`mt-8 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] ${
                    isSelected
                      ? 'bg-[#38bdf8] text-[#0f172a] hover:bg-[#7dd3fc]'
                      : 'bg-[#0f172a] text-slate-200 border border-slate-700 hover:border-[#38bdf8] hover:text-white'
                  }`}
                >
                  <span>{isSelected ? 'Selected for Inquiry' : `Inquire about ${service.title}`}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Claim-to-Proof Adjacent Client Outcomes */}
        <div className="mt-16 pt-12 border-t border-slate-800">
          <p className="text-sm font-medium text-slate-400 mb-6">Verified Client Outcomes</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="rounded-2xl p-7 bg-[#1e293b]/70 border border-slate-800 flex flex-col justify-between gap-6"
              >
                <p className="text-base text-slate-200 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>

                <footer className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800">
                  <div>
                    <p className="text-sm font-semibold text-white">{item.author}</p>
                    <p className="text-xs text-slate-400">
                      {item.role} <span aria-hidden="true">·</span> {item.organization}
                    </p>
                  </div>
                  <span className="font-mono tabular-nums text-xs font-medium text-[#38bdf8]">
                    {item.outcomeMetric}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
