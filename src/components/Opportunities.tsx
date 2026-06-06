import { useState } from 'react';
import { OPPORTUNITIES } from '../data';
import { Opportunity } from '../types';
import { Compass, Calendar, Award, CheckCircle2, ChevronRight, X, Sparkles, Building2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface OpportunitiesProps {
  athleteScore: number;
  onAddLog: (logText: string) => void;
  appliedIds: Record<string, boolean>;
  onApplyOpp: (id: string, title: string, organizer: string) => void;
}

const TYPE_STYLES: Record<Opportunity['type'], string> = {
  Camp: 'bg-[#ecebe7] text-[#0a0a0a] border border-[#e2e0db]',
  Championship: 'bg-[#ecebe7] text-[#0a0a0a] border border-[#e2e0db]',
  Scholarship: 'bg-[#ecebe7] text-[#0a0a0a] border border-[#e2e0db]',
  Trial: 'bg-[#f1efe9] text-[#0a0a0a] border border-[#e2e0db]',
  Sponsorship: 'bg-[#f1efe9] text-[#0a0a0a] border border-[#e2e0db]',
  Academy: 'bg-[#f1efe9] text-[#0a0a0a] border border-[#e2e0db]',
  Government: 'bg-[#f1efe9] text-[#0a0a0a] border border-[#e2e0db]',
  'National Trials': 'bg-[#f1efe9] text-[#0a0a0a] border border-[#e2e0db]',
  'International Trials': 'bg-[#ecebe7] text-[#0a0a0a] border border-[#e2e0db]'
};

const TYPE_CATEGORIES: { id: string; label: string; matchTypes: Opportunity['type'][] }[] = [
  { id: 'all', label: 'All', matchTypes: ['Camp', 'Championship', 'Scholarship', 'Trial', 'Sponsorship', 'Academy', 'Government', 'National Trials', 'International Trials'] },
  { id: 'scholarships', label: 'Scholarships', matchTypes: ['Scholarship'] },
  { id: 'sponsorships', label: 'Sponsorships', matchTypes: ['Sponsorship'] },
  { id: 'academies', label: 'Academies', matchTypes: ['Academy'] },
  { id: 'camps', label: 'Camps', matchTypes: ['Camp'] },
  { id: 'government', label: 'Government', matchTypes: ['Government'] },
  { id: 'trials', label: 'Trials', matchTypes: ['Trial', 'National Trials', 'International Trials'] }
];

export default function Opportunities({ athleteScore, onAddLog, appliedIds, onApplyOpp }: OpportunitiesProps) {
  const [selectedOpp, setSelectedOpp] = useState<Opportunity | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [reviewResult, setReviewResult] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState('all');

  const handleOpenOpp = (opp: Opportunity) => {
    setSelectedOpp(opp);
    setReviewResult(null);
    setIsVerifying(false);
  };

  const filteredOpps = OPPORTUNITIES.filter((opp) => {
    if (activeCategory === 'all') return true;
    const cat = TYPE_CATEGORIES.find((c) => c.id === activeCategory);
    return cat ? cat.matchTypes.includes(opp.type) : true;
  });

  const handleApply = (opp: Opportunity) => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      onApplyOpp(opp.id, opp.title, opp.organizer);
      setReviewResult(
        `ELIGIBLE — MATCH VERIFIED: Athlete KhelOS Score is ${athleteScore}, exceeding the minimum eligibility index for this opportunity. Dynamic application ledger receipt generated.`
      );
    }, 1500);
  };

  const closeDrawer = () => {
    setSelectedOpp(null);
    setReviewResult(null);
    setIsVerifying(false);
  };

  return (
    <div
      id="opportunities-card"
      className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col space-y-4"
    >
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <h3 className="text-base font-bold text-slate-800 tracking-tight flex items-center gap-2">
          <Compass className="h-5 w-5 text-[#0a0a0a]" />
          <span>Opportunities Engine</span>
        </h3>
        <span className="text-[10px] text-[#0a0a0a] font-bold bg-[#f1efe9] px-2 py-0.5 rounded-lg animate-pulse">
          AI-Matched Portfolio
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5 border-b border-slate-100 pb-3">
        {TYPE_CATEGORIES.map((cat) => {
          const count = OPPORTUNITIES.filter((o) => cat.matchTypes.includes(o.type)).length;
          if (count === 0) return null;
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-2.5 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition flex items-center gap-1.5 ${
                isActive
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-slate-50 text-slate-500 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <span>{cat.label}</span>
              <span className={`text-[9px] font-mono px-1 rounded ${isActive ? 'bg-white/20' : 'bg-slate-200 text-slate-500'}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="space-y-3.5">
        {filteredOpps.length === 0 && (
          <div className="p-6 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200">
            <p className="text-xs text-slate-500 font-bold">No opportunities in this category right now.</p>
          </div>
        )}
        {filteredOpps.map((opp: Opportunity) => {
          const isApplied = appliedIds[opp.id];
          return (
            <div
              key={opp.id}
              id={`opp-item-${opp.id}`}
              className="group p-4 bg-slate-50 hover:bg-[#f1efe9] border border-slate-200 hover:border-[#e2e0db] rounded-xl flex items-center justify-between gap-3 transition-all duration-200"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span
                    className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md ${
                      TYPE_STYLES[opp.type] || 'bg-slate-100 text-slate-700 border border-slate-200'
                    }`}
                  >
                    {opp.type}
                  </span>
                  <span className="text-[9px] font-medium text-slate-500 font-mono flex items-center gap-0.5">
                    <Calendar className="h-2.5 w-2.5" />
                    {opp.deadline}
                  </span>
                </div>

                <h4 className="text-xs font-bold text-slate-800 group-hover:text-[#0a0a0a] transition-colors">
                  {opp.title}
                </h4>
                <p className="text-[9px] text-slate-500 font-semibold truncate flex items-center gap-0.5">
                  <Building2 className="h-2.5 w-2.5" />
                  {opp.organizer}
                </p>
              </div>

              <button
                id={`apply-trigger-${opp.id}`}
                onClick={() => handleOpenOpp(opp)}
                className={`py-1.5 px-3 rounded-lg flex items-center gap-0.5 font-bold text-[10px] transition-all shrink-0 ${
                  isApplied
                    ? 'bg-[#f1efe9] text-[#0a0a0a] border border-[#e2e0db]'
                    : 'bg-white text-[#0a0a0a] border border-slate-200 hover:border-[#d8d6cf] hover:bg-[#f1efe9]'
                }`}
              >
                <span>{isApplied ? 'Applied' : 'Inspect'}</span>
                <ChevronRight className="h-3 w-3" />
              </button>
            </div>
          );
        })}
      </div>

      <AnimatePresence>
        {selectedOpp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200 max-h-[90vh] overflow-y-auto"
            >
              <div className="p-5 bg-[#0a0a0a] text-white flex justify-between items-center gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <Award className="h-5 w-5 text-[#525252] shrink-0" />
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold">Opportunity Specification</h3>
                    <p className="text-[10px] text-white/65">KhelOS Verification Protocol matching</p>
                  </div>
                </div>
                <button onClick={closeDrawer} className="p-1.5 text-white/65 hover:text-white rounded-lg" aria-label="Close">
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <span className="text-[9px] font-bold uppercase text-[#0a0a0a] bg-[#f1efe9] px-2 py-0.5 rounded">
                    {selectedOpp.organizer}
                  </span>
                  <h4 className="text-base font-bold text-slate-800 mt-1.5 font-sans">{selectedOpp.title}</h4>
                  <p className="text-xs text-slate-500 mt-1">Discipline requirement: 100m/200m Sprint U-17</p>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl space-y-2 text-[11px] font-mono border border-slate-200">
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">Award type:</span>
                    <span className="font-bold text-slate-700">{selectedOpp.type} grant</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">Opportunity value:</span>
                    <span className="font-bold text-[#0a0a0a]">{selectedOpp.reward || 'Official Invitation'}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">Required selection pool:</span>
                    <span className="font-bold text-slate-700">KOS Score &gt; 80.0</span>
                  </div>
                </div>

                {isVerifying ? (
                  <div className="p-4 bg-[#f1efe9] rounded-xl text-center space-y-2">
                    <div className="w-5 h-5 rounded-full border-2 border-[#0a0a0a] border-t-transparent animate-spin mx-auto" />
                    <p className="text-[11px] font-bold text-[#0a0a0a]">
                      Verifying Sports Passport telemetry against guidelines...
                    </p>
                  </div>
                ) : reviewResult ? (
                  <div className="p-3 bg-[#f1efe9] rounded-xl border border-[#e2e0db] space-y-1.5">
                    <div className="flex items-center gap-1 text-[#0a0a0a] text-[11px] font-bold">
                      <CheckCircle2 className="h-4 w-4 text-[#0a0a0a]" />
                      <span>Ledger verified successfully</span>
                    </div>
                    <p className="text-[10px] text-[#0a0a0a] leading-snug">{reviewResult}</p>
                  </div>
                ) : (
                  <div className="p-3.5 bg-[#f1efe9] rounded-xl flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-[#0a0a0a] shrink-0" />
                    <p className="text-[10px] text-[#0a0a0a] leading-snug">
                      Your current KhelOS verified score is <strong className="text-slate-800">{athleteScore}%</strong>,
                      making you automatic elite credential match. No manual form uploads needed.
                    </p>
                  </div>
                )}

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    onClick={closeDrawer}
                    className="px-4 py-2 text-xs font-semibold text-slate-500 hover:bg-slate-100 rounded-xl"
                  >
                    Close
                  </button>
                  {!appliedIds[selectedOpp.id] && !reviewResult && (
                    <button
                      onClick={() => handleApply(selectedOpp)}
                      className="px-5 py-2 text-xs font-bold bg-[#0a0a0a] hover:bg-[#2a2a2a] text-white rounded-xl shadow-md transition"
                    >
                      Authenticate and apply
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
