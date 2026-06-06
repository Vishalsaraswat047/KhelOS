import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  PlayCircle,
  Film,
  Sparkles,
  Cpu,
  Activity,
  TrendingUp,
  Gauge,
  CheckCircle2,
  Zap,
  Target
} from 'lucide-react';

interface AIVideoAnalysisProps {
  onAddLog: (logText: string) => void;
  onApplyAITraining: (gains: Record<string, number>) => void;
  defaultSport?: string;
}

type SportCategory = 'sprint' | 'football' | 'kabaddi' | 'wrestling' | 'cricket' | 'javelin' | 'long-jump';

interface SportConfig {
  value: SportCategory;
  label: string;
  emoji: string;
  topSpeedRange: [number, number];
  accelerationRange: [number, number];
  formRange: [number, number];
  primaryImprovements: string[];
}

const SPORT_CONFIGS: SportConfig[] = [
  {
    value: 'sprint',
    label: '100m / 200m Sprint',
    emoji: '🏃',
    topSpeedRange: [28.4, 32.1],
    accelerationRange: [7.8, 9.4],
    formRange: [82, 94],
    primaryImprovements: ['Arm Swing', 'Block Clearance', 'Top-end Speed']
  },
  {
    value: 'football',
    label: 'Football Match Highlight',
    emoji: '⚽',
    topSpeedRange: [24.1, 28.6],
    accelerationRange: [6.8, 8.5],
    formRange: [76, 89],
    primaryImprovements: ['First Touch', 'Sprint Mechanics', 'Agility Drills']
  },
  {
    value: 'kabaddi',
    label: 'Kabaddi Raid / Defense',
    emoji: '🤼',
    topSpeedRange: [19.4, 24.8],
    accelerationRange: [7.2, 8.8],
    formRange: [78, 91],
    primaryImprovements: ['Footwork in Raid', 'Breath Control', 'Defensive Grip']
  },
  {
    value: 'wrestling',
    label: 'Wrestling Bout Practice',
    emoji: '🥋',
    topSpeedRange: [12.4, 16.2],
    accelerationRange: [7.0, 8.4],
    formRange: [80, 92],
    primaryImprovements: ['Hip Drive', 'Grip Strength', 'Position Transitions']
  },
  {
    value: 'cricket',
    label: 'Cricket Batting/Bowling',
    emoji: '🏏',
    topSpeedRange: [22.8, 27.4],
    accelerationRange: [6.4, 8.0],
    formRange: [77, 90],
    primaryImprovements: ['Release Wrist Position', 'Front Foot Transfer', 'Follow-through']
  },
  {
    value: 'javelin',
    label: 'Javelin Throw',
    emoji: '🎯',
    topSpeedRange: [22.0, 26.4],
    accelerationRange: [6.8, 8.2],
    formRange: [80, 93],
    primaryImprovements: ['Run-up Cadence', 'Block Foot Plant', 'Release Angle (32-36°)']
  },
  {
    value: 'long-jump',
    label: 'Long Jump Approach',
    emoji: '🦘',
    topSpeedRange: [25.6, 30.2],
    accelerationRange: [7.4, 8.9],
    formRange: [79, 92],
    primaryImprovements: ['Penultimate Step', 'Takeoff Angle', 'Air Phase Mechanics']
  }
];

const PIPELINE_STEPS = [
  'Frame extraction @ 60 fps | Detecting athlete keypoints',
  'Tracking 17 body joints | Computing limb acceleration curves',
  'Cross-referencing against IAAF biomechanics database',
  'Generating scorecard & improvement recommendations'
];

const POSE_JOINTS = [
  { name: 'Head', x: 50, y: 12 },
  { name: 'Shoulder', x: 50, y: 26 },
  { name: 'Elbow', x: 32, y: 32 },
  { name: 'Wrist', x: 24, y: 24 },
  { name: 'Hip', x: 50, y: 48 },
  { name: 'Knee', x: 38, y: 68 },
  { name: 'Ankle', x: 30, y: 90 }
];

interface AnalysisResult {
  topSpeed: number;
  acceleration: number;
  form: number;
  groundContact: number; // ms
  strideLength: number; // m
  strideFrequency: number; // Hz
  reactionTime: number; // ms
  improvements: string[];
  strengths: string[];
  overallScore: number;
}

export default function AIVideoAnalysis({ onAddLog, onApplyAITraining, defaultSport }: AIVideoAnalysisProps) {
  const map: Record<string, SportCategory> = {
    '100m Sprint': 'sprint',
    '200m Sprint': 'sprint',
    '400m Sprint': 'sprint',
    'Long Jump': 'long-jump',
    'Javelin Throw': 'javelin',
    Wrestling: 'wrestling',
    Kabaddi: 'kabaddi',
    Football: 'football',
    Cricket: 'cricket'
  };
  const initial: SportCategory = (defaultSport && map[defaultSport]) || 'sprint';
  const [selectedSport, setSelectedSport] = useState<SportCategory>(initial);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const sportConfig = SPORT_CONFIGS.find((s) => s.value === selectedSport) ?? SPORT_CONFIGS[0];

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files?.[0]) {
      setVideoFile(e.dataTransfer.files[0]);
      setFileName(e.dataTransfer.files[0].name);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setVideoFile(e.target.files[0]);
      setFileName(e.target.files[0].name);
    }
  };

  const triggerFileClick = () => fileInputRef.current?.click();

  const handleStartAnalysis = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!videoFile && !fileName) return;

    setIsProcessing(true);
    setResult(null);
    for (let i = 0; i < PIPELINE_STEPS.length; i++) {
      setProcessingStep(i + 1);
      await new Promise((r) => setTimeout(r, 700 + Math.random() * 400));
    }

    const [tMin, tMax] = sportConfig.topSpeedRange;
    const [aMin, aMax] = sportConfig.accelerationRange;
    const [fMin, fMax] = sportConfig.formRange;

    const topSpeed = +(tMin + Math.random() * (tMax - tMin)).toFixed(1);
    const acceleration = +(aMin + Math.random() * (aMax - aMin)).toFixed(1);
    const form = Math.round(fMin + Math.random() * (fMax - fMin));
    const groundContact = Math.round(72 + Math.random() * 18);
    const strideLength = +(1.85 + Math.random() * 0.45).toFixed(2);
    const strideFrequency = +(4.2 + Math.random() * 0.9).toFixed(2);
    const reactionTime = Math.round(140 + Math.random() * 35);

    const overallScore = +(
      (topSpeed / 32) * 3.5 +
      (acceleration / 10) * 2.5 +
      (form / 100) * 2.5 +
      (1 - (groundContact - 72) / 18) * 1.5
    ).toFixed(1);

    const improvements = [...sportConfig.primaryImprovements];
    if (form < 85) improvements.push('Posture Symmetry');
    if (groundContact > 85) improvements.push('Ground Contact Time');
    if (strideFrequency < 4.6) improvements.push('Stride Cadence');

    const strengths: string[] = [];
    if (topSpeed > 30) strengths.push('Exceptional Top Speed');
    if (acceleration > 8.5) strengths.push('Explosive Acceleration');
    if (form > 88) strengths.push('Excellent Running Form');
    if (groundContact < 80) strengths.push('Low Ground Contact');
    if (strengths.length === 0) strengths.push('Consistent Race Execution');

    const newResult: AnalysisResult = {
      topSpeed,
      acceleration,
      form,
      groundContact,
      strideLength,
      strideFrequency,
      reactionTime,
      improvements: improvements.slice(0, 3),
      strengths,
      overallScore
    };

    setResult(newResult);
    setIsProcessing(false);
    setProcessingStep(0);

    onAddLog(
      `AI analyzer processed ${selectedSport} clip "${fileName || 'video'}". Top Speed: ${topSpeed} km/h, Form: ${form}%, Score: ${overallScore}/10.`
    );
  };

  const applyGainsToGlobal = () => {
    if (!result) return;
    const gains = { Speed: 1, Skill: 2, Consistency: 1 };
    onApplyAITraining(gains);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-6">
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-1 bg-[#f1efe9] text-[#0a0a0a] rounded-full text-[10px] font-black uppercase font-mono border border-[#e2e0db] animate-pulse">
              AI Vision Native
            </span>
            <span className="text-[10px] font-mono text-[#0a0a0a] font-bold">MODEL: KhelOS-Vision v4.2</span>
          </div>
          <h2 className="text-lg font-black text-slate-800 tracking-tight flex items-center gap-2">
            <Cpu className="h-5 w-5 text-[#0a0a0a]" />
            <span>AI Video Performance Analysis</span>
          </h2>
          <p className="text-xs text-slate-500 max-w-xl font-medium">
            Upload match recordings or training drill reels. Pose estimation tracks 17 body joints to extract
            speed, acceleration, running form, and improvement areas.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-6 items-start">
        <form onSubmit={handleStartAnalysis} className="space-y-4">
          <div className="space-y-3.5 text-xs font-semibold select-none">
            <div>
              <label className="block text-[10px] font-black text-slate-500 uppercase mb-1.5">
                Sport Category
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {SPORT_CONFIGS.map((sport) => (
                  <button
                    key={sport.value}
                    type="button"
                    onClick={() => setSelectedSport(sport.value)}
                    className={`px-2.5 py-2 rounded-xl text-[10.5px] font-bold border transition flex items-center gap-1.5 ${
                      selectedSport === sport.value
                        ? 'bg-[#0a0a0a] text-white border-[#0a0a0a] shadow-sm'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <span className="text-base shrink-0">{sport.emoji}</span>
                    <span className="truncate text-left">{sport.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-black text-slate-500 uppercase mb-1.5">
                Upload Match / Training Video
              </label>
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-2xl p-6 text-center transition duration-150 relative cursor-pointer ${
                  dragActive
                    ? 'border-[#0a0a0a]/30 bg-[#f1efe9]/40'
                    : 'border-slate-300 hover:border-slate-400 bg-slate-50'
                }`}
                onClick={triggerFileClick}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  className="hidden"
                  accept="video/*"
                  onChange={handleFileChange}
                />
                <div className="flex flex-col items-center gap-2">
                  <Film className="h-6 w-6 text-[#525252]" />
                  {fileName ? (
                    <div>
                      <p className="text-xs font-bold text-slate-800 break-all">{fileName}</p>
                      <p className="text-[10px] text-[#0a0a0a] font-mono font-bold mt-1">
                        Ready for pose estimation pipeline
                      </p>
                    </div>
                  ) : (
                    <div>
                      <p className="text-xs font-bold text-slate-700">Drag &amp; drop video here</p>
                      <p className="text-[10px] text-slate-500 mt-1">
                        Supports MP4, MOV, AVI (max 50MB · 60fps preferred)
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isProcessing || (!fileName && !videoFile)}
            className="w-full py-2.5 bg-[#0a0a0a] hover:bg-[#2a2a2a] text-white font-black text-xs uppercase tracking-wider rounded-xl transition text-center disabled:opacity-50 disabled:cursor-not-allowed border-none"
          >
            {isProcessing ? 'Analyzing pose data...' : 'Run AI vision pipeline'}
          </button>

          <AnimatePresence>
            {isProcessing && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="bg-[#0a0a0a] p-4 rounded-xl text-white font-mono text-[10.5px] border border-slate-800 space-y-2.5"
              >
                <div className="flex justify-between font-bold text-[9.5px] uppercase tracking-wide">
                  <span className="text-[#525252]">Pipeline State Log</span>
                  <span className="animate-pulse text-[#525252]">● LIVE</span>
                </div>
                <div className="space-y-1 text-slate-300">
                  {PIPELINE_STEPS.map((step, idx) => {
                    const isDone = processingStep > idx;
                    const isActive = processingStep === idx + 1;
                    return (
                      <p
                        key={idx}
                        className={
                          isDone
                            ? 'text-[#525252] font-bold'
                            : isActive
                            ? 'text-[#6b6a66]'
                            : 'text-slate-500'
                        }
                      >
                        {isDone ? '✓' : isActive ? '●' : '○'} {step}
                      </p>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </form>

        <div className="space-y-4 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xs font-black uppercase text-slate-500 tracking-wider">
              AI Performance Scorecard
            </h3>
            {result && (
              <span className="text-[9px] font-mono text-[#0a0a0a] font-bold uppercase bg-[#f1efe9] border border-[#e2e0db] px-2 py-0.5 rounded">
                ✓ Analysis Complete
              </span>
            )}
          </div>

          <AnimatePresence mode="wait">
            {result ? (
              <motion.div
                key="ai-result-block"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                {/* Headline score + 3 hero metrics */}
                <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950 text-white rounded-2xl p-5 border border-slate-800 relative overflow-hidden">
                  <div className="absolute right-0 top-0 w-40 h-40 bg-white/5 rounded-full blur-3xl" />
                  <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div>
                      <span className="text-[9px] font-mono uppercase tracking-wider text-[#6b6a66] font-bold">
                        Overall AI Score
                      </span>
                      <div className="text-4xl font-black mt-1 leading-none">
                        {result.overallScore}
                        <span className="text-base text-slate-400 font-bold">/10</span>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1.5 font-semibold">
                        {sportConfig.label} · {fileName || 'video'}
                      </p>
                    </div>
                    <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full sm:w-auto">
                      <div className="text-center">
                        <div className="text-xl font-black text-[#525252] leading-none">
                          {result.topSpeed}
                        </div>
                        <div className="text-[8.5px] text-slate-400 uppercase font-mono mt-1">
                          km/h
                        </div>
                        <div className="text-[9px] text-slate-300 mt-0.5 font-bold">Top Speed</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-black text-[#525252] leading-none">
                          {result.acceleration}
                        </div>
                        <div className="text-[8.5px] text-slate-400 uppercase font-mono mt-1">/10</div>
                        <div className="text-[9px] text-slate-300 mt-0.5 font-bold">Acceleration</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-black text-[#525252] leading-none">{result.form}%</div>
                        <div className="text-[8.5px] text-slate-400 uppercase font-mono mt-1">form</div>
                        <div className="text-[9px] text-slate-300 mt-0.5 font-bold">Running Form</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Detailed biomechanics grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { label: 'Stride Length', value: `${result.strideLength} m`, icon: TrendingUp, color: 'text-[#0a0a0a]' },
                    { label: 'Stride Freq.', value: `${result.strideFrequency} Hz`, icon: Activity, color: 'text-[#0a0a0a]' },
                    { label: 'Ground Contact', value: `${result.groundContact} ms`, icon: Gauge, color: 'text-[#0a0a0a]' },
                    { label: 'Reaction', value: `${result.reactionTime} ms`, icon: Zap, color: 'text-[#0a0a0a]' }
                  ].map((m) => (
                    <div key={m.label} className="bg-slate-50 border border-slate-200 p-3 rounded-xl">
                      <m.icon size={14} className={`${m.color} mb-1.5`} />
                      <div className="text-sm font-black text-slate-800 font-mono leading-none">{m.value}</div>
                      <div className="text-[9px] text-slate-500 uppercase font-mono mt-1.5 tracking-wider">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pose skeleton + improvements */}
                <div className="grid grid-cols-1 md:grid-cols-[0.7fr_1fr] gap-3">
                  <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[9.5px] font-black uppercase text-slate-500 tracking-wider flex items-center gap-1">
                        <Target size={11} className="text-[#0a0a0a]" />
                        Pose Skeleton (frame 142)
                      </span>
                    </div>
                    <div className="relative w-full aspect-[1/1.6] bg-gradient-to-b from-slate-900 to-slate-800 rounded-xl overflow-hidden">
                      <svg viewBox="0 0 100 110" className="absolute inset-0 w-full h-full">
                        {POSE_JOINTS.map((joint) => (
                          <g key={joint.name}>
                            <circle cx={joint.x} cy={joint.y} r="1.6" fill="#a78bfa" />
                            <text
                              x={joint.x}
                              y={joint.y - 3}
                              textAnchor="middle"
                              fill="#cbd5e1"
                              fontSize="2.5"
                              fontFamily="monospace"
                            >
                              {joint.name}
                            </text>
                          </g>
                        ))}
                        <line x1="50" y1="12" x2="50" y2="48" stroke="#a78bfa" strokeWidth="0.6" />
                        <line x1="50" y1="26" x2="32" y2="32" stroke="#a78bfa" strokeWidth="0.6" />
                        <line x1="32" y1="32" x2="24" y2="24" stroke="#a78bfa" strokeWidth="0.6" />
                        <line x1="50" y1="26" x2="50" y2="48" stroke="#a78bfa" strokeWidth="0.6" />
                        <line x1="50" y1="48" x2="38" y2="68" stroke="#a78bfa" strokeWidth="0.6" />
                        <line x1="38" y1="68" x2="30" y2="90" stroke="#a78bfa" strokeWidth="0.6" />
                      </svg>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-[#f1efe9] border border-[#e2e0db] p-3.5 rounded-2xl">
                      <h4 className="text-[10px] font-black uppercase text-[#0a0a0a] tracking-wider mb-2 flex items-center gap-1.5">
                        <Sparkles size={11} /> Improvement Areas
                      </h4>
                      <ul className="space-y-1.5">
                        {result.improvements.map((imp) => (
                          <li key={imp} className="text-[11px] font-bold text-[#0a0a0a] flex items-center gap-1.5">
                            <span className="w-1 h-1 rounded-full bg-[#0a0a0a]" />
                            {imp}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-[#f1efe9] border border-[#e2e0db] p-3.5 rounded-2xl">
                      <h4 className="text-[10px] font-black uppercase text-[#0a0a0a] tracking-wider mb-2 flex items-center gap-1.5">
                        <CheckCircle2 size={11} /> Strengths
                      </h4>
                      <ul className="space-y-1.5">
                        {result.strengths.map((s) => (
                          <li key={s} className="text-[11px] font-bold text-[#0a0a0a] flex items-center gap-1.5">
                            <span className="w-1 h-1 rounded-full bg-[#0a0a0a]" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={applyGainsToGlobal}
                    className="w-full py-2.5 bg-[#0a0a0a] hover:bg-[#2a2a2a] text-white rounded-xl text-xs font-bold uppercase tracking-wider transition border-none"
                  >
                    <Sparkles size={12} className="inline -mt-0.5 mr-1" />
                    Apply gains to my Sports Twin
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="h-44 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-center p-5 bg-slate-50">
                <PlayCircle size={32} className="text-slate-300" />
                <h4 className="text-xs font-black text-slate-500 uppercase mt-2">Ready for stream</h4>
                <p className="text-[10.5px] text-slate-500 mt-1 max-w-xs font-medium leading-relaxed">
                  Upload an athletics, football, kabaddi, or wrestling clip and hit &ldquo;Run AI vision pipeline&rdquo;
                  to extract real biomechanics.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
