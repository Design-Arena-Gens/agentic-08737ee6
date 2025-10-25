"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";

type BillingCycle = "monthly" | "annual";

type Plan = {
  id: string;
  name: string;
  description: string;
  priceMonthly: number;
  includedMinutes: number;
  passThrough: number;
  highlights: string[];
};

const plans: Plan[] = [
  {
    id: "starter",
    name: "Starter Pods",
    description: "Spin up AI callers for a single business line or pilot.",
    priceMonthly: 890,
    includedMinutes: 2500,
    passThrough: 0.12,
    highlights: [
      "2 concurrent AI voice agents",
      "CRM + payment connectors",
      "Live call monitoring dashboard",
      "White-label caller IDs",
    ],
  },
  {
    id: "growth",
    name: "Growth Network",
    description: "Resell across multiple clients with dedicated playbooks.",
    priceMonthly: 1890,
    includedMinutes: 7500,
    passThrough: 0.09,
    highlights: [
      "6 concurrent AI voice agents",
      "Dynamic scripts per vertical",
      "Auto-contract + invoicing flows",
      "Priority compliance reviews",
    ],
  },
  {
    id: "scale",
    name: "Scale Alliance",
    description: "Embedded AI calling team with co-selling and success ops.",
    priceMonthly: 3890,
    includedMinutes: 18000,
    passThrough: 0.07,
    highlights: [
      "Unlimited AI agent seats",
      "Dedicated solutions architect",
      "24/7 human fallback pool",
      "Revenue share marketplace access",
    ],
  },
];

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function PricingPlans() {
  const [billing, setBilling] = useState<BillingCycle>("monthly");

  const pricingCopy = useMemo(
    () =>
      billing === "monthly"
        ? "Cancel anytime. Usage billed monthly."
        : "Two months free when paid annually.",
    [billing],
  );

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg md:p-12">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand">
            Billing cadence
          </p>
          <p className="text-sm text-slate-500">{pricingCopy}</p>
        </div>
        <div className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 p-1 text-sm font-medium text-slate-600">
          <button
            type="button"
            onClick={() => setBilling("monthly")}
            className={`rounded-full px-4 py-2 transition ${
              billing === "monthly"
                ? "bg-brand text-brand-foreground shadow"
                : ""
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBilling("annual")}
            className={`rounded-full px-4 py-2 transition ${
              billing === "annual"
                ? "bg-brand text-brand-foreground shadow"
                : ""
            }`}
          >
            Annual
          </button>
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {plans.map((plan) => {
          const price =
            billing === "annual" ? plan.priceMonthly * 10 : plan.priceMonthly;

          return (
            <div
              key={plan.id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex items-center justify-between">
                <div className="rounded-full border border-brand bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand">
                  {plan.name}
                </div>
                <span className="text-xs uppercase tracking-wide text-slate-500">
                  {plan.includedMinutes.toLocaleString()} min included
                </span>
              </div>

              <p className="mt-4 text-sm text-slate-600">{plan.description}</p>

              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-4xl font-semibold text-slate-900">
                  {formatCurrency(price)}
                </span>
                <span className="text-sm text-slate-500">
                  /{billing === "annual" ? "year" : "month"}
                </span>
              </div>

              <p className="mt-3 text-xs text-slate-500">
                Overages: ${plan.passThrough.toFixed(2)} per minute with carrier,
                AI, and payment costs included.
              </p>

              <ul className="mt-6 grow space-y-3 text-sm text-slate-600">
                {plan.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="#contact"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
              >
                Request proposal
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
