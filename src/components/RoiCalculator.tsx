"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Gauge, TrendingUp } from "lucide-react";

export default function RoiCalculator() {
  const [leadVolume, setLeadVolume] = useState(320);
  const [closeRate, setCloseRate] = useState(18);
  const [dealSize, setDealSize] = useState(780);
  const [latePayments, setLatePayments] = useState(32);

  const metrics = useMemo(() => {
    const aiCloseRate = Math.min(closeRate + 9, 80);
    const baselineRevenue = leadVolume * (closeRate / 100) * dealSize;
    const aiRevenue = leadVolume * (aiCloseRate / 100) * dealSize;
    const incrementalRevenue = aiRevenue - baselineRevenue;

    const recoveredPayments =
      (latePayments / 100) * aiRevenue * 0.45; /* voice-first payment nudges */

    const manualCostPerCall = 6.5;
    const aiCostPerCall = 2.3;
    const baselineCallCost = leadVolume * manualCostPerCall;
    const aiCallCost = leadVolume * aiCostPerCall + 890; // platform fee
    const costSavings = baselineCallCost - aiCallCost;

    const avgHandleTime = 11; // minutes
    const aiHandleTime = 4.5;
    const hoursUnlocked =
      ((avgHandleTime - aiHandleTime) * leadVolume) / 60 / 4; // per week

    const projectedValue =
      incrementalRevenue + recoveredPayments + Math.max(costSavings, 0);

    return {
      baselineRevenue,
      aiRevenue,
      incrementalRevenue,
      recoveredPayments,
      costSavings,
      projectedValue,
      hoursUnlocked,
      aiCloseRate,
    };
  }, [leadVolume, closeRate, dealSize, latePayments]);

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-brand">
            ROI Simulator
          </p>
          <p className="text-sm text-slate-500">
            Adjust the levers to see how Agentic compounds your revenue.
          </p>
        </div>
        <div className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium uppercase tracking-wide text-slate-600">
          <span className="text-brand">Avg. customers:</span> {leadVolume} calls /
          month
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <InputSlider
          label="Qualified conversations per month"
          value={leadVolume}
          min={100}
          max={1200}
          step={20}
          onChange={setLeadVolume}
        />
        <InputSlider
          label="Current close rate (%)"
          value={closeRate}
          min={5}
          max={60}
          step={1}
          suffix="%"
          onChange={setCloseRate}
        />
        <InputSlider
          label="Average contract value (USD)"
          value={dealSize}
          min={300}
          max={2500}
          step={10}
          prefix="$"
          onChange={setDealSize}
        />
        <InputSlider
          label="Revenue at risk from late payments (%)"
          value={latePayments}
          min={10}
          max={70}
          step={1}
          suffix="%"
          onChange={setLatePayments}
        />
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        <MetricCard
          title="Projected monthly uplift"
          value={metrics.projectedValue}
          icon={<TrendingUp className="h-5 w-5 text-emerald-500" />}
          highlight={`+${metrics.aiCloseRate - closeRate}% close rate gain`}
        />
        <MetricCard
          title="Recovered payments"
          value={metrics.recoveredPayments}
          icon={<ArrowRight className="h-5 w-5 text-brand" />}
          highlight="Automated follow-up & Pay-by-link"
        />
        <MetricCard
          title="Hours unlocked weekly"
          value={metrics.hoursUnlocked}
          icon={<Gauge className="h-5 w-5 text-accent" />}
          highlight="Reps focus on high-value deals"
          isHours
        />
      </div>
    </div>
  );
}

type InputSliderProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (val: number) => void;
  prefix?: string;
  suffix?: string;
};

function InputSlider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  prefix,
  suffix,
}: InputSliderProps) {
  return (
    <label className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm font-medium text-slate-600">
      <span>{label}</span>
      <div className="flex items-center justify-between text-base font-semibold text-slate-900">
        <span>
          {prefix}
          {value.toLocaleString()}
          {suffix}
        </span>
        <span className="text-xs font-normal uppercase tracking-wide text-slate-400">
          {min.toLocaleString()} – {max.toLocaleString()}
        </span>
      </div>
      <input
        type="range"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(event) => onChange(Number(event.target.value))}
        className="accent-brand"
      />
    </label>
  );
}

type MetricCardProps = {
  title: string;
  value: number;
  highlight: string;
  icon: React.ReactNode;
  isHours?: boolean;
};

function MetricCard({ title, value, highlight, icon, isHours }: MetricCardProps) {
  const formatted = isHours
    ? `${value.toFixed(1)} hrs`
    : new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      }).format(Math.max(value, 0));

  return (
    <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
      <div className="flex items-center gap-2 text-brand">{icon}</div>
      <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-slate-500">
        {title}
      </p>
      <p className="mt-3 text-3xl font-semibold text-slate-900">{formatted}</p>
      <p className="mt-4 text-sm text-slate-600">{highlight}</p>
    </div>
  );
}
