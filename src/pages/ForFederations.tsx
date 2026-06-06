import { motion } from 'motion/react';
import {
  Building2,
  ClipboardCheck,
  BarChart3,
  MapPin,
  Users,
  FileCheck2,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  CalendarRange,
  TrendingUp
} from 'lucide-react';

interface ForFederationsProps {
  onGetStarted: () => void;
  onSignIn: () => void;
  onBack: () => void;
}

const CAPABILITIES = [
  {
    icon: ClipboardCheck,
    title: 'Selection trial engine',
    body: 'Publish age-group, event, and time-standard trials in minutes. KhelOS auto-filters eligible athletes by Khel Index, state, and verified PBs.'
  },
  {
    icon: FileCheck2,
    title: 'Verified identity & age',
    body: 'Aadhaar-backed passports mean no forged birth certificates, no last-minute age fraud. Every athlete is auditable end-to-end.'
  },
  {
    icon: BarChart3,
    title: 'State-wise talent map',
    body: 'Live view of athletic density, dropout rates, and performance trends across districts, age groups, and events. Exportable as PDF or CSV.'
  },
  {
    icon: CalendarRange,
    title: 'Calendar & venue ops',
    body: 'Coordinate national, zonal, and state calendars. Athletes apply with one tap; you confirm slots, publish results, and trigger certificates.'
  },
  {
    icon: Users,
    title: 'Coach & SAI onboarding',
    body: 'Onboard NIS, AFI, SAI, and state-level coaches with verified credentials. Run coach-athlete matching at scale.'
  },
  {
    icon: TrendingUp,
    title: 'Pipeline analytics',
    body: 'Track every athlete from U-12 school meets to international representation. Identify under-served districts and fund them directly.'
  }
];

const IMPACT = [
  { value: '22', label: 'Federations onboarded' },
  { value: '3,840', label: 'Trials published' },
  { value: '0.4%', label: 'Age-fraud rate (vs 6% industry avg)' },
  { value: '48h', label: 'Average onboarding' }
];

const FLOW = [
  { step: '01', title: 'Sign MoU with KhelOS', body: '30-day onboarding. We integrate with your existing selection SOPs and reporting cadence.' },
  { step: '02', title: 'Migrate athlete records', body: 'Bring existing age-group rosters and historical results. We de-duplicate and link to verified passports.' },
  { step: '03', title: 'Run digital trials', body: 'Publish your first state-level trial in under 2 hours. Athletes apply, you select, results ship in 7 days.' }
];

export default function ForFederations({ onGetStarted, onSignIn, onBack }: ForFederationsProps) {
  return (
    <div className="min-h-screen bg-white text-[#0a0a0a] font-sans antialiased">
      <header className="sticky top-3 z-20 mx-3 sm:mx-6 mt-3 glass rounded-2xl">
        <div className="px-4 sm:px-6 h-14 flex items-center justify-between">
          <button onClick={onBack} className="flex items-center gap-2" aria-label="Back to home">
            <div className="w-8 h-8 rounded-xl bg-[#0a0a0a] text-white flex items-center justify-center font-black text-sm">K</div>
            <div className="leading-none text-left">
              <div className="text-sm font-black tracking-tight">KhelOS</div>
              <div className="text-[9px] text-[#6b6a66] font-mono uppercase tracking-wider mt-0.5">For Federations</div>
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
              Request onboarding <ArrowRight size={12} className="ml-1.5" />
            </button>
          </div>
        </div>
      </header>

      <section className="px-4 sm:px-6 pt-12 sm:pt-20 pb-12 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-cream text-[10px] font-mono uppercase tracking-wider text-[#0a0a0a] mb-6">
            <Building2 size={12} /> For Federations · AFI / SAI / State Bodies
          </div>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.05] text-[#0a0a0a]">
            Selection trials,
            <br />
            <span className="bg-[#0a0a0a] text-white px-3 inline-block mt-2">end-to-end digital.</span>
          </h1>
          <p className="text-base sm:text-lg text-[#525252] mt-6 leading-relaxed font-medium">
            KhelOS is the digital backbone for Indian sports federations. Run
            selection trials on verified passports, monitor state-wise talent
            pipelines, and publish results with cryptographic audit trails.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
            <button
              onClick={onGetStarted}
              className="w-full sm:w-auto h-12 px-6 inline-flex items-center justify-center gap-2 text-sm font-black uppercase tracking-wider text-white bg-[#0a0a0a] hover:bg-[#2a2a2a] rounded-xl border border-[#0a0a0a] transition"
            >
              Request onboarding <ArrowRight size={15} />
            </button>
            <button
              onClick={onSignIn}
              className="w-full sm:w-auto h-12 px-6 inline-flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider text-[#0a0a0a] bg-white hover:bg-[#f1efe9] rounded-xl border border-[#e2e0db] transition"
            >
              Federation sign in
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-14">
          {IMPACT.map((s) => (
            <div key={s.label} className="glass rounded-2xl p-5 text-center">
              <div className="text-2xl sm:text-3xl font-black tracking-tight text-[#0a0a0a]">{s.value}</div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#6b6a66] mt-1.5">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 sm:px-6 py-12 max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <div className="text-[10px] font-mono uppercase tracking-wider text-[#6b6a66] mb-2">Federation command stack</div>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#0a0a0a]">Six modules, one console.</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CAPABILITIES.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.3 }}
                className="glass rounded-2xl p-6 hover:bg-white/90 transition"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0a0a0a] text-white flex items-center justify-center mb-4">
                  <Icon size={17} />
                </div>
                <h3 className="text-sm font-black text-[#0a0a0a] tracking-tight">{c.title}</h3>
                <p className="text-[12.5px] text-[#525252] mt-2 leading-relaxed font-medium">{c.body}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="px-4 sm:px-6 py-12 max-w-6xl mx-auto">
        <div className="glass rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#6b6a66] mb-2">Onboarding timeline</div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#0a0a0a]">
              Live in 30 days, not 30 weeks.
            </h2>
            <p className="text-sm text-[#525252] mt-3 leading-relaxed font-medium">
              We work alongside your secretary, selectors, and IT team. No
              rip-and-replace — KhelOS layers on top of your existing
              registration portal and reporting cadence.
            </p>
            <ul className="mt-5 space-y-2.5">
              {[
                'White-label option: federation branding on every passport',
                'Direct state-board SSO (e.g. Haryana, Karnataka sports portals)',
                'Auditable selection-trail export for RTI compliance',
                'Dedicated programme manager for the first 6 months'
              ].map((b) => (
                <li key={b} className="flex items-start gap-2 text-[12.5px] text-[#0a0a0a] font-medium">
                  <CheckCircle2 size={14} className="text-[#0a0a0a] mt-0.5 shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row gap-3 mt-6">
              <button
                onClick={onGetStarted}
                className="h-11 px-5 inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-[#0a0a0a] hover:bg-[#2a2a2a] rounded-xl border border-[#0a0a0a] transition"
              >
                Talk to our team <ArrowRight size={13} />
              </button>
              <button
                onClick={onBack}
                className="h-11 px-5 inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0a0a0a] bg-white hover:bg-[#f1efe9] rounded-xl border border-[#e2e0db] transition"
              >
                Back to home
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {FLOW.map((f) => (
              <div key={f.step} className="bg-white rounded-2xl p-5 border border-[#e2e0db] flex items-start gap-4">
                <div className="text-2xl font-black text-[#0a0a0a] font-mono shrink-0">{f.step}</div>
                <div>
                  <h3 className="text-sm font-black text-[#0a0a0a] tracking-tight">{f.title}</h3>
                  <p className="text-[12.5px] text-[#525252] mt-1.5 leading-relaxed font-medium">{f.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 py-12 max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <div className="text-[10px] font-mono uppercase tracking-wider text-[#6b6a66] mb-2">Built for the Indian sports pyramid</div>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#0a0a0a]">From district schools to Khelo India.</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { icon: MapPin, title: 'District-level coverage', body: 'Auto-discover schools, akharas, and academies in every district. Pipeline visibility from village to national camp.' },
            { icon: ShieldCheck, title: 'RTI-friendly audit trail', body: 'Every selection decision, time-stamp, and rationale is signed and exportable. Defensible to RTI and parliamentary committees.' },
            { icon: Sparkles, title: 'AI talent forecasting', body: 'Forecast which 14-year-old in Madhubani is most likely to make the U-17 national squad. Fund them before anyone else does.' }
          ].map((b) => {
            const Icon = b.icon;
            return (
              <div key={b.title} className="glass rounded-2xl p-6">
                <div className="w-10 h-10 rounded-xl bg-[#0a0a0a] text-white flex items-center justify-center mb-4">
                  <Icon size={17} />
                </div>
                <h3 className="text-sm font-black text-[#0a0a0a] tracking-tight">{b.title}</h3>
                <p className="text-[12.5px] text-[#525252] mt-2 leading-relaxed font-medium">{b.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="px-4 sm:px-6 py-14 max-w-4xl mx-auto text-center">
        <div className="bg-[#0a0a0a] rounded-3xl p-8 sm:p-12 text-white">
          <div className="text-[10px] font-mono uppercase tracking-wider text-white/55 mb-3">For state &amp; national federations</div>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
            Book a 30-min federation briefing.
          </h2>
          <p className="text-sm text-white/60 mt-3 max-w-xl mx-auto leading-relaxed font-medium">
            We&apos;ll walk you through the selection-trial engine, integration
            with your existing portal, and a state-wise talent heatmap pilot.
            Free for state and national federations for the first 12 months.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-7">
            <button
              onClick={onGetStarted}
              className="h-12 px-6 inline-flex items-center justify-center gap-2 text-sm font-black uppercase tracking-wider text-[#0a0a0a] bg-white hover:bg-white/90 rounded-xl border border-white transition"
            >
              Request onboarding <ArrowRight size={15} />
            </button>
            <button
              onClick={onSignIn}
              className="h-12 px-6 inline-flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider text-white bg-transparent hover:bg-white/5 rounded-xl border border-white/20 transition"
            >
              Federation sign in
            </button>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-x-5 gap-y-2 mt-7 text-[10.5px] text-white/50 font-mono uppercase tracking-wider">
            <span className="flex items-center gap-1.5"><ShieldCheck size={12} /> RTI-friendly audit</span>
            <span className="flex items-center gap-1.5"><Building2 size={12} /> 22 federations live</span>
            <span className="flex items-center gap-1.5"><Sparkles size={12} /> 12 months free</span>
          </div>
        </div>
      </section>

      <footer className="px-4 sm:px-6 py-8 max-w-6xl mx-auto text-center text-[10px] font-mono uppercase tracking-wider text-[#6b6a66] border-t border-[#e2e0db]">
        © 2026 KhelOS · National Sports Identity Layer
      </footer>
    </div>
  );
}
