"use client";

import React, { useMemo, useState } from "react";
import { Calculator, ArrowRight, Info, ShieldCheck } from "lucide-react";
import TornPaperCard from "@/components/TornPaperCard";
import PaperCutBox from "@/components/PaperCutBox";
import { useSiteContent } from "@/components/SiteContentProvider";

export type RoiModel = "FICO" | "FICO-JV";

interface RoiCalculatorProps {
  onApplyWithPlan?: (model: RoiModel) => void;
}

interface YearProjection {
  year: number;
  partnerEarnings: number;
  monthlyRevenue: number;
}

interface StepperNumberFieldProps {
  label: string;
  unit: string;
  hint: string;
  value: number;
  min: number;
  max?: number;
  onChange: (next: number) => void;
}

function StepperNumberField({
  label,
  unit,
  hint,
  value,
  min,
  max,
  onChange,
}: StepperNumberFieldProps) {
  const [draft, setDraft] = useState<string>(String(value));

  const commit = (next: number) => {
    const floored = Math.max(min, Math.round(next));
    const clamped = max !== undefined ? Math.min(max, floored) : floored;
    setDraft(String(clamped));
    onChange(clamped);
  };

  return (
    <div>
      <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
        {label}
      </label>
      <div className="flex items-center border border-neutral-300 bg-white">
        <button
          type="button"
          onClick={() => commit(value - 1)}
          className="px-3 py-2 text-sm font-bold text-neutral-600 hover:bg-neutral-100 cursor-pointer"
          aria-label={`Decrease ${label}`}
        >
          −
        </button>
        <input
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          value={draft}
          onChange={(e) => {
            const raw = e.target.value;
            setDraft(raw);
            if (raw.trim() === "") return;
            const parsed = Number(raw);
            if (
              Number.isFinite(parsed) &&
              parsed >= min &&
              (max === undefined || parsed <= max)
            ) {
              onChange(Math.round(parsed));
            }
          }}
          onBlur={() => {
            const parsed = Number(draft);
            if (draft.trim() === "" || !Number.isFinite(parsed)) {
              setDraft(String(value));
              return;
            }
            commit(parsed);
          }}
          className="w-full text-center text-sm font-black text-neutral-800 py-1.5 focus:outline-none bg-transparent [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
        />
        <span className="pr-2.5 text-[11px] font-sans text-neutral-500 shrink-0">
          {unit}
        </span>
        <button
          type="button"
          onClick={() => commit(value + 1)}
          className="px-3 py-2 text-sm font-bold text-neutral-600 hover:bg-neutral-100 border-l border-neutral-200 cursor-pointer"
          aria-label={`Increase ${label}`}
        >
          +
        </button>
      </div>
      <div className="text-[10px] font-sans text-neutral-400 mt-1">{hint}</div>
    </div>
  );
}

export default function RoiCalculator({ onApplyWithPlan }: RoiCalculatorProps) {
  const { content } = useSiteContent();
  const roi = content.franchise.roiDefaults;

  const [model, setModel] = useState<RoiModel>("FICO");
  const [transformerNeeded, setTransformerNeeded] = useState<boolean>(false);
  const [vehiclesPerDay, setVehiclesPerDay] = useState<number>(roi.defaultVehiclesPerDay);
  const [kwhPerVehicle, setKwhPerVehicle] = useState<number>(roi.defaultKwhPerVehicle);
  const [tariff, setTariff] = useState<number>(roi.defaultTariff);
  const [bankLoan, setBankLoan] = useState<boolean>(true);

  const projection = useMemo(() => {
    const ficoInvestment = transformerNeeded ? roi.ficoCapexTransformer : roi.ficoCapexBase;
    const assets = ficoInvestment;
    const investment = model === "FICO-JV" ? ficoInvestment * roi.jvInvestorRatio : ficoInvestment;
    const partnerShare = model === "FICO-JV" ? roi.jvProfitShare : roi.ficoProfitShare;
    const loanRate = (roi.loanInterestRatePct || 8) / 100;

    let cumulativeEarnings = 0;
    let paybackMonths: number | null = null;
    let year1Earnings = 0;
    let year1MonthlyRevenue = 0;
    let year1MonthlyEbitda = 0;
    let year1MonthlyDepreciation = 0;
    let year1MonthlyLoan = 0;
    let year1MonthlyTax = 0;

    const yearlyBars: YearProjection[] = [];

    for (let y = 0; y < 10; y++) {
      const v = vehiclesPerDay + y;
      const t = tariff * Math.pow(1.03, y);
      const gridCost = 8 * Math.pow(1.03, y);
      const fixedCharge = 500 * Math.pow(1.02, y);
      const platformCharge = 3 * Math.pow(1.02, y);

      const energySold = v * kwhPerVehicle * 30;
      const revenue = energySold * t;
      const directCost =
        energySold * gridCost +
        fixedCharge +
        revenue * 0.015 +
        (y === 0 ? revenue * 0.01 : 0) +
        energySold * 0.3;
      const operatingCost = energySold * platformCharge + revenue * 0.035;
      const ebitda = revenue - directCost - operatingCost;

      // Exact financial model: deduct 10% p.a. asset depreciation & 8% loan interest before 25% tax
      const monthlyDepreciation = (assets * 0.1) / 12;
      const monthlyLoan = bankLoan ? (investment * loanRate) / 12 : 0;
      const profitBeforeTax = ebitda - monthlyDepreciation - monthlyLoan;
      const monthlyTax = profitBeforeTax > 0 ? profitBeforeTax * 0.25 : 0;
      const profitAfterTax = profitBeforeTax - monthlyTax;
      const monthlyPartnerEarnings = profitAfterTax * partnerShare;

      if (y === 0) {
        year1MonthlyRevenue = revenue;
        year1MonthlyEbitda = ebitda;
        year1MonthlyDepreciation = monthlyDepreciation;
        year1MonthlyLoan = monthlyLoan;
        year1MonthlyTax = monthlyTax;
        year1Earnings = monthlyPartnerEarnings * 12;
      }

      for (let m = 1; m <= 12; m++) {
        const globalMonth = y * 12 + m;
        cumulativeEarnings += monthlyPartnerEarnings;
        if (paybackMonths === null && cumulativeEarnings >= investment) {
          paybackMonths = globalMonth;
        }
      }

      if (y < 7) {
        yearlyBars.push({
          year: y + 1,
          partnerEarnings: Math.max(0, Math.round(monthlyPartnerEarnings * 12)),
          monthlyRevenue: Math.round(revenue),
        });
      }
    }

    const year1ReturnPct = (year1Earnings / investment) * 100;
    const assuredFloor = investment * ((roi.assuredFirst12MonthsPct || 10) / 100);
    const isAssuredActive = year1Earnings < assuredFloor;
    const year1Payout = Math.max(year1Earnings, assuredFloor);
    const maxBarEarnings = Math.max(
      ...yearlyBars.map((b) => b.partnerEarnings),
      year1Payout,
      1
    );

    return {
      assets,
      investment: Math.round(investment),
      year1MonthlyRevenue: Math.round(year1MonthlyRevenue),
      year1MonthlyEbitda: Math.round(year1MonthlyEbitda),
      year1MonthlyDepreciation: Math.round(year1MonthlyDepreciation),
      year1MonthlyLoan: Math.round(year1MonthlyLoan),
      year1MonthlyTax: Math.round(year1MonthlyTax),
      year1MonthlyEarnings: Math.round(year1Earnings / 12),
      year1Earnings: Math.round(year1Earnings),
      year1ReturnPct: Number(year1ReturnPct.toFixed(1)),
      year1Payout: Math.round(year1Payout),
      isAssuredActive,
      paybackMonths,
      yearlyBars,
      maxBarEarnings,
    };
  }, [model, transformerNeeded, vehiclesPerDay, kwhPerVehicle, tariff, bankLoan, roi]);

  const formatPayback = (months: number | null) => {
    if (months === null) return "120+ months";
    const yrs = Math.floor(months / 12);
    const rem = months % 12;
    return `${months} months (${yrs} yr${yrs === 1 ? "" : "s"}${rem ? ` ${rem} mo${rem === 1 ? "" : "s"}` : ""})`;
  };

  return (
    <section id="calculator" className="py-12 sm:py-16 relative reveal-zoom">
      <div className="max-w-3xl mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-2 text-xs font-sans font-bold tracking-widest uppercase text-[#00b4d8] mb-2">
          <Calculator className="w-3.5 h-3.5" />
          <span>FINANCIAL MODEL SIMULATOR</span>
        </div>
        <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-neutral-700 leading-[0.95]">
          ROI &amp; Payback Calculator
        </h2>
      </div>

      <TornPaperCard
        variant={3}
        borderPadding="p-2.5 sm:p-3.5"
        outerBgClassName="bg-[#00b4d8]"
        innerBgClassName="bg-white"
        shadowClassName="drop-shadow-[0_14px_30px_rgba(0,180,216,0.16)]"
      >
        <div className="px-5 pt-12 pb-12 sm:px-8 sm:pt-14 sm:pb-14 lg:px-10 lg:pt-16 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: 7 Specification Inputs */}
            <div className="lg:col-span-5 space-y-5">
              {/* 1. Model */}
              <div className="pt-3 sm:pt-4">
                <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  1. Partnership Model
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: "FICO", label: "FICO" },
                      { id: "FICO-JV", label: "FICO-JV (70:30)" },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setModel(item.id)}
                      className={`py-2.5 px-3 text-xs font-display font-black uppercase tracking-wider border transition-all cursor-pointer ${model === item.id
                        ? "bg-[#00b4d8] text-white border-[#00b4d8] shadow-sm"
                        : "bg-white text-neutral-700 border-neutral-300 hover:border-neutral-500"
                        }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Transformer + 6. Bank Loan (Compact Row) */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                    2. Transformer
                  </label>
                  <div className="grid grid-cols-2 border border-neutral-300 bg-white overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setTransformerNeeded(false)}
                      className={`py-2 text-xs font-bold transition-colors cursor-pointer ${!transformerNeeded ? "bg-neutral-700 text-white" : "text-neutral-600 hover:bg-neutral-50"
                        }`}
                    >
                      No
                    </button>
                    <button
                      type="button"
                      onClick={() => setTransformerNeeded(true)}
                      className={`py-2 text-xs font-bold transition-colors cursor-pointer ${transformerNeeded ? "bg-neutral-700 text-white" : "text-neutral-600 hover:bg-neutral-50"
                        }`}
                    >
                      Yes
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                    6. Bank Loan (8%)
                  </label>
                  <div className="grid grid-cols-2 border border-neutral-300 bg-white overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setBankLoan(true)}
                      className={`py-2 text-xs font-bold transition-colors cursor-pointer ${bankLoan ? "bg-neutral-700 text-white" : "text-neutral-600 hover:bg-neutral-50"
                        }`}
                    >
                      Yes
                    </button>
                    <button
                      type="button"
                      onClick={() => setBankLoan(false)}
                      className={`py-2 text-xs font-bold transition-colors cursor-pointer ${!bankLoan ? "bg-neutral-700 text-white" : "text-neutral-600 hover:bg-neutral-50"
                        }`}
                    >
                      No
                    </button>
                  </div>
                </div>
              </div>

              {/* 3. Vehicles / Day (Year 1) & 4. Energy / Vehicle (Enterable Values) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <StepperNumberField
                  label="3. Vehicles / Day (Yr 1)"
                  unit="EVs"
                  hint="Default: 6 EVs/day"
                  value={vehiclesPerDay}
                  min={1}
                  onChange={setVehiclesPerDay}
                />
                <StepperNumberField
                  label="4. Energy / Vehicle"
                  unit="kWh"
                  hint="Default: 35 kWh"
                  value={kwhPerVehicle}
                  min={1}
                  max={200}
                  onChange={setKwhPerVehicle}
                />
              </div>

              {/* 5. Tariff */}
              <div>
                <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  5. Tariff (₹18–₹28/kWh)
                </label>
                <div className="flex items-center border border-neutral-300 bg-white">
                  <button
                    type="button"
                    onClick={() => setTariff((t) => Math.max(18, t - 1))}
                    className="px-3 py-2 text-sm font-bold text-neutral-600 hover:bg-neutral-100 cursor-pointer"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    min={18}
                    max={28}
                    value={tariff}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (!Number.isNaN(val)) setTariff(Math.min(28, Math.max(18, val)));
                    }}
                    className="w-full text-center text-sm font-black text-neutral-800 py-1.5 focus:outline-none bg-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => setTariff((t) => Math.min(28, t + 1))}
                    className="px-3 py-2 text-sm font-bold text-neutral-600 hover:bg-neutral-100 cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="p-3 bg-[#f1f6fa] border border-neutral-200 text-[11px] text-neutral-600 flex items-start gap-2">
                <Info className="w-3.5 h-3.5 text-[#00b4d8] shrink-0 mt-0.5" />
                <span>
                  Your investment:{" "}
                  <strong className="text-neutral-800">
                    ₹{(projection.investment / 100000).toFixed(2)} L
                  </strong>{" "}
                  • Depreciable asset base:{" "}
                  <strong className="text-neutral-800">
                    ₹{(projection.assets / 100000).toFixed(2)} L
                  </strong>{" "}
                  • Year-over-year growth assumes +1 vehicle/day &amp; +3% tariff escalation.
                </span>
              </div>
            </div>

            {/* Right Column: Live KPI Outputs & Animated 7-Year Chart */}
            <div className="lg:col-span-7 space-y-5">
              {/* Top Hero KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#00b4d8] text-white p-5 border-2 border-[#0096b7] shadow-sm transition-all duration-300">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-sans font-bold uppercase tracking-wider text-white/90">
                      Year-1 Return (After Tax)
                    </span>
                    {projection.isAssuredActive && (
                      <span className="px-2 py-0.5 bg-white text-[#0077b6] text-[10px] font-black uppercase">
                        10% Floor Eligible
                      </span>
                    )}
                  </div>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-display font-black text-4xl sm:text-5xl tracking-tight">
                      {projection.year1ReturnPct}%
                    </span>
                  </div>
                  <p className="text-xs text-white/95 mt-1">
                    Year-1 earnings:{" "}
                    <strong className="font-bold">
                      ₹{projection.year1Earnings.toLocaleString("en-IN")}
                    </strong>
                    {projection.isAssuredActive && (
                      <span className="block text-[11px] text-white/85 mt-0.5">
                        10% Assured Floor payout: ₹{projection.year1Payout.toLocaleString("en-IN")}
                      </span>
                    )}
                  </p>
                </div>

                <div className="bg-[#f1f6fa] text-neutral-800 p-5 border border-neutral-300 shadow-xs transition-all duration-300">
                  <span className="text-[11px] font-sans font-bold uppercase tracking-wider text-neutral-500 block">
                    Estimated Payback
                  </span>
                  <div className="mt-1 font-display font-black text-3xl sm:text-4xl text-neutral-800 tracking-tight">
                    {formatPayback(projection.paybackMonths)}
                  </div>
                  <p className="text-xs text-neutral-500 mt-1">
                    Capital recovered after 10% depreciation, 25% tax &amp; loan interest
                  </p>
                </div>
              </div>

              {/* Compact Monthly Breakdown Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3 bg-white border border-neutral-200">
                  <span className="text-[10px] font-sans uppercase text-neutral-400 block">
                    Y1 Monthly Revenue
                  </span>
                  <span className="text-base font-black text-neutral-800">
                    ₹{projection.year1MonthlyRevenue.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="p-3 bg-white border border-neutral-200">
                  <span className="text-[10px] font-sans uppercase text-neutral-400 block">
                    Y1 Partner / Month
                  </span>
                  <span className="text-base font-black text-[#0077b6]">
                    ₹{projection.year1MonthlyEarnings.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="p-3 bg-white border border-neutral-200">
                  <span className="text-[10px] font-sans uppercase text-neutral-400 block">
                    Y1 Partner / Year
                  </span>
                  <span className="text-base font-black text-neutral-800">
                    ₹{projection.year1Earnings.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="p-3 bg-white border border-neutral-200 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#00b4d8] shrink-0" />
                  <span className="text-[11px] font-semibold text-neutral-600 leading-tight">
                    10% Dep. &amp; 25% Tax Included
                  </span>
                </div>
              </div>

              {/* Monthly P&L Transparency Formula Strip */}
              <div className="px-3.5 py-2.5 bg-[#f1f6fa] border border-neutral-200 text-[11px] text-neutral-600 flex flex-wrap items-center justify-between gap-2">
                <span>
                  <strong className="text-neutral-800">Y1 Monthly P&amp;L:</strong> EBITDA{" "}
                  <strong className="text-neutral-800">
                    ₹{projection.year1MonthlyEbitda.toLocaleString("en-IN")}
                  </strong>{" "}
                  − Dep. (10%){" "}
                  <strong className="text-neutral-800">
                    ₹{projection.year1MonthlyDepreciation.toLocaleString("en-IN")}
                  </strong>
                  {bankLoan && (
                    <>
                      {" "}
                      − Loan (8%){" "}
                      <strong className="text-neutral-800">
                        ₹{projection.year1MonthlyLoan.toLocaleString("en-IN")}
                      </strong>
                    </>
                  )}{" "}
                  − Tax (25%){" "}
                  <strong className="text-neutral-800">
                    ₹{projection.year1MonthlyTax.toLocaleString("en-IN")}
                  </strong>
                </span>
                <span className="font-bold text-[#0077b6]">
                  × {model === "FICO-JV" ? "56%" : "80%"} Partner Share
                </span>
              </div>

              {/* Animated Bar Chart: Partner Earnings Years 1 to 7 */}
              <div className="p-4 sm:p-5 bg-[#f8fbfd] border border-neutral-200">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-display font-black uppercase tracking-wider text-neutral-700">
                    Annual Partner Earnings (Years 1 – 7)
                  </span>
                  <span className="text-[10px] font-sans text-neutral-500">
                    Partner Share
                  </span>
                </div>

                <div className="grid grid-cols-7 gap-2 sm:gap-3 items-end h-36 sm:h-40 pt-5">
                  {projection.yearlyBars.map((bar) => {
                    const heightPct = Math.max(
                      8,
                      Math.round((bar.partnerEarnings / projection.maxBarEarnings) * 100)
                    );
                    return (
                      <div key={bar.year} className="flex flex-col items-center h-full justify-end group">
                        <span className="text-[9px] sm:text-[10px] font-sans font-bold text-neutral-600 mb-1 transition-transform group-hover:-translate-y-0.5">
                          ₹{(bar.partnerEarnings / 100000).toFixed(1)}L
                        </span>
                        <div className="w-full max-w-[36px] flex-1 flex items-end">
                          <div
                            style={{ height: `${heightPct}%` }}
                            className={`w-full transition-all duration-500 ease-out ${bar.year === 1 && projection.isAssuredActive
                              ? "bg-neutral-500 group-hover:bg-neutral-600"
                              : "bg-[#00b4d8] group-hover:bg-[#0096b7]"
                              }`}
                          />
                        </div>
                        <span className="text-[10px] font-sans font-bold text-neutral-500 mt-1.5">
                          Y{bar.year}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* CTA & Disclaimer */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 pb-4 sm:pb-5">
                  <p className="text-[11px] text-neutral-500 leading-relaxed max-w-md mx-auto sm:mx-0 text-justify">
                    Figures above deduct 10% p.a. asset depreciation (on ₹17.5 L base / ₹24.0 L with transformer), 25% tax, and 8% loan interest when enabled. For the first 12 months only, the investor receives either 10% of their investment or actual profit, whichever is higher. From Year 2 onwards, payouts reflect actual after-tax partner share.
                  </p>
                {onApplyWithPlan && (
                  <PaperCutBox
                    as="button"
                    onClick={() => onApplyWithPlan(model)}
                    fillColor="#00b4d8"
                    className="px-6 py-3 text-white font-display font-black text-xs sm:text-sm uppercase tracking-wider whitespace-nowrap hover:brightness-105 cursor-pointer shrink-0"
                  >
                    <span className="inline-flex items-center gap-2">
                      <span>SELECT {model} PLAN</span>
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </PaperCutBox>
                )}
              </div>
            </div>
          </div>
        </div>
      </TornPaperCard>
    </section>
  );
}
