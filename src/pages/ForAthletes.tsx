import { motion } from 'motion/react';
import {
  Trophy,
  Target,
  Activity,
  Medal,
  LineChart,
  Video,
  Users,
  MapPin,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Smartphone,
  GraduationCap
} from 'lucide-react';

interface ForAthletesProps {
  onGetStarted: () => void;
  onSignIn: () => void;
  onBack: () => void;
}

const BENEFITS = [
  {
    icon: ShieldCheck,
    title: 'Verified Sports Passport',
    body: 'A portable KOS-2026-XXXX identity that follows you across trials, federations, and sponsorships — Aadhaar-backed, end-to-end encrypted.'
  },
  {
    icon: Activity,
    title: 'Live wearable proof',
    body: 'Sync Samsung, Garmin, Apple Watch, and Fitbit. Your heart rate, VO2 max, sleep and training load stream into your passport in real time.'
  },
  {
    icon: Video,
    title: 'AI biomechanics review',
    body: 'Upload a 30-second sprint clip and get stride length, ground contact time, top speed and joint angle insights within 90 seconds.'
  },
  {
    icon: Trophy,
    title: 'Direct trial access',
    body: 'Apply to AFI, SAI, NIS, and Reliance Foundation selection trials with one tap. Your verified stats auto-fill the entry form.'
  },
  {
    icon: GraduationCap,
    title: 'Coach network on tap',
    body: 'Book video sessions with verified NIS-level coaches. Slots are priced in INR with transparent cancellation policy.'
  },
  {
    icon: Medal,
    title: 'Earn scholarships',
    body: 'Get matched to fully-funded programs (Tata, Adani, OGQ, TOPS) based on your verified Khel Index, age group, and state.'
  }
];

const JOURNEY = [
  { step: '01', title: 'Sign up & verify', body: '30 seconds, email + Aadhaar optional. Build a passport in under 3 minutes.' },
  { step: '02', title: 'Sync & train', body: 'Connect your watch. KhelOS translates raw sensor data into a coach-ready training log.' },
  { step: '03', title: 'Get scouted', body: 'Verified stats, video, and history unlock trials, scholarships, and sponsorship shortlists.' }
];

const STATS = [
  { value: '18,420+', label: 'Active athletes' },
  { value: '₹42 Cr', label: 'Scholarships unlocked' },
  { value: '612', label: 'Verified coaches' },
  { value: '92%', label: 'Trial shortlist rate' }
];

const STACK = [
  { icon: Smartphone, label: 'Wearables' },
  { icon: Video, label: 'AI video' },
  { icon: LineChart, label: 'Khel Index' },
  { icon: Users, label: 'Circles' },
  { icon: MapPin, label: 'India Talent Map' },
  { icon: Trophy, label: 'Trials' }
];

export default function ForAthletes({ onGetStarted, onSignIn, onBack }: ForAthletesProps) {
  return (
    <div className="min-h-screen bg-white text-[#0a0a0a] font-sans antialiased">
      <header className="sticky top-3 z-20 mx-3 sm:mx-6 mt-3 glass rounded-2xl">
        <div className="px-4 sm:px-6 h-14 flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 group"
            aria-label="Back to home"
          >
            <div className="w-8 h-8 rounded-xl bg-[#0a0a0a] text-white flex items-center justify-center font-black text-sm">K</div>
            <div className="leading-none text-left">
              <div className="text-sm font-black tracking-tight">KhelOS</div>
              <div className="text-[9px] text-[#6b6a66] font-mono uppercase tracking-wider mt-0.5">For Athletes</div>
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
              Start free <ArrowRight size={12} className="ml-1.5" />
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
            <Sparkles size={12} /> For Athletes · U-12 to Elite
          </div>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.05] text-[#0a0a0a]">
            Your career deserves
            <br />
            <span className="bg-[#0a0a0a] text-white px-3 inline-block mt-2">verified proof.</span>
          </h1>
          <p className="text-base sm:text-lg text-[#525252] mt-6 leading-relaxed font-medium">
            KhelOS is the verified digital sports identity for Indian athletes.
            Build a portable passport, stream live training proof, and unlock
            trials, scholarships, and scouts in one platform.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
            <button
              onClick={onGetStarted}
              className="w-full sm:w-auto h-12 px-6 inline-flex items-center justify-center gap-2 text-sm font-black uppercase tracking-wider text-white bg-[#0a0a0a] hover:bg-[#2a2a2a] rounded-xl border border-[#0a0a0a] transition"
            >
              Build your passport <ArrowRight size={15} />
            </button>
            <button
              onClick={onSignIn}
              className="w-full sm:w-auto h-12 px-6 inline-flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider text-[#0a0a0a] bg-white hover:bg-[#f1efe9] rounded-xl border border-[#e2e0db] transition"
            >
              I already have a passport
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-14">
          {STATS.map((s) => (
            <div key={s.label} className="glass rounded-2xl p-5 text-center">
              <div className="text-2xl sm:text-3xl font-black tracking-tight text-[#0a0a0a]">{s.value}</div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#6b6a66] mt-1.5">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 sm:px-6 py-12 max-w-6xl mx-auto">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#6b6a66] mb-2">Why athletes pick KhelOS</div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#0a0a0a]">Six things you get on day one.</h2>
          </div>
          <button
            onClick={onGetStarted}
            className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-[#0a0a0a] hover:underline"
          >
            Get started <ArrowRight size={12} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BENEFITS.map((b, i) => {
            const Icon = b.icon;
            return (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.3 }}
                className="glass rounded-2xl p-6 hover:bg-white/90 transition"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0a0a0a] text-white flex items-center justify-center mb-4">
                  <Icon size={17} />
                </div>
                <h3 className="text-sm font-black text-[#0a0a0a] tracking-tight">{b.title}</h3>
                <p className="text-[12.5px] text-[#525252] mt-2 leading-relaxed font-medium">{b.body}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="px-4 sm:px-6 py-12 max-w-6xl mx-auto">
        <div className="glass rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#6b6a66] mb-2">The 3-step journey</div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#0a0a0a]">
              From school trials to international meets.
            </h2>
            <p className="text-sm text-[#525252] mt-3 leading-relaxed font-medium">
              Most athletes finish onboarding in under 3 minutes. Your passport,
              your wearable sync, and your first trial application are live by
              the time you finish your morning warm-up.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mt-6">
              <button
                onClick={onGetStarted}
                className="h-11 px-5 inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-[#0a0a0a] hover:bg-[#2a2a2a] rounded-xl border border-[#0a0a0a] transition"
              >
                Start free <ArrowRight size={13} />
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
            {JOURNEY.map((j) => (
              <div key={j.step} className="bg-white rounded-2xl p-5 border border-[#e2e0db] flex items-start gap-4">
                <div className="text-2xl font-black text-[#0a0a0a] font-mono shrink-0">{j.step}</div>
                <div>
                  <h3 className="text-sm font-black text-[#0a0a0a] tracking-tight">{j.title}</h3>
                  <p className="text-[12.5px] text-[#525252] mt-1.5 leading-relaxed font-medium">{j.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 py-12 max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <div className="text-[10px] font-mono uppercase tracking-wider text-[#6b6a66] mb-2">Your stack, free</div>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#0a0a0a]">Six tools, one passport.</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {STACK.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="glass rounded-2xl p-4 text-center hover:bg-white/90 transition">
                <div className="w-10 h-10 mx-auto rounded-xl bg-[#0a0a0a] text-white flex items-center justify-center mb-2.5">
                  <Icon size={16} />
                </div>
                <div className="text-[11px] font-black text-[#0a0a0a] tracking-tight">{s.label}</div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="px-4 sm:px-6 py-14 max-w-4xl mx-auto text-center">
        <div className="bg-[#0a0a0a] rounded-3xl p-8 sm:p-12 text-white">
          <div className="text-[10px] font-mono uppercase tracking-wider text-white/55 mb-3">Ready when you are</div>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
            Build your verified passport today.
          </h2>
          <p className="text-sm text-white/60 mt-3 max-w-xl mx-auto leading-relaxed font-medium">
            Free forever for athletes. No credit card. No data sold. Your
            passport is yours, encrypted end-to-end, and portable.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-7">
            <button
              onClick={onGetStarted}
              className="h-12 px-6 inline-flex items-center justify-center gap-2 text-sm font-black uppercase tracking-wider text-[#0a0a0a] bg-white hover:bg-white/90 rounded-xl border border-white transition"
            >
              Start free <ArrowRight size={15} />
            </button>
            <button
              onClick={onSignIn}
              className="h-12 px-6 inline-flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider text-white bg-transparent hover:bg-white/5 rounded-xl border border-white/20 transition"
            >
              Sign in
            </button>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-x-5 gap-y-2 mt-7 text-[10.5px] text-white/50 font-mono uppercase tracking-wider">
            <span className="flex items-center gap-1.5"><CheckCircle2 size={12} /> Aadhaar-verified</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 size={12} /> 4-wearable sync</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 size={12} /> 612+ coaches</span>
          </div>
        </div>
      </section>

      <footer className="px-4 sm:px-6 py-8 max-w-6xl mx-auto text-center text-[10px] font-mono uppercase tracking-wider text-[#6b6a66] border-t border-[#e2e0db]">
        © 2026 KhelOS · National Sports Identity Layer
      </footer>
    </div>
  );
}
