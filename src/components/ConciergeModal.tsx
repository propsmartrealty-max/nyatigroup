import React, { useState } from 'react';
import { CheckCircle2, Send, ShieldCheck, Sparkles, X } from 'lucide-react';
import { RESIDENCES } from '../data/projectData';

interface ConciergeModalProps {
  isOpen: boolean;
  intent: string;
  defaultBhk?: string;
  onClose: () => void;
}

export const ConciergeModal: React.FC<ConciergeModalProps> = ({
  isOpen,
  intent,
  defaultBhk,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [config, setConfig] = useState(defaultBhk ?? RESIDENCES[1].bhk);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [mode, setMode] = useState<'enquiry' | 'advisor'>('enquiry');
  const [aiQuery, setAiQuery] = useState('');
  const [aiAnswer, setAiAnswer] = useState('');
  const [aiCitations, setAiCitations] = useState<Array<{ uri: string; title?: string }>>([]);
  const [aiEngine, setAiEngine] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  React.useEffect(() => {
    if (defaultBhk) {
      setConfig(defaultBhk);
    }
  }, [defaultBhk]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email,
          website,
          project: intent,
          bhk: config,
          source: 'concierge-modal',
          pageUrl: typeof window !== 'undefined' ? window.location.href : 'https://nyatigroup.in/',
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error ?? 'Please enter a valid name and 10-digit phone number.');
        return;
      }
      setSubmitted(true);
    } catch {
      setErrorMsg('Network error. Please retry or message us on WhatsApp (+91 72640 00081).');
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    setEmail('');
    setWebsite('');
    setErrorMsg('');
    setAiQuery('');
    setAiAnswer('');
    setAiCitations([]);
    setAiEngine('');
    setMode('enquiry');
    onClose();
  };

  const handleAskAdvisor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (aiQuery.trim().length < 3) return;
    setAiLoading(true);
    try {
      const res = await fetch('/api/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: aiQuery.trim() }),
      });
      const data = (await res.json()) as {
        answer?: string;
        citations?: Array<{ uri: string; title?: string }>;
        engine?: string;
      };
      setAiAnswer(data.answer ?? 'Unable to fetch response right now. Please try again.');
      setAiCitations(data.citations ?? []);
      setAiEngine(data.engine ?? '');
    } catch {
      setAiAnswer('Network unavailable. Please reach our desk on WhatsApp +91 72640 00081.');
      setAiCitations([]);
      setAiEngine('');
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Private Viewing and Brochure Request"
    >
      <div className="relative w-full max-w-lg bg-white border-t-4 border-[#004b85] p-7 sm:p-9 shadow-2xl">
        <button
          onClick={resetAndClose}
          className="absolute top-5 right-5 p-1.5 text-[#585858] hover:text-[#004b85] border border-black/10 cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {!submitted ? (
          <>
            <div className="flex gap-2 mb-5 pr-8">
              <button
                type="button"
                onClick={() => setMode('enquiry')}
                className={`px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                  mode === 'enquiry'
                    ? 'bg-[#004b85] text-white border-[#004b85]'
                    : 'bg-[#f3f4f7] text-[#242424] border-black/10'
                }`}
              >
                Priority Enquiry
              </button>
              <button
                type="button"
                onClick={() => setMode('advisor')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                  mode === 'advisor'
                    ? 'bg-[#004b85] text-white border-[#004b85]'
                    : 'bg-[#f3f4f7] text-[#242424] border-black/10'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Property Advisor</span>
              </button>
            </div>

            {mode === 'advisor' ? (
              <div className="space-y-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#6b4f31]">
                    Gemini-Powered Pune Property Intelligence
                  </span>
                  <h3 className="text-xl font-semibold text-[#004b85] uppercase mt-1">
                    Ask About Any Nyati Pune Project
                  </h3>
                </div>
                <form onSubmit={handleAskAdvisor} className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={aiQuery}
                    onChange={(e) => setAiQuery(e.target.value)}
                    placeholder="e.g., 3 BHK carpet area in Tathawade or Baner RERA..."
                    className="flex-1 px-3.5 py-3 bg-[#f3f4f7] text-sm text-[#242424] outline-none focus:ring-1 focus:ring-[#004b85]"
                  />
                  <button
                    type="submit"
                    disabled={aiLoading}
                    aria-label="Ask AI Advisor"
                    className="px-4 py-3 bg-[#004b85] hover:bg-[#bd9c77] text-white hover:text-[#131313] transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
                {aiLoading && (
                  <p className="text-xs font-mono text-[#6b4f31]">
                    Analyzing Nyati Group Pune portfolio...
                  </p>
                )}
                {aiAnswer && (
                  <div className="p-4 bg-[#f3f4f7] border-l-2 border-[#004b85] text-xs sm:text-sm text-[#242424] whitespace-pre-line leading-relaxed max-h-60 overflow-y-auto space-y-3">
                    <div>{aiAnswer}</div>
                    {aiCitations.length > 0 && (
                      <div className="pt-2 border-t border-black/10 space-y-1">
                        <span className="block text-[10px] font-mono uppercase tracking-wider text-[#6b4f31]">
                          Verified Sources ({aiEngine || 'grounded'})
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {aiCitations.map((c) => (
                            <a
                              key={c.uri}
                              href={c.uri}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-block px-2 py-1 bg-white border border-[#bd9c77]/40 text-[11px] text-[#004b85] hover:bg-[#004b85] hover:text-white transition-colors"
                            >
                              {c.title || c.uri}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <>
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#6b4f31]">
                  Nyati Group Relationship Desk
                </span>
                <h3 className="text-2xl font-semibold text-[#004b85] uppercase mt-1 mb-2">{intent}</h3>
                <p className="text-xs sm:text-sm text-[#585858] mb-6">
                  Register for priority pre-launch allocation, tower-wise floor plans, and a private
                  site preview.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    name="website"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />
              <div>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name*"
                  className="w-full px-4 py-3 bg-[#f3f4f7] text-sm text-[#242424] outline-none focus:ring-1 focus:ring-[#004b85]"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 Phone Number*"
                  className="w-full px-4 py-3 bg-[#f3f4f7] text-sm text-[#242424] outline-none focus:ring-1 focus:ring-[#004b85]"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full px-4 py-3 bg-[#f3f4f7] text-sm text-[#242424] outline-none focus:ring-1 focus:ring-[#004b85]"
                />
              </div>

              <div>
                <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#585858] mb-1.5">
                  Preferred Configuration
                </span>
                <div className="grid grid-cols-4 gap-2">
                  {RESIDENCES.map((r) => (
                    <button
                      type="button"
                      key={r.id}
                      onClick={() => setConfig(r.bhk)}
                      className={`py-2 text-xs font-semibold border transition-colors cursor-pointer ${
                        config === r.bhk
                          ? 'bg-[#004b85] text-white border-[#004b85]'
                          : 'bg-[#f3f4f7] text-[#242424] border-black/10'
                      }`}
                    >
                      {r.bhk}
                    </button>
                  ))}
                </div>
              </div>

              {errorMsg && (
                <p className="text-xs text-red-700 bg-red-50 border border-red-200 px-3 py-2">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 bg-[#004b85] hover:bg-[#bd9c77] disabled:opacity-60 text-white hover:text-[#131313] text-xs uppercase tracking-[0.18em] font-semibold transition-colors cursor-pointer mt-2"
              >
                {submitting ? 'Submitting...' : 'Confirm Priority Request'}
              </button>

              <p className="flex items-center gap-2 text-[11px] text-[#585858] pt-1">
                <ShieldCheck className="w-4 h-4 text-[#004b85] shrink-0" />
                <span>Direct developer relationship desk.</span>
              </p>
            </form>
              </>
            )}
          </>
        ) : (
          <div className="text-center py-6 space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#004b85] mx-auto" />
            <h3 className="text-2xl font-semibold text-[#004b85] uppercase">
              Priority Request Registered
            </h3>
            <p className="text-sm text-[#585858] max-w-sm mx-auto leading-relaxed">
              Thank you, <strong className="text-[#242424]">{name}</strong>. Our Senior Relationship
              Manager for <strong className="text-[#004b85]">{config}</strong> will share the
              dossier and viewing slots shortly.
            </p>
            <div className="flex flex-wrap justify-center gap-2 pt-1">
              <a
                href={`mailto:propsmartrealty@gmail.com?subject=${encodeURIComponent(
                  `Nyati Enquiry: ${name} (${config})`,
                )}&body=${encodeURIComponent(
                  `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nProject: ${intent}\nConfiguration: ${config}`,
                )}`}
                className="px-4 py-2 bg-[#004b85] text-white text-[11px] font-bold uppercase tracking-wider hover:bg-[#bd9c77] hover:text-[#131313] transition-colors"
              >
                Email propsmartrealty@gmail.com
              </a>
              <button
                onClick={resetAndClose}
                className="px-6 py-2.5 border border-[#bd9c77] text-xs uppercase tracking-[0.16em] text-[#004b85] hover:bg-[#004b85] hover:text-white transition-colors cursor-pointer"
              >
                Return to Page
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
