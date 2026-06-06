import { motion } from 'motion/react';
import {
  Users,
  Calendar,
  Video,
  LineChart,
  ClipboardCheck,
  Wallet,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  GraduationCap,
  Target,
  ShieldCheck,
  MessageSquare
} from 'lucide-react';

interface ForCoachesProps {
  onGetStarted: () => void;
  onSignIn: () => void;
  onBack: () => void;
}

const TOOLS = [
  {
    icon: Users,
    title: 'Verified athlete roster',
    body: 'Pull athletes by Khel Index, age group, state, or event. No more random inbound requests — every invite lands on a verified passport.'
  },
  {
    icon: Calendar,
    title: 'Smart booking slots',
    body: 'Publish availability, sync with Google Calendar, accept INR payments. Cancellation policy and reschedules are auto-enforced.'
  },
  {
    icon: Video,
    title: 'AI video review',
    body: 'Upload match footage or training clips. KhelOS auto-tags technique issues: stride length, ground contact, breathing rhythm, posture.'
  },
  {
    icon: LineChart,
    title: 'Longitudinal tracking',
    body: 'Watch the curve, not the day. Compare 12-week PB progression, injury load, sleep quality, and readiness score for each athlete.'
  },
  {
    icon: ClipboardCheck,
    title: 'Periodized programs',
    body: 'Build 4–16 week plans with deload weeks, taper logic, and auto-export to athlete phones. Track compliance in real time.'
  },
  {
    icon: Wallet,
    title: 'Transparent payouts',
    body: 'Coaches keep 88% of every paid session. Direct UPI / bank transfer every Monday, GST invoices auto-generated.'
  }
];

const OUTCOMES = [
  { value: '612', label: 'Verified coaches' },
  { value: '₹18K', label: 'Avg. monthly payout' },
  { value: '4.8/5', label: 'Athlete rating' },
  { value: '88%', label: 'Payout share' }
];

const FLOW = [
  { step: '01', title: 'Apply with credentials', body: 'Upload BPE, NIS, AFI, or international federation certificate. We verify in 48 hours.' },
  { step: '02', title: 'Publish your slots', body: 'Set your rate, languages, specialisation, and live availability. Athletes book and pay in INR.' },
  { step: '03', title: 'Coach, review, repeat', body: 'Run 30-min video reviews, share annotated clips, track athlete progress over months.' }
];

export default function ForCoaches({ onGetStarted, onSignIn, onBack }: ForCoachesProps) {
  return (
    <div className="min-h-screen bg-white text-[#0a0a0a] font-sans antialiased">
      <header className="sticky top-3 z-20 mx-3 sm:mx-6 mt-3 glass rounded-2xl">
        <div className="px-4 sm:px-6 h-14 flex items-center justify-between">
          <button onClick={onBack} className="flex items-center gap-2" aria-label="Back to home">
            <div className="w-8 h-8 rounded-xl bg-[#0a0a0a] text-white flex items-center justify-center font-black text-sm">K</div>
            <div className="leading-none text-left">
              <div className="text-sm font-black tracking-tight">KhelOS</div>
              <div className="text-[9px] text-[#6b6a66] font-mono uppercase tracking-wider mt-0.5">For Coaches</div>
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
              Apply to coach <ArrowRight size={12} className="ml-1.5" />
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
            <GraduationCap size={12} /> For Coaches · NIS, AFI, BPE, Federation
          </div>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.05] text-[#0a0a0a]">
            Coach full-time.
            <br />
            <span className="bg-[#0a0a0a] text-white px-3 inline-block mt-2">Get paid like it.</span>
          </h1>
          <p className="text-base sm:text-lg text-[#525252] mt-6 leading-relaxed font-medium">
            KhelOS gives verified Indian coaches a roster, a booking engine,
            AI video review, and a transparent 88% payout share — all in one
            place, all in INR, all yours to keep.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
            <button
              onClick={onGetStarted}
              className="w-full sm:w-auto h-12 px-6 inline-flex items-center justify-center gap-2 text-sm font-black uppercase tracking-wider text-white bg-[#0a0a0a] hover:bg-[#2a2a2a] rounded-xl border border-[#0a0a0a] transition"
            >
              Apply to coach <ArrowRight size={15} />
            </button>
            <button
              onClick={onSignIn}
              className="w-full sm:w-auto h-12 px-6 inline-flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider text-[#0a0a0a] bg-white hover:bg-[#f1efe9] rounded-xl border border-[#e2e0db] transition"
            >
              Sign in
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-14">
          {OUTCOMES.map((s) => (
            <div key={s.label} className="glass rounded-2xl p-5 text-center">
              <div className="text-2xl sm:text-3xl font-black tracking-tight text-[#0a0a0a]">{s.value}</div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#6b6a66] mt-1.5">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 sm:px-6 py-12 max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <div className="text-[10px] font-mono uppercase tracking-wider text-[#6b6a66] mb-2">Your coach command center</div>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#0a0a0a]">Six tools, one roster.</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TOOLS.map((t, i) => {
            const Icon = t.icon;
            return (
              <motion.div
                key={t.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.3 }}
                className="glass rounded-2xl p-6 hover:bg-white/90 transition"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0a0a0a] text-white flex items-center justify-center mb-4">
                  <Icon size={17} />
                </div>
                <h3 className="text-sm font-black text-[#0a0a0a] tracking-tight">{t.title}</h3>
                <p className="text-[12.5px] text-[#525252] mt-2 leading-relaxed font-medium">{t.body}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="px-4 sm:px-6 py-12 max-w-6xl mx-auto">
        <div className="glass rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="space-y-3 order-2 lg:order-1">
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
          <div className="order-1 lg:order-2">
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#6b6a66] mb-2">Coach onboarding</div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#0a0a0a]">
              From certificate to first paid session in 7 days.
            </h2>
            <p className="text-sm text-[#525252] mt-3 leading-relaxed font-medium">
              We don't accept every coach. KhelOS verifies your federation
              credentials, runs a 20-min sample review, and only then publishes
              your profile to athletes. Trust is the moat.
            </p>
            <ul className="mt-5 space-y-2.5">
              {[
                'NIS / AFI / BPE / international credentials accepted',
                'Direct UPI / bank transfer payouts every Monday',
                'Cancellation, refund, and GST handled automatically',
                'Private roster: invite only your existing athletes'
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
                Apply now <ArrowRight size={13} />
              </button>
              <button
                onClick={onBack}
                className="h-11 px-5 inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0a0a0a] bg-white hover:bg-[#f1efe9] rounded-xl border border-[#e2e0db] transition"
              >
                Back to home
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 py-12 max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <div className="text-[10px] font-mono uppercase tracking-wider text-[#6b6a66] mb-2">Built for the Indian coaching ecosystem</div>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#0a0a0a]">Designed around how Indian coaches actually work.</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { icon: Target, title: 'Sport-specific templates', body: 'Pre-built programs for 100m sprint, javelin, wrestling, kabaddi, long-jump, football, and cricket — editable to your philosophy.' },
            { icon: MessageSquare, title: 'WhatsApp + KhelOS sync', body: 'Auto-log athlete check-ins, weekly progress notes, and recovery updates from WhatsApp into your roster timeline.' },
            { icon: ShieldCheck, title: 'Federation-grade audit', body: 'Every review, every payment, every change is signed and auditable — useful when you report to AFI / SAI committees.' }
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
          <div className="text-[10px] font-mono uppercase tracking-wider text-white/55 mb-3">Limited coach slots</div>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
            We verify one coach per district per month.
          </h2>
          <p className="text-sm text-white/60 mt-3 max-w-xl mx-auto leading-relaxed font-medium">
            Apply with your credentials. We&apos;ll get back in 48 hours with
            a sample review and onboarding link. Coaches keep 88% of every
            paid session, every week, for life.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-7">
            <button
              onClick={onGetStarted}
              className="h-12 px-6 inline-flex items-center justify-center gap-2 text-sm font-black uppercase tracking-wider text-[#0a0a0a] bg-white hover:bg-white/90 rounded-xl border border-white transition"
            >
              Apply to coach <ArrowRight size={15} />
            </button>
            <button
              onClick={onSignIn}
              className="h-12 px-6 inline-flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider text-white bg-transparent hover:bg-white/5 rounded-xl border border-white/20 transition"
            >
              I&apos;m already a coach
            </button>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-x-5 gap-y-2 mt-7 text-[10.5px] text-white/50 font-mono uppercase tracking-wider">
            <span className="flex items-center gap-1.5"><Sparkles size={12} /> 88% payout share</span>
            <span className="flex items-center gap-1.5"><ShieldCheck size={12} /> Federation-grade audit</span>
            <span className="flex items-center gap-1.5"><Wallet size={12} /> Weekly INR payouts</span>
          </div>
        </div>
      </section>

      <footer className="px-4 sm:px-6 py-8 max-w-6xl mx-auto text-center text-[10px] font-mono uppercase tracking-wider text-[#6b6a66] border-t border-[#e2e0db]">
        © 2026 KhelOS · National Sports Identity Layer
      </footer>
    </div>
  );
}
