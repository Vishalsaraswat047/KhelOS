import { useState } from 'react';
import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mail,
  Lock,
  User,
  Trophy,
  GraduationCap,
  Search,
  Building2,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Activity,
  CheckCircle2
} from 'lucide-react';
import { UserRole, AuthCredentials } from '../types';

interface AuthPageProps {
  onAuth: (creds: AuthCredentials, mode: 'login' | 'signup') => { ok: boolean; message?: string };
  onBackToLanding: () => void;
  onExploreDemo: () => void;
}

const ROLES: { id: UserRole; label: string; icon: typeof Trophy; desc: string }[] = [
  {
    id: 'Athlete',
    label: 'Athlete',
    icon: Trophy,
    desc: 'Build your verified sports passport, apply to trials, get scouted.'
  },
  {
    id: 'Coach',
    label: 'Coach',
    icon: GraduationCap,
    desc: 'Manage athletes, run video reviews, host booking slots.'
  },
  {
    id: 'Scout',
    label: 'Scout / Sponsor',
    icon: Search,
    desc: 'Discover verified talent, fund scholarships, track ROI.'
  },
  {
    id: 'Federation',
    label: 'Federation',
    icon: Building2,
    desc: 'Run selection trials, publish calendars, monitor state growth.'
  }
];

const TRUST_PILLS = [
  { icon: ShieldCheck, label: 'Aadhaar-verified identity' },
  { icon: Sparkles, label: 'AFI / SAI / NIS aligned' },
  { icon: Activity, label: 'Live wearable proof' }
];

export default function AuthPage({ onAuth, onBackToLanding, onExploreDemo }: AuthPageProps) {
  const [mode, setMode] = useState<'login' | 'signup'>('signup');
  const [role, setRole] = useState<UserRole>('Athlete');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (mode === 'signup' && fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const res = onAuth(
        {
          email,
          password,
          role,
          fullName: fullName.trim() || 'New Athlete',
          sport: role === 'Athlete' ? '100m Sprint' : undefined
        },
        mode
      );
      if (!res.ok) {
        setError(res.message ?? 'Authentication failed. Try again.');
        setLoading(false);
      }
    }, 600);
  };

  return (
    <div className="min-h-screen bg-white text-[#0a0a0a] font-sans antialiased flex flex-col lg:flex-row">
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-[#0a0a0a] text-white">
        <div className="relative z-10 p-12 flex flex-col w-full">
          <button
            type="button"
            onClick={onBackToLanding}
            className="inline-flex items-center gap-2 text-xs font-bold text-white/60 hover:text-white transition w-fit border-none bg-transparent"
          >
            <ArrowRight size={13} className="rotate-180" /> Back to home
          </button>

          <div className="flex-1 flex flex-col justify-center max-w-md space-y-8">
            <div>
              <div className="flex items-center gap-2.5 mb-8">
                <div className="w-10 h-10 rounded-xl bg-white text-[#0a0a0a] flex items-center justify-center font-black text-lg">
                  K
                </div>
                <div>
                  <div className="text-lg font-black tracking-tight">KhelOS</div>
                  <div className="text-[10px] text-white/50 font-mono uppercase tracking-wider">
                    OS For Every Athlete
                  </div>
                </div>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
                {mode === 'signup' ? 'Create your verified passport.' : 'Welcome back to your passport.'}
              </h1>
              <p className="text-sm text-white/60 mt-3 leading-relaxed">
                {mode === 'signup'
                  ? 'One account unlocks trials, scholarships, sponsorships, and AI coaching for every Indian sport.'
                  : 'Pick up where you left off. Your wearables, trials, and Khel Index are waiting.'}
              </p>
            </div>

            <div className="space-y-3">
              {[
                'Direct entry to AFI, SAI, Reliance Foundation trials',
                'Live Samsung / Garmin / Apple Watch / Fitbit sync',
                'AI biomechanics: top speed, ground contact, stride length',
                'Scholarships matched to your verified Khel Index',
                'End-to-end encrypted Sports Passport (KOS-2026-XXXX)'
              ].map((b) => (
                <div key={b} className="flex items-start gap-2.5 text-[12px] text-white/75 font-medium">
                  <CheckCircle2 size={14} className="text-white/80 mt-0.5 shrink-0" />
                  <span>{b}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-4 border-t border-white/10">
              {TRUST_PILLS.map((p) => (
                <div
                  key={p.label}
                  className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-white/55 font-bold"
                >
                  <p.icon size={12} className="text-white/80" />
                  {p.label}
                </div>
              ))}
            </div>
          </div>

          <p className="text-[10px] text-white/35 font-mono">© 2026 KhelOS · National Sports Identity Layer</p>
        </div>
      </div>

      <div className="flex-1 lg:w-1/2 flex flex-col">
        <div className="lg:hidden p-4 flex items-center justify-between border-b border-[#e2e0db] bg-white">
          <button
            type="button"
            onClick={onBackToLanding}
            className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#525252] hover:text-[#0a0a0a] transition border-none bg-transparent"
          >
            <ArrowRight size={12} className="rotate-180" /> Home
          </button>
          <div className="flex items-center gap-1.5">
            <div className="w-7 h-7 rounded-lg bg-[#0a0a0a] text-white flex items-center justify-center font-black text-xs">
              K
            </div>
            <span className="text-sm font-black">KhelOS</span>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center p-5 sm:p-8">
          <div className="w-full max-w-md">
            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div className="inline-flex p-1 bg-white border border-[#e2e0db] rounded-xl">
                  {(['signup', 'login'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => {
                        setMode(m);
                        setError(null);
                      }}
                      className={`px-4 py-1.5 text-[11px] font-black uppercase tracking-wider rounded-lg transition border-none ${
                        mode === m
                          ? 'bg-[#0a0a0a] text-white'
                          : 'text-[#6b6a66] hover:text-[#0a0a0a]'
                      }`}
                    >
                      {m === 'signup' ? 'Sign up' : 'Sign in'}
                    </button>
                  ))}
                </div>

                <div>
                  <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0a0a0a]">
                    {mode === 'signup' ? 'Create your account' : 'Sign in to KhelOS'}
                  </h2>
                  <p className="text-xs text-[#6b6a66] mt-1.5 font-medium">
                    {mode === 'signup'
                      ? 'Free forever for athletes. No credit card required.'
                      : 'Use your registered email and password.'}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <AnimatePresence>
                    {mode === 'signup' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-3.5 overflow-hidden"
                      >
                        <div>
                          <label className="block text-[10px] font-black uppercase tracking-wider text-[#6b6a66] mb-2">
                            I am a
                          </label>
                          <div className="grid grid-cols-2 gap-2">
                            {ROLES.map((r) => {
                              const Icon = r.icon;
                              const isActive = role === r.id;
                              return (
                                <button
                                  key={r.id}
                                  type="button"
                                  onClick={() => setRole(r.id)}
                                  className={`p-3 rounded-xl border text-left transition ${
                                    isActive
                                      ? 'border-[#0a0a0a] bg-white shadow-sm'
                                      : 'border-[#e2e0db] bg-white/60 hover:border-[#a3a19c]'
                                  }`}
                                >
                                  <div className="flex items-center gap-1.5">
                                    <Icon
                                      size={14}
                                      className={isActive ? 'text-[#0a0a0a]' : 'text-[#a3a19c]'}
                                    />
                                    <span
                                      className={`text-[11px] font-black ${
                                        isActive ? 'text-[#0a0a0a]' : 'text-[#525252]'
                                      }`}
                                    >
                                      {r.label}
                                    </span>
                                  </div>
                                  <p className="text-[9.5px] text-[#6b6a66] mt-1 leading-snug font-medium">
                                    {r.desc}
                                  </p>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-black uppercase tracking-wider text-[#6b6a66] mb-1.5">
                            Full name
                          </label>
                          <div className="relative">
                            <User
                              size={14}
                              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a3a19c]"
                            />
                            <input
                              type="text"
                              value={fullName}
                              onChange={(e) => setFullName(e.target.value)}
                              placeholder="Vishal Saraswat"
                              className="w-full pl-9 pr-3 py-2.5 text-sm border border-[#e2e0db] focus:border-[#0a0a0a] focus:outline-none rounded-xl bg-white text-[#0a0a0a] placeholder:text-[#a3a19c]"
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-wider text-[#6b6a66] mb-1.5">
                      Email address
                    </label>
                    <div className="relative">
                      <Mail
                        size={14}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a3a19c]"
                      />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@khelos.in"
                        className="w-full pl-9 pr-3 py-2.5 text-sm border border-[#e2e0db] focus:border-[#0a0a0a] focus:outline-none rounded-xl bg-white text-[#0a0a0a] placeholder:text-[#a3a19c]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-wider text-[#6b6a66] mb-1.5">
                      Password
                    </label>
                    <div className="relative">
                      <Lock
                        size={14}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a3a19c]"
                      />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="At least 6 characters"
                        className="w-full pl-9 pr-9 py-2.5 text-sm border border-[#e2e0db] focus:border-[#0a0a0a] focus:outline-none rounded-xl bg-white text-[#0a0a0a] placeholder:text-[#a3a19c]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((s) => !s)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#a3a19c] hover:text-[#0a0a0a] transition border-none bg-transparent"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                      </button>
                    </div>
                  </div>

                  <AnimatePresence>
                    {error && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="px-3 py-2 bg-[#faf6ed] border border-[#0a0a0a]/20 rounded-xl text-[11px] text-[#0a0a0a] font-bold"
                      >
                        {error}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 bg-[#0a0a0a] hover:bg-[#1a1a1a] text-white text-sm font-black uppercase tracking-wider rounded-xl transition disabled:opacity-50 flex items-center justify-center gap-2 border border-[#0a0a0a]"
                  >
                    {loading
                      ? 'Please wait...'
                      : mode === 'signup'
                        ? 'Create account & build passport'
                        : 'Sign in'}
                    {!loading && <ArrowRight size={14} />}
                  </button>
                </form>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-[#e2e0db]" />
                  </div>
                  <div className="relative flex justify-center text-[9px] font-mono uppercase tracking-wider text-[#a3a19c]">
                    <span className="bg-white px-2">or</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onExploreDemo}
                  className="w-full py-2.5 text-[11px] font-bold uppercase tracking-wider text-[#0a0a0a] bg-white hover:bg-white/80 border border-[#e2e0db] rounded-xl transition flex items-center justify-center gap-2"
                >
                  <Activity size={13} />
                  Explore with demo athlete
                </button>

                <p className="text-[10px] text-[#6b6a66] text-center leading-relaxed">
                  By continuing you agree to KhelOS&apos;s{' '}
                  <a href="#" className="underline hover:text-[#0a0a0a]">
                    Terms
                  </a>{' '}
                  and{' '}
                  <a href="#" className="underline hover:text-[#0a0a0a]">
                    Privacy Policy
                  </a>
                  . Aadhaar verification is optional and used only to validate age.
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
