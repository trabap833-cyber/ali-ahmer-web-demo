import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { SERVICES, type ServiceId } from '../data/portfolioData';

interface ContactFooterProps {
  selectedService: ServiceId;
  onSelectService: (id: ServiceId) => void;
}

export function ContactFooter({ selectedService, onSelectService }: ContactFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{
    name: string;
    serviceTitle: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hello@aliahmer.dev');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedBrief = brief.trim();

    if (!trimmedName || !trimmedEmail || !trimmedEmail.includes('@') || !trimmedBrief) {
      setError('Please enter your name, a valid email address, and a short project summary.');
      return;
    }

    setError(null);
    const serviceObj = SERVICES.find((s) => s.id === selectedService);
    setSubmitted({
      name: trimmedName,
      serviceTitle: serviceObj ? serviceObj.title : 'Web Design',
    });
    setName('');
    setEmail('');
    setBrief('');
  };

  return (
    <>
      <section id="contact" className="py-16 md:py-24 px-6 border-t border-slate-800/70">
        <div className="max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column: Direct Availability & Contact */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div>
              <p className="text-sm font-medium text-[#38bdf8] mb-2">Contact</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white [text-wrap:balance] mb-4">
                Let&apos;s Build Something Fast
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                Share your goals, timeline, or an existing site that needs sharper design and faster performance.
              </p>
            </div>

            <div className="space-y-4 pt-6 border-t border-slate-800">
              <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-[#1e293b] border border-slate-800">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-5 h-5 text-[#38bdf8] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Direct Email</p>
                    <p className="text-sm font-medium text-white truncate">hello@aliahmer.dev</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-700 bg-[#0f172a] text-slate-200 hover:border-[#38bdf8] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#38bdf8]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs text-slate-400">
                <div className="p-4 rounded-xl bg-[#1e293b]/60 border border-slate-800">
                  <p className="text-slate-400">Response Window</p>
                  <p className="text-sm font-medium text-white mt-1 tabular-nums">Within 24 hours</p>
                </div>
                <div className="p-4 rounded-xl bg-[#1e293b]/60 border border-slate-800">
                  <p className="text-slate-400">Booking Availability</p>
                  <p className="text-sm font-medium text-white mt-1">Q2 2026 Open</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Project Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl p-6 md:p-8 bg-[#1e293b] border border-slate-800">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#38bdf8]/15 border border-[#38bdf8]/40 flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6 text-[#38bdf8]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Inquiry Ready, {submitted.name}
                  </h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                    Your <strong className="text-white">{submitted.serviceTitle}</strong> brief has been captured in this interactive demo. To send a real note, reach out directly at{' '}
                    <span className="text-[#38bdf8] font-medium">hello@aliahmer.dev</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="mt-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#0f172a] border border-slate-700 text-slate-200 hover:border-[#38bdf8] hover:text-white transition-colors cursor-pointer"
                  >
                    Send Another Brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-2">
                      Service Focus
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {SERVICES.map((service) => {
                        const active = selectedService === service.id;
                        return (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => onSelectService(service.id)}
                            className={`px-3.5 py-2.5 text-xs font-medium rounded-lg border text-left transition-colors cursor-pointer whitespace-nowrap truncate ${
                              active
                                ? 'bg-[#38bdf8] text-[#0f172a] border-[#38bdf8] font-semibold'
                                : 'bg-[#0f172a] text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
                            }`}
                          >
                            {service.index}. {service.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Sarah Jenkins"
                        required
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#0f172a] border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-[#38bdf8]"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300 mb-1.5">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="sarah@company.com"
                        required
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#0f172a] border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-[#38bdf8]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-brief" className="block text-xs font-medium text-slate-300 mb-1.5">
                      Project Summary
                    </label>
                    <textarea
                      id="contact-brief"
                      rows={4}
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder="Briefly describe what you are building, target launch date, or performance goals..."
                      required
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#0f172a] border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-[#38bdf8] resize-y"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-rose-400">
                      Error: {error}
                    </p>
                  )}

                  <div className="flex items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-slate-400">
                      Local interactive preview — no external data sent.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold rounded-lg bg-[#38bdf8] text-[#0f172a] hover:bg-[#7dd3fc] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
                    >
                      <span>Send Inquiry</span>
                      <Send className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer preserving the user's exact copyright & signature */}
      <footer className="bg-[#020617] border-t border-slate-800/80 py-8 px-6">
        <div className="max-w-[1160px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <p>
            &copy; 2026 All Rights Reserved <span aria-hidden="true" className="mx-1.5 text-slate-600">|</span>{' '}
            <strong className="text-[#38bdf8] font-semibold tracking-wide">
              Developed by Ali Ahmer
            </strong>
          </p>

          <nav aria-label="Footer navigation" className="flex items-center gap-6 text-xs">
            <a href="#home" className="hover:text-white transition-colors whitespace-nowrap">
              Home
            </a>
            <a href="#work" className="hover:text-white transition-colors whitespace-nowrap">
              Work
            </a>
            <a href="#services" className="hover:text-white transition-colors whitespace-nowrap">
              Services
            </a>
            <a href="#contact" className="hover:text-white transition-colors whitespace-nowrap">
              Contact
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
