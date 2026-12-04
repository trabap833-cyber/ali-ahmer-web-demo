import { useEffect, useState } from 'react';
import { X, Check, Layers } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onInquire: () => void;
}

export function CaseStudyModal({ project, onClose, onInquire }: CaseStudyModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[#020617]/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#1e293b] border border-slate-700 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project lightbox"
          className="sticky top-4 float-right mr-4 mt-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#0f172a]/90 border border-slate-700 text-slate-200 hover:text-white hover:border-[#38bdf8] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-[16/9] w-full bg-[#0f172a] border-b border-slate-800 overflow-hidden">
          {project.image && !imgError ? (
            <img
              src={project.image}
              alt={project.imageAlt || project.title}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0f172a] to-[#1e293b]">
              <Layers className="w-10 h-10 text-[#38bdf8] mb-3" aria-hidden="true" />
              <p className="font-display text-xl font-semibold text-white">{project.title}</p>
              <p className="text-sm text-slate-400 mt-1">{project.outcome}</p>
            </div>
          )}
        </div>

        <div className="p-6 md:p-8 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-2">
              <span className="text-[#38bdf8] font-medium">{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.client}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.year}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-slate-200">{project.outcome}</span>
            </div>

            <h3 id="case-study-title" className="font-display text-2xl md:text-3xl font-bold text-white">
              {project.title}
            </h3>
            <p className="text-sm md:text-base text-slate-300 leading-relaxed mt-3">
              {project.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-slate-800">
            <div>
              <h4 className="text-sm font-semibold text-white mb-2">Engineering Challenge</h4>
              <p className="text-sm text-slate-300 leading-relaxed">{project.challenge}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-2">Delivered Architecture</h4>
              <p className="text-sm text-slate-300 leading-relaxed">{project.solution}</p>
            </div>
          </div>

          <div className="pt-5 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-medium text-slate-400">Deliverables &amp; Stack</p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-300">
                {project.deliverables.map((item) => (
                  <span key={item} className="inline-flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#38bdf8]" aria-hidden="true" />
                    {item}
                  </span>
                ))}
              </div>
              <p className="text-xs font-mono text-slate-400">
                {project.stack.join(' · ')}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onInquire();
              }}
              className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#38bdf8] text-[#0f172a] hover:bg-[#7dd3fc] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
            >
              Build Similar Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
