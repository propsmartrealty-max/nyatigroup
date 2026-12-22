import React, { useState } from 'react';
import { CheckCircle2, ShieldCheck, X } from 'lucide-react';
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
  const [config, setConfig] = useState(defaultBhk ?? RESIDENCES[1].bhk);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  React.useEffect(() => {
    if (defaultBhk) {
      setConfig(defaultBhk);
    }
  }, [defaultBhk]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email,
          project: intent,
          bhk: config,
          source: 'concierge-modal',
        }),
      });
    } catch {
      // Fall back gracefully if offline
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    setEmail('');
    onClose();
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
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#bd9c77]">
              Nyati Group Relationship Desk
            </span>
            <h3 className="text-2xl font-semibold text-[#004b85] uppercase mt-1 mb-2">{intent}</h3>
            <p className="text-xs sm:text-sm text-[#585858] mb-6">
              Register for priority pre-launch allocation, tower-wise floor plans, and a private
              site preview.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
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
            <button
              onClick={resetAndClose}
              className="px-6 py-2.5 border border-[#bd9c77] text-xs uppercase tracking-[0.16em] text-[#004b85] hover:bg-[#004b85] hover:text-white transition-colors cursor-pointer"
            >
              Return to Page
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
