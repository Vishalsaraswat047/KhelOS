import { useState } from 'react';
import { TRENDING_ATHLETES } from '../data';
import { TrendingAthlete } from '../types';
import { Trophy, ArrowUpRight, Check, Plus, Sparkles } from 'lucide-react';

export default function TrendingAthletes() {
  const [followingMap, setFollowingMap] = useState<Record<string, boolean>>({});

  const handleFollowToggle = (name: string) => {
    setFollowingMap((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <div id="trending-athletes-card" className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-slate-800 tracking-tight flex items-center gap-2">
          <Trophy className="h-5 w-5 text-[#0a0a0a]" />
          <span>Trending Contenders</span>
        </h3>
        <span className="text-[10px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded-lg">Leaderboard</span>
      </div>

      <div className="space-y-3.5">
        {TRENDING_ATHLETES.map((ath: TrendingAthlete) => {
          const isFollowing = followingMap[ath.name];
          return (
            <div
              key={ath.name}
              className="flex items-center justify-between gap-2.5 pb-3 border-b border-slate-100 last:border-0 last:pb-0"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className={`w-6 h-6 rounded-lg text-xs font-black flex items-center justify-center font-mono shrink-0 ${
                    ath.rank === 1
                      ? 'bg-[#ecebe7] text-[#0a0a0a]'
                      : ath.rank === 2
                        ? 'bg-slate-200 text-slate-700'
                        : 'bg-[#f1efe9] text-[#0a0a0a]'
                  }`}
                >
                  #{ath.rank}
                </span>

                <div className="w-8 h-8 rounded-lg overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
                  <img
                    src={ath.avatarUrl}
                    alt={ath.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-0.5 min-w-0">
                  <span className="text-xs font-bold text-slate-800 block leading-tight truncate">{ath.name}</span>
                  <span className="text-[9px] text-slate-500 font-semibold block leading-tight truncate">{ath.sport}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <div className="text-right">
                  <span className="block text-[8px] text-slate-500 font-bold uppercase font-mono leading-none">SCORE</span>
                  <span className="font-extrabold text-[11px] text-[#0a0a0a] font-mono leading-none">{ath.score}</span>
                </div>

                <button
                  onClick={() => handleFollowToggle(ath.name)}
                  className={`p-1.5 rounded-lg border transition-all ${
                    isFollowing
                      ? 'bg-[#f1efe9] text-[#0a0a0a] border-[#e2e0db]'
                      : 'bg-slate-50 text-slate-500 hover:text-[#0a0a0a] border-slate-200 hover:bg-[#f1efe9]'
                  }`}
                  title={isFollowing ? 'Following' : 'Follow this athlete'}
                  aria-label={isFollowing ? 'Unfollow' : 'Follow'}
                >
                  {isFollowing ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-1 pt-3 border-t border-slate-100">
        <div className="p-3 bg-[#0a0a0a] text-white rounded-xl text-center relative overflow-hidden flex items-center justify-between gap-1">
          <div className="text-left z-10">
            <span className="text-[8px] tracking-wide text-[#6b6a66] font-black uppercase">Your Scout Profile Level</span>
            <div className="text-xs font-bold flex items-center gap-1 mt-0.5">
              <Sparkles className="h-3 w-3 text-[#525252]" />
              <span>Ranked Top 4% in Sprint State</span>
            </div>
          </div>
          <ArrowUpRight className="h-4 w-4 text-[#6b6a66] z-10" />
        </div>
      </div>
    </div>
  );
}
