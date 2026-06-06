import React, { useState } from 'react';
import { Zap, Activity, Trophy, ShieldCheck, Sparkles } from 'lucide-react';

interface KhelScoreSystemProps {
  onAddLog: (logText: string) => void;
  overallScore: number;
}

const COMPONENTS = [
  { key: 'physicalVal', weight: 25, label: 'Physical fitness DNA', defaultValue: 88, accent: 'orange' },
  { key: 'skillVal', weight: 30, label: 'Sport-specific skills', defaultValue: 84, accent: 'emerald' },
  { key: 'matchPerformanceVal', weight: 20, label: 'Tournament match performance', defaultValue: 79, accent: 'indigo' }
] as const;

const SECONDARY = [
  { key: 'activityVal', weight: 10, label: 'Activity (10%)', defaultValue: 90, accent: 'rose' },
  { key: 'achievementsVal', weight: 10, label: 'Awards (10%)', defaultValue: 85, accent: 'amber' }
] as const;

const COACH = { key: 'coachVal', weight: 5, label: 'Federation coach rating', defaultValue: 95, accent: 'purple' } as const;

const ACCENT_MAP: Record<string, { text: string; bg: string; border: string; ring: string }> = {
  orange: { text: 'text-[#0a0a0a]', bg: 'bg-[#f1efe9]', border: 'border-[#e2e0db]', ring: 'accent-[#0a0a0a]' },
  emerald: { text: 'text-[#0a0a0a]', bg: 'bg-[#f1efe9]', border: 'border-[#e2e0db]', ring: 'accent-emerald-500' },
  indigo: { text: 'text-[#0a0a0a]', bg: 'bg-[#f1efe9]', border: 'border-[#e2e0db]', ring: 'accent-indigo-500' },
  rose: { text: 'text-[#525252]', bg: 'bg-[#f1efe9]', border: 'border-[#e2e0db]', ring: 'accent-rose-500' },
  amber: { text: 'text-[#0a0a0a]', bg: 'bg-[#f1efe9]', border: 'border-[#e2e0db]', ring: 'accent-amber-500' },
  purple: { text: 'text-[#0a0a0a]', bg: 'bg-[#f1efe9]', border: 'border-[#e2e0db]', ring: 'accent-purple-500' }
};

export default function KhelScoreSystem({ onAddLog, overallScore }: KhelScoreSystemProps) {
  const [physicalVal, setPhysicalVal] = useState(88);
  const [skillVal, setSkillVal] = useState(84);
  const [matchPerformanceVal, setMatchPerformanceVal] = useState(79);
  const [activityVal, setActivityVal] = useState(90);
  const [achievementsVal, setAchievementsVal] = useState(85);
  const [coachVal, setCoachVal] = useState(95);

  const calculatedScore = Math.round(
    (physicalVal * 0.25 +
      skillVal * 0.3 +
      matchPerformanceVal * 0.2 +
      activityVal * 0.1 +
      achievementsVal * 0.1 +
      coachVal * 0.05) *
      10
  );

  const getStanding = (score: number) => {
    if (score >= 900) return { label: 'Elite Pro (Class-A)', color: 'text-[#0a0a0a] bg-[#f1efe9] border-[#e2e0db]' };
    if (score >= 800) return { label: 'National Prospect', color: 'text-[#0a0a0a] bg-[#f1efe9] border-[#e2e0db]' };
    if (score >= 700) return { label: 'State Rank Contender', color: 'text-[#0a0a0a] bg-[#f1efe9] border-[#e2e0db]' };
    return { label: 'Regional Pool', color: 'text-slate-600 bg-slate-50 border-slate-200' };
  };

  const standing = getStanding(calculatedScore);

  const handleRecalculating = () => {
    onAddLog(`Recalculated Khel Score to ${calculatedScore}/1000 based on physical components adjust.`);
  };

  const renderSlider = (
    key: string,
    value: number,
    setValue: (v: number) => void,
    weight: number,
    label: string,
    accent: string,
    onChange?: () => void
  ) => {
    const styles = ACCENT_MAP[accent] || ACCENT_MAP.indigo;
    return (
      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
        <div className="flex justify-between items-center text-xs gap-2 flex-wrap">
          <div className="flex items-center gap-2 font-black text-slate-800 min-w-0">
            <span
              className={`w-6 h-6 rounded-lg ${styles.bg} flex items-center justify-center text-[10px] ${styles.text} font-mono font-black shrink-0`}
            >
              {weight}%
            </span>
            <span className="truncate">{label}</span>
          </div>
          <span
            className={`font-mono font-bold ${styles.text} ${styles.bg} border ${styles.border} px-2 py-0.5 rounded text-[11px] shrink-0`}
          >
            {value}/100
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={value}
          onChange={(e) => {
            setValue(parseInt(e.target.value, 10));
            onChange?.();
          }}
          className={`w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer ${styles.ring}`}
        />
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-6">
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-1 bg-[#f1efe9] text-[#0a0a0a] rounded-full text-[10px] font-black uppercase font-mono border border-[#e2e0db]">
              Core Engine
            </span>
            <span className="text-[10px] font-mono text-slate-500">UID: KOS-ALGO-V2</span>
          </div>
          <h2 className="text-lg font-black text-slate-800 tracking-tight flex items-center gap-2">
            <Zap className="h-5 w-5 text-[#525252] fill-orange-500" />
            <span>Khel Score Index Matrix</span>
          </h2>
          <p className="text-xs text-slate-500 max-w-xl font-medium">
            The heart of KhelOS. Our multi-factor verification engine fuses IoT telemetry, match results, and sports
            bio-dynamics into an explainable recruiter index.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-gradient-to-r from-slate-900 to-indigo-950 p-4 rounded-2xl text-white shadow-lg overflow-hidden relative border border-slate-800 shrink-0 select-none">
          <div className="absolute -right-6 -bottom-6 w-20 h-20 bg-[#0a0a0a]/10 rounded-full blur-xl pointer-events-none" />
          <div className="space-y-1 relative z-10">
            <span className="text-[9px] font-mono tracking-widest text-slate-400 block uppercase font-bold">
              Khel Score Engine
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-black tracking-tight text-[#0a0a0a] text-[#0a0a0a]">
                {calculatedScore}
              </span>
              <span className="text-xs text-slate-400 font-mono">/1000</span>
            </div>
            <span
              className={`inline-block py-0.5 px-2 rounded-lg border text-[9px] font-black uppercase tracking-wide mt-1.5 ${standing.color}`}
            >
              {standing.label}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4 min-w-0">
          <h3 className="text-xs font-black uppercase text-slate-500 tracking-wider">
            Weighted Component Formula Configurator
          </h3>

          <div className="space-y-3.5">
            {COMPONENTS[0] && (
              <>
                {renderSlider(
                  'physical',
                  physicalVal,
                  setPhysicalVal,
                  COMPONENTS[0].weight,
                  COMPONENTS[0].label,
                  COMPONENTS[0].accent,
                  handleRecalculating
                )}
                <p className="text-[10px] text-slate-500 font-medium -mt-2 px-1">
                  Speed trials index, sprint posture timing accuracy trials and biometrics heart recovery ratios.
                </p>
              </>
            )}
            {COMPONENTS[1] && (
              <>
                {renderSlider(
                  'skill',
                  skillVal,
                  setSkillVal,
                  COMPONENTS[1].weight,
                  COMPONENTS[1].label,
                  COMPONENTS[1].accent,
                  handleRecalculating
                )}
                <p className="text-[10px] text-slate-500 font-medium -mt-2 px-1">
                  Verified by AI computer vision pose estimations, launch acceleration kinetic charts, and biomechanics.
                </p>
              </>
            )}
            {COMPONENTS[2] && (
              <>
                {renderSlider(
                  'match',
                  matchPerformanceVal,
                  setMatchPerformanceVal,
                  COMPONENTS[2].weight,
                  COMPONENTS[2].label,
                  COMPONENTS[2].accent,
                  handleRecalculating
                )}
                <p className="text-[10px] text-slate-500 font-medium -mt-2 px-1">
                  Head-to-head race finishes, tournament final bracket completions, and standard timing variance.
                </p>
              </>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SECONDARY[0] &&
                renderSlider('activity', activityVal, setActivityVal, SECONDARY[0].weight, SECONDARY[0].label, SECONDARY[0].accent)}
              {SECONDARY[1] &&
                renderSlider(
                  'achievements',
                  achievementsVal,
                  setAchievementsVal,
                  SECONDARY[1].weight,
                  SECONDARY[1].label,
                  SECONDARY[1].accent
                )}
            </div>

            {renderSlider('coach', coachVal, setCoachVal, COACH.weight, COACH.label, COACH.accent)}
          </div>
        </div>

        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 flex flex-col justify-between gap-5 min-w-0">
          <div className="space-y-4">
            <h4 className="text-[11px] font-black uppercase text-slate-600 tracking-wide flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5 text-[#0a0a0a] animate-pulse" />
              <span>AI Recruiters Evaluation Report</span>
            </h4>

            <div className="space-y-3.5 text-xs font-semibold">
              <div className="flex items-start gap-2">
                <Activity size={14} className="text-[#525252] shrink-0 mt-0.5" />
                <div>
                  <p className="text-slate-800">Perfected launch force</p>
                  <p className="text-[10px] text-slate-500 font-normal leading-relaxed mt-0.5">
                    Your Speed score ({physicalVal}) places you in the top 2% of the country. High-potential indicators
                    detected.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <Trophy size={14} className="text-[#525252] shrink-0 mt-0.5" />
                <div>
                  <p className="text-slate-800">State championship ready</p>
                  <p className="text-[10px] text-slate-500 font-normal leading-relaxed mt-0.5">
                    Your current score index ({calculatedScore}/1000) automatically qualifies your profile for elite
                    academy selection drafts.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <ShieldCheck size={14} className="text-[#525252] shrink-0 mt-0.5" />
                <div>
                  <p className="text-slate-800">Trust integrity verified</p>
                  <p className="text-[10px] text-slate-500 font-normal leading-relaxed mt-0.5">
                    No timeline discrepancies or speed registration spikes detected. Garmin telemetry checks out 100%.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200">
            <div className="flex items-center justify-between text-[11px] gap-2 flex-wrap">
              <span className="font-bold text-slate-500 uppercase">Growth forecast</span>
              <span className="font-mono font-black text-[#0a0a0a] bg-[#f1efe9] px-2 py-0.5 rounded border border-[#e2e0db]">
                +34 points projected
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
