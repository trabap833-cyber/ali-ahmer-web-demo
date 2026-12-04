import { useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';

interface WorkShowcaseProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = ['All', 'Web Design', 'Fast Performance', 'Custom Solutions'];

export function WorkShowcase({ onSelectProject }: WorkShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <>
      {/* Editorial marquee ribbon divider */}
      <div
        aria-hidden="true"
        className="border-y border-slate-800/80 bg-[#020617]/70 py-3.5 overflow-hidden select-none"
      >
        <div className="flex w-max animate-marquee text-xs md:text-sm font-medium tracking-wide text-slate-400">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-6 pr-6 whitespace-nowrap">
              <span>Selected Works</span>
              <span className="text-slate-600">·</span>
              <span>Responsive Web Design</span>
              <span className="text-slate-600">·</span>
              <span>Fast Performance Engineering</span>
              <span className="text-slate-600">·</span>
              <span>Custom Digital Solutions</span>
              <span className="text-slate-600">·</span>
              <span>Crafted by Ali Ahmer</span>
              <span className="text-slate-600">·</span>
            </div>
          ))}
        </div>
      </div>

      <section id="work" className="py-16 md:py-24 px-6">
        <div className="max-w-[1160px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-sm font-medium text-[#38bdf8] mb-2">Selected Work</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
                Recent Digital Products
              </h2>
            </div>

            {/* Interactive Segmented Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by discipline"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#1e293b] border border-slate-800 self-start md:self-auto"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] ${
                      isActive
                        ? 'bg-[#38bdf8] text-[#0f172a] font-semibold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dynamic Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredProjects.map((project, idx) => {
              const isLead = activeCategory === 'All' && idx === 0;
              const showFallback = !project.image || failedImages[project.id];

              return (
                <article
                  key={project.id}
                  className={`group rounded-2xl bg-[#1e293b] border border-slate-800 hover:border-[#38bdf8]/70 overflow-hidden transition-all duration-200 hover:-translate-y-1 flex flex-col ${
                    isLead ? 'md:col-span-2 md:row-span-2' : 'col-span-1'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="text-left flex flex-col h-full w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#38bdf8]"
                  >
                    <div
                      className={`relative w-full overflow-hidden bg-[#0f172a] ${
                        isLead ? 'aspect-[16/10] md:flex-1 md:min-h-[300px]' : 'aspect-[4/3]'
                      }`}
                    >
                      {!showFallback && project.image ? (
                        <img
                          src={project.image}
                          alt={project.imageAlt || project.title}
                          referrerPolicy="no-referrer"
                          onError={() => markImageFailed(project.id)}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      ) : (
                        /* Custom architectural SVG/CSS diagram for Slot 4 & resilient fallback */
                        <div className="w-full h-full p-6 flex flex-col justify-between bg-gradient-to-br from-[#0f172a] via-[#132038] to-[#1e293b]">
                          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                            <span>Slot Architecture</span>
                            <span className="tabular-nums text-[#38bdf8]">Latency &lt; 80 ms</span>
                          </div>
                          <svg
                            viewBox="0 0 320 140"
                            className="w-full h-28 my-2"
                            aria-hidden="true"
                          >
                            <rect
                              x="12"
                              y="44"
                              width="74"
                              height="52"
                              rx="8"
                              fill="#1e293b"
                              stroke="#334155"
                              strokeWidth="1.5"
                            />
                            <rect
                              x="123"
                              y="24"
                              width="74"
                              height="92"
                              rx="8"
                              fill="#0f172a"
                              stroke="#38bdf8"
                              strokeWidth="1.5"
                            />
                            <rect
                              x="234"
                              y="44"
                              width="74"
                              height="52"
                              rx="8"
                              fill="#1e293b"
                              stroke="#334155"
                              strokeWidth="1.5"
                            />
                            <line x1="86" y1="70" x2="123" y2="70" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 3" />
                            <line x1="197" y1="70" x2="234" y2="70" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 3" />
                            <circle cx="160" cy="56" r="10" fill="#38bdf8" fillOpacity="0.2" stroke="#38bdf8" strokeWidth="1.5" />
                            <path d="M155 56h10M160 51v10" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" />
                          </svg>
                          <div className="flex items-center gap-2 text-xs text-slate-400">
                            <Layers className="w-3.5 h-3.5 text-[#38bdf8]" aria-hidden="true" />
                            <span>Deterministic Availability Engine</span>
                          </div>
                        </div>
                      )}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1e293b]/60 via-transparent to-transparent"
                      />
                    </div>

                    <div className="p-6 flex flex-col justify-between gap-3">
                      <div>
                        {/* Zero-pill unboxed metadata with typographic separators */}
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-2">
                          <span className="text-[#38bdf8] font-medium">{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{project.year}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.outcome}</span>
                        </div>

                        <div className="flex items-start justify-between gap-3">
                          <h3 className="font-display text-xl font-semibold text-white group-hover:text-[#38bdf8] transition-colors">
                            {project.title}
                          </h3>
                          <ArrowUpRight
                            className="w-5 h-5 text-slate-400 group-hover:text-[#38bdf8] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </div>

                        <p className="text-sm text-slate-300 leading-relaxed mt-2 line-clamp-2">
                          {project.summary}
                        </p>
                      </div>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
