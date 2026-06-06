import { useState } from 'react';
import { StatCardData } from '../types';
import { Zap, Award, MapPin, Trophy, Activity, TrendingUp, HelpCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface StatRowProps {
  stats: StatCardData[];
}

const getIcon = (name: string) => {
  switch (name) {
    case 'Zap':
      return <Zap className="h-5 w-5 text-[#0a0a0a]" />;
    case 'Award':
      return <Award className="h-5 w-5 text-[#0a0a0a]" />;
    case 'MapPin':
      return <MapPin className="h-5 w-5 text-[#0a0a0a]" />;
    case 'Trophy':
      return <Trophy className="h-5 w-5 text-[#0a0a0a]" />;
    case 'Activity':
      return <Activity className="h-5 w-5 text-[#0a0a0a]" />;
    case 'TrendingUp':
      return <TrendingUp className="h-5 w-5 text-[#0a0a0a]" />;
    default:
      return <HelpCircle className="h-5 w-5 text-slate-400" />;
  }
};

export default function StatRow({ stats }: StatRowProps) {
  const [activeTooltipIndex, setActiveTooltipIndex] = useState<number | null>(null);

  return (
    <div className="w-full">
      <div id="stat-row-grid" className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            id={`stat-card-${i}`}
            className="group relative bg-white p-5 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md hover:border-[#d8d6cf] transition-all duration-200"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="p-2 bg-[#f1efe9] rounded-xl group-hover:bg-[#ecebe7] transition-colors">
                {getIcon(stat.iconName)}
              </div>
              <button
                id={`stat-help-${i}`}
                onClick={() => setActiveTooltipIndex(activeTooltipIndex === i ? null : i)}
                className="p-1 text-slate-400 hover:text-[#0a0a0a] rounded-lg transition-colors cursor-help"
                title="What is this verified score metric?"
                aria-label="Show metric description"
              >
                <HelpCircle className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="space-y-0.5">
              <span className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                {stat.label}
              </span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black tracking-tight text-slate-800">{stat.value}</span>
              </div>
              <span className="block text-[10px] font-bold text-[#0a0a0a]">{stat.change}</span>
            </div>

            <AnimatePresence>
              {activeTooltipIndex === i && (
                <motion.div
                  initial={{ opacity: 0, y: 5, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 5, scale: 0.95 }}
                  className="absolute left-3 right-3 bottom-3 z-40 p-3.5 bg-slate-900 text-white rounded-xl shadow-2xl border border-slate-800 text-xs"
                >
                  <div className="flex items-center justify-between border-b border-slate-800 pb-1.5 mb-1.5">
                    <span className="font-extrabold uppercase tracking-widest text-[9px] text-[#525252]">
                      {stat.label} analytics
                    </span>
                    <button
                      onClick={() => setActiveTooltipIndex(null)}
                      className="text-slate-400 hover:text-white"
                      aria-label="Close tooltip"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                  <p className="text-slate-300 leading-relaxed font-sans">{stat.tooltipText}</p>
                  <div className="mt-2 text-[9px] text-[#525252] font-mono flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0a0a0a] animate-pulse" />
                    KhelOS certified ledger sync active
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}
