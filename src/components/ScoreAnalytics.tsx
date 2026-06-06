import { useState } from 'react';
import { RadarMetric } from '../types';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { BrainCircuit, Info, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TooltipPayload {
  payload: RadarMetric;
}

const CustomRadarTooltip = ({ active, payload }: { active?: boolean; payload?: TooltipPayload[] }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg shadow-xl text-white text-[10px] font-mono leading-relaxed max-w-[200px]">
        <div className="text-[#525252] font-bold border-b border-slate-800 pb-1 mb-1 text-[9px] uppercase">
          {data.subject} index
        </div>
        <div>
          Value: <strong className="text-[#525252] text-sm">{data.A}%</strong>
        </div>
        <p className="text-slate-400 text-[9px] mt-1 pr-1 font-sans">{data.description}</p>
      </div>
    );
  }
  return null;
};

interface ScoreAnalyticsProps {
  metrics: RadarMetric[];
  onChangeMetric: (subject: string, value: number) => void;
  overallScore: number;
}

export default function ScoreAnalytics({ metrics, onChangeMetric, overallScore }: ScoreAnalyticsProps) {
  const [selectedMetric, setSelectedMetric] = useState<RadarMetric | null>(metrics[0]);

  const currentMetricObj = metrics.find((m) => m.subject === selectedMetric?.subject) || selectedMetric;

  return (
    <div
      id="score-analytics-card"
      className="bg-[#0a0a0a] p-6 rounded-2xl shadow-xl border border-[#0a0a0a] flex flex-col space-y-4 text-white relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#0a0a0a]/10 rounded-full blur-2xl pointer-events-none" />

      <div className="flex items-start justify-between gap-3 relative z-10">
        <div className="min-w-0">
          <h3 className="text-sm font-bold tracking-tight flex items-center gap-2 text-white">
            <BrainCircuit className="h-4 w-4 text-[#6b6a66]" />
            <span>KhelOS Scoring Matrix</span>
          </h3>
          <p className="text-[10px] text-white/65 mt-0.5">
            Athletic Digital Twin: <strong className="text-[#6b6a66]">{overallScore} Elite Score</strong>
          </p>
        </div>

        <div className="px-2 py-0.5 bg-white/10 text-[#6b6a66] text-[9px] font-bold uppercase rounded-md flex items-center gap-1 border border-white/10 shrink-0">
          <Sparkles className="h-3 w-3 text-[#6b6a66] animate-pulse" />
          <span>Active</span>
        </div>
      </div>

      <div className="h-56 w-full relative flex items-center justify-center z-10 select-none">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="72%" data={metrics}>
            <PolarGrid stroke="rgba(255,255,255,0.14)" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.8)', fontSize: 10, fontWeight: 700 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 8 }} />
            <Tooltip content={<CustomRadarTooltip />} />
            <Radar
              name="Vishal Saraswat"
              dataKey="A"
              stroke="#A5B4FC"
              fill="#818CF8"
              fillOpacity={0.28}
              dot={{ r: 3.5, fill: '#FFFFFF', stroke: '#818CF8', strokeWidth: 2 }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="space-y-2 pt-1 border-t border-white/10 relative z-10">
        <span className="text-[9px] text-white/50 block font-bold uppercase tracking-wider">
          Metrics exploded view &amp; simulation
        </span>

        <div id="radar-metrics-links" className="grid grid-cols-3 gap-1.5">
          {metrics.map((met) => (
            <button
              key={met.subject}
              onClick={() => setSelectedMetric(met)}
              className={`py-1.5 px-1 text-[10px] font-bold rounded-xl border transition-all truncate text-center ${
                currentMetricObj?.subject === met.subject
                  ? 'bg-[#0a0a0a] text-white border-white/20'
                  : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10'
              }`}
            >
              {met.subject}: {met.A}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {currentMetricObj && (
            <motion.div
              key={currentMetricObj.subject}
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 3 }}
              className="p-3 bg-white/5 rounded-2xl border border-white/10 flex flex-col gap-2 text-[11px]"
            >
              <div className="flex items-start gap-2">
                <Info className="h-4 w-4 text-[#6b6a66] shrink-0 mt-0.5" />
                <div className="leading-snug min-w-0">
                  <strong className="text-white">{currentMetricObj.subject}: </strong>
                  <span className="text-white/70">{currentMetricObj.description}</span>
                </div>
              </div>

              <div className="mt-1 pt-2 border-t border-white/10 flex items-center justify-between gap-3 flex-wrap">
                <span className="text-[9px] font-bold text-[#6b6a66] uppercase flex items-center gap-1">
                  <Sparkles className="h-3 w-3 text-[#525252]" />
                  <span>Interactive calibrator:</span>
                </span>
                <div className="flex items-center gap-2 grow max-w-[160px]">
                  <input
                    type="range"
                    min="50"
                    max="100"
                    value={currentMetricObj.A}
                    onChange={(e) => onChangeMetric(currentMetricObj.subject, parseInt(e.target.value, 10))}
                    className="w-full accent-indigo-400 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                    aria-label={`Adjust ${currentMetricObj.subject} value`}
                  />
                  <span className="text-[10px] font-mono font-bold text-[#6b6a66] min-w-[28px] text-right">
                    {currentMetricObj.A}%
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
