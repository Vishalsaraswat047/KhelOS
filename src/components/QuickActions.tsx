import { useState, FormEvent, ComponentType } from 'react';
import { QuickActionItem } from '../types';
import { CloudLightning, Compass, Users, Sparkles, X, UploadCloud, Play, AlertCircle, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface QuickActionsProps {
  actions: QuickActionItem[];
  onAddLog: (logText: string) => void;
  onNewPerformanceRecord: (month: string, time: number, venue: string) => void;
  onApplyAITraining: (gains: Record<string, number>) => void;
  onAddTrainingHours: (hours: number) => void;
}

const ICON_MAP: Record<string, ComponentType<{ className?: string }>> = {
  CloudLightning,
  Compass,
  Users,
  Sparkles
};

export default function QuickActions({
  actions,
  onAddLog,
  onNewPerformanceRecord,
  onApplyAITraining,
  onAddTrainingHours
}: QuickActionsProps) {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const [performanceFile, setPerformanceFile] = useState<File | null>(null);
  const [uploadValue, setUploadValue] = useState('');
  const [uploadType, setUploadType] = useState('sprint-100m');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<{
    strideFrequency: string;
    groundContactTime: string;
    launchAngle: string;
    biomechanicsScore: string;
    efficiencyRate: string;
    recommendation: string;
  } | null>(null);

  const handleActionClick = (id: string) => {
    if (id === 'competitions') {
      const oppCardEl = document.getElementById('opportunities-card');
      if (oppCardEl) {
        oppCardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        onAddLog('Scrolled directly to matching competitions portfolio list');
      } else {
        setActiveModal(id);
      }
      return;
    }
    setActiveModal(id);
    setUploadSuccess(false);
    setAnalysisResult(null);
  };

  const handleUploadSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!uploadValue) return;

    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setUploadSuccess(true);

      const parsedNum = parseFloat(uploadValue);
      if (!isNaN(parsedNum)) {
        onNewPerformanceRecord(
          'Jun 26',
          parsedNum,
          uploadType === 'sprint-100m' ? 'AFI Selection Cup' : 'UP State Meet'
        );
        onAddTrainingHours(6);
        onAddLog(`Cryptographically verified new sprint trial of ${parsedNum}s on the KhelOS Ledger.`);
      } else {
        onAddLog(`Verified a new performance entry for ${uploadType} of "${uploadValue}"`);
      }
    }, 1500);
  };

  const runAISimulation = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysisResult({
        strideFrequency: '4.3 Hz',
        groundContactTime: '0.082s',
        launchAngle: '46.2 degrees',
        biomechanicsScore: '94.8/100',
        efficiencyRate: '97.2%',
        recommendation:
          'Increase core explosive power in first 3 strides; ground transition velocity has increased by 1.2%.'
      });
      onAddLog('Executed AI biomechanics video analysis on posture clearance');
    }, 2000);
  };

  const closeModal = () => {
    setActiveModal(null);
    setUploadSuccess(false);
    setAnalysisResult(null);
  };

  return (
    <div id="quick-actions-card" className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-bold text-slate-800 tracking-tight flex items-center gap-2">
          <CloudLightning className="h-5 w-5 text-[#0a0a0a]" />
          <span>Quick Actions</span>
        </h3>
        <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-lg">Athlete Suite</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {actions.map((act) => {
          const Icon = ICON_MAP[act.iconName] ?? CloudLightning;
          return (
            <button
              key={act.id}
              id={`quick-action-btn-${act.id}`}
              onClick={() => handleActionClick(act.id)}
              className="w-full p-3.5 text-left flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-[#f1efe9] hover:border-[#d8d6cf] hover:shadow-sm transition-all duration-200 group"
            >
              <div className="p-2 bg-white rounded-lg text-[#0a0a0a] shadow-sm group-hover:bg-[#ecebe7] transition-colors shrink-0">
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0 space-y-0.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-800 group-hover:text-[#0a0a0a] transition-colors">
                    {act.label}
                  </span>
                  {act.badge && <span className={act.badgeColorClass}>{act.badge}</span>}
                </div>
                <p className="text-[10px] text-slate-500 leading-snug">{act.description}</p>
              </div>
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {activeModal === 'upload' && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200"
            >
              <div className="p-5 bg-[#0a0a0a] text-white flex justify-between items-center">
                <div className="flex items-center gap-2 min-w-0">
                  <CloudLightning className="h-5 w-5 text-[#525252] shrink-0" />
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold">Upload Performance Entry</h3>
                    <p className="text-[10px] text-white/65">KhelOS Sports Ledger decentralized entry</p>
                  </div>
                </div>
                <button onClick={closeModal} className="p-1.5 text-white/65 hover:text-white rounded-lg" aria-label="Close">
                  <X className="h-4 w-4" />
                </button>
              </div>

              {!uploadSuccess ? (
                <form onSubmit={handleUploadSubmit} className="p-6 space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1">Discipline category</label>
                    <select
                      value={uploadType}
                      onChange={(e) => setUploadType(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-slate-200 focus:border-[#0a0a0a]/30 focus:outline-none rounded-xl"
                    >
                      <option value="sprint-100m">100m sprint trial (seconds)</option>
                      <option value="sprint-200m">200m sprint trial (seconds)</option>
                      <option value="triple-jump">Triple jump (meters)</option>
                      <option value="academic-fit">AFI fitness assessment</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1">Timing / assessment result</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 10.42"
                      value={uploadValue}
                      onChange={(e) => setUploadValue(e.target.value)}
                      className="w-full px-4 py-2 text-sm border border-slate-200 focus:border-[#0a0a0a]/30 focus:outline-none rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1">
                      Attach supporting proof file
                    </label>
                    <div className="p-5 border-2 border-dashed border-slate-300 hover:border-[#0a0a0a]/30 rounded-xl text-center bg-slate-50 cursor-pointer transition-colors relative">
                      <input
                        type="file"
                        onChange={(e) => {
                          if (e.target.files?.[0]) setPerformanceFile(e.target.files[0]);
                        }}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        accept=".mp4,.pdf,.gpx,.fit,video/*"
                      />
                      <UploadCloud className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                      <p className="text-xs text-slate-600 font-semibold">
                        {performanceFile ? performanceFile.name : 'Drag & drop or click to browse'}
                      </p>
                      <p className="text-[10px] text-slate-500 mt-1">Accepts MP4, GPX, FIT, PDF up to 45MB</p>
                    </div>
                  </div>

                  <div className="p-3 bg-[#f1efe9] text-[#0a0a0a] rounded-xl flex items-start gap-2 text-[10px]">
                    <AlertCircle className="h-4 w-4 text-[#0a0a0a] shrink-0 mt-0.5" />
                    <span>
                      Submitted times are analyzed by our AI model and compared against state timekeeping telemetry before
                      locking.
                    </span>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="px-4 py-2 text-xs font-semibold text-slate-500 hover:bg-slate-100 rounded-xl"
                    >
                      Close
                    </button>
                    <button
                      type="submit"
                      disabled={isUploading}
                      className="px-5 py-2 text-xs font-bold bg-[#0a0a0a] hover:bg-[#2a2a2a] text-white rounded-xl shadow-md transition disabled:bg-slate-400"
                    >
                      {isUploading ? 'Verifying ledger...' : 'Submit to verification'}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="p-8 text-center space-y-4">
                  <CheckCircle2 className="h-12 w-12 text-[#525252] mx-auto" />
                  <div>
                    <h4 className="text-base font-bold text-slate-800">Performance entry pending</h4>
                    <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                      Your 100m sprint record of <strong>{uploadValue}s</strong> has been successfully submitted. It has
                      been queued for verification with standard state telemetry.
                    </p>
                  </div>
                  <button
                    onClick={closeModal}
                    className="px-6 py-2 text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white rounded-xl transition"
                  >
                    Done
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}

        {activeModal === 'ai-check' && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200"
            >
              <div className="p-5 bg-[#0a0a0a] text-white flex justify-between items-center">
                <div className="flex items-center gap-2 min-w-0">
                  <Sparkles className="h-5 w-5 text-[#525252] animate-pulse shrink-0" />
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold">KhelOS Biomechanics Engine</h3>
                    <p className="text-[10px] text-white/65">AI video stride kinematics &amp; posture analytics</p>
                  </div>
                </div>
                <button onClick={closeModal} className="p-1.5 text-white/65 hover:text-white rounded-lg" aria-label="Close">
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6">
                {!analysisResult ? (
                  <div className="space-y-4 text-center">
                    <div className="p-6 border-2 border-dashed border-[#d8d6cf] bg-[#f1efe9]/50 rounded-2xl">
                      <Play className="h-10 w-10 text-[#525252] mx-auto mb-3" />
                      <p className="text-xs text-slate-700 font-bold">Upload your sprint acceleration video (max 12s)</p>
                      <p className="text-[10px] text-slate-500 mt-1">
                        Recommended: 1080p, 60fps profile angle covering block takeoff
                      </p>
                    </div>

                    <p className="text-[11px] text-slate-500">
                      Our advanced vision network traces key skeletal coordinates (head, shoulders, hip, knees, ankles) to
                      compute real-time launch efficiency.
                    </p>

                    <button
                      onClick={runAISimulation}
                      disabled={isAnalyzing}
                      className="w-full py-3 text-xs font-bold bg-[#0a0a0a] hover:bg-[#2a2a2a] text-white rounded-xl shadow-lg transition-all disabled:bg-slate-400"
                    >
                      {isAnalyzing ? 'Computing frame coordinates...' : 'Execute computational run (simulate)'}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="bg-[#f1efe9] rounded-2xl p-4 border border-[#e2e0db]">
                      <h4 className="text-xs font-bold text-[#0a0a0a] border-b border-[#e2e0db] pb-2 mb-3">
                        AI Vision Core Telemetry
                      </h4>

                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div className="bg-white p-2.5 rounded-lg border border-[#e2e0db]">
                          <span className="text-[9px] text-slate-500 block uppercase font-bold">Stride Frequency</span>
                          <span className="font-extrabold text-slate-800">{analysisResult.strideFrequency}</span>
                        </div>
                        <div className="bg-white p-2.5 rounded-lg border border-[#e2e0db]">
                          <span className="text-[9px] text-slate-500 block uppercase font-bold">Ground Contact</span>
                          <span className="font-extrabold text-[#0a0a0a]">{analysisResult.groundContactTime}</span>
                        </div>
                        <div className="bg-white p-2.5 rounded-lg border border-[#e2e0db]">
                          <span className="text-[9px] text-slate-500 block uppercase font-bold">Takeoff Angle</span>
                          <span className="font-extrabold text-slate-800">{analysisResult.launchAngle}</span>
                        </div>
                        <div className="bg-white p-2.5 rounded-lg border border-[#e2e0db]">
                          <span className="text-[9px] text-slate-500 block uppercase font-bold">Kinematic Score</span>
                          <span className="font-extrabold text-[#0a0a0a]">{analysisResult.biomechanicsScore}</span>
                        </div>
                      </div>

                      <div className="mt-4 p-3 bg-white/80 rounded-xl border border-[#e2e0db]">
                        <span className="text-[9px] font-bold text-[#0a0a0a] uppercase block">
                          AI biomechanical coaching action
                        </span>
                        <p className="text-[10px] text-slate-600 leading-relaxed mt-1">{analysisResult.recommendation}</p>
                      </div>

                      <div className="mt-3 p-3 bg-[#ecebe7]/40 rounded-xl border border-[#e2e0db] text-xs">
                        <p className="text-[9.5px] text-[#0a0a0a] font-medium leading-relaxed">
                          <strong>Integrate AI posture gains:</strong> Correct takeoff biomechanics automatically with
                          Coach Rahul&rsquo;s directives. Recalculates athletic index by{' '}
                          <strong className="text-[#0a0a0a] font-bold">+4 Skill</strong> and{' '}
                          <strong className="text-[#0a0a0a] font-bold">+2 Speed</strong>.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            onApplyAITraining({ Skill: 4, Speed: 2 });
                            closeModal();
                          }}
                          className="w-full mt-2 py-1.5 bg-[#0a0a0a] hover:bg-[#2a2a2a] text-white font-bold text-[10px] rounded-lg transition-all"
                        >
                          Apply AI posture gains to profile
                        </button>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => setAnalysisResult(null)}
                        className="flex-1 py-2 text-xs font-bold border border-slate-200 text-slate-500 hover:bg-slate-50 rounded-xl"
                      >
                        Reset video
                      </button>
                      <button
                        onClick={closeModal}
                        className="flex-1 py-2 text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white rounded-xl"
                      >
                        Done
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}

        {(activeModal === 'competitions' || activeModal === 'coach') && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-sm bg-white rounded-2xl shadow-2xl overflow-hidden p-6 text-center border border-slate-200"
            >
              <Compass className="h-10 w-10 text-[#0a0a0a] mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-800">
                {activeModal === 'competitions' ? 'Scouting & Competitions' : 'Coaching Infrastructure'}
              </h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                {activeModal === 'competitions'
                  ? 'All upcoming state federation, AFI trials, and university meets are mapped on the Opportunity Network on the right. Search & filter parameters are automatically linked.'
                  : "Contact query sent successfully to Coach Rahul Verma's high-performance cohort. You are currently scheduled for a remote form-posture adjustment call."}
              </p>
              <button
                onClick={closeModal}
                className="mt-5 px-6 py-2 text-xs font-bold bg-[#0a0a0a] hover:bg-[#2a2a2a] text-white rounded-xl transition"
              >
                Understood
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
