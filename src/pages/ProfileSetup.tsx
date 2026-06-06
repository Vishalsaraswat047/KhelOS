import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  User,
  Trophy,
  Activity,
  Target,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  ShieldCheck,
  MapPin,
  Ruler,
  Dumbbell,
  GraduationCap,
  Building2,
  Plus,
  X,
  Star,
  Users
} from 'lucide-react';
import {
  UserProfile,
  SportDiscipline,
  AgeCategory,
  Goal,
  AthleteGender,
  UserRole
} from '../types';

interface ProfileSetupProps {
  user: UserProfile;
  onUpdate: (patch: Partial<UserProfile>) => void;
  onComplete: () => void;
  onAddLog: (text: string) => void;
}

const STEPS = [
  { id: 'personal', label: 'Personal', icon: User },
  { id: 'sport', label: 'Sport', icon: Trophy },
  { id: 'physical', label: 'Physical', icon: Activity },
  { id: 'performance', label: 'Performance', icon: Target },
  { id: 'goals', label: 'Goals', icon: Star }
] as const;

type StepId = (typeof STEPS)[number]['id'];

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jammu & Kashmir',
  'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra',
  'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
];

const SPORT_DISCIPLINES: SportDiscipline[] = [
  '100m Sprint', '200m Sprint', '400m Sprint', 'Long Jump', 'High Jump',
  'Javelin Throw', 'Wrestling', 'Kabaddi', 'Football', 'Cricket',
  'Swimming', 'Archery', 'Shooting', 'Boxing', 'Hockey'
];

const AGE_CATEGORIES: AgeCategory[] = [
  'Under-15 (U-15)', 'Under-17 (U-17)', 'Under-19 (U-19)', 'Under-23 (U-23)', 'Senior (Open)'
];

const GOAL_OPTIONS: { id: Goal; desc: string; icon: typeof Trophy }[] = [
  { id: 'Podium', desc: 'Stand on the medal podium at state / national trials', icon: Trophy },
  { id: 'Scholarship', desc: 'Win a TOPS / Reliance / Khelo India scholarship', icon: GraduationCap },
  { id: 'Sponsorship', desc: 'Get sponsored by Adidas, Puma, JSW or similar', icon: Sparkles },
  { id: 'Pro Contract', desc: 'Sign a pro / league contract (PKL, ISL, IPL etc.)', icon: Star },
  { id: 'National Team', desc: 'Earn a call-up to the senior India national team', icon: ShieldCheck },
  { id: 'International Team', desc: 'Represent India at Asian Games / Olympics / Worlds', icon: Globe2Icon },
  { id: 'Academy Selection', desc: 'Get selected for SAI / NIS residential academy', icon: Building2 },
  { id: 'College Recruitment', desc: 'Secure a US / UK college sports scholarship', icon: Users }
];

function Globe2Icon({ size, className }: { size: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  );
}

const GENDERS: AthleteGender[] = ['Male', 'Female', 'Other'];

function Field({
  label,
  children,
  hint
}: {
  label: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <div>
      <label className="block text-[10px] font-black uppercase tracking-wider text-[#6b6a66] mb-1.5">
        {label}
      </label>
      {children}
      {hint && <p className="text-[10px] text-[#a3a19c] mt-1 font-medium">{hint}</p>}
    </div>
  );
}

const inputCls =
  'w-full px-3 py-2.5 text-sm border border-[#e2e0db] focus:border-[#0a0a0a] focus:outline-none rounded-xl bg-white text-[#0a0a0a] placeholder:text-[#a3a19c]';

export default function ProfileSetup({ user, onUpdate, onComplete, onAddLog }: ProfileSetupProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const step = STEPS[stepIdx];
  const [newEvent, setNewEvent] = useState('');
  const [newTime, setNewTime] = useState('');

  const age = useMemo(() => {
    if (!user.dob) return null;
    const d = new Date(user.dob);
    if (isNaN(d.getTime())) return null;
    const diff = Date.now() - d.getTime();
    return Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
  }, [user.dob]);

  const handleNext = () => {
    if (stepIdx < STEPS.length - 1) {
      setStepIdx((i) => i + 1);
      onAddLog(`Completed onboarding step: ${STEPS[stepIdx].label}`);
    } else {
      onComplete();
    }
  };

  const handleBack = () => {
    if (stepIdx > 0) setStepIdx((i) => i - 1);
  };

  const canProceed = useMemo(() => {
    if (step.id === 'personal') return user.name.length > 1 && !!user.dob && !!user.state;
    if (step.id === 'sport') return !!user.primaryDiscipline && !!user.category;
    if (step.id === 'physical') return !!user.heightCm && !!user.weightKg;
    if (step.id === 'performance') return true;
    if (step.id === 'goals') return (user.goals?.length ?? 0) > 0;
    return true;
  }, [step.id, user]);

  const addPB = () => {
    if (!newEvent.trim() || !newTime.trim()) return;
    const pbs = [
      ...(user.currentPBs ?? []),
      { event: newEvent.trim(), time: newTime.trim(), date: new Date().toISOString().split('T')[0] }
    ];
    onUpdate({ currentPBs: pbs, bestEvent: user.bestEvent ?? newEvent.trim() });
    setNewEvent('');
    setNewTime('');
  };

  const removePB = (idx: number) => {
    const pbs = (user.currentPBs ?? []).filter((_, i) => i !== idx);
    onUpdate({ currentPBs: pbs, bestEvent: pbs[0]?.event });
  };

  const toggleGoal = (g: Goal) => {
    const cur = user.goals ?? [];
    const next = cur.includes(g) ? cur.filter((x) => x !== g) : [...cur, g];
    onUpdate({ goals: next });
  };

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-[#0a0a0a]">
      <header className="glass border-b border-[#e2e0db] sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#0a0a0a] text-white flex items-center justify-center font-black text-lg">
              K
            </div>
            <div className="leading-none">
              <div className="text-base font-black tracking-tight">KhelOS</div>
              <div className="text-[9px] text-[#6b6a66] font-mono uppercase tracking-wider mt-0.5">
                Passport Onboarding
              </div>
            </div>
          </div>
          <span className="text-[10px] font-mono text-[#6b6a66] font-bold hidden sm:inline">
            KOS ID · {user.id}
          </span>
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-3 flex items-center gap-1.5">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            const isActive = i === stepIdx;
            const isDone = i < stepIdx;
            return (
              <div key={s.id} className="flex-1 flex items-center gap-1.5 min-w-0">
                <div
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition ${
                    isActive
                      ? 'bg-[#0a0a0a] text-white border-[#0a0a0a]'
                      : isDone
                        ? 'bg-white text-[#0a0a0a] border-[#0a0a0a]'
                        : 'bg-white text-[#a3a19c] border-[#e2e0db]'
                  }`}
                >
                  {isDone ? (
                    <CheckCircle2 size={12} className="shrink-0" />
                  ) : (
                    <Icon size={12} className="shrink-0" />
                  )}
                  <span className="text-[10px] font-black uppercase tracking-wider truncate">
                    {i + 1}. {s.label}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`h-px flex-1 ${isDone ? 'bg-[#0a0a0a]' : 'bg-[#e2e0db]'}`} />
                )}
              </div>
            );
          })}
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3">
          <div className="bg-white rounded-2xl border border-[#e2e0db] p-5 sm:p-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-5"
              >
                <div>
                  <span className="text-[10px] font-mono font-black uppercase tracking-wider text-[#6b6a66]">
                    Step {stepIdx + 1} of {STEPS.length}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black tracking-tight text-[#0a0a0a] mt-1">
                    {step.id === 'personal' && 'Tell us who you are'}
                    {step.id === 'sport' && 'What do you compete in?'}
                    {step.id === 'physical' && 'Physical baseline'}
                    {step.id === 'performance' && 'Your personal bests'}
                    {step.id === 'goals' && 'What are you chasing?'}
                  </h2>
                  <p className="text-xs text-[#6b6a66] mt-1.5 font-medium">
                    {step.id === 'personal' &&
                      'Identity basics that go on your verified sports passport.'}
                    {step.id === 'sport' &&
                      'Primary + secondary discipline drives tournament and opportunity matching.'}
                    {step.id === 'physical' &&
                      'Used to compute BMI, recovery baselines, and load targets.'}
                    {step.id === 'performance' &&
                      'Real timings only. Cryptographically verified. No inflated numbers.'}
                    {step.id === 'goals' &&
                      'Pick at least one. We match you to trials, scholarships, sponsors.'}
                  </p>
                </div>

                {step.id === 'personal' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="sm:col-span-2">
                      <Field label="Full name (as on Aadhaar)">
                        <input
                          type="text"
                          value={user.name}
                          onChange={(e) => onUpdate({ name: e.target.value })}
                          className={inputCls}
                          placeholder="Vishal Saraswat"
                        />
                      </Field>
                    </div>
                    <Field label="Date of birth">
                      <input
                        type="date"
                        value={user.dob ?? ''}
                        onChange={(e) => onUpdate({ dob: e.target.value })}
                        className={inputCls}
                      />
                    </Field>
                    <Field label="Gender">
                      <div className="grid grid-cols-3 gap-1.5">
                        {GENDERS.map((g) => (
                          <button
                            key={g}
                            type="button"
                            onClick={() => onUpdate({ gender: g })}
                            className={`py-2 text-[11px] font-black uppercase tracking-wider rounded-xl border transition ${
                              user.gender === g
                                ? 'bg-[#0a0a0a] text-white border-[#0a0a0a]'
                                : 'bg-white text-[#6b6a66] border-[#e2e0db] hover:border-[#a3a19c]'
                            }`}
                          >
                            {g}
                          </button>
                        ))}
                      </div>
                    </Field>
                    <Field label="City / District">
                      <input
                        type="text"
                        value={user.city ?? ''}
                        onChange={(e) => onUpdate({ city: e.target.value })}
                        className={inputCls}
                        placeholder="Meerut"
                      />
                    </Field>
                    <Field label="State">
                      <select
                        value={user.state ?? ''}
                        onChange={(e) => onUpdate({ state: e.target.value })}
                        className={inputCls}
                      >
                        <option value="">Select state</option>
                        {INDIAN_STATES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Blood group">
                      <select
                        value={user.bloodGroup ?? ''}
                        onChange={(e) => onUpdate({ bloodGroup: e.target.value })}
                        className={inputCls}
                      >
                        <option value="">Select</option>
                        {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Dominant hand">
                      <div className="grid grid-cols-2 gap-1.5">
                        {(['Right', 'Left'] as const).map((h) => (
                          <button
                            key={h}
                            type="button"
                            onClick={() => onUpdate({ dominantHand: h })}
                            className={`py-2 text-[11px] font-black uppercase tracking-wider rounded-xl border transition ${
                              user.dominantHand === h
                                ? 'bg-[#0a0a0a] text-white border-[#0a0a0a]'
                                : 'bg-white text-[#6b6a66] border-[#e2e0db] hover:border-[#a3a19c]'
                            }`}
                          >
                            {h}
                          </button>
                        ))}
                      </div>
                    </Field>
                  </div>
                )}

                {step.id === 'sport' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {user.role === 'Athlete' ? (
                      <>
                        <Field label="Primary discipline" hint="The one you train for daily">
                          <select
                            value={user.primaryDiscipline ?? ''}
                            onChange={(e) =>
                              onUpdate({
                                primaryDiscipline: e.target.value as SportDiscipline,
                                sport: e.target.value
                              })
                            }
                            className={inputCls}
                          >
                            <option value="">Select primary sport</option>
                            {SPORT_DISCIPLINES.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </Field>
                        <Field label="Secondary discipline" hint="Optional · cross-training">
                          <select
                            value={user.secondaryDiscipline ?? ''}
                            onChange={(e) =>
                              onUpdate({ secondaryDiscipline: (e.target.value || undefined) as SportDiscipline | undefined })
                            }
                            className={inputCls}
                          >
                            <option value="">None</option>
                            {SPORT_DISCIPLINES.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </Field>
                        <Field label="Age category">
                          <select
                            value={user.category}
                            onChange={(e) => onUpdate({ category: e.target.value })}
                            className={inputCls}
                          >
                            {AGE_CATEGORIES.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                        </Field>
                        <Field label="Years of training">
                          <input
                            type="number"
                            min="0"
                            max="40"
                            value={user.trainingYears ?? ''}
                            onChange={(e) => onUpdate({ trainingYears: parseInt(e.target.value, 10) || 0 })}
                            className={inputCls}
                            placeholder="5"
                          />
                        </Field>
                        <Field label="Weekly training hours">
                          <input
                            type="number"
                            min="0"
                            max="60"
                            value={user.weeklyTrainingHours ?? ''}
                            onChange={(e) => onUpdate({ weeklyTrainingHours: parseInt(e.target.value, 10) || 0 })}
                            className={inputCls}
                            placeholder="18"
                          />
                        </Field>
                        <Field label="Current academy / club">
                          <input
                            type="text"
                            value={user.academy ?? ''}
                            onChange={(e) => onUpdate({ academy: e.target.value })}
                            className={inputCls}
                            placeholder="Meerut High Performance Club"
                          />
                        </Field>
                        <div className="sm:col-span-2">
                          <Field label="Primary coach">
                            <input
                              type="text"
                              value={user.coachName ?? ''}
                              onChange={(e) => onUpdate({ coachName: e.target.value })}
                              className={inputCls}
                              placeholder="Coach Rahul Verma"
                            />
                          </Field>
                        </div>
                      </>
                    ) : (
                      <div className="sm:col-span-2 p-5 bg-white border border-[#e2e0db] rounded-2xl space-y-2">
                        <div className="flex items-center gap-2 text-[#0a0a0a]">
                          <ShieldCheck size={14} />
                          <span className="text-[11px] font-black uppercase tracking-wider">
                            {user.role} profile
                          </span>
                        </div>
                        <p className="text-xs text-[#525252] leading-relaxed font-medium">
                          Your coaching / scouting / federation profile is built from your organization,
                          certifications, and managed athletes. You can complete the rest of onboarding from
                          the dashboard after this step.
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                          <Field label="Organization / academy">
                            <input
                              type="text"
                              value={user.academy ?? ''}
                              onChange={(e) => onUpdate({ academy: e.target.value })}
                              className={inputCls}
                              placeholder="AFI Center of Excellence"
                            />
                          </Field>
                          <Field label="Years of experience">
                            <input
                              type="number"
                              min="0"
                              max="60"
                              value={user.trainingYears ?? ''}
                              onChange={(e) => onUpdate({ trainingYears: parseInt(e.target.value, 10) || 0 })}
                              className={inputCls}
                              placeholder="12"
                            />
                          </Field>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {step.id === 'physical' && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <Field label="Height (cm)">
                      <div className="relative">
                        <Ruler size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a3a19c]" />
                        <input
                          type="number"
                          min="100"
                          max="230"
                          value={user.heightCm ?? ''}
                          onChange={(e) => onUpdate({ heightCm: parseInt(e.target.value, 10) || 0 })}
                          className={`${inputCls} pl-9`}
                          placeholder="176"
                        />
                      </div>
                    </Field>
                    <Field label="Weight (kg)">
                      <div className="relative">
                        <Dumbbell size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a3a19c]" />
                        <input
                          type="number"
                          min="30"
                          max="180"
                          value={user.weightKg ?? ''}
                          onChange={(e) => onUpdate({ weightKg: parseInt(e.target.value, 10) || 0 })}
                          className={`${inputCls} pl-9`}
                          placeholder="68"
                        />
                      </div>
                    </Field>
                    <Field label="Jersey number">
                      <input
                        type="text"
                        value={user.jerseyNumber ?? ''}
                        onChange={(e) => onUpdate({ jerseyNumber: e.target.value })}
                        className={inputCls}
                        placeholder="07"
                      />
                    </Field>
                    <div className="sm:col-span-3 p-4 bg-white border border-[#e2e0db] rounded-xl">
                      <p className="text-[10px] font-black uppercase tracking-wider text-[#6b6a66] mb-2">
                        Auto-computed biometric profile
                      </p>
                      <div className="grid grid-cols-3 gap-3 text-center">
                        <div>
                          <div className="text-base font-black font-mono text-[#0a0a0a]">
                            {user.heightCm && user.weightKg
                              ? (user.weightKg / Math.pow(user.heightCm / 100, 2)).toFixed(1)
                              : '—'}
                          </div>
                          <div className="text-[9px] text-[#6b6a66] font-mono uppercase mt-0.5">BMI</div>
                        </div>
                        <div>
                          <div className="text-base font-black font-mono text-[#0a0a0a]">
                            {age ?? '—'}
                          </div>
                          <div className="text-[9px] text-[#6b6a66] font-mono uppercase mt-0.5">Age</div>
                        </div>
                        <div>
                          <div className="text-base font-black font-mono text-[#0a0a0a]">
                            {user.bloodGroup ?? '—'}
                          </div>
                          <div className="text-[9px] text-[#6b6a66] font-mono uppercase mt-0.5">Blood</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {step.id === 'performance' && (
                  <div className="space-y-4">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-wider text-[#6b6a66] mb-1.5">
                        Add personal best
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-2">
                        <input
                          type="text"
                          value={newEvent}
                          onChange={(e) => setNewEvent(e.target.value)}
                          className={inputCls}
                          placeholder="100m / Long Jump / 60kg Wrestling"
                        />
                        <input
                          type="text"
                          value={newTime}
                          onChange={(e) => setNewTime(e.target.value)}
                          className={inputCls}
                          placeholder="10.45s / 7.12m / 3:24"
                        />
                        <button
                          type="button"
                          onClick={addPB}
                          className="px-4 py-2.5 text-xs font-black uppercase tracking-wider bg-[#0a0a0a] text-white rounded-xl hover:bg-[#1a1a1a] transition border border-[#0a0a0a] flex items-center justify-center gap-1.5"
                        >
                          <Plus size={13} /> Add PB
                        </button>
                      </div>
                      <p className="text-[10px] text-[#a3a19c] mt-1.5 font-medium">
                        Tip: enter real stopwatch / photogate timings. KhelOS verifies against AFI trial
                        records to prevent inflated numbers.
                      </p>
                    </div>

                    <div className="space-y-2">
                      {(user.currentPBs ?? []).length === 0 ? (
                        <div className="p-5 text-center border border-dashed border-[#e2e0db] rounded-2xl">
                          <Target size={20} className="text-[#a3a19c] mx-auto" />
                          <p className="text-[11px] text-[#6b6a66] font-semibold mt-1.5">
                            No personal bests yet. Add at least one to unlock AI biomechanics.
                          </p>
                        </div>
                      ) : (
                        (user.currentPBs ?? []).map((pb, i) => (
                          <motion.div
                            key={`${pb.event}-${i}`}
                            initial={{ opacity: 0, x: -4 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-3 p-3 bg-white border border-[#e2e0db] rounded-xl"
                          >
                            <div className="w-8 h-8 rounded-lg bg-[#0a0a0a] text-white flex items-center justify-center text-[10px] font-black">
                              {i + 1}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="text-xs font-black text-[#0a0a0a] truncate">
                                {pb.event}{' '}
                                {user.bestEvent === pb.event && (
                                  <span className="ml-1 px-1.5 py-0.5 bg-[#0a0a0a] text-white text-[9px] font-black uppercase rounded tracking-wider">
                                    Best
                                  </span>
                                )}
                              </div>
                              <div className="text-[10px] text-[#6b6a66] font-mono mt-0.5">
                                {pb.date ?? 'Today'} · set on stopwatch
                              </div>
                            </div>
                            <div className="font-mono font-black text-[#0a0a0a] text-sm">{pb.time}</div>
                            <button
                              type="button"
                              onClick={() => removePB(i)}
                              className="p-1.5 text-[#a3a19c] hover:text-[#0a0a0a] transition border-none bg-transparent"
                              aria-label="Remove"
                            >
                              <X size={13} />
                            </button>
                          </motion.div>
                        ))
                      )}
                    </div>
                  </div>
                )}

                {step.id === 'goals' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {GOAL_OPTIONS.map((g) => {
                        const Icon = g.icon;
                        const active = user.goals?.includes(g.id) ?? false;
                        return (
                          <button
                            key={g.id}
                            type="button"
                            onClick={() => toggleGoal(g.id)}
                            className={`p-3 rounded-2xl border text-left transition flex items-start gap-2.5 ${
                              active
                                ? 'border-[#0a0a0a] bg-white shadow-sm'
                                : 'border-[#e2e0db] bg-white/60 hover:border-[#a3a19c]'
                            }`}
                          >
                            <div
                              className={`w-8 h-8 shrink-0 rounded-lg flex items-center justify-center ${
                                active
                                  ? 'bg-[#0a0a0a] text-white'
                                  : 'bg-[#f1efe9] text-[#6b6a66]'
                              }`}
                            >
                              <Icon size={14} />
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-black text-[#0a0a0a]">{g.id}</div>
                              <p className="text-[10px] text-[#6b6a66] mt-0.5 leading-snug font-medium">
                                {g.desc}
                              </p>
                            </div>
                            {active && (
                              <CheckCircle2 size={14} className="text-[#0a0a0a] ml-auto shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-[#e2e0db]">
                      <div className="sm:col-span-3">
                        <p className="text-[10px] font-black uppercase tracking-wider text-[#6b6a66] mb-2">
                          Social presence (optional)
                        </p>
                      </div>
                      <Field label="Instagram">
                        <input
                          type="text"
                          value={user.instagram ?? ''}
                          onChange={(e) => onUpdate({ instagram: e.target.value })}
                          className={inputCls}
                          placeholder="vishal_sprint"
                        />
                      </Field>
                      <Field label="Twitter / X">
                        <input
                          type="text"
                          value={user.twitter ?? ''}
                          onChange={(e) => onUpdate({ twitter: e.target.value })}
                          className={inputCls}
                          placeholder="vishalsprint_u17"
                        />
                      </Field>
                      <Field label="Strava">
                        <input
                          type="text"
                          value={user.strava ?? ''}
                          onChange={(e) => onUpdate({ strava: e.target.value })}
                          className={inputCls}
                          placeholder="strava.com/athletes/..."
                        />
                      </Field>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between pt-4 border-t border-[#e2e0db]">
                  <button
                    type="button"
                    onClick={handleBack}
                    disabled={stepIdx === 0}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-[#6b6a66] hover:text-[#0a0a0a] disabled:opacity-30 transition border-none bg-transparent"
                  >
                    <ArrowLeft size={13} /> Back
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={!canProceed}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-black uppercase tracking-wider bg-[#0a0a0a] hover:bg-[#1a1a1a] text-white rounded-xl transition disabled:opacity-40 border border-[#0a0a0a]"
                  >
                    {stepIdx === STEPS.length - 1 ? 'Open my dashboard' : 'Continue'}
                    <ArrowRight size={13} />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="sticky top-32 space-y-4">
            <div className="bg-[#0a0a0a] text-white rounded-2xl p-5 border border-[#0a0a0a] relative overflow-hidden">
              <div className="relative">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="text-[10px] font-mono font-black uppercase tracking-wider text-white/55">
                    Live passport preview
                  </span>
                  <span className="flex items-center gap-1 text-[9px] font-mono text-white/70">
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                    DRAFT
                  </span>
                </div>

                <div className="flex items-center gap-3 pt-4">
                  <div className="w-14 h-14 rounded-2xl bg-white text-[#0a0a0a] flex items-center justify-center font-black text-lg shrink-0">
                    {(user.name || 'NA')
                      .split(' ')
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join('')}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-sm font-black truncate">{user.name || 'Your name'}</h3>
                      <ShieldCheck size={13} className="text-white/70 shrink-0" />
                    </div>
                    <p className="text-[10px] text-white/55 font-bold uppercase tracking-wider mt-0.5 truncate">
                      {user.primaryDiscipline ?? user.sport} · {user.category}
                    </p>
                    <p className="text-[9px] text-white/40 mt-0.5 font-mono flex items-center gap-1">
                      <MapPin size={9} />
                      {user.city && user.state ? `${user.city}, ${user.state}` : 'Add city & state'}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 mt-4">
                  <div className="bg-white/5 border border-white/10 rounded-xl p-2 text-center">
                    <div className="text-[8px] font-mono text-white/40 uppercase tracking-wider">Age</div>
                    <div className="text-sm font-black font-mono text-white mt-0.5">
                      {age ?? '—'}
                    </div>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-xl p-2 text-center">
                    <div className="text-[8px] font-mono text-white/40 uppercase tracking-wider">Height</div>
                    <div className="text-sm font-black font-mono text-white mt-0.5">
                      {user.heightCm ?? '—'}{user.heightCm ? 'cm' : ''}
                    </div>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-xl p-2 text-center">
                    <div className="text-[8px] font-mono text-white/40 uppercase tracking-wider">Weight</div>
                    <div className="text-sm font-black font-mono text-white mt-0.5">
                      {user.weightKg ?? '—'}{user.weightKg ? 'kg' : ''}
                    </div>
                  </div>
                </div>

                {user.bestEvent && user.currentPBs && user.currentPBs.length > 0 && (
                  <div className="mt-3 p-3 bg-white/5 border border-white/10 rounded-xl">
                    <div className="text-[9px] font-mono text-white/55 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                      <Target size={9} /> Best event
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black">{user.bestEvent}</span>
                      <span className="font-mono font-black text-white">
                        {user.currentPBs.find((p) => p.event === user.bestEvent)?.time}
                      </span>
                    </div>
                  </div>
                )}

                {user.academy && (
                  <div className="mt-3 flex items-center gap-2 text-[10px] text-white/70">
                    <Building2 size={11} className="text-white/55" />
                    <span className="truncate">{user.academy}</span>
                  </div>
                )}

                {user.coachName && (
                  <div className="mt-1.5 flex items-center gap-2 text-[10px] text-white/70">
                    <GraduationCap size={11} className="text-white/55" />
                    <span className="truncate">{user.coachName}</span>
                  </div>
                )}

                {user.goals && user.goals.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-white/10">
                    <div className="text-[9px] font-mono text-white/55 uppercase tracking-wider mb-1.5">
                      Goals
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {user.goals.map((g) => (
                        <span
                          key={g}
                          className="text-[9px] font-bold uppercase tracking-wider bg-white/10 text-white/85 border border-white/15 px-1.5 py-0.5 rounded font-mono"
                        >
                          {g}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#e2e0db] p-4 space-y-2">
              <h4 className="text-[10px] font-black uppercase tracking-wider text-[#6b6a66]">
                Why we ask this
              </h4>
              <p className="text-[11px] text-[#525252] leading-relaxed font-medium">
                {step.id === 'personal' &&
                  'Identity + DOB unlocks age-category trials and anti-fraud checks. State drives heatmap, scout outreach, and federation selection.'}
                {step.id === 'sport' &&
                  'Discipline + category feeds the AFI / SAI trial matcher. Training hours auto-set your weekly load target.'}
                {step.id === 'physical' &&
                  'Height / weight computes BMI, load tolerance, and recovery baselines used by your AI coach.'}
                {step.id === 'performance' &&
                  'Real PBs become your baseline. AI biomechanics flags deviation. Every entry is signed cryptographically.'}
                {step.id === 'goals' &&
                  'Goal tags drive opportunity matching: scholarships for Podium, sponsorships for Sponsorship tag, etc.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
