import { useState } from 'react';
import { PerformanceProgress } from '../types';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { TrendingDown, Award, Calendar, Wind } from 'lucide-react';

interface TooltipPayload {
  payload: PerformanceProgress;
}

const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: TooltipPayload[] }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div id="recharts-custom-tooltip" className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl shadow-xl text-white font-mono text-[10px] space-y-1.5 z-50">
        <div className="flex items-center gap-1.5 text-[#525252] font-bold border-b border-slate-800 pb-1">
          <Calendar className="h-3.5 w-3.5" />
          <span>{data.month}</span>
        </div>
        <div>
          <span className="text-slate-400">Official Time:</span>{" "}
          <strong className="text-lg text-[#525252]">{data.time}s</strong>
        </div>
        <div className="flex items-center gap-1 text-slate-300">
          <Wind className="h-3.5 w-3.5 text-slate-400" />
          <span>Wind: {data.windStrength}</span>
        </div>
        <div className="text-slate-400 text-[9px] truncate">
          <span>Venue: {data.venue}</span>
        </div>
      </div>
    );
  }
  return null;
};

interface PerformanceTrendProps {
  data: PerformanceProgress[];
}

export default function PerformanceTrend({ data }: PerformanceTrendProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Compute stats dynamically from the state array safely
  const bestTime = data && data.length > 0 
    ? Math.min(...data.map(d => d.time)).toFixed(2) 
    : "10.45";

  const firstValue = data && data.length > 0 ? data[0].time : 11.20;
  const lastValue = data && data.length > 0 ? data[data.length - 1].time : 10.45;
  const deltaDrop = (firstValue - lastValue).toFixed(2);
  const recordsCount = data ? data.length : 7;

  return (
    <div id="performance-trend-card" className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm sm:text-base font-bold text-slate-800 tracking-tight flex items-center gap-2">
            <TrendingDown className="h-5 w-5 text-[#0a0a0a] rotate-180 shrink-0" />
            <span>Sprint Performance Progression</span>
          </h3>
          <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed">
            Official 100m sprint trials timeline. Upwards curve denotes improved speeds.
          </p>
        </div>

        <div className="px-3 py-1 bg-[#f1efe9] text-[#0a0a0a] border border-[#e2e0db] text-[10px] font-bold rounded-lg flex items-center gap-1 shrink-0 self-start">
          <Award className="h-3.5 w-3.5 text-[#0a0a0a] shrink-0" />
          <span>Personal best: {bestTime}s</span>
        </div>
      </div>

      {/* Visual Chart Area */}
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorTime" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.25}/>
                <stop offset="95%" stopColor="#4F46E5" stopOpacity={0.00}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
            
            <XAxis 
              dataKey="month" 
              tick={{ fontSize: 9, fill: '#64748B', fontWeight: 600, fontFamily: 'monospace' }}
              axisLine={false}
              tickLine={false}
            />
            
            <YAxis 
              domain={['dataMin - 0.1', 'dataMax + 0.1']} 
              // Reversing the domain visually so smaller numbers (better sprint times) rise to the top
              reversed={true} 
              tick={{ fontSize: 9, fill: '#64748B', fontWeight: 600, fontFamily: 'monospace' }}
              axisLine={false}
              tickLine={false}
              tickCount={6}
            />
            
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#4F46E5', strokeWidth: 1, strokeDasharray: '3 3' }} />
            
            <Area 
              type="monotone" 
              dataKey="time" 
              stroke="#4F46E5" 
              strokeWidth={3} 
              fillOpacity={1} 
              fill="url(#colorTime)" 
              dot={{ stroke: '#4F46E5', strokeWidth: 2, fill: '#FFFFFF', r: 5 }}
              activeDot={{ r: 7, stroke: '#4F46E5', strokeWidth: 3, fill: '#4F46E5' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center border-t border-slate-100 pt-3 text-[10px]">
        <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 min-w-0">
          <span className="text-slate-500 block font-semibold truncate">Delta drop</span>
          <span className="font-extrabold text-[#0a0a0a] text-xs block mt-1">-{deltaDrop} seconds</span>
        </div>
        <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 min-w-0">
          <span className="text-slate-500 block font-semibold truncate">Avg wind coefficient</span>
          <span className="font-extrabold text-slate-800 text-xs block mt-1">+0.15 m/s</span>
        </div>
        <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 min-w-0">
          <span className="text-slate-500 block font-semibold truncate">Ledger records verified</span>
          <span className="font-extrabold text-[#0a0a0a] text-xs block mt-1">{recordsCount} runs</span>
        </div>
      </div>
    </div>
  );
}
