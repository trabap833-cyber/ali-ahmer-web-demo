import { useEffect, useState } from 'react';
import { Monitor, Smartphone, Tablet, X, CheckCircle2 } from 'lucide-react';

interface DemoPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartProject: () => void;
}

type ViewportMode = 'desktop' | 'tablet' | 'mobile';

const VIEWPORT_SPECS: Record<
  ViewportMode,
  { label: string; width: string; columns: string; lcp: string; cls: string }
> = {
  desktop: {
    label: 'Desktop 1440px',
    width: '100%',
    columns: '12-Column Split Grid',
    lcp: '0.68 s',
    cls: '0.00',
  },
  tablet: {
    label: 'Tablet 768px',
    width: '78%',
    columns: '6-Column Fluid Grid',
    lcp: '0.72 s',
    cls: '0.00',
  },
  mobile: {
    label: 'Mobile 375px',
    width: '54%',
    columns: 'Single-Column Stack',
    lcp: '0.79 s',
    cls: '0.00',
  },
};

export function DemoPreviewModal({ isOpen, onClose, onStartProject }: DemoPreviewModalProps) {
  const [viewport, setViewport] = useState<ViewportMode>('desktop');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const spec = VIEWPORT_SPECS[viewport];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-[#020617]/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-[#1e293b] border border-slate-700 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-[#38bdf8] shrink-0" aria-hidden="true" />
            <h3 id="demo-modal-title" className="font-display text-lg md:text-xl font-semibold text-white">
              Demo Website Active — Developed by Ali Ahmer
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close demo preview"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-700 bg-[#0f172a] text-slate-300 hover:text-white hover:border-[#38bdf8] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <p className="text-sm text-slate-300 leading-relaxed">
            Interactive responsive layout verifier for <strong className="text-white font-semibold">AliAhmer.dev</strong>. Switch breakpoint modes below to inspect how the grid and typography adapt without layout shift.
          </p>

          {/* Segmented Breakpoint Selector */}
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#0f172a] border border-slate-800 w-fit">
            {(
              [
                { id: 'desktop', label: 'Desktop', Icon: Monitor },
                { id: 'tablet', label: 'Tablet', Icon: Tablet },
                { id: 'mobile', label: 'Mobile', Icon: Smartphone },
              ] as const
            ).map(({ id, label, Icon }) => {
              const active = viewport === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setViewport(id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#38bdf8] text-[#0f172a] font-semibold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          {/* Live Breakpoint Frame Preview */}
          <div className="rounded-xl bg-[#0f172a] border border-slate-800 p-5 flex flex-col items-center">
            <div
              style={{ width: spec.width }}
              className="rounded-lg border border-slate-700 bg-[#1e293b] p-4 transition-all duration-200 space-y-3"
            >
              <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-700/80 pb-2">
                <span className="font-display font-semibold text-[#38bdf8]">AliAhmer.dev</span>
                <span className="font-mono tabular-nums">{spec.label}</span>
              </div>
              <div
                className={`grid gap-2.5 ${
                  viewport === 'desktop'
                    ? 'grid-cols-3'
                    : viewport === 'tablet'
                    ? 'grid-cols-2'
                    : 'grid-cols-1'
                }`}
              >
                {['Web Design', 'Fast Performance', 'Custom Solutions'].map((card) => (
                  <div
                    key={card}
                    className="rounded-md bg-[#0f172a] border border-slate-800 p-3 text-xs text-slate-200 font-medium"
                  >
                    {card}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 w-full grid grid-cols-3 gap-4 pt-4 border-t border-slate-800 text-xs">
              <div>
                <p className="text-slate-400">Grid Structure</p>
                <p className="font-medium text-slate-200 mt-0.5">{spec.columns}</p>
              </div>
              <div>
                <p className="text-slate-400">Largest Contentful Paint</p>
                <p className="font-mono tabular-nums text-[#38bdf8] mt-0.5">{spec.lcp}</p>
              </div>
              <div>
                <p className="text-slate-400">Cumulative Layout Shift</p>
                <p className="font-mono tabular-nums text-slate-200 mt-0.5">{spec.cls}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium rounded-lg border border-slate-700 text-slate-300 hover:text-white hover:border-slate-600 transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartProject();
              }}
              className="px-5 py-2 text-sm font-semibold rounded-lg bg-[#38bdf8] text-[#0f172a] hover:bg-[#7dd3fc] transition-colors cursor-pointer"
            >
              Start a Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
