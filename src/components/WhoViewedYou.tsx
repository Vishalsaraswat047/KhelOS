import { PROFILE_VIEWERS } from '../data';
import { ProfileViewer } from '../types';
import { Eye, ShieldCheck, Send, Check } from 'lucide-react';

interface WhoViewedYouProps {
  invitedViewers: Record<string, boolean>;
  onSharePassport: (id: string, name: string) => void;
  scoutQueriesCount: number;
}

export default function WhoViewedYou({ invitedViewers, onSharePassport, scoutQueriesCount }: WhoViewedYouProps) {
  return (
    <div id="who-viewed-you-card" className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-base font-bold text-slate-800 tracking-tight flex items-center gap-2">
          <Eye className="h-5 w-5 text-[#0a0a0a]" />
          <span>Who Viewed You</span>
        </h3>
        <span className="text-[10px] bg-slate-100 font-bold text-slate-500 px-2 py-0.5 rounded">
          Scout Tracker
        </span>
      </div>

      <div className="space-y-4">
        {PROFILE_VIEWERS.map((viewer: ProfileViewer) => (
          <div
            key={viewer.id}
            className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100 last:border-0 last:pb-0"
          >
            <div className="flex items-start gap-3 min-w-0">
              <div className="relative w-10 h-10 rounded-xl bg-[#f1efe9] border border-[#e2e0db] shrink-0 flex items-center justify-center text-xs font-bold text-[#0a0a0a]">
                {viewer.initials}
                {viewer.isVerified && (
                  <div className="absolute -bottom-1 -right-1 bg-[#0a0a0a] text-white rounded-full p-0.5 border border-white">
                    <ShieldCheck className="h-2.5 w-2.5" />
                  </div>
                )}
              </div>

              <div className="space-y-0.5 min-w-0">
                <span className="text-xs font-bold text-slate-800 hover:text-[#0a0a0a] transition-colors cursor-pointer block truncate">
                  {viewer.name}
                </span>
                <p className="text-[10px] font-medium text-slate-500 truncate">{viewer.role}</p>
                <p className="text-[9px] text-slate-400 truncate">{viewer.organization}</p>
                <p className="text-[9px] text-[#0a0a0a] font-medium">{viewer.timeAgo}</p>
              </div>
            </div>

            <button
              onClick={() => onSharePassport(viewer.id, viewer.name)}
              disabled={invitedViewers[viewer.id]}
              className={`p-1.5 rounded-lg shrink-0 border transition-all ${
                invitedViewers[viewer.id]
                  ? 'bg-[#f1efe9] text-[#0a0a0a] border-[#e2e0db]'
                  : 'bg-white text-slate-500 border-slate-200 hover:text-[#0a0a0a] hover:border-[#d8d6cf]'
              }`}
              title={invitedViewers[viewer.id] ? 'Digital credentials shared' : 'Share verified passport ledger link'}
              aria-label={invitedViewers[viewer.id] ? 'Already shared' : 'Share passport'}
            >
              {invitedViewers[viewer.id] ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Send className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100">
        <div className="p-3 bg-[#f1efe9] rounded-xl flex items-center justify-between text-[10px]">
          <span className="text-slate-600">Total scout queries this week</span>
          <span className="font-bold text-[#0a0a0a]">{scoutQueriesCount} queries</span>
        </div>
      </div>
    </div>
  );
}
