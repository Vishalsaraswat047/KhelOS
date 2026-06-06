import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Link2,
  Eye,
  Share2,
  Check,
  Mail,
  Globe,
  Award,
  Trophy,
  Smartphone
} from 'lucide-react';

interface ShowcaseStudioProps {
  onAddLog: (logText: string) => void;
  athleteName: string;
  sport: string;
  overallScore: number;
}

export default function ShowcaseStudio({
  onAddLog,
  athleteName,
  sport,
  overallScore
}: ShowcaseStudioProps) {
  const [copied, setCopied] = useState(false);
  const [showScoutPreview, setShowScoutPreview] = useState(false);
  const [scoutEmail, setScoutEmail] = useState('');
  const [scoutFirm, setScoutFirm] = useState('Gosports India Foundation');
  const [profileUrlSlug, setProfileUrlSlug] = useState('vishal-saraswat');

  const fullUrl = `khelos.com/${profileUrlSlug}`;

  const handleCopyLink = () => {
    setCopied(true);
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(fullUrl).catch(() => {});
    }
    onAddLog(`Generated and copied public portfolio broadcast link to clipboard: ${fullUrl}`);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scoutEmail) return;
    onAddLog(`Broadcasted public credentials packet to scout target matrix: "${scoutFirm}" at ${scoutEmail}.`);
    setScoutEmail('');
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-6">

      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-1 bg-[#f1efe9] text-[#0a0a0a] rounded-full text-[10px] font-black uppercase font-mono border border-[#e2e0db] animate-pulse">
              Broadcaster
            </span>
            <span className="text-[10px] font-mono text-[#0a0a0a] font-bold">PORTFOLIO PROTOCOL: ACTIVE</span>
          </div>
          <h2 className="text-lg font-black text-slate-800 tracking-tight flex items-center gap-2">
            <Share2 className="h-5 w-5 text-[#0a0a0a]" />
            <span>Showcase Studio Portfolio Builder</span>
          </h2>
          <p className="text-xs text-slate-500 max-w-xl font-medium">
            Generate and broadcast your verified athletic curriculum vitae. Translate raw smartwatch files and athletic trial points into credentials for scout agencies.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 bg-slate-50 p-5 rounded-2xl border border-slate-200">

        <div className="space-y-3.5">
          <h4 className="text-[10.5px] font-black uppercase text-slate-500 tracking-wider">Configure Custom Broadcast Handle</h4>

          <div className="space-y-2 text-xs">
            <div className="flex rounded-xl overflow-hidden border border-slate-200 select-none">
              <span className="bg-slate-100 px-3 py-2 border-r border-slate-200 text-slate-500 font-mono font-bold flex items-center">
                khelos.com/
              </span>
              <input
                type="text"
                className="flex-grow px-3 py-2 bg-white text-slate-800 focus:outline-none"
                value={profileUrlSlug}
                onChange={(e) => setProfileUrlSlug(e.target.value.toLowerCase().replace(/\s+/g, '-'))}
              />
            </div>
            <p className="text-[10px] text-slate-500 font-medium">
              This slug generates an off-chain public selector dashboard scouts can view anywhere.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleCopyLink}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold uppercase transition flex items-center gap-1.5 border-none"
            >
              {copied ? <Check size={13} /> : <Link2 size={13} />}
              <span>{copied ? 'Link Copied!' : 'Copy Link'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowScoutPreview((v) => !v)}
              className="px-4 py-2 bg-[#f1efe9] border border-[#e2e0db] text-[#0a0a0a] hover:bg-[#ecebe7] rounded-xl text-xs font-bold uppercase transition flex items-center gap-1.5"
            >
              <Eye size={13} />
              <span>{showScoutPreview ? 'Close Scout Preview' : 'Live Scout View Mockup'}</span>
            </button>
          </div>
        </div>

        <form onSubmit={handleBroadcast} className="space-y-3.5">
          <h4 className="text-[10.5px] font-black uppercase text-slate-500 tracking-wider">Direct Scouting Broadcast</h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="space-y-1">
              <label className="block text-[9.5px] text-slate-500 uppercase font-black">Scout Agency / Lead Coach</label>
              <input
                type="text"
                className="w-full px-3 py-1.5 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0a0a0a]/30"
                value={scoutFirm}
                onChange={(e) => setScoutFirm(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="block text-[9.5px] text-slate-500 uppercase font-black">Direct Scout Recruiter Email</label>
              <input
                type="email"
                required
                placeholder="scout@foundation.org"
                className="w-full px-3 py-1.5 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0a0a0a]/30"
                value={scoutEmail}
                onChange={(e) => setScoutEmail(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-[#0a0a0a] hover:bg-[#2a2a2a] text-white text-xs font-black uppercase rounded-xl transition border-none"
          >
            <Mail size={12} className="inline -mt-0.5 mr-1.5" />
            Broadcast Secured Profile Dossier
          </button>
        </form>

      </div>

      <AnimatePresence>
        {showScoutPreview && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border border-[#0a0a0a] rounded-3xl p-5 sm:p-6 bg-slate-900 text-white space-y-6 relative overflow-hidden shadow-lg"
          >
            <div className="absolute right-0 top-0 w-80 h-96 bg-[#0a0a0a]/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute left-6 bottom-0 w-44 h-44 bg-[#0a0a0a]/5 rounded-full blur-xl pointer-events-none" />

            <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1 text-[10px] text-slate-400 font-mono rounded-lg border border-slate-700 w-full md:w-80 select-none">
              <Globe size={11} className="text-slate-500" />
              <span>https://khelos.com/{profileUrlSlug}</span>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative z-10 select-none">
              <div className="flex gap-3 min-w-0">
                <div className="w-12 h-12 rounded-full border-2 border-[#0a0a0a]/30 flex items-center justify-center font-bold text-lg bg-[#0a0a0a] text-[#525252] shrink-0">
                  {athleteName.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h3 className="text-sm font-black tracking-tight">{athleteName}</h3>
                    <span className="text-[8px] bg-[#0a0a0a]/20 text-[#6b6a66] font-black px-1.5 py-0.5 rounded border border-[#0a0a0a]/30/30 uppercase tracking-wide">
                      VERIFIED PASS
                    </span>
                  </div>
                  <p className="text-[10.5px] text-slate-500 font-bold mt-1 uppercase tracking-wide text-[#525252]">{sport}</p>
                </div>
              </div>

              <div className="flex gap-4 sm:gap-5 font-mono text-right text-xs">
                <div>
                  <span className="block text-[8px] text-slate-500 uppercase">Khel Score</span>
                  <span className="text-lg font-black tracking-tight text-[#525252]">{overallScore}/1000</span>
                </div>
                <div>
                  <span className="block text-[8px] text-slate-500 uppercase">Tier Group</span>
                  <span className="text-lg font-black tracking-tight text-[#525252]">Tier 1 Elite</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-semibold relative z-10">

              <div className="bg-white/5 border border-white/10 p-4 rounded-xl space-y-2">
                <h5 className="text-[9.5px] uppercase font-black tracking-wide text-[#6b6a66] flex items-center gap-1 leading-none">
                  <Smartphone size={12} />
                  <span>Verified Wearables Logs</span>
                </h5>
                <div className="space-y-1 text-[11px] text-slate-300">
                  <p>Garmin Connect Select: Active 142h</p>
                  <p>Resting HR Average: 52 bpm</p>
                  <p>VO2 Max verified: 62.4 ml/kg</p>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 p-4 rounded-xl space-y-2">
                <h5 className="text-[9.5px] uppercase font-black tracking-wide text-[#6b6a66] flex items-center gap-1 leading-none">
                  <Trophy size={11} />
                  <span>Competition podiums</span>
                </h5>
                <div className="space-y-1 text-[11px] text-slate-300">
                  <p>Gold - State Athletics Trials (10.45s)</p>
                  <p>Gold - All India Schools Meet (10.70s)</p>
                  <p>Silver - Junior Federation Cup (10.82s)</p>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 p-4 rounded-xl space-y-2">
                <h5 className="text-[9.5px] uppercase font-black tracking-wide text-[#6b6a66] flex items-center gap-1 leading-none">
                  <Award size={11} />
                  <span>Certificates Integrity</span>
                </h5>
                <div className="space-y-1 text-[11px] text-slate-300">
                  <p>UP Athletics Champion Pass</p>
                  <p>AFI Junior Sports Ledger proof</p>
                  <p>Garmin Telemetry integrity OK</p>
                </div>
              </div>

            </div>

            <div className="border-t border-slate-800 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[10.5px]">
              <span className="text-slate-400 leading-relaxed max-w-sm">
                Recruiters and selection coaches can contact this athlete directly by triggering standard credentials decryption request flags.
              </span>
              <button
                type="button"
                className="px-4 py-2 bg-[#0a0a0a] hover:bg-[#0a0a0a] font-bold uppercase rounded-lg text-white border-none shrink-0"
              >
                Initiate Scout Handshake
              </button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
