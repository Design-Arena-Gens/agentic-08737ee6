import Link from "next/link";
import {
  ArrowRight,
  Banknote,
  BrainCircuit,
  Check,
  Headset,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";
import PricingPlans from "@/components/PricingPlans";
import RoiCalculator from "@/components/RoiCalculator";
import ContactForm from "@/components/ContactForm";

const differentiators = [
  {
    title: "Adaptive Voice Intelligence",
    description:
      "Natural, accent-aware speech synthesis backed by retrieval-augmented memory to adapt to every caller in real time.",
    icon: BrainCircuit,
  },
  {
    title: "Sales-Grade Workflow Engine",
    description:
      "Multi-step playbooks automate qualification, quoting, and objection handling while syncing to your CRM automatically.",
    icon: Workflow,
  },
  {
    title: "Payment-Ready Conversations",
    description:
      "Securely capture cards, ACH, or payment links mid-call with PCI-compliant vaulting and instant billing events.",
    icon: Banknote,
  },
  {
    title: "Compliance and Trust Controls",
    description:
      "TCPA-safe outreach windows, consent tracking, and auto-redaction keep you compliant in every geography.",
    icon: ShieldCheck,
  },
];

const industryPlays = [
  {
    name: "Home Services",
    result: "4.7x more booked jobs",
    insight: "Qualifies leads, schedules crews, and collects deposits on one call.",
  },
  {
    name: "Healthcare",
    result: "92% payment recovery",
    insight: "Handles eligibility checks, intake questions, and HIPAA-safe billing.",
  },
  {
    name: "Financial Services",
    result: "40% lift in conversions",
    insight: "Guides prospects through underwriting and closes with secure payments.",
  },
  {
    name: "eCommerce & DTC",
    result: "28% higher AOV",
    insight: "Calls high-intent shoppers with bundles, upsells, and instant checkout.",
  },
];

const integrations = [
  "Stripe",
  "Square",
  "Adyen",
  "Salesforce",
  "HubSpot",
  "QuickBooks",
  "Shopify",
  "Zendesk",
];

const testimonials = [
  {
    quote:
      "Agentic replaced three outsourced call teams in 12 days. Close rates are up and every payment lands directly in Stripe.",
    name: "Maya Chen",
    role: "VP Growth, SolarGrid",
  },
  {
    quote:
      "We dropped missed follow-ups by 78%. The AI agent handles underwriting questions I used to train reps for weeks on.",
    name: "Devon Ellis",
    role: "Head of Sales, NorthRiver Financial",
  },
];

const stats = [
  { label: "Live in", value: "7 days" },
  { label: "Transactions processed", value: "$180M+" },
  { label: "Coverage", value: "45 languages" },
  { label: "Compliance", value: "SOC 2 Type II" },
];

const faqs = [
  {
    question: "Can the AI caller handle complex objections?",
    answer:
      "Yes. We ingest your scripts, product docs, and CRM notes, then fine-tune dynamic dialogue trees so the agent can probe deeper, surface resources, and negotiate pricing within your guardrails.",
  },
  {
    question: "How do payments stay compliant?",
    answer:
      "We partner with PCI Level 1 providers and tokenize all card or ACH details. Sensitive data never touches your servers and every transaction is auditable with signed call transcripts.",
  },
  {
    question: "What systems can Agentic connect to?",
    answer:
      "Prebuilt connectors cover Stripe, Square, Salesforce, HubSpot, Shopify, NetSuite, and more. A secure GraphQL API plus Zapier makes custom integrations fast.",
  },
  {
    question: "Can I white-label the experience?",
    answer:
      "Absolutely. Customize voices, scripts, branding, numbers, and reporting so you can resell Agentic under your own brand across business units or clients.",
  },
];

export default function Home() {
  return (
    <div className="relative overflow-hidden bg-slate-950 text-slate-100">
      <div className="absolute inset-0 bg-grid-radial opacity-70" />
      <div className="absolute left-1/2 top-[-30%] h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-beam blur-[120px] opacity-70" />
      <header className="relative isolate px-6 pt-20 pb-24 sm:px-12 md:px-16 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-white/70">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2">
              <Sparkles className="h-4 w-4 text-accent" />
              <span>Launch autonomous voice agents in under a week</span>
            </div>
            <div className="flex items-center gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-lg font-semibold text-white">
                    {stat.value}
                  </span>
                  <span className="text-xs uppercase tracking-wide text-white/60">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 grid gap-16 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center">
            <div className="space-y-10">
              <h1 className="text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                The AI calling agent that books, closes, and collects payments
                for every business.
              </h1>
              <p className="max-w-xl text-lg text-white/70 sm:text-xl">
                Agentic blends enterprise-grade voice AI with native payment
                rails so you can spin up sell-ready call campaigns for any
                vertical—without hiring another rep or chasing invoices.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground shadow-glow transition-all hover:-translate-y-0.5 hover:bg-brand.dark"
                >
                  Book a build session
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="#pricing"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white/40 hover:text-white"
                >
                  See reseller pricing
                  <Banknote className="h-4 w-4" />
                </Link>
              </div>
              <div className="flex flex-wrap items-center gap-6 text-sm text-white/60">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-emerald-400" />
                  <span>SOC 2 & PCI ready</span>
                </div>
                <div className="flex items-center gap-2">
                  <Headset className="h-5 w-5 text-sky-400" />
                  <span>Human failover in 30s</span>
                </div>
                <div className="flex items-center gap-2">
                  <PhoneCall className="h-5 w-5 text-accent" />
                  <span>Voiceprint personalization</span>
                </div>
              </div>
            </div>
            <div className="glass-pane relative overflow-hidden rounded-3xl p-8">
              <div className="absolute inset-x-6 top-6 rounded-full bg-white/10 px-3 py-2 text-xs font-medium uppercase tracking-wide text-white/60">
                Live conversation stream
              </div>
              <div className="mt-16 space-y-4">
                {["Qualification", "Objection handling", "Payment captured"].map(
                  (stage, index) => (
                    <div
                      key={stage}
                      className="rounded-2xl border border-white/10 bg-slate-950/60 px-5 py-4"
                    >
                      <div className="flex items-center justify-between text-sm text-white/70">
                        <span className="font-medium text-white">{stage}</span>
                        <span>+0{index + 5}s</span>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-white/70">
                        {index === 0 &&
                          "Agentic: “Hi Jordan, I saw you requested a solar quote. I can confirm your address and incentive eligibility in about a minute.”"}
                        {index === 1 &&
                          "Agentic: “I understand budgeting is a concern. Our 24-month plan lets you start for just $89 today and includes the inverter upgrade you mentioned.”"}
                        {index === 2 &&
                          "Agentic: “Great, I just sent you a secure SMS link. Once you confirm the $89 deposit, we’ll lock in the install date for next Tuesday.”"}
                      </p>
                    </div>
                  ),
                )}
              </div>
              <div className="mt-6 rounded-2xl border border-emerald-400/40 bg-emerald-500/10 px-5 py-4 text-sm text-emerald-100">
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-emerald-300" />
                  <span className="font-semibold">Real-time KPI uplift</span>
                </div>
                <p className="mt-2 text-white/70">
                  34% faster payments, 21% higher conversion, 0 missed callbacks.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-24 grid gap-6 md:grid-cols-4">
            {differentiators.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-white/30 hover:bg-white/[0.08]"
              >
                <item.icon className="mb-4 h-8 w-8 text-accent" />
                <h3 className="text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-white/70">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      <main className="relative isolate z-10 bg-white text-slate-900">
        <div className="mx-auto max-w-6xl space-y-24 px-6 py-24 sm:px-12 md:px-16 lg:px-24">
          <section className="rounded-3xl border border-slate-200 bg-slate-50 p-10">
            <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl space-y-4">
                <p className="text-sm font-semibold uppercase tracking-wide text-brand">
                  Industry playbooks
                </p>
                <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                  Prebuilt call flows for every vertical you resell into.
                </h2>
                <p className="text-base text-slate-600">
                  Plug in your knowledge base, pick an intent library, and Agentic
                  deploys compliant voice agents that sound like insiders in your
                  niche.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {industryPlays.map((play) => (
                  <div
                    key={play.name}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                      {play.name}
                    </p>
                    <p className="mt-3 text-2xl font-semibold text-slate-900">
                      {play.result}
                    </p>
                    <p className="mt-2 text-sm text-slate-600">{play.insight}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-wide text-brand">
                Full funnel orchestration
              </p>
              <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
                From first ring to paid invoice—automated and auditable.
              </h2>
              <p className="text-base text-slate-600">
                The Agentic orchestration layer connects dialers, CRMs, payment
                processors, and human teams so every lead is worked end-to-end.
              </p>
              <ul className="space-y-3 text-sm text-slate-700">
                {[
                  "AI orchestrates multi-channel outreach with voice, SMS, and email nudges.",
                  "Adaptive scripts match tone, language, and regulatory requirements per region.",
                  "Secure payment capture with instant receipt routing to your accounting suite.",
                  "Live supervisor dashboard with whisper, barge, and redaction controls.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-brand/10 via-white to-accent/10 p-10 shadow-xl">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand">
                Integrations
              </p>
              <h3 className="mt-3 text-2xl font-semibold text-slate-900">
                Connected to your revenue and finance stack.
              </h3>
              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {integrations.map((integration) => (
                  <div
                    key={integration}
                    className="flex h-24 items-center justify-center rounded-2xl border border-slate-200 bg-white text-sm font-semibold text-slate-600 shadow-sm"
                  >
                    {integration}
                  </div>
                ))}
              </div>
              <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
                <p className="font-semibold text-slate-900">
                  Real-time webhooks & 2-way sync
                </p>
                <p className="mt-2">
                  CRM notes, call recordings, transcripts, and payment receipts
                  are synced instantly—no manual reconciliation.
                </p>
              </div>
            </div>
          </section>

          <section className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-6">
              <p className="text-sm font-semibold uppercase tracking-wide text-brand">
                Forecast your upside
              </p>
              <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
                Calculate the revenue impact in minutes.
              </h2>
              <p className="text-base text-slate-600">
                Model the lift in bookings, payment recovery, and net-new revenue
                your business can capture by deploying Agentic across inbound or
                outbound motions.
              </p>
              <RoiCalculator />
            </div>
            <div className="space-y-6">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.name}
                  className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg"
                >
                  <div className="flex items-center gap-3 text-brand">
                    <Sparkles className="h-5 w-5" />
                    <span className="text-xs font-semibold uppercase tracking-wide text-brand">
                      Customer spotlight
                    </span>
                  </div>
                  <p className="mt-4 text-lg text-slate-700">{testimonial.quote}</p>
                  <p className="mt-6 text-sm font-semibold text-slate-900">
                    {testimonial.name}
                  </p>
                  <p className="text-xs uppercase tracking-wide text-slate-500">
                    {testimonial.role}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section id="pricing" className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand">
              Built for resellers
            </p>
            <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
              Pricing aligned with the revenue you generate.
            </h2>
            <PricingPlans />
          </section>

          <section className="grid gap-12 lg:grid-cols-2">
            <div className="space-y-6">
              <p className="text-sm font-semibold uppercase tracking-wide text-brand">
                Frequently asked
              </p>
              <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
                Answers before you pick up the phone.
              </h2>
              <div className="space-y-4">
                {faqs.map((faq) => (
                  <details
                    key={faq.question}
                    className="group rounded-2xl border border-slate-200 bg-white p-6"
                  >
                    <summary className="flex cursor-pointer items-center justify-between text-left text-base font-semibold text-slate-900">
                      {faq.question}
                      <span className="ml-4 text-brand group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
            <div
              id="contact"
              className="rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-inner"
            >
              <h3 className="text-2xl font-semibold text-slate-900">
                White-label Agentic for your clients.
              </h3>
              <p className="mt-3 text-sm text-slate-600">
                Share your pipeline goals and we’ll configure an AI call agent
                playbook tailored to your vertical and payment stack.
              </p>
              <ContactForm />
            </div>
          </section>
        </div>
      </main>

      <footer className="relative isolate border-t border-white/10 bg-slate-950 px-6 py-12 text-sm text-white/60 sm:px-12 md:px-16 lg:px-24">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-lg font-semibold text-white">Agentic</p>
            <p className="mt-1 text-sm text-white/50">
              Autonomous sales agents connected to payments from day one.
            </p>
          </div>
          <div className="flex flex-wrap gap-6 text-sm text-white/60">
            <Link href="#pricing" className="hover:text-white">
              Pricing
            </Link>
            <Link href="#contact" className="hover:text-white">
              Book a call
            </Link>
            <a
              href="mailto:partners@agentic.ai"
              className="hover:text-white"
              rel="noopener noreferrer"
            >
              partners@agentic.ai
            </a>
          </div>
        </div>
        <p className="mx-auto mt-6 max-w-6xl text-xs text-white/40">
          © {new Date().getFullYear()} Agentic AI Caller. Designed for agencies
          and operators reselling autonomous call campaigns across industries.
        </p>
      </footer>
    </div>
  );
}
