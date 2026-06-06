import { motion } from 'motion/react';
import {
  ArrowRight,
  ShieldCheck,
  Trophy,
  Activity,
  Users,
  Globe,
  Sparkles,
  BarChart3,
  GraduationCap,
  Building2,
  Star,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
  onLogin: () => void;
  onExploreDemo: () => void;
  onNavigateAthletes: () => void;
  onNavigateCoaches: () => void;
  onNavigateFederations: () => void;
  onNavigatePricing: () => void;
  onNavigatePlatform: () => void;
}

const NAV_LINKS: { label: string; onClick: () => void }[] = [
  { label: 'Platform', onClick: () => undefined },
  { label: 'For Athletes', onClick: () => undefined },
  { label: 'For Coaches', onClick: () => undefined },
  { label: 'For Federations', onClick: () => undefined },
  { label: 'Pricing', onClick: () => undefined }
];

const STATS = [
  { value: '18,420+', label: 'Verified athletes' },
  { value: '612', label: 'Certified coaches' },
  { value: '218', label: 'Live competitions' },
  { value: '47', label: 'Sponsorship deals' }
];

const FEATURES = [
  {
    icon: ShieldCheck,
    title: 'Verified Sports Passport',
    body: 'Cryptographically signed identity that every federation, sponsor, and academy trusts. One link, lifetime record.'
  },
  {
    icon: Activity,
    title: 'Live Wearable Sync',
    body: 'Samsung, Garmin, Apple Watch, Fitbit — all your vitals stream into one explainable Khel Score.'
  },
  {
    icon: BarChart3,
    title: 'AI Video Biomechanics',
    body: 'Top speed km/h, ground contact ms, stride length m, reaction time — analysed frame by frame.'
  },
  {
    icon: Globe,
    title: 'India Talent Heatmap',
    body: 'Haryana to Manipur — find your state pipeline, see top sport, and benchmark against regional elites.'
  },
  {
    icon: Trophy,
    title: 'Direct Tournament Entry',
    body: 'Apply to AFI, SAI, Reliance and Khelo India trials with your verified passport auto-attached.'
  },
  {
    icon: Sparkles,
    title: 'Scholarship & Sponsor Match',
    body: 'Reliance Foundation, TOPS, Dr. T. Ao — funding matched to your verified Khel Index in seconds.'
  }
];

const STAKEHOLDERS = [
  {
    icon: Trophy,
    role: 'For Athletes',
    title: 'Build a record that scouts actually trust',
    points: [
      'Single passport recognised by every federation',
      'Live wearable proof, not paper certificates',
      'Direct apply to trials, scholarships, sponsors',
      'AI biomechanics that improve your form weekly'
    ]
  },
  {
    icon: GraduationCap,
    role: 'For Coaches',
    title: 'Scale impact beyond the training track',
    points: [
      'Manage 50+ athletes from one KhelOS console',
      'Live video review with frame-level annotations',
      'Auto-attach verified results to every athlete',
      'Booking slots, fees, reviews — all in one place'
    ]
  },
  {
    icon: Building2,
    role: 'For Federations',
    title: 'Run selection trials with zero paperwork',
    points: [
      'Cryptographic trial results — zero forgery',
      'Real-time state-by-state participation data',
      'Auto-publish calendars, rules, prize breakups',
      'Plug into TOPS, Khelo India, AFI pipelines'
    ]
  }
];

const TESTIMONIALS = [
  {
    name: 'Vishal Saraswat',
    role: 'U-17 100m · Meerut',
    quote:
      "My passport got me a direct call-up to the AFI National Junior Trials. No agent, no fax, no phone calls.",
    initials: 'VS'
  },
  {
    name: 'Coach Rahul Verma',
    role: 'AFI certified · 12 yrs',
    quote:
      "I manage 38 sprinters from one KhelOS dashboard. Their trial times and video reviews stay in one place forever.",
    initials: 'RV'
  },
  {
    name: 'SAI Selection Committee',
    role: 'Sports Authority of India',
    quote:
      "We onboarded 612 districts in 90 days. Forgery dropped to near-zero. Selection is finally data-driven.",
    initials: 'SAI'
  }
];

interface FooterLink {
  label: string;
  onClick?: () => void;
  href?: string;
}

const FOOTER_COLUMNS: { title: string; linkKeys: string[] }[] = [
  {
    title: 'Platform',
    linkKeys: ['Sports Passport', 'Wearable Hub', 'Talent Map', 'AI Coach', 'Coach Network']
  },
  {
    title: 'For You',
    linkKeys: ['Athletes', 'Coaches', 'Federations', 'Pricing', 'Sponsors']
  },
  {
    title: 'Resources',
    linkKeys: ['Documentation', 'Federation API', 'Status', 'Press kit', 'Help center']
  }
];

export default function LandingPage({
  onGetStarted,
  onLogin,
  onExploreDemo,
  onNavigateAthletes,
  onNavigateCoaches,
  onNavigateFederations,
  onNavigatePricing,
  onNavigatePlatform
}: LandingPageProps) {
  const navHandlers: Record<string, () => void> = {
    Platform: onNavigatePlatform,
    'For Athletes': onNavigateAthletes,
    'For Coaches': onNavigateCoaches,
    'For Federations': onNavigateFederations,
    Pricing: onNavigatePricing
  };

  const footerHandlers: Record<string, () => void> = {
    Athletes: onNavigateAthletes,
    Coaches: onNavigateCoaches,
    Federations: onNavigateFederations,
    Pricing: onNavigatePricing,
    'Sports Passport': onGetStarted,
    'Wearable Hub': onGetStarted,
    'Talent Map': onGetStarted,
    'AI Coach': onGetStarted,
    'Coach Network': onNavigateCoaches
  };

  const footerCols: { title: string; links: FooterLink[] }[] = FOOTER_COLUMNS.map((c) => ({
    title: c.title,
    links: c.linkKeys.map((label) =>
      footerHandlers[label]
        ? { label, onClick: footerHandlers[label] }
        : { label }
    )
  }));
  return (
    <div className="min-h-screen bg-white text-[#0a0a0a] font-sans antialiased overflow-x-hidden">
      <header className="sticky top-3 z-30 mx-3 sm:mx-6 mt-3 glass rounded-2xl">
        <div className="px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white text-[#0a0a0a] flex items-center justify-center font-black text-lg">
              K
            </div>
            <div className="leading-none">
              <div className="text-lg font-black tracking-tight">KhelOS</div>
              <div className="text-[9px] text-[#6b6a66] font-mono uppercase tracking-wider mt-0.5">
                OS For Every Athlete
              </div>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((l) => (
              <button
                key={l.label}
                type="button"
                onClick={navHandlers[l.label]}
                className="text-[12px] font-semibold text-[#0a0a0a]/65 hover:text-[#0a0a0a] transition bg-transparent border-none p-0"
              >
                {l.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onLogin}
              className="hidden sm:inline-flex px-3.5 py-2 text-xs font-bold text-[#0a0a0a] hover:text-[#0a0a0a] hover:bg-[#f1efe9] rounded-xl transition border border-[#e2e0db]"
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={onGetStarted}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-white text-[#0a0a0a] hover:bg-white/90 rounded-xl transition"
            >
              Get started <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </header>

      <section className="relative pt-12 sm:pt-20 pb-20 sm:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-7">
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 px-3 py-1 glass rounded-full text-[#0a0a0a]"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white" />
                <span className="text-[10px] font-mono font-black uppercase tracking-wider">
                  National Sports OS · Live across 28 states
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05]"
              >
                India's first{' '}
                <span className="text-[#0a0a0a]">
                  verified digital identity
                </span>{' '}
                for every athlete.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="text-sm sm:text-base text-[#0a0a0a]/65 leading-relaxed max-w-2xl font-medium"
              >
                KhelOS is the operating system layer between grassroots athletes, certified coaches,
                federations, and sponsors. One sports passport. Live wearables. AI biomechanics. Direct
                trial entry. No more paper certificates, no more forged timings.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.15 }}
                className="flex flex-wrap items-center gap-3 pt-2"
              >
                <button
                  type="button"
                  onClick={onGetStarted}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-black bg-white text-[#0a0a0a] hover:bg-white/90 rounded-xl transition border border-white"
                >
                  Create free account
                  <ArrowRight size={14} />
                </button>
                <button
                  type="button"
                  onClick={onExploreDemo}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-[#0a0a0a] hover:text-[#0a0a0a] glass rounded-xl transition"
                >
                  <Activity size={14} />
                  Explore live demo
                </button>
                <button
                  type="button"
                  onClick={onLogin}
                  className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-bold text-[#0a0a0a]/60 hover:text-[#0a0a0a] transition border-none bg-transparent"
                >
                  Sign in
                  <ChevronRight size={13} />
                </button>
              </motion.div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-4 text-[11px] text-[#0a0a0a]5">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 size={13} className="text-[#0a0a0a]" />
                  Aadhaar-verified
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 size={13} className="text-[#0a0a0a]" />
                  AFI / NIS certified coaches
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 size={13} className="text-[#0a0a0a]" />
                  End-to-end encrypted
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="relative">
                <div className="glass rounded-3xl p-5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
                  <div className="flex items-center justify-between border-b border-[#e2e0db] pb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-white/30" />
                      <div className="w-2 h-2 rounded-full bg-white/30" />
                      <div className="w-2 h-2 rounded-full bg-white/30" />
                    </div>
                    <span className="text-[9px] font-mono text-[#0a0a0a]/40 uppercase tracking-wider">
                      khelos://live/passport
                    </span>
                  </div>

                  <div className="mt-4 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 rounded-2xl bg-[#f1efe9] border border-[#e2e0db] flex items-center justify-center font-black text-[#0a0a0a] text-lg">
                        VS
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h3 className="text-sm font-black truncate">Vishal Saraswat</h3>
                          <ShieldCheck size={13} className="text-[#0a0a0a]/70 shrink-0" />
                        </div>
                        <p className="text-[10px] text-[#0a0a0a]5 font-bold uppercase tracking-wider mt-0.5">
                          100m Sprint · U-17
                        </p>
                        <p className="text-[9px] text-[#0a0a0a]/35 mt-0.5 font-mono">KOS-2026-0892 · UP</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div className="bg-[#f1efe9] border border-[#e2e0db] rounded-xl p-2.5 text-center">
                        <div className="text-[8px] font-mono text-[#0a0a0a]/40 uppercase tracking-wider">Khel</div>
                        <div className="text-base font-black font-mono text-[#0a0a0a] mt-0.5">856</div>
                      </div>
                      <div className="bg-[#f1efe9] border border-[#e2e0db] rounded-xl p-2.5 text-center">
                        <div className="text-[8px] font-mono text-[#0a0a0a]/40 uppercase tracking-wider">Rank</div>
                        <div className="text-base font-black font-mono text-[#0a0a0a] mt-0.5">#12</div>
                      </div>
                      <div className="bg-[#f1efe9] border border-[#e2e0db] rounded-xl p-2.5 text-center">
                        <div className="text-[8px] font-mono text-[#0a0a0a]/40 uppercase tracking-wider">PB</div>
                        <div className="text-base font-black font-mono text-[#0a0a0a] mt-0.5">10.45</div>
                      </div>
                    </div>

                    <div className="bg-white/[0.04] border border-[#e2e0db] rounded-xl p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-mono text-[#0a0a0a]5 uppercase tracking-wider font-black">
                          Live wearable stream
                        </span>
                        <span className="text-[8px] text-[#0a0a0a]/70 font-mono uppercase tracking-wider">● Active</span>
                      </div>
                      <div className="flex items-end gap-1 h-10">
                        {[40, 55, 30, 70, 50, 85, 60, 90, 75, 95, 80, 100].map((h, i) => (
                          <div
                            key={i}
                            className="flex-1 bg-white/40 rounded-sm"
                            style={{ height: `${h}%` }}
                          />
                        ))}
                      </div>
                      <div className="flex items-center justify-between text-[9px] font-mono text-[#0a0a0a]0">
                        <span>HR 148 bpm</span>
                        <span>HRV 88ms</span>
                        <span>SpO₂ 98%</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between bg-white/[0.04] border border-[#e2e0db] rounded-xl px-3 py-2">
                      <div className="flex items-center gap-2">
                        <Trophy size={12} className="text-[#0a0a0a]" />
                        <span className="text-[10px] font-bold text-[#0a0a0a]/85">AFI Junior Trials · 18 Jun</span>
                      </div>
                      <span className="text-[9px] font-mono text-[#0a0a0a]/70 font-black">APPLIED</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#e2e0db] bg-[#fbfaf7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="text-center sm:text-left"
              >
                <div className="text-2xl sm:text-3xl font-black text-[#0a0a0a] font-mono">{s.value}</div>
                <div className="text-[10px] text-[#0a0a0a]/45 font-bold uppercase tracking-wider mt-1 font-mono">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="platform" className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <span className="text-[10px] font-mono font-black uppercase tracking-wider text-[#0a0a0a]/45">
              THE PLATFORM
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mt-3 text-[#0a0a0a]">
              Everything an Indian athlete needs. Nothing they don't.
            </h2>
            <p className="text-sm text-[#0a0a0a]5 mt-4 leading-relaxed">
              Six pillars, one passport. Built on the AFI / SAI / Khelo India standards so every record,
              every trial time, every wearable sync is recognised everywhere.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map((f, idx) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="group glass rounded-2xl p-5 transition-all duration-200 hover:bg-white/[0.04]"
              >
                <div className="w-10 h-10 rounded-xl bg-[#f1efe9] border border-[#e2e0db] flex items-center justify-center">
                  <f.icon className="h-5 w-5 text-[#0a0a0a]" />
                </div>
                <h3 className="text-base font-black text-[#0a0a0a] mt-4 tracking-tight">{f.title}</h3>
                <p className="text-xs text-[#0a0a0a]5 leading-relaxed mt-2 font-medium">{f.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-20 sm:py-28 bg-[#fbfaf7] border-y border-[#e2e0db]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[10px] font-mono font-black uppercase tracking-wider text-[#0a0a0a]/45">
              HOW IT WORKS
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mt-3 text-[#0a0a0a]">
              Three steps to your verified passport
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                step: '01',
                icon: Users,
                title: 'Create your free account',
                body: 'Sign up with email, pick your role — athlete, coach, scout, or federation. 60 seconds, no credit card.'
              },
              {
                step: '02',
                icon: Sparkles,
                title: 'Build your sports passport',
                body: 'Add sport, age category, training history, PBs, goals, and link your smartwatch. KhelOS generates your verified profile.'
              },
              {
                step: '03',
                icon: Trophy,
                title: 'Apply, train, get scouted',
                body: 'Direct entry to AFI, SAI, Reliance, Khelo India trials. Matched sponsorships. Live biomechanics feedback from AI coach.'
              }
            ].map((s, i) => (
              <div key={s.step} className="relative glass rounded-2xl p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-[#f1efe9] border border-[#e2e0db] flex items-center justify-center">
                    <s.icon className="h-5 w-5 text-[#0a0a0a]" />
                  </div>
                  <span className="text-3xl font-black font-mono text-[#0a0a0a]/20 tracking-tighter">{s.step}</span>
                </div>
                <h3 className="text-base font-black text-[#0a0a0a] tracking-tight">{s.title}</h3>
                <p className="text-xs text-[#0a0a0a]5 leading-relaxed font-medium">{s.body}</p>
                {i < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-px bg-[#ecebe7]" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="stakeholders" className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <span className="text-[10px] font-mono font-black uppercase tracking-wider text-[#0a0a0a]/45">
              BUILT FOR EVERYONE IN SPORTS
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mt-3 text-[#0a0a0a]">
              One platform. Four stakeholders. Zero paperwork.
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {STAKEHOLDERS.map((sh) => (
              <div key={sh.role} className="glass rounded-2xl p-6 space-y-4 flex flex-col">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#f1efe9] border border-[#e2e0db] flex items-center justify-center">
                    <sh.icon className="h-5 w-5 text-[#0a0a0a]" />
                  </div>
                  <span className="text-[10px] font-mono font-black uppercase tracking-wider text-[#0a0a0a]5">
                    {sh.role}
                  </span>
                </div>
                <h3 className="text-lg font-black tracking-tight leading-snug text-[#0a0a0a]">{sh.title}</h3>
                <ul className="space-y-2.5 flex-1">
                  {sh.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-[12px] text-[#0a0a0a]/70 font-medium">
                      <CheckCircle2 size={13} className="text-[#0a0a0a] mt-0.5 shrink-0" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-20 sm:py-28 bg-[#fbfaf7] border-y border-[#e2e0db]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[10px] font-mono font-black uppercase tracking-wider text-[#0a0a0a]/45">
              TRUSTED NATIONALLY
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mt-3 text-[#0a0a0a]">
              From Uttar Pradesh to New Delhi, athletes ship with KhelOS
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="glass rounded-2xl p-5 space-y-4">
                <div className="flex items-center gap-0.5 text-[#0a0a0a]/70">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={13} className="fill-white" />
                  ))}
                </div>
                <p className="text-sm text-[#0a0a0a]/85 leading-relaxed font-medium">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3 pt-3 border-t border-[#e2e0db]">
                  <div className="w-9 h-9 rounded-full bg-[#f1efe9] border border-[#e2e0db] flex items-center justify-center font-black text-[#0a0a0a] text-xs shrink-0">
                    {t.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-black text-[#0a0a0a] truncate">{t.name}</div>
                    <div className="text-[10px] text-[#0a0a0a]/45 mt-0.5 font-mono">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="cta" className="py-20 sm:py-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-white text-[#0a0a0a] rounded-3xl p-8 sm:p-12 border border-[#d8d6cf]">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="text-[10px] font-mono font-black uppercase tracking-wider text-[#0a0a0a]5">
                  READY WHEN YOU ARE
                </span>
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight mt-2 leading-tight">
                  Your verified passport is 60 seconds away.
                </h2>
                <p className="text-sm text-[#0a0a0a]/65 mt-3 leading-relaxed max-w-md">
                  Join 18,420+ athletes, 612 coaches, 84 academies already building their career on KhelOS.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 lg:justify-end">
                <button
                  type="button"
                  onClick={onGetStarted}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-black bg-white text-[#0a0a0a] hover:bg-[#1a1a1a] rounded-xl transition border border-[#0a0a0a]"
                >
                  Create free account
                  <ArrowRight size={14} />
                </button>
                <button
                  type="button"
                  onClick={onExploreDemo}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold bg-transparent text-[#0a0a0a] hover:bg-white/5 border border-[#0a0a0a]/20 rounded-xl transition"
                >
                  <Activity size={14} />
                  See live demo
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#e2e0db] bg-[#fbfaf7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            <div className="col-span-2 sm:col-span-1 space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-white text-[#0a0a0a] flex items-center justify-center font-black text-sm">
                  K
                </div>
                <span className="text-base font-black tracking-tight text-[#0a0a0a]">KhelOS</span>
              </div>
              <p className="text-[11px] text-[#0a0a0a]/45 leading-relaxed max-w-xs">
                The verified operating system for every Indian athlete. Built with AFI, SAI, NIS coaches.
              </p>
            </div>
            {footerCols.map((col) => (
              <div key={col.title}>
                <div className="text-[10px] font-mono font-black uppercase tracking-wider text-[#0a0a0a]5">
                  {col.title}
                </div>
                <ul className="mt-3 space-y-2">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      {l.onClick ? (
                        <button
                          type="button"
                          onClick={l.onClick}
                          className="text-[12px] text-[#0a0a0a]/45 hover:text-[#0a0a0a] transition font-medium bg-transparent border-none p-0 text-left"
                        >
                          {l.label}
                        </button>
                      ) : (
                        <a
                          href={l.href ?? '#'}
                          onClick={(e) => e.preventDefault()}
                          className="text-[12px] text-[#0a0a0a]/45 hover:text-[#0a0a0a] transition font-medium"
                        >
                          {l.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-10 pt-6 border-t border-[#e2e0db] flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-[10px] font-mono text-[#0a0a0a]/40">
              © 2026 KhelOS · National Sports Identity Layer
            </p>
            <div className="flex items-center gap-3 text-[10px] font-mono text-[#0a0a0a]/40">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-white" />
                All systems operational
              </span>
              <span>·</span>
              <span>Made in India</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
