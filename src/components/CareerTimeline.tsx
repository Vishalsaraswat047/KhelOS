import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Award, Sparkles, Target, Flag, Medal } from 'lucide-react';
import { CAREER_TIMELINE } from '../data';
import { CareerMilestone } from '../types';

interface CareerTimelineProps {
  onAddLog?: (logText: string) => void;
}

const CATEGORY_STYLES: Record<CareerMilestone['category'], { bg: string; text: string; ring: string; icon: React.ReactNode }> = {
  School: {
    bg: 'bg-slate-50',
    text: 'text-slate-700',
    ring: 'ring-slate-200',
    icon: <Flag size={12} />
  },
  District: {
    bg: 'bg-[#f1efe9]',
    text: 'text-[#0a0a0a]',
    ring: 'ring-amber-200',
    icon: <Target size={12} />
  },
  State: {
    bg: 'bg-[#f1efe9]',
    text: 'text-[#0a0a0a]',
    ring: 'ring-indigo-200',
    icon: <Trophy size={12} />
  },
  National: {
    bg: 'bg-[#f1efe9]',
    text: 'text-[#0a0a0a]',
    ring: 'ring-emerald-200',
    icon: <Medal size={12} />
  },
  International: {
    bg: 'bg-[#f1efe9]',
    text: 'text-[#0a0a0a]',
    ring: 'ring-purple-200',
    icon: <Award size={12} />
  },
  Award: {
    bg: 'bg-[#f1efe9]',
    text: 'text-[#0a0a0a]',
    ring: 'ring-rose-200',
    icon: <Sparkles size={12} />
  }
};

export default function CareerTimeline(_props: CareerTimelineProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-5">
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-1 bg-[#f1efe9] text-[#0a0a0a] rounded-full text-[10px] font-black uppercase font-mono border border-[#e2e0db]">
              Career Timeline
            </span>
            <span className="text-[10px] font-mono text-slate-500 font-bold">
              {CAREER_TIMELINE.length} milestones · 2018 - 2026
            </span>
          </div>
          <h2 className="text-lg font-black text-slate-800 tracking-tight flex items-center gap-2">
            <Trophy className="h-5 w-5 text-[#525252]" />
            <span>Athlete Career Journey</span>
          </h2>
          <p className="text-xs text-slate-500 max-w-xl font-semibold">
            Every school win, district podium, state selection, and national medal - verified and timestamped on
            the KhelOS Sports Passport.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(CATEGORY_STYLES) as CareerMilestone['category'][]).map((cat) => (
            <span
              key={cat}
              className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md ring-1 ${CATEGORY_STYLES[cat].bg} ${CATEGORY_STYLES[cat].text} ${CATEGORY_STYLES[cat].ring}`}
            >
              {cat}
            </span>
          ))}
        </div>
      </div>

      <div className="relative">
        <div className="absolute left-4 sm:left-1/2 sm:-translate-x-px top-0 bottom-0 w-px bg-[#d8d6cf]" />

        <div className="space-y-5">
          {CAREER_TIMELINE.map((m, idx) => {
            const style = CATEGORY_STYLES[m.category];
            const isLeft = idx % 2 === 0;
            return (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.25 }}
                className="relative pl-12 sm:pl-0 sm:grid sm:grid-cols-2 sm:gap-8"
              >
                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 top-3 w-4 h-4 rounded-full bg-white border-4 border-[#0a0a0a]/30 shadow-md z-10" />

                <div className={`sm:${isLeft ? 'col-start-1 sm:text-right' : 'col-start-2'}`}>
                  <div
                    className={`inline-flex flex-col gap-1.5 max-w-md ${
                      isLeft ? 'sm:items-end' : 'sm:items-start'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className={`inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md ${style.bg} ${style.text} ring-1 ${style.ring}`}>
                        {style.icon} {m.category}
                      </span>
                      <span className="text-[11px] font-mono font-black text-slate-500">{m.year}</span>
                    </div>
                    <h3 className="text-sm font-black text-slate-800 leading-tight">{m.title}</h3>
                    <p className="text-[11px] text-slate-600 leading-relaxed font-medium">{m.body}</p>
                    {(m.venue || m.result) && (
                      <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold text-slate-500 mt-0.5">
                        {m.venue && (
                          <span className="bg-slate-50 border border-slate-200 px-2 py-0.5 rounded">
                            {m.venue}
                          </span>
                        )}
                        {m.result && (
                          <span className="bg-[#f1efe9] text-[#0a0a0a] border border-[#e2e0db] px-2 py-0.5 rounded font-black">
                            {m.result}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
