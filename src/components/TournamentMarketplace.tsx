import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Trophy,
  Search,
  Filter,
  MapPin,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  Building2,
  Tag,
  Users,
  X,
  FileText,
  Award,
  Mail,
  Clock,
  ScrollText,
  ShieldCheck
} from 'lucide-react';
import { TOURNAMENT_DETAILS } from '../data';
import type { TournamentDetails } from '../data';

interface Tournament {
  id: string;
  title: string;
  sport: string;
  organizer: string;
  ageGroup: string;
  level: 'District' | 'State' | 'National' | 'International';
  entryFee: string;
  prizePool: string;
  deadline: string;
  location: string;
  participants: number;
  rankingPoints: number;
  scholarshipBound: boolean;
  bannerSeed: string;
}

interface TournamentMarketplaceProps {
  onAddLog: (logText: string) => void;
  registeredCompetitions: Record<string, boolean>;
  onRegisterCompetition: (id: string, name: string) => void;
}

const INITIAL_TOURNAMENTS: Tournament[] = [
  {
    id: 'tour1',
    title: 'AFI National Junior Selection Trials',
    sport: 'Athletics Sprint (100m - 400m)',
    organizer: 'Athletics Federation of India',
    ageGroup: 'Under-17 (U-17)',
    level: 'National',
    entryFee: 'Free',
    prizePool: 'INR 2,50,000 + SAI Hostel Invite',
    deadline: 'June 18, 2026',
    location: 'New Delhi JN Stadium',
    participants: 142,
    rankingPoints: 450,
    scholarshipBound: true,
    bannerSeed: 'amber'
  },
  {
    id: 'tour2',
    title: 'Reliance Youth Athletics Championships',
    sport: 'Athletics Sprint (100m - 200m)',
    organizer: 'Reliance Foundation Sports',
    ageGroup: 'Under-19 (U-19)',
    level: 'National',
    entryFee: 'INR 200',
    prizePool: 'INR 5,00,000 + Training Sponsorship',
    deadline: 'July 05, 2026',
    location: 'Pune Balewadi High Performance Club',
    participants: 289,
    rankingPoints: 300,
    scholarshipBound: true,
    bannerSeed: 'indigo'
  },
  {
    id: 'tour3',
    title: 'Uttar Pradesh State Athletic Selection Meet',
    sport: 'Athletics Sprint (All events)',
    organizer: 'UP Athletics Association',
    ageGroup: 'Under-17 (U-17)',
    level: 'State',
    entryFee: 'Free',
    prizePool: 'State Medal + Federation selection',
    deadline: 'June 12, 2026',
    location: 'Lucknow Selection Trials',
    participants: 94,
    rankingPoints: 150,
    scholarshipBound: false,
    bannerSeed: 'emerald'
  },
  {
    id: 'tour4',
    title: 'Kabaddi League Grassroot Selection Trials',
    sport: 'Kabaddi Tactics & Raid Trials',
    organizer: 'Pro Kabaddi Junior Council',
    ageGroup: 'Under-19 (U-19)',
    level: 'District',
    entryFee: 'Free',
    prizePool: 'Consolidated Academy Slot Selection',
    deadline: 'July 15, 2026',
    location: 'Meerut Athletic Academy Gym',
    participants: 80,
    rankingPoints: 100,
    scholarshipBound: true,
    bannerSeed: 'rose'
  },
  {
    id: 'tour5',
    title: 'Northern Zone Indian Open Wrestling Trials',
    sport: 'Wrestling (Grip & Freestyle)',
    organizer: 'Wrestling Guild Uttar Pradesh',
    ageGroup: 'Under-17 (U-17)',
    level: 'District',
    entryFee: 'INR 150',
    prizePool: 'Cash reward INR 1,00,000 + Medal',
    deadline: 'June 30, 2026',
    location: 'Haryana Sonepat Training Ring',
    participants: 110,
    rankingPoints: 120,
    scholarshipBound: false,
    bannerSeed: 'orange'
  }
];

const AI_MATCHES = [
  {
    title: 'AFI National Junior Selection Trials',
    reason: 'Matched: U-17 Sprint class, Lucknow state performance qualifies, National Ranking #12 fits.',
    id: 'tour1'
  },
  {
    title: 'Uttar Pradesh State Athletic Selection Meet',
    reason: 'Matched: Uttar Pradesh state district native, Gold performance timing (10.45s) priority selection.',
    id: 'tour3'
  }
];

const BANNER_BG: Record<string, string> = {
  amber: 'from-[#0a0a0a] to-[#2a2a2a]',
  rose: 'from-[#0a0a0a] to-[#2a2a2a]',
  emerald: 'from-[#0a0a0a] to-[#2a2a2a]',
  orange: 'from-[#0a0a0a] to-[#2a2a2a]',
  indigo: 'from-[#0a0a0a] to-[#2a2a2a]'
};

const LEVEL_OPTIONS = ['All', 'District', 'State', 'National', 'International'];
const SPORT_OPTIONS = ['All', 'Sprints', 'Kabaddi', 'Wrestling'];
const AGE_OPTIONS = ['All', '17', '19'];

export default function TournamentMarketplace({
  onAddLog,
  registeredCompetitions,
  onRegisterCompetition
}: TournamentMarketplaceProps) {
  const [tournaments] = useState<Tournament[]>(INITIAL_TOURNAMENTS);
  const [filterSport, setFilterSport] = useState('All');
  const [filterLevel, setFilterLevel] = useState('All');
  const [filterAge, setFilterAge] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDetails, setSelectedDetails] = useState<TournamentDetails | null>(null);

  const filteredEvents = tournaments.filter((t) => {
    const matchesSport =
      filterSport === 'All' ||
      (filterSport === 'Sprints' && t.sport.toLowerCase().includes('sprint')) ||
      (filterSport === 'Kabaddi' && t.sport.toLowerCase().includes('kabaddi')) ||
      (filterSport === 'Wrestling' && t.sport.toLowerCase().includes('wrestl'));

    const matchesLevel = filterLevel === 'All' || t.level === filterLevel;
    const matchesAge = filterAge === 'All' || t.ageGroup.includes(filterAge);
    const matchesSearch =
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.organizer.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesSport && matchesLevel && matchesAge && matchesSearch;
  });

  const handleApply = (id: string, title: string) => {
    onRegisterCompetition(id, title);
    onAddLog(`Registered entry request submitted successfully for tournament block: "${title}".`);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-6">

      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-1 bg-[#f1efe9] text-[#0a0a0a] rounded-full text-[10px] font-black uppercase font-mono border border-[#e2e0db]">
              Tournament exchange
            </span>
            <span className="text-[10px] font-mono text-slate-500 border border-slate-200 px-2 py-0.5 rounded-md">
              Secure Direct Registration Code Active
            </span>
          </div>
          <h2 className="text-lg font-black text-slate-800 tracking-tight flex items-center gap-2">
            <Trophy className="h-5 w-5 text-[#525252]" />
            <span>Athletics Tournament &amp; Trials Directory</span>
          </h2>
          <p className="text-xs text-slate-500 max-w-xl font-semibold">
            The national sports recruitment marketplace. Apply directly to selection boards, track state rosters, and qualify for sponsorship funding.
          </p>
        </div>
      </div>

      <div className="bg-[#faf6ed] p-4 rounded-2xl border border-[#e2e0db] space-y-3">
        <h4 className="text-[10.5px] font-black uppercase tracking-wide text-[#0a0a0a] text-[#0a0a0a] flex items-center gap-1.5 leading-none">
          <Sparkles className="h-4 w-4 text-[#0a0a0a] animate-pulse" />
          <span>Recommended Championships For You (Based on KhelOS Rank)</span>
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {AI_MATCHES.map((recom) => (
            <div
              key={recom.id}
              className="bg-white p-3.5 rounded-xl border border-[#e2e0db] flex justify-between items-center gap-3"
            >
              <div>
                <h5 className="text-[11.5px] font-black text-slate-800 leading-tight">{recom.title}</h5>
                <p className="text-[10px] text-[#0a0a0a] mt-1 font-bold">{recom.reason}</p>
              </div>
              <ChevronRight size={14} className="text-[#525252] shrink-0" />
            </div>
          ))}
        </div>
      </div>

      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3.5">

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-1.5 font-bold uppercase text-slate-600">
            <Filter size={13} className="text-slate-400" />
            <span>Search &amp; Filter marketplace</span>
          </div>
          <span className="text-[10px] font-mono text-slate-500 font-bold">
            Showing {filteredEvents.length} of {tournaments.length} active selections
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          <div className="relative">
            <input
              type="text"
              placeholder="Search championship..."
              className="w-full pl-8 pr-3 py-1.5 text-xs text-slate-700 border border-slate-200 focus:outline-none focus:border-[#0a0a0a] rounded-xl bg-white"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
          </div>

          <select
            className="px-3 py-1.5 text-xs text-slate-700 border border-slate-200 focus:outline-none focus:border-[#0a0a0a] rounded-xl bg-white"
            value={filterSport}
            onChange={(e) => setFilterSport(e.target.value)}
          >
            {SPORT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt === 'All' ? 'All Sports Categories' : `${opt} Sports Trials`}
              </option>
            ))}
          </select>

          <select
            className="px-3 py-1.5 text-xs text-slate-700 border border-slate-200 focus:outline-none focus:border-[#0a0a0a] rounded-xl bg-white"
            value={filterLevel}
            onChange={(e) => setFilterLevel(e.target.value)}
          >
            {LEVEL_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt === 'All' ? 'All Competitive Levels' : `${opt} Match Tier`}
              </option>
            ))}
          </select>

          <select
            className="px-3 py-1.5 text-xs text-slate-700 border border-slate-200 focus:outline-none focus:border-[#0a0a0a] rounded-xl bg-white"
            value={filterAge}
            onChange={(e) => setFilterAge(e.target.value)}
          >
            {AGE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt === 'All' ? 'All Roster Classes (U-17 / U-19)' : `Under-${opt} Only`}
              </option>
            ))}
          </select>
        </div>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredEvents.length === 0 && (
          <div className="col-span-full p-8 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            <Trophy className="h-8 w-8 text-slate-300 mx-auto" />
            <p className="text-xs font-bold text-slate-500 mt-2">No championship matches found with current filters.</p>
            <button
              type="button"
              onClick={() => {
                setFilterSport('All');
                setFilterLevel('All');
                setFilterAge('All');
                setSearchQuery('');
              }}
              className="mt-3 text-[10px] font-black text-[#0a0a0a] hover:underline uppercase tracking-wide"
            >
              Clear filters
            </button>
          </div>
        )}

        {filteredEvents.map((item) => {
          const isRegistered = !!registeredCompetitions[item.id];
          const bannerBg = BANNER_BG[item.bannerSeed] ?? BANNER_BG.indigo;

          return (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col justify-between"
            >
              <div className={`bg-gradient-to-r ${bannerBg} p-4 text-white space-y-1 relative`}>
                <div className="absolute right-3 top-3 px-2 py-0.5 bg-white/15 backdrop-blur-sm rounded border border-white/20 text-[9px] font-mono tracking-wider font-bold">
                  {item.level.toUpperCase()} LEVEL
                </div>
                <span className="text-[9.5px] uppercase font-black text-white/80 block tracking-widest">{item.sport}</span>
                <h4 className="text-xs font-black tracking-tight leading-snug pr-16">{item.title}</h4>
                <p className="text-[10px] text-white/90 font-bold flex items-center gap-1">
                  <Building2 size={11} />
                  <span>{item.organizer}</span>
                </p>
              </div>

              <div className="p-4 space-y-4 flex-grow flex flex-col justify-between">

                <div className="grid grid-cols-2 gap-3 text-xs font-semibold">
                  <div>
                    <span className="block text-[9.5px] text-slate-400 uppercase">Prize Pool / Award Reward</span>
                    <span className="text-slate-700 font-bold leading-tight">{item.prizePool}</span>
                  </div>
                  <div>
                    <span className="block text-[9.5px] text-slate-400 uppercase">Competitive Roster</span>
                    <span className="text-slate-700 font-bold leading-tight">{item.ageGroup}</span>
                  </div>
                </div>

                <div className="space-y-2 border-t border-slate-100 pt-3">
                  <div className="flex items-center gap-1 text-[10.5px] text-slate-500 font-semibold">
                    <MapPin size={13} className="text-slate-400 shrink-0" />
                    <span>Location: {item.location}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[10.5px] text-slate-500 font-semibold">
                    <Calendar size={13} className="text-slate-400 shrink-0" />
                    <span>
                      Apply Deadline: <span className="text-slate-800 font-bold">{item.deadline}</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-[10.5px] text-slate-500 font-semibold">
                    <Tag size={13} className="text-slate-400 shrink-0" />
                    <span>
                      Entry Fee: <span className="text-slate-800 font-bold">{item.entryFee}</span>
                    </span>
                  </div>
                  {item.scholarshipBound && (
                    <div className="flex items-center gap-1 text-[10.5px] text-[#0a0a0a] font-extrabold">
                      <Sparkles size={13} className="shrink-0" />
                      <span>Scholarship-bound ranking event</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between text-[10px] font-mono border-t border-slate-100 pt-3">
                  <span className="text-slate-400 font-bold">+{item.rankingPoints} Khel Index</span>
                  <span className="text-slate-500 font-bold flex items-center gap-1">
                    <Users size={11} />
                    {item.participants} pre-registered
                  </span>
                </div>

                <div className="pt-2 space-y-1.5">
                  <button
                    type="button"
                    onClick={() => handleApply(item.id, item.title)}
                    disabled={isRegistered}
                    className={`w-full py-2.5 rounded-xl text-xs font-extrabold uppercase transition duration-150 text-center border ${
                      isRegistered
                        ? 'bg-[#f1efe9] text-[#0a0a0a] border-[#e2e0db] font-bold flex items-center justify-center gap-1'
                        : 'bg-slate-900 hover:bg-slate-800 text-white border-transparent shadow-sm'
                    }`}
                  >
                    {isRegistered ? (
                      <>
                        <CheckCircle2 size={13} />
                        <span>Registered Entry Confirmed</span>
                      </>
                    ) : (
                      'Apply Direct via Sports Passport'
                    )}
                  </button>
                  {TOURNAMENT_DETAILS[item.id] && (
                    <button
                      type="button"
                      onClick={() => setSelectedDetails(TOURNAMENT_DETAILS[item.id])}
                      className="w-full py-2 rounded-xl text-[10px] font-bold text-[#0a0a0a] bg-[#f1efe9] hover:bg-[#ecebe7] border border-[#e2e0db] uppercase tracking-wider transition flex items-center justify-center gap-1"
                    >
                      <FileText size={11} /> View full dossier
                    </button>
                  )}
                </div>

              </div>
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {selectedDetails && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto"
            onClick={() => setSelectedDetails(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200 max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6 bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950 text-white relative overflow-hidden">
                <div className="absolute right-0 top-0 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
                <div className="relative flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <span className="px-2 py-0.5 text-[9px] font-mono font-black text-white/85 bg-white/10 border border-white/20 rounded uppercase tracking-wider">
                      Tournament Dossier
                    </span>
                    <h3 className="text-lg font-black tracking-tight mt-2">
                      {tournaments.find((t) => t.id === selectedDetails.id)?.title}
                    </h3>
                    <p className="text-[11px] text-white/65 font-semibold mt-1 flex items-center gap-1.5">
                      <Building2 size={11} />
                      {selectedDetails.organizers.join(' · ')}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedDetails(null)}
                    className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition border-none shrink-0"
                    aria-label="Close"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-5">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  <div className="bg-[#f1efe9] border border-[#e2e0db] p-3 rounded-xl">
                    <div className="flex items-center gap-1 text-[9px] font-mono uppercase font-black text-[#0a0a0a] tracking-wider">
                      <MapPin size={10} /> Venue
                    </div>
                    <div className="text-xs font-black text-slate-800 mt-1.5 leading-tight">
                      {selectedDetails.venue.name}
                    </div>
                    <div className="text-[10px] text-slate-500 mt-0.5 font-medium">
                      {selectedDetails.venue.city}, {selectedDetails.venue.state}
                    </div>
                    <div className="text-[9px] text-slate-400 mt-1 font-mono">
                      Track: {selectedDetails.venue.trackType}
                    </div>
                  </div>
                  <div className="bg-[#f1efe9] border border-[#e2e0db] p-3 rounded-xl">
                    <div className="flex items-center gap-1 text-[9px] font-mono uppercase font-black text-[#0a0a0a] tracking-wider">
                      <Clock size={10} /> Age Limit
                    </div>
                    <div className="text-xs font-black text-slate-800 mt-1.5 leading-tight">
                      {selectedDetails.ageLimit}
                    </div>
                    <div className="text-[9px] text-slate-500 mt-1 font-mono">
                      Fee: {selectedDetails.registrationFee}
                    </div>
                  </div>
                  <div className="bg-[#f1efe9] border border-[#e2e0db] p-3 rounded-xl col-span-2 sm:col-span-1">
                    <div className="flex items-center gap-1 text-[9px] font-mono uppercase font-black text-[#0a0a0a] tracking-wider">
                      <Mail size={10} /> Contact
                    </div>
                    <div className="text-xs font-black text-slate-800 mt-1.5 leading-tight break-all">
                      {selectedDetails.contactEmail}
                    </div>
                    <div className="text-[9px] text-slate-500 mt-1 font-mono">
                      Tournament desk
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-[10px] font-black uppercase text-slate-500 tracking-wider mb-1.5 flex items-center gap-1">
                    <ScrollText size={11} className="text-[#0a0a0a]" /> Rules
                  </h4>
                  <ul className="space-y-1 text-[11px] text-slate-700 font-medium">
                    {selectedDetails.rules.map((r) => (
                      <li key={r} className="flex items-start gap-2">
                        <span className="text-[#525252] font-black mt-0.5">•</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-[10px] font-black uppercase text-slate-500 tracking-wider mb-1.5 flex items-center gap-1">
                    <ShieldCheck size={11} className="text-[#0a0a0a]" /> Eligibility
                  </h4>
                  <ul className="space-y-1 text-[11px] text-slate-700 font-medium">
                    {selectedDetails.eligibility.map((e) => (
                      <li key={e} className="flex items-start gap-2">
                        <span className="text-[#525252] font-black mt-0.5">✓</span>
                        <span>{e}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-[10px] font-black uppercase text-slate-500 tracking-wider mb-1.5 flex items-center gap-1">
                    <Calendar size={11} className="text-[#0a0a0a]" /> Schedule
                  </h4>
                  <div className="space-y-1.5">
                    {selectedDetails.schedule.map((s) => (
                      <div
                        key={`${s.day}-${s.event}`}
                        className="flex items-center gap-3 p-2 bg-slate-50 border border-slate-200 rounded-lg text-[11px]"
                      >
                        <span className="font-mono font-black text-slate-700 shrink-0 w-32">{s.day}</span>
                        <span className="text-slate-700 font-semibold">{s.event}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-[10px] font-black uppercase text-slate-500 tracking-wider mb-1.5 flex items-center gap-1">
                      <FileText size={11} className="text-[#0a0a0a]" /> Documents Required
                    </h4>
                    <ul className="space-y-1 text-[10.5px] text-slate-700 font-medium">
                      {selectedDetails.documentsRequired.map((d) => (
                        <li key={d} className="flex items-start gap-1.5">
                          <span className="text-slate-400 mt-0.5">▸</span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase text-slate-500 tracking-wider mb-1.5 flex items-center gap-1">
                      <Award size={11} className="text-[#0a0a0a]" /> Prize Breakup
                    </h4>
                    <ul className="space-y-1 text-[10.5px] text-slate-700 font-medium">
                      {selectedDetails.prizeBreakup.map((p) => (
                        <li
                          key={p.position}
                          className="flex items-center justify-between gap-2 p-1.5 bg-[#f1efe9] border border-[#e2e0db] rounded-lg"
                        >
                          <span className="font-black text-[#0a0a0a]">{p.position}</span>
                          <span className="text-slate-700 font-semibold text-right">{p.amount}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
                  {selectedDetails.organizers.map((o) => (
                    <span
                      key={o}
                      className="text-[9px] bg-[#f1efe9] border border-[#e2e0db] text-[#0a0a0a] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md font-mono"
                    >
                      {o}
                    </span>
                  ))}
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedDetails(null)}
                    className="px-4 py-2 text-xs font-bold text-slate-500 hover:bg-slate-100 rounded-xl border-none"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const t = tournaments.find((x) => x.id === selectedDetails.id);
                      if (t) handleApply(t.id, t.title);
                      setSelectedDetails(null);
                    }}
                    className="px-5 py-2 text-xs font-bold bg-[#0a0a0a] hover:bg-[#2a2a2a] text-white rounded-xl transition border-none flex items-center gap-1.5"
                  >
                    <CheckCircle2 size={12} /> Apply via Sports Passport
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
