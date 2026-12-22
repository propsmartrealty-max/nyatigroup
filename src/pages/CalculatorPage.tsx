import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Calculator, CheckCircle2 } from 'lucide-react';

interface CalculatorPageProps {
  onNavigate: (path: string) => void;
  onOpenConcierge: (intent?: string, bhk?: string) => void;
}

function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export const CalculatorPage: React.FC<CalculatorPageProps> = ({
  onNavigate,
  onOpenConcierge,
}) => {
  const [propertyValue, setPropertyValue] = useState(11500000); // ₹1.15 Cr
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);
  const [buyerType, setBuyerType] = useState<'male' | 'female' | 'joint'>('female');

  const calc = useMemo(() => {
    const downPayment = Math.round((propertyValue * downPaymentPct) / 100);
    const loanAmount = Math.max(0, propertyValue - downPayment);
    const monthlyRate = interestRate / 12 / 100;
    const months = tenureYears * 12;

    const emi =
      monthlyRate > 0
        ? (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
          (Math.pow(1 + monthlyRate, months) - 1)
        : loanAmount / months;

    const totalPayable = emi * months;
    const totalInterest = Math.max(0, totalPayable - loanAmount);

    // Pune Stamp Duty (includes 1% Pune Metro Cess: 7% Male, 6% Female, 6.5% Joint)
    const stampRate = buyerType === 'female' ? 0.06 : buyerType === 'joint' ? 0.065 : 0.07;
    const stampDuty = Math.round(propertyValue * stampRate);
    const registrationFee = propertyValue > 3000000 ? 30000 : Math.round(propertyValue * 0.01);

    return {
      downPayment,
      loanAmount,
      emi: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      stampRatePct: (stampRate * 100).toFixed(1),
      stampDuty,
      registrationFee,
      totalOutlay: propertyValue + stampDuty + registrationFee,
    };
  }, [propertyValue, downPaymentPct, interestRate, tenureYears, buyerType]);

  const suggestedBhk =
    propertyValue < 10500000 ? '2 BHK' : propertyValue < 16500000 ? '3 BHK' : '4 BHK';

  return (
    <div className="pt-28 pb-24 bg-[#f7f5f0] min-h-screen">
      <div className="max-w-[1300px] mx-auto px-5 sm:px-10">
        <nav aria-label="Breadcrumb" className="text-xs text-[#585858] mb-6 flex gap-2">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="hover:text-[#004b85]"
          >
            Home
          </a>
          <span>/</span>
          <span className="text-[#004b85] font-semibold">
            Pune Home Loan EMI &amp; Stamp Duty Calculator
          </span>
        </nav>

        <div className="max-w-3xl mb-10">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#886744] mb-2">
            <Calculator className="w-4 h-4 text-[#004b85]" />
            <span>Pune Homebuyer Financial Planner</span>
          </span>
          <h1 className="sec--main-title text-3xl sm:text-5xl text-[#004b85] mb-4">
            PUNE EMI &amp; STAMP DUTY CALCULATOR
          </h1>
          <p className="text-sm sm:text-base text-[#3f3f3f] leading-relaxed">
            Estimate your monthly home loan EMI, Maharashtra stamp duty (including 1% Pune Metro
            Cess), and registration charges before booking your Nyati Group residence.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Controls */}
          <div className="lg:col-span-7 bg-white p-7 sm:p-9 border-t-2 border-[#bd9c77] shadow-sm space-y-6">
            <div>
              <div className="flex justify-between text-sm font-semibold mb-2">
                <label htmlFor="prop-val" className="text-[#004b85] uppercase">
                  Property Agreement Value
                </label>
                <span className="font-mono text-[#004b85]">{formatINR(propertyValue)}</span>
              </div>
              <input
                id="prop-val"
                type="range"
                min={5500000}
                max={50000000}
                step={500000}
                value={propertyValue}
                onChange={(e) => setPropertyValue(Number(e.target.value))}
                className="w-full accent-[#004b85]"
              />
              <div className="flex justify-between text-[11px] font-mono text-[#585858] mt-1">
                <span>₹55 Lakhs</span>
                <span>₹5.0 Crore</span>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1.5">
                  <label htmlFor="dp-pct" className="text-[#242424]">Down Payment</label>
                  <span className="font-mono text-[#004b85]">{downPaymentPct}%</span>
                </div>
                <input
                  id="dp-pct"
                  type="range"
                  min={10}
                  max={50}
                  step={5}
                  value={downPaymentPct}
                  onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                  className="w-full accent-[#004b85]"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1.5">
                  <label htmlFor="rate-pct" className="text-[#242424]">Interest Rate</label>
                  <span className="font-mono text-[#004b85]">{interestRate}%</span>
                </div>
                <input
                  id="rate-pct"
                  type="range"
                  min={7.5}
                  max={11.5}
                  step={0.1}
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full accent-[#004b85]"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1.5">
                  <label htmlFor="tenure-yr" className="text-[#242424]">Loan Tenure</label>
                  <span className="font-mono text-[#004b85]">{tenureYears} Yrs</span>
                </div>
                <input
                  id="tenure-yr"
                  type="range"
                  min={5}
                  max={30}
                  step={1}
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Number(e.target.value))}
                  className="w-full accent-[#004b85]"
                />
              </div>
            </div>

            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-[#004b85] mb-2">
                Pune Stamp Duty Ownership Category
              </span>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'female' as const, label: 'Female (6%)' },
                  { id: 'joint' as const, label: 'Joint (6.5%)' },
                  { id: 'male' as const, label: 'Male (7%)' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setBuyerType(opt.id)}
                    className={`py-2.5 text-xs font-semibold uppercase border transition-colors cursor-pointer ${
                      buyerType === opt.id
                        ? 'bg-[#004b85] text-white border-[#004b85]'
                        : 'bg-[#f3f4f7] text-[#242424] border-black/10'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 bg-[#f3f4f7] text-xs text-[#585858] flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#004b85] shrink-0 mt-0.5" />
              <span>
                Includes 1% Pune Metro Cess per Maharashtra Stamp Duty norms and capped ₹30,000
                registration fee for properties above ₹30 Lakhs. Figures are indicative.
              </span>
            </div>
          </div>

          {/* Right Summary Card */}
          <div className="lg:col-span-5 bg-[#071b33] text-white p-7 sm:p-9 space-y-6">
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#bd9c77]">
                Estimated Monthly EMI
              </span>
              <div className="font-serif text-4xl sm:text-5xl text-white mt-1">
                {formatINR(calc.emi)}
                <span className="text-sm font-sans text-white/70 font-normal"> / month</span>
              </div>
            </div>

            <div className="space-y-3 border-y border-white/15 py-5 text-sm">
              <div className="flex justify-between">
                <span className="text-white/75">Loan Principal ({100 - downPaymentPct}%)</span>
                <span className="font-mono font-semibold">{formatINR(calc.loanAmount)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/75">Down Payment ({downPaymentPct}%)</span>
                <span className="font-mono font-semibold">{formatINR(calc.downPayment)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/75">Total Interest Payable</span>
                <span className="font-mono font-semibold">{formatINR(calc.totalInterest)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/75">Pune Stamp Duty ({calc.stampRatePct}%)</span>
                <span className="font-mono font-semibold text-[#bd9c77]">
                  {formatINR(calc.stampDuty)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/75">Registration Fee</span>
                <span className="font-mono font-semibold">{formatINR(calc.registrationFee)}</span>
              </div>
            </div>

            <div className="flex justify-between items-center text-base font-bold">
              <span className="text-[#bd9c77] uppercase text-xs tracking-wider">
                Total Estimated Outlay
              </span>
              <span className="font-mono text-xl">{formatINR(calc.totalOutlay)}</span>
            </div>

            <button
              type="button"
              onClick={() =>
                onOpenConcierge(
                  `Budget ${formatINR(propertyValue)} — Matching ${suggestedBhk} Residences`,
                  suggestedBhk,
                )
              }
              className="w-full inline-flex items-center justify-center gap-2 py-4 bg-[#bd9c77] hover:bg-[#d89875] text-[#071b33] text-xs font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer"
            >
              <span>Get Matching {suggestedBhk} Cost Sheets</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
