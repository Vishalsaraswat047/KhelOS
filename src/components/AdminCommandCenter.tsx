import React from 'react';
import { motion } from 'motion/react';
import {
  Users,
  Trophy,
  GraduationCap,
  Building2,
  Target,
  TrendingUp,
  Activity,
  Sparkles,
  Globe
} from 'lucide-react';
import { ADMIN_METRICS } from '../data';

export default function AdminCommandCenter() {
  const metrics = [
    {
      label: 'Total Athletes',
      value: ADMIN_METRICS.totalAthletes.toLocaleString(),
      delta: '+18.4% MoM',
      icon: Users,
      color: 'from-[#0a0a0a] to-[#2a2a2a]',
      sub: 'Across 28 states'
    },
    {
      label: 'Active Users (30d)',
      value: ADMIN_METRICS.activeUsers.toLocaleString(),
      delta: '+12.1% MoM',
      icon: Activity,
      color: 'from-[#0a0a0a] to-[#2a2a2a]',
      sub: '49.6% activation rate'
    },
    {
      label: 'Verified Coaches',
      value: ADMIN_METRICS.verifiedCoaches.toLocaleString(),
      delta: '+8 this week',
      icon: GraduationCap,
      color: 'from-[#0a0a0a] to-[#2a2a2a]',
      sub: 'AFI / NIS certified'
    },
    {
      label: 'Partner Academies',
      value: ADMIN_METRICS.academies.toString(),
      delta: '+3 onboarded',
      icon: Building2,
      color: 'from-[#0a0a0a] to-[#2a2a2a]',
      sub: 'SAI + private clubs'
    },
    {
      label: 'Live Competitions',
      value: ADMIN_METRICS.competitions.toString(),
      delta: '7 trials this week',
      icon: Trophy,
      color: 'from-[#0a0a0a] to-[#2a2a2a]',
      sub: 'District to international'
    },
    {
      label: 'Sponsorship Deals',
      value: ADMIN_METRICS.sponsorshipDeals.toString(),
      delta: 'INR 4.2 Cr facilitated',
      icon: Target,
      color: 'from-[#0a0a0a] to-[#2a2a2a]',
      sub: 'Reliance, Adidas, CSR funds'
    }
  ];

  const maxGrowth = Math.max(...ADMIN_METRICS.stateGrowth.map((s) => s.athletes));
  const totalGrowth = ADMIN_METRICS.stateGrowth.reduce((sum, s) => sum + s.growth, 0);
  const avgGrowth = +(totalGrowth / ADMIN_METRICS.stateGrowth.length).toFixed(1);

  return (
    <div className="space-y-6">
      <div className="bg-[#0a0a0a] text-white rounded-2xl p-5 sm:p-6 border border-[#1f1f1f]">
        <div className="absolute right-0 top-0 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-white/5 rounded-full blur-3xl" />
        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-1 bg-[#0a0a0a]/20 text-white/65 rounded-full text-[10px] font-black uppercase font-mono border border-white/20">
                KhelOS Command Center
              </span>
              <span className="text-[10px] font-mono text-white font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0a0a0a] animate-pulse" />
                LIVE
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight mt-2 flex items-center gap-2">
              <Globe className="h-5 w-5 text-[#6b6a66]" />
              National Sports Intelligence Dashboard
            </h2>
            <p className="text-xs text-slate-300 mt-1 max-w-2xl">
              Operating system layer for federations, ministries, and academies. Real-time query of athletic
              density, state growth, talent hotspots, and live selection trials.
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-sm">
            <span className="text-[9px] font-mono uppercase text-white/65 font-black">Avg state growth</span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-3xl font-black text-white">+{avgGrowth}%</span>
              <span className="text-[10px] text-slate-400 font-mono">/ 90d</span>
            </div>
            <div className="flex items-center gap-1 text-[10px] text-white mt-1 font-bold">
              <TrendingUp size={11} /> {ADMIN_METRICS.stateGrowth.length} states tracked
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {metrics.map((m, idx) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.04 }}
            className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${m.color} flex items-center justify-center shadow-sm`}>
                <m.icon className="h-4 w-4 text-white" />
              </div>
              <span className="text-[9px] font-mono text-[#0a0a0a] font-bold">{m.delta}</span>
            </div>
            <div className="mt-2.5 text-2xl font-black text-slate-800 leading-none font-mono">{m.value}</div>
            <div className="text-[10px] text-slate-500 mt-1.5 font-bold uppercase tracking-wider">{m.label}</div>
            <div className="text-[9px] text-slate-400 mt-0.5 font-medium">{m.sub}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-black text-slate-800 tracking-tight flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-[#0a0a0a]" />
              State-wise Athlete Growth
            </h3>
            <span className="text-[9px] font-mono text-slate-500 font-bold">Last 90 days</span>
          </div>
          <div className="space-y-2.5">
            {ADMIN_METRICS.stateGrowth.map((s) => (
              <div key={s.stateName} className="flex items-center gap-3">
                <span className="w-28 text-xs font-bold text-slate-700 shrink-0">{s.stateName}</span>
                <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#0a0a0a] rounded-full"
                    style={{ width: `${(s.athletes / maxGrowth) * 100}%` }}
                  />
                </div>
                <span className="w-16 text-right text-[10px] font-mono text-slate-600 font-bold shrink-0">
                  {s.athletes.toLocaleString()}
                </span>
                <span className="w-14 text-right text-[10px] font-mono text-[#0a0a0a] font-bold shrink-0">
                  +{s.growth}%
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-black text-slate-800 tracking-tight flex items-center gap-2">
              <Activity className="h-4 w-4 text-[#525252]" />
              Live Selection Trials
            </h3>
            <span className="text-[9px] font-mono text-[#0a0a0a] font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0a0a0a] animate-pulse" />
              REAL-TIME
            </span>
          </div>
          <div className="space-y-2.5">
            {ADMIN_METRICS.liveTrials.map((t) => (
              <div
                key={t.name}
                className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <h4 className="text-xs font-black text-slate-800 leading-tight truncate">{t.name}</h4>
                  <p className="text-[10px] text-slate-500 font-mono mt-0.5">{t.date}</p>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-base font-black text-slate-800 leading-none font-mono">
                    {t.registered}
                  </div>
                  <div className="text-[9px] text-slate-500 font-mono mt-0.5 uppercase">Registered</div>
                </div>
              </div>
            ))}
          </div>
          <div className="pt-2 border-t border-slate-100 flex items-center gap-2 text-[10px] text-[#0a0a0a]">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span className="font-semibold">
              AI predicts 24% of registered athletes will receive direct national-level call-ups this season.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
