import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  X,
  Sparkles,
  Trophy,
  GraduationCap,
  Building2,
  Search,
  ArrowRight,
  ShieldCheck,
  HelpCircle
} from 'lucide-react';

interface PricingProps {
  onGetStarted: () => void;
  onSignIn: () => void;
  onContactSales: () => void;
  onBack: () => void;
}

type Cadence = 'monthly' | 'annual';

interface Plan {
  id: string;
  name: string;
  tagline: string;
  icon: typeof Trophy;
  priceMonthly: number;
  priceAnnual: number;
  cta: string;
  highlight?: boolean;
  features: string[];
  notIncluded?: string[];
}

const PLANS: Plan[] = [
  {
    id: 'athlete-free',
    name: 'Athlete',
    tagline: 'Verified passport + wearable sync. Forever free.',
    icon: Trophy,
    priceMonthly: 0,
    priceAnnual: 0,
    cta: 'Build passport free',
    features: [
      'Verified Sports Passport (KOS-2026-XXXX)',
      'Aadhaar-backed age & identity check',
      'Sync 1 wearable (Samsung / Garmin / Apple / Fitbit)',
      'Apply to 4 selection trials / year',
      'Apply to 6 scholarship matches / year',
      'AI biomechanics: 5 video reviews / month',
      'Direct chat with 612 verified coaches',
      'Khel Index tracking & lifetime stats',
      'Mobile-first, India-optimised UX'
    ],
    notIncluded: [
      'Multi-watch sync',
      'Family / guardian dashboards',
      'Dedicated coach for training plans'
    ]
  },
  {
    id: 'athlete-pro',
    name: 'Athlete Pro',
    tagline: 'For serious athletes chasing trials & scholarships.',
    icon: Sparkles,
    priceMonthly: 299,
    priceAnnual: 2499,
    cta: 'Start 14-day Pro trial',
    highlight: true,
    features: [
      'Everything in Athlete Free',
      'Sync up to 4 wearables simultaneously',
      'Unlimited trial & scholarship applications',
      'Unlimited AI biomechanics video reviews',
      'Personalised 12-week periodised plans',
      'Priority scout visibility (top 5% of feed)',
      'Monthly 1:1 review with NIS-level coach',
      'Direct chat with federation selectors',
      'Verified passport boost: ranked up to 1.4× faster',
      'Export athlete dossier (PDF, signed)'
    ]
  },
  {
    id: 'coach',
    name: 'Coach',
    tagline: 'Verified roster, AI video review, 88% payout share.',
    icon: GraduationCap,
    priceMonthly: 799,
    priceAnnual: 7199,
    cta: 'Apply to coach',
    features: [
      'Verified coach profile & federation badges',
      'Roster up to 200 athletes',
      'AI video review (auto-tagged technique issues)',
      'Smart booking slots with INR payments',
      'Periodised 4–16 week plan builder',
      'WhatsApp + KhelOS check-in sync',
      'Federation-grade audit trail',
      'Weekly INR payouts (UPI / bank)',
      'Calendar sync (Google / Outlook)',
      'Up to 3 sports templates pre-loaded'
    ]
  },
  {
    id: 'scout',
    name: 'Scout / Sponsor',
    tagline: 'Discover verified talent and fund scholarships.',
    icon: Search,
    priceMonthly: 4999,
    priceAnnual: 44999,
    cta: 'Start scouting',
    features: [
      'Unlimited talent search (Khel Index + filters)',
      'Verified passport + AI video dossier',
      'Fund up to 50 scholarships / quarter',
      'Direct chat with athletes & federations',
      'ROI dashboard (engagement, training, results)',
      'CSV / API export to your CRM',
      'Dedicated success manager',
      'Co-branded scholarship landing pages',
      'SLA: 99.95% uptime, 24×7 priority support'
    ]
  },
  {
    id: 'federation',
    name: 'Federation',
    tagline: 'Selection trial engine + state-wise talent map.',
    icon: Building2,
    priceMonthly: 0,
    priceAnnual: 0,
    cta: 'Request onboarding',
    features: [
      'White-label selection trial engine',
      'State & district talent heatmap',
      'Aadhaar-verified athlete rosters',
      'Auditable selection trail (RTI-ready)',
      'Direct SSO with state-board portals',
      'Dedicated programme manager (6 months)',
      'Free for the first 12 months (state / national)',
      'Custom MoU and onboarding timeline',
      'Quarterly impact review with our team'
    ]
  }
];

const COMPARE = [
  { row: 'Verified Sports Passport', athlete: true, pro: true, coach: true, scout: true, fed: true },
  { row: 'Aadhaar age & identity check', athlete: true, pro: true, coach: true, scout: true, fed: true },
  { row: 'Wearable sync', athlete: '1 device', pro: '4 devices', coach: '—', scout: '—', fed: 'Live telemetry' },
  { row: 'Trial applications / year', athlete: '4', pro: 'Unlimited', coach: '—', scout: '—', fed: 'Run unlimited' },
  { row: 'AI video reviews / month', athlete: '5', pro: 'Unlimited', coach: 'Unlimited', scout: 'Watch-only', fed: 'Run unlimited' },
  { row: 'Personalised 12-week plan', athlete: false, pro: true, coach: 'Builder', scout: false, fed: false },
  { row: '1:1 coach review / month', athlete: false, pro: '1 session', coach: '—', scout: '—', fed: '—' },
  { row: 'Coach roster management', athlete: false, pro: false, coach: '200 athletes', scout: false, fed: 'Unlimited' },
  { row: 'Talent search & filters', athlete: false, pro: 'Priority feed', coach: false, scout: 'Unlimited', fed: 'Pipeline' },
  { row: 'Selection trial engine', athlete: false, pro: false, coach: false, scout: false, fed: true },
  { row: 'RTI-ready audit trail', athlete: false, pro: false, coach: 'Yes', scout: 'Yes', fed: 'Yes' },
  { row: 'Federation SSO', athlete: false, pro: false, coach: false, scout: false, fed: true },
  { row: 'Support', athlete: 'In-app chat', pro: 'Priority chat', coach: 'Priority chat', scout: '24×7 phone', fed: 'Dedicated PM' }
];

const FAQ = [
  {
    q: 'Is KhelOS really free for athletes?',
    a: 'Yes. The Athlete plan is free forever — verified passport, 1 wearable sync, and limited trial & scholarship applications. We make money from coaches, scouts, and federations.'
  },
  {
    q: 'What payment methods are supported?',
    a: 'UPI, debit card, credit card, net banking, and wallets via Razorpay. Coaches receive INR payouts every Monday via UPI or direct bank transfer.'
  },
  {
    q: 'Can I cancel my Pro subscription anytime?',
    a: 'Yes. Cancel from your dashboard settings at any time. You keep Pro access until the end of the billing period. No cancellation fees.'
  },
  {
    q: 'Do federations really get it free for 12 months?',
    a: 'State and national sports federations get KhelOS Federation free for the first 12 months under our India Sports MoU. We then charge a transparent annual fee based on trials published.'
  },
  {
    q: 'Is my data private and encrypted?',
    a: 'Yes. Every passport is end-to-end encrypted. We never sell athlete data. Wearable streams are processed in India-region servers with ISO 27001 compliance.'
  },
  {
    q: 'Do you offer student / school pricing?',
    a: 'Schools and akharas can apply for KhelOS School plans at ₹4,999/year for 100 student passports. Email schools@khelos.in to apply.'
  }
];

function Cell({ value }: { value: boolean | string }) {
  if (value === true) {
    return (
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#0a0a0a] text-white">
        <Check size={13} />
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#f1efe9] text-[#a3a19c]">
        <X size={13} />
      </span>
    );
  }
  return <span className="text-[11.5px] font-bold text-[#0a0a0a]">{value}</span>;
}

export default function Pricing({ onGetStarted, onSignIn, onContactSales, onBack }: PricingProps) {
  const [cadence, setCadence] = useState<Cadence>('annual');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-white text-[#0a0a0a] font-sans antialiased">
      <header className="sticky top-3 z-20 mx-3 sm:mx-6 mt-3 glass rounded-2xl">
        <div className="px-4 sm:px-6 h-14 flex items-center justify-between">
          <button onClick={onBack} className="flex items-center gap-2" aria-label="Back to home">
            <div className="w-8 h-8 rounded-xl bg-[#0a0a0a] text-white flex items-center justify-center font-black text-sm">K</div>
            <div className="leading-none text-left">
              <div className="text-sm font-black tracking-tight">KhelOS</div>
              <div className="text-[9px] text-[#6b6a66] font-mono uppercase tracking-wider mt-0.5">Pricing</div>
            </div>
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={onSignIn}
              className="hidden sm:inline-flex h-9 px-3 items-center text-[11px] font-bold uppercase tracking-wider text-[#525252] hover:text-[#0a0a0a] transition border border-transparent bg-transparent"
            >
              Sign in
            </button>
            <button
              onClick={onGetStarted}
              className="inline-flex h-9 px-4 items-center text-[11px] font-black uppercase tracking-wider text-white bg-[#0a0a0a] hover:bg-[#2a2a2a] rounded-xl border border-[#0a0a0a] transition"
            >
              Get started <ArrowRight size={12} className="ml-1.5" />
            </button>
          </div>
        </div>
      </header>

      <section className="px-4 sm:px-6 pt-12 sm:pt-16 pb-10 max-w-6xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-cream text-[10px] font-mono uppercase tracking-wider text-[#0a0a0a] mb-5">
          <Sparkles size={12} /> Simple, transparent pricing in INR
        </div>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-[1.05] text-[#0a0a0a]">
          Free for athletes.
          <br />
          <span className="bg-[#0a0a0a] text-white px-3 inline-block mt-2">Fair for everyone else.</span>
        </h1>
        <p className="text-base text-[#525252] mt-5 max-w-2xl mx-auto leading-relaxed font-medium">
          KhelOS is free forever for Indian athletes. Coaches, scouts, and
          federations pay a transparent fee — and federations get the first
          12 months free.
        </p>

        <div className="inline-flex p-1 bg-[#f1efe9] border border-[#e2e0db] rounded-xl mt-7">
          {(['monthly', 'annual'] as const).map((c) => (
            <button
              key={c}
              onClick={() => setCadence(c)}
              className={`px-4 py-1.5 text-[11px] font-black uppercase tracking-wider rounded-lg transition border-none ${
                cadence === c ? 'bg-[#0a0a0a] text-white' : 'text-[#6b6a66] hover:text-[#0a0a0a]'
              }`}
            >
              {c === 'monthly' ? 'Monthly' : 'Annual · save 30%'}
            </button>
          ))}
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-12 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PLANS.map((plan) => {
            const Icon = plan.icon;
            const price = cadence === 'monthly' ? plan.priceMonthly : plan.priceAnnual;
            const isFree = plan.priceMonthly === 0 && plan.priceAnnual === 0;
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3 }}
                className={`relative rounded-3xl p-6 sm:p-7 flex flex-col ${
                  plan.highlight
                    ? 'bg-[#0a0a0a] text-white border border-[#0a0a0a]'
                    : 'glass text-[#0a0a0a]'
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-2.5 left-6 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white text-[#0a0a0a] text-[9px] font-black uppercase tracking-wider">
                    <Sparkles size={10} /> Most popular
                  </div>
                )}
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  plan.highlight ? 'bg-white text-[#0a0a0a]' : 'bg-[#0a0a0a] text-white'
                }`}>
                  <Icon size={17} />
                </div>
                <h3 className={`text-lg font-black tracking-tight mt-4 ${plan.highlight ? 'text-white' : 'text-[#0a0a0a]'}`}>
                  {plan.name}
                </h3>
                <p className={`text-[12.5px] mt-1.5 leading-relaxed font-medium ${plan.highlight ? 'text-white/65' : 'text-[#525252]'}`}>
                  {plan.tagline}
                </p>

                <div className="mt-5">
                  {isFree ? (
                    <div className="flex items-baseline gap-1.5">
                      <span className={`text-3xl font-black ${plan.highlight ? 'text-white' : 'text-[#0a0a0a]'}`}>Free</span>
                      <span className={`text-[11px] font-mono uppercase tracking-wider ${plan.highlight ? 'text-white/50' : 'text-[#6b6a66]'}`}>
                        forever
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-baseline gap-1.5">
                      <span className={`text-3xl font-black ${plan.highlight ? 'text-white' : 'text-[#0a0a0a]'}`}>
                        ₹{price.toLocaleString('en-IN')}
                      </span>
                      <span className={`text-[11px] font-mono uppercase tracking-wider ${plan.highlight ? 'text-white/50' : 'text-[#6b6a66]'}`}>
                        / {cadence === 'monthly' ? 'mo' : 'yr'} · excl. GST
                      </span>
                    </div>
                  )}
                </div>

                <button
                  onClick={plan.id === 'federation' ? onContactSales : onGetStarted}
                  className={`mt-5 h-11 px-4 inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider rounded-xl transition ${
                    plan.highlight
                      ? 'bg-white text-[#0a0a0a] hover:bg-white/90 border border-white'
                      : 'bg-[#0a0a0a] text-white hover:bg-[#2a2a2a] border border-[#0a0a0a]'
                  }`}
                >
                  {plan.cta} <ArrowRight size={13} />
                </button>

                <ul className="mt-6 space-y-2.5">
                  {plan.features.map((f) => (
                    <li key={f} className={`flex items-start gap-2 text-[12.5px] font-medium ${plan.highlight ? 'text-white/85' : 'text-[#0a0a0a]'}`}>
                      <span className={`shrink-0 w-4 h-4 rounded-md flex items-center justify-center mt-0.5 ${
                        plan.highlight ? 'bg-white/15 text-white' : 'bg-[#0a0a0a] text-white'
                      }`}>
                        <Check size={11} />
                      </span>
                      {f}
                    </li>
                  ))}
                  {plan.notIncluded?.map((f) => (
                    <li key={f} className={`flex items-start gap-2 text-[12.5px] font-medium line-through ${plan.highlight ? 'text-white/35' : 'text-[#a3a19c]'}`}>
                      <span className={`shrink-0 w-4 h-4 rounded-md flex items-center justify-center mt-0.5 ${
                        plan.highlight ? 'bg-white/8 text-white/40' : 'bg-[#f1efe9] text-[#a3a19c]'
                      }`}>
                        <X size={11} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-12 max-w-6xl mx-auto">
        <div className="text-center mb-6">
          <div className="text-[10px] font-mono uppercase tracking-wider text-[#6b6a66] mb-2">Side-by-side</div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0a0a0a]">Compare every plan.</h2>
        </div>
        <div className="glass rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[640px]">
              <thead>
                <tr className="bg-white border-b border-[#e2e0db]">
                  <th className="text-left text-[10px] font-black uppercase tracking-wider text-[#6b6a66] px-4 py-3">Feature</th>
                  {['Athlete', 'Pro', 'Coach', 'Scout', 'Federation'].map((h, i) => (
                    <th key={h} className={`text-center text-[10px] font-black uppercase tracking-wider px-2 py-3 ${i === 1 ? 'bg-[#0a0a0a] text-white' : 'text-[#6b6a66]'}`}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((row, i) => (
                  <tr key={row.row} className={`border-b last:border-0 border-[#e2e0db] ${i % 2 === 0 ? 'bg-white' : 'bg-[#fbfaf7]'}`}>
                    <td className="text-[12px] font-bold text-[#0a0a0a] px-4 py-3">{row.row}</td>
                    <td className="text-center px-2 py-3"><Cell value={row.athlete} /></td>
                    <td className="text-center px-2 py-3 bg-[#0a0a0a]/[0.03]"><Cell value={row.pro} /></td>
                    <td className="text-center px-2 py-3"><Cell value={row.coach} /></td>
                    <td className="text-center px-2 py-3"><Cell value={row.scout} /></td>
                    <td className="text-center px-2 py-3"><Cell value={row.fed} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-12 max-w-4xl mx-auto">
        <div className="text-center mb-6">
          <div className="text-[10px] font-mono uppercase tracking-wider text-[#6b6a66] mb-2">FAQ</div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0a0a0a]">Questions, answered.</h2>
        </div>
        <div className="space-y-2.5">
          {FAQ.map((f, i) => {
            const open = openFaq === i;
            return (
              <div key={f.q} className="glass rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(open ? null : i)}
                  className="w-full text-left px-5 py-4 flex items-start justify-between gap-4 border-none bg-transparent"
                  aria-expanded={open}
                >
                  <span className="text-[13.5px] font-black text-[#0a0a0a] tracking-tight">{f.q}</span>
                  <HelpCircle size={16} className={`shrink-0 mt-0.5 transition ${open ? 'rotate-180' : ''} text-[#0a0a0a]`} />
                </button>
                {open && (
                  <div className="px-5 pb-4 -mt-1">
                    <p className="text-[12.5px] text-[#525252] leading-relaxed font-medium">{f.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-14 max-w-4xl mx-auto text-center">
        <div className="bg-[#0a0a0a] rounded-3xl p-8 sm:p-12 text-white">
          <ShieldCheck size={28} className="mx-auto mb-4 text-white" />
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">No card. No commitment. 30-day refund.</h2>
          <p className="text-sm text-white/60 mt-3 max-w-xl mx-auto leading-relaxed font-medium">
            Start your Athlete Pro or Coach plan today. If you don&apos;t see
            value in 30 days, we refund every rupee — no questions, no forms,
            no friction.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-7">
            <button
              onClick={onGetStarted}
              className="h-12 px-6 inline-flex items-center justify-center gap-2 text-sm font-black uppercase tracking-wider text-[#0a0a0a] bg-white hover:bg-white/90 rounded-xl border border-white transition"
            >
              Get started <ArrowRight size={15} />
            </button>
            <button
              onClick={onContactSales}
              className="h-12 px-6 inline-flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider text-white bg-transparent hover:bg-white/5 rounded-xl border border-white/20 transition"
            >
              Talk to sales
            </button>
          </div>
        </div>
      </section>

      <footer className="px-4 sm:px-6 py-8 max-w-6xl mx-auto text-center text-[10px] font-mono uppercase tracking-wider text-[#6b6a66] border-t border-[#e2e0db]">
        © 2026 KhelOS · National Sports Identity Layer · All prices in INR, exclusive of GST
      </footer>
    </div>
  );
}
