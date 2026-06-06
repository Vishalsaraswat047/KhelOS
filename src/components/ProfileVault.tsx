import React, { useState, useRef } from 'react';
import {
  Award,
  Trophy,
  Sparkles,
  FileText,
  CheckCircle2,
  Plus,
  Edit3,
  Save,
  PlayCircle,
  Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AthleteProfile, RadarMetric } from '../types';

interface ExtendedProfileShape {
  bio: string;
  height: string;
  weight: string;
  bloodGroup: string;
  instagram: string;
  twitter: string;
  strava: string;
  trainer: string;
  academy: string;
}

interface MedalRecord {
  id: string;
  name: string;
  body: string;
  date: string;
  type: string;
  title?: string;
  venue?: string;
  performance?: string;
  year?: string;
}

interface CertificateRecord {
  id: string;
  name: string;
  authority: string;
  date: string;
  hash: string;
  verified: boolean;
  type: string;
}

interface ProfileVaultProps {
  profile: AthleteProfile;
  onUpdateProfile: (updated: Partial<AthleteProfile>) => void;
  extendedProfile: ExtendedProfileShape;
  onUpdateExtendedProfile: (updated: ExtendedProfileShape) => void;
  radarMetrics: RadarMetric[];
  onChangeMetric: (subject: string, value: number) => void;
  overallScore: number;
  medals: MedalRecord[];
  onAddMedal: (medal: MedalRecord) => void;
  onDeleteMedal: (id: string) => void;
  certificates: CertificateRecord[];
  onAddCertificate: (cert: CertificateRecord) => void;
  onDeleteCertificate: (id: string) => void;
  addSystemLog: (logText: string) => void;
}

type EditSection = 'about' | 'education' | 'awards' | 'history' | 'media' | null;

const PERFORMANCE_ATTRIBUTES: { label: string; key: string; desc: string }[] = [
  { label: 'Speed Index', key: 'Speed', desc: 'Explosive start phase acceleration, low blocks latency' },
  { label: 'Muscle Force Strength', key: 'Strength', desc: 'Lower-limb force curves, explosive energy release' },
  { label: 'Endurance Aerobic', key: 'Endurance', desc: 'Vitals training volume threshold, recovery rate index' },
  { label: 'Skills Posture Mechanics', key: 'Skill', desc: 'Mid-stride frequency clearance efficiency, stride margins' },
  { label: 'Tactical Game IQ', key: 'Game IQ', desc: 'Wind resistance tactics, block adjustment controls' },
  { label: 'General Consistency', key: 'Consistency', desc: 'Standard deviation in training timings average limits' }
];

const SAMPLE_MEDIA = [
  { id: 'm1', type: 'video', url: 'https://images.unsplash.com/photo-1502224562085-639556652f33?w=500&auto=format&fit=crop&q=80', label: '100m Stride Practice Release' },
  { id: 'm2', type: 'photo', url: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=500&auto=format&fit=crop&q=80', label: 'State Championship Podium Finishes' },
  { id: 'm3', type: 'photo', url: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=500&auto=format&fit=crop&q=80', label: 'Daily Strength Squats Drills' }
];

export default function ProfileVault({
  profile,
  onUpdateProfile,
  extendedProfile,
  onUpdateExtendedProfile,
  radarMetrics,
  onChangeMetric,
  overallScore,
  medals,
  onAddMedal,
  onDeleteMedal,
  certificates,
  onAddCertificate,
  onDeleteCertificate,
  addSystemLog
}: ProfileVaultProps) {
  const [activeEditSection, setActiveEditSection] = useState<EditSection>(null);

  const [heroName, setHeroName] = useState(profile.name);
  const [heroSport, setHeroSport] = useState(profile.sport);
  const [heroBanner, setHeroBanner] = useState(profile.bannerUrl);
  const [heroAvatar, setHeroAvatar] = useState(profile.avatarUrl);

  const [aboutBio, setAboutBio] = useState(extendedProfile.bio);
  const [aboutJourney, setAboutJourney] = useState(
    'Started sprinting at age 12 in native Uttar Pradesh. Won state selection trials back-to-back in 2024 and 2025 under Coach Rahul guidance.'
  );
  const [aboutGoals, setAboutGoals] = useState(
    'Secure a podium finish at the National Athletics Junior Championship 2026. Target sub-10.35s in official timer trials.'
  );
  const [aboutAchievementsSummary, setAboutAchievementsSummary] = useState(
    '2x State Champion Gold, National Junior Federation Cup Silver, Garmin Verified high performance metrics.'
  );

  const [eduSchool, setEduSchool] = useState('Meerut Senior Secondary Boys School');
  const [eduAcademy, setEduAcademy] = useState(extendedProfile.academy);
  const [eduOrganization, setEduOrganization] = useState('Athletics Federation of India (AFI)');

  const [newCertName, setNewCertName] = useState('');
  const [newCertAuthority, setNewCertAuthority] = useState('');
  const [newCertDate, setNewCertDate] = useState('2025-10-12');
  const [isUploading, setIsUploading] = useState(false);

  const [localMedals, setLocalMedals] = useState<MedalRecord[]>([]);
  const [newAwardTitle, setNewAwardTitle] = useState('');
  const [newAwardBody, setNewAwardBody] = useState('');

  const [compsHistory, setCompsHistory] = useState([
    { id: 'comp1', title: 'UP State Athletics Junior Championships', position: 'Gold Medal (1st)', date: 'Oct 2025', score: '10.45s', rating: '9.4' },
    { id: 'comp2', title: 'All-India Inter-School Sports Meet', position: 'Gold Medal (1st)', date: 'Jun 2025', score: '10.70s', rating: '8.9' },
    { id: 'comp3', title: 'National Junior Federation Cup', position: 'Silver Medal (2nd)', date: 'Dec 2024', score: '10.82s', rating: '8.5' }
  ]);
  const [newCompTitle, setNewCompTitle] = useState('');
  const [newCompPos, setNewCompPos] = useState('');
  const [newCompDate, setNewCompDate] = useState('');
  const [newCompScore, setNewCompScore] = useState('');
  const [newCompRating, setNewCompRating] = useState('8.5');

  const [mediaItems, setMediaItems] = useState(SAMPLE_MEDIA);
  const [newMediaLabel, setNewMediaLabel] = useState('');
  const [newMediaUrl, setNewMediaUrl] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const mergedMedals = [...medals, ...localMedals];

  const handleSaveHero = () => {
    onUpdateProfile({ name: heroName, sport: heroSport, bannerUrl: heroBanner, avatarUrl: heroAvatar });
    addSystemLog('Saved custom athlete identity hero modifications');
  };

  const handleSaveAbout = () => {
    onUpdateExtendedProfile({ ...extendedProfile, bio: aboutBio });
    addSystemLog('Saved professional About bio updates');
    setActiveEditSection(null);
  };

  const handleSaveEducation = () => {
    onUpdateExtendedProfile({ ...extendedProfile, academy: eduAcademy });
    addSystemLog('Saved Academic and Coach affiliations');
    setActiveEditSection(null);
  };

  const handleCertificateUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCertName || !newCertAuthority) return;

    setIsUploading(true);
    await new Promise((resolve) => setTimeout(resolve, 700));

    const hex = Math.random().toString(16).substring(2, 7);
    const newCert: CertificateRecord = {
      id: 'c-' + Date.now(),
      name: newCertName,
      authority: newCertAuthority,
      date: newCertDate,
      hash: `kos:cert:0x${hex}`,
      verified: true,
      type: 'Award'
    };

    onAddCertificate(newCert);
    addSystemLog(`Uploaded & verified credential certificate item: "${newCertName}"`);

    setNewCertName('');
    setNewCertAuthority('');
    setIsUploading(false);
  };

  const handleAddAward = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAwardTitle) return;
    const newAw: MedalRecord = {
      id: 'aw-' + Date.now(),
      name: newAwardTitle,
      body: newAwardBody || 'Official recognition',
      date: new Date().toISOString().slice(0, 10),
      type: 'Award',
      title: newAwardTitle,
      venue: newAwardBody || 'Official recognition',
      performance: 'Recognized',
      year: new Date().getFullYear().toString()
    };
    setLocalMedals((prev) => [...prev, newAw]);
    onAddMedal(newAw);
    addSystemLog(`Added new athletic award item: "${newAwardTitle}"`);
    setNewAwardTitle('');
    setNewAwardBody('');
    setActiveEditSection(null);
  };

  const handleDeleteAward = (aw: MedalRecord) => {
    setLocalMedals((prev) => prev.filter((m) => m.id !== aw.id));
    onDeleteMedal(aw.id);
    addSystemLog(`Deleted award item: "${aw.name}" from profile`);
  };

  const handleAddComp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCompTitle) return;
    const newC = {
      id: 'c-h-' + Date.now(),
      title: newCompTitle,
      position: newCompPos || 'Qualified',
      date: newCompDate || 'Dec 2025',
      score: newCompScore || '11.0s',
      rating: newCompRating
    };
    setCompsHistory((prev) => [...prev, newC]);
    addSystemLog(`Added new match history checkpoint: "${newCompTitle}"`);
    setNewCompTitle('');
    setNewCompPos('');
    setNewCompDate('');
    setNewCompScore('');
    setActiveEditSection(null);
  };

  const handleAddMedia = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMediaLabel || !newMediaUrl) return;
    const newM = { id: 'm-' + Date.now(), type: 'photo' as const, url: newMediaUrl, label: newMediaLabel };
    setMediaItems((prev) => [...prev, newM]);
    addSystemLog(`Uploaded photo highlight slide: "${newMediaLabel}"`);
    setNewMediaLabel('');
    setNewMediaUrl('');
    setActiveEditSection(null);
  };

  return (
    <div className="space-y-6">

      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div className="flex justify-between items-center border-b border-slate-100 pb-3 gap-2 flex-wrap">
          <h3 className="text-xs font-black uppercase text-slate-800 tracking-wider">Athlete Hero Identity</h3>
          <button
            type="button"
            onClick={handleSaveHero}
            className="px-2 py-1 hover:bg-slate-50 text-slate-500 rounded-lg border border-slate-200 text-[10.5px] font-bold uppercase flex items-center gap-1 transition"
          >
            <Save size={11} />
            <span>Save Hero</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold">
          <div className="space-y-1">
            <label className="block text-[9.5px] text-slate-500 uppercase font-black">Display Name</label>
            <input
              type="text"
              value={heroName}
              onChange={(e) => setHeroName(e.target.value)}
              className="w-full px-3 py-1.5 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0a0a0a]/30"
            />
          </div>
          <div className="space-y-1">
            <label className="block text-[9.5px] text-slate-500 uppercase font-black">Primary Sport</label>
            <input
              type="text"
              value={heroSport}
              onChange={(e) => setHeroSport(e.target.value)}
              className="w-full px-3 py-1.5 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0a0a0a]/30"
            />
          </div>
          <div className="space-y-1">
            <label className="block text-[9.5px] text-slate-500 uppercase font-black">Avatar URL</label>
            <input
              type="text"
              value={heroAvatar}
              onChange={(e) => setHeroAvatar(e.target.value)}
              className="w-full px-3 py-1.5 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0a0a0a]/30 font-mono text-[10.5px]"
            />
          </div>
          <div className="space-y-1">
            <label className="block text-[9.5px] text-slate-500 uppercase font-black">Banner URL</label>
            <input
              type="text"
              value={heroBanner}
              onChange={(e) => setHeroBanner(e.target.value)}
              className="w-full px-3 py-1.5 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0a0a0a]/30 font-mono text-[10.5px]"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div className="flex justify-between items-center border-b border-slate-100 pb-3 gap-2 flex-wrap">
          <h3 className="text-xs font-black uppercase text-slate-800 tracking-wider">About &amp; Sports Journey</h3>
          <button
            type="button"
            onClick={() => setActiveEditSection(activeEditSection === 'about' ? null : 'about')}
            className="px-2 py-1 hover:bg-slate-50 text-slate-500 rounded-lg border border-slate-200 text-[10.5px] font-bold uppercase flex items-center gap-1 transition"
          >
            <Edit3 size={11} />
            <span>{activeEditSection === 'about' ? 'Close' : 'Edit Section'}</span>
          </button>
        </div>

        <div className="space-y-3.5 text-xs font-semibold leading-relaxed text-slate-700 font-sans">
          <div>
            <span className="block text-[9.5px] text-slate-500 uppercase font-mono font-bold tracking-wide">Biography Bio</span>
            <p className="mt-0.5">{aboutBio}</p>
          </div>
          <div>
            <span className="block text-[9.5px] text-slate-500 uppercase font-mono font-bold tracking-wide">My Sports Journey</span>
            <p className="mt-0.5">{aboutJourney}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <span className="block text-[9.5px] text-slate-500 uppercase font-mono font-bold tracking-wide">Professional Goals</span>
              <p className="mt-0.5">{aboutGoals}</p>
            </div>
            <div>
              <span className="block text-[9.5px] text-slate-500 uppercase font-mono font-bold tracking-wide">Achievements Summary</span>
              <p className="mt-0.5">{aboutAchievementsSummary}</p>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {activeEditSection === 'about' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="p-4 bg-slate-50 rounded-2xl space-y-4 border border-slate-200 text-xs font-sans text-slate-700 font-bold">
                <h4 className="text-[10px] uppercase font-black tracking-wide text-slate-800">Edit Professional Story Parameters</h4>
                <div className="space-y-3 font-semibold text-xs">
                  <div>
                    <label className="block text-[9.5px] text-slate-500 uppercase">Biography</label>
                    <textarea rows={2} value={aboutBio} onChange={(e) => setAboutBio(e.target.value)} className="w-full px-3 py-1.5 border border-slate-200 rounded-xl bg-white focus:outline-none focus:border-[#0a0a0a]/30" />
                  </div>
                  <div>
                    <label className="block text-[9.5px] text-slate-500 uppercase">Sports Journey details</label>
                    <textarea rows={2} value={aboutJourney} onChange={(e) => setAboutJourney(e.target.value)} className="w-full px-3 py-1.5 border border-slate-200 rounded-xl bg-white focus:outline-none focus:border-[#0a0a0a]/30" />
                  </div>
                  <div>
                    <label className="block text-[9.5px] text-slate-500 uppercase">Goals</label>
                    <input value={aboutGoals} onChange={(e) => setAboutGoals(e.target.value)} className="w-full px-3 py-1.5 border border-slate-200 rounded-xl bg-white focus:outline-none focus:border-[#0a0a0a]/30" />
                  </div>
                  <div>
                    <label className="block text-[9.5px] text-slate-500 uppercase">Achievements Summary</label>
                    <input value={aboutAchievementsSummary} onChange={(e) => setAboutAchievementsSummary(e.target.value)} className="w-full px-3 py-1.5 border border-slate-200 rounded-xl bg-white focus:outline-none focus:border-[#0a0a0a]/30" />
                  </div>
                </div>
                <div className="flex gap-2 font-mono">
                  <button type="button" onClick={handleSaveAbout} className="px-4 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-bold uppercase transition border-none">
                    Save parameters
                  </button>
                  <button type="button" onClick={() => setActiveEditSection(null)} className="px-3 py-1.5 border border-slate-200 text-xs rounded-lg uppercase">
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-5">

        <div className="flex justify-between items-center border-b border-slate-100 pb-3 gap-2 flex-wrap">
          <h3 className="text-xs font-black uppercase text-slate-800 tracking-wider">Performance DNA Index</h3>
          <span className="px-2 py-0.5 bg-[#f1efe9] border border-[#e2e0db] text-[#0a0a0a] font-bold text-[8.5px] font-mono rounded uppercase">
            AI Generated Ratings
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-6 items-center">

          <div className="space-y-4 min-w-0">
            <h4 className="text-[10px] font-black uppercase text-slate-500 tracking-wider">Interactive Attribute Calibration</h4>

            <div className="space-y-3.5">
              {PERFORMANCE_ATTRIBUTES.map((attr) => {
                const metricRef = radarMetrics.find((r) => r.subject === attr.key);
                const value = metricRef ? metricRef.A : 80;
                return (
                  <div key={attr.key} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold gap-2">
                      <span className="text-slate-800 truncate">{attr.label}</span>
                      <span className="font-mono text-[#0a0a0a] bg-[#f1efe9] px-2 py-0.5 rounded border border-[#e2e0db] font-black shrink-0">
                        {value}%
                      </span>
                    </div>

                    <input
                      type="range"
                      min={30}
                      max={100}
                      value={value}
                      onChange={(e) => onChangeMetric(attr.key, parseInt(e.target.value))}
                      className="w-full h-1 bg-slate-200 accent-[#0a0a0a] rounded cursor-pointer focus:outline-none"
                    />
                    <p className="text-[9.5px] text-slate-500 font-semibold leading-snug">{attr.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 border border-slate-900 p-5 rounded-3xl aspect-square relative flex flex-col justify-between text-white select-none shadow-md overflow-hidden max-w-sm mx-auto w-full">
            <div className="absolute right-0 top-0 w-32 h-32 bg-[#0a0a0a]/10 rounded-full blur-xl" />
            <h4 className="text-[9px] font-mono tracking-widest text-[#6b6a66] uppercase font-bold">Scientific Attributes Radar</h4>

            <div className="relative flex-grow flex items-center justify-center">
              <div className="w-32 h-32 rounded-full border border-white/5 flex items-center justify-center">
                <div className="w-24 h-24 rounded-full border border-white/10 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full border border-white/30" />
                  </div>
                </div>
              </div>

              <div className="absolute text-center">
                <span className="text-xl font-black font-mono tracking-tighter text-[#0a0a0a] text-[#0a0a0a]">
                  {Math.round(overallScore * 10)}
                </span>
                <span className="block text-[8px] uppercase tracking-wide font-mono text-slate-400 font-bold">Khel Score</span>
              </div>
            </div>

            <div className="flex justify-between items-center text-[9px] font-mono text-slate-400 border-t border-slate-800 pt-3">
              <span>IAAF VERIFIED CHECK</span>
              <span className="text-[#525252] font-bold">STANDBY INTEGRITY OK</span>
            </div>
          </div>

        </div>

      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div className="flex justify-between items-center border-b border-slate-100 pb-3 gap-2 flex-wrap">
          <h3 className="text-xs font-black uppercase text-slate-800 tracking-wider">Education &amp; Affiliations</h3>
          <button
            type="button"
            onClick={() => setActiveEditSection(activeEditSection === 'education' ? null : 'education')}
            className="px-2 py-1 hover:bg-slate-50 text-slate-500 rounded-lg border border-slate-200 text-[10.5px] font-bold uppercase flex items-center gap-1 transition"
          >
            <Edit3 size={11} />
            <span>{activeEditSection === 'education' ? 'Close' : 'Edit Section'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold leading-relaxed">
          <div className="space-y-1 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
            <span className="block text-[9px] text-slate-500 uppercase font-bold">Current High School</span>
            <p className="text-slate-800 font-bold mt-0.5 truncate">{eduSchool}</p>
          </div>
          <div className="space-y-1 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
            <span className="block text-[9px] text-slate-500 uppercase font-bold">Assigned Academy</span>
            <p className="text-slate-800 font-bold mt-0.5 truncate">{eduAcademy}</p>
          </div>
          <div className="space-y-1 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
            <span className="block text-[9px] text-slate-500 uppercase font-bold">National Federation League</span>
            <p className="text-slate-800 font-bold mt-0.5 truncate">{eduOrganization}</p>
          </div>
        </div>

        <AnimatePresence>
          {activeEditSection === 'education' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="p-4 bg-slate-50 rounded-2xl space-y-4 border border-slate-200 text-xs font-sans text-slate-700 font-bold">
                <h4 className="text-[10px] uppercase font-black tracking-wide text-slate-800">Edit Education properties</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-semibold text-xs">
                  <div>
                    <label className="block text-[9.5px] text-slate-500 uppercase">School name</label>
                    <input value={eduSchool} onChange={(e) => setEduSchool(e.target.value)} className="w-full px-3 py-1.5 border border-slate-200 rounded-xl bg-white focus:outline-none focus:border-[#0a0a0a]/30" />
                  </div>
                  <div>
                    <label className="block text-[9.5px] text-slate-500 uppercase">Sports Academy</label>
                    <input value={eduAcademy} onChange={(e) => setEduAcademy(e.target.value)} className="w-full px-3 py-1.5 border border-slate-200 rounded-xl bg-white focus:outline-none focus:border-[#0a0a0a]/30" />
                  </div>
                  <div>
                    <label className="block text-[9.5px] text-slate-500 uppercase">National Board Guild</label>
                    <input value={eduOrganization} onChange={(e) => setEduOrganization(e.target.value)} className="w-full px-3 py-1.5 border border-slate-200 rounded-xl bg-white focus:outline-none focus:border-[#0a0a0a]/30" />
                  </div>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={handleSaveEducation} className="px-4 py-1.5 bg-slate-900 text-white rounded-lg text-[10.5px] font-bold uppercase transition border-none">
                    Save education parameters
                  </button>
                  <button type="button" onClick={() => setActiveEditSection(null)} className="px-3 py-1.5 border border-slate-200 text-[10.5px] rounded-lg uppercase">
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <h3 className="text-xs font-black uppercase text-slate-800 tracking-wider border-b border-slate-100 pb-3">
          Certificates &amp; Recognition Vault
        </h3>

        <form onSubmit={handleCertificateUpload} className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end text-xs font-semibold">
          <div className="space-y-1">
            <label className="block text-[9.5px] text-slate-500 uppercase font-black">Certificate Title</label>
            <input
              type="text"
              required
              placeholder="National Championship certificate..."
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0a0a0a]/30 focus:bg-white"
              value={newCertName}
              onChange={(e) => setNewCertName(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <label className="block text-[9.5px] text-slate-500 uppercase font-black">Issuing Authority</label>
            <input
              type="text"
              required
              placeholder="Sports Authority of India..."
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0a0a0a]/30 focus:bg-white"
              value={newCertAuthority}
              onChange={(e) => setNewCertAuthority(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <label className="block text-[9.5px] text-slate-500 uppercase font-black">Date of Issue</label>
            <input
              type="date"
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0a0a0a]/30 focus:bg-white"
              value={newCertDate}
              onChange={(e) => setNewCertDate(e.target.value)}
            />
          </div>
          <button
            type="submit"
            disabled={isUploading || !newCertName || !newCertAuthority}
            className="py-2 bg-slate-900 text-white hover:bg-slate-800 rounded-xl font-bold uppercase text-[10.5px] transition border-none disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isUploading ? 'Verifying Ledger...' : 'Validate Certificate'}
          </button>
        </form>

        <div className="space-y-3 pt-3 border-t border-slate-200 text-xs font-semibold font-sans">
          {certificates.length === 0 && (
            <div className="p-4 bg-slate-50 rounded-xl text-center text-slate-500 text-xs font-bold">
              No verified certificates yet. Upload one above to build your trust vault.
            </div>
          )}
          {certificates.map((cert) => (
            <div key={cert.id} className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 flex items-center justify-between gap-3 font-semibold group">
              <div className="flex gap-2.5 items-center min-w-0">
                <FileText className="text-[#525252] h-4 w-4 shrink-0" />
                <div className="min-w-0">
                  <span className="text-slate-800 font-bold font-sans text-xs flex items-center gap-1.5 leading-none flex-wrap">
                    <span className="truncate">{cert.name}</span>
                    <span className="bg-[#f1efe9] text-[#0a0a0a] px-1.5 py-0.5 rounded text-[8px] uppercase font-mono border border-[#e2e0db] font-black shrink-0">VERIFIED</span>
                  </span>
                  <p className="text-[10px] text-slate-500 mt-1 font-sans">{cert.authority} - Iss: {cert.date}</p>
                  <p className="text-[9.5px] text-slate-500 mt-0.5 uppercase truncate max-w-lg font-mono">LEDGER REF: {cert.hash || 'kos:chain:syncing'}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  onDeleteCertificate(cert.id);
                  addSystemLog(`Deleted certificate record: "${cert.name}" from trust vault`);
                }}
                className="opacity-0 group-hover:opacity-100 p-1 bg-white border border-slate-200 rounded text-[#525252] hover:text-[#0a0a0a] transition shrink-0"
              >
                <Trash2 size={13} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div className="flex justify-between items-center border-b border-slate-100 pb-3 gap-2 flex-wrap">
          <h3 className="text-xs font-black uppercase text-slate-800 tracking-wider">Awards &amp; Achievements</h3>
          <button
            type="button"
            onClick={() => setActiveEditSection(activeEditSection === 'awards' ? null : 'awards')}
            className="px-2 py-1 hover:bg-slate-50 text-slate-500 rounded-lg border border-slate-200 text-[10.5px] font-bold uppercase flex items-center gap-1 transition"
          >
            <Plus size={11} />
            <span>{activeEditSection === 'awards' ? 'Close' : 'Add Award'}</span>
          </button>
        </div>

        <AnimatePresence>
          {activeEditSection === 'awards' && (
            <motion.form
              onSubmit={handleAddAward}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs font-sans text-slate-700 font-bold space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[9.5px] text-slate-500 uppercase">Award Title Name</label>
                    <input value={newAwardTitle} required onChange={(e) => setNewAwardTitle(e.target.value)} placeholder="Gold Medal or MVP..." className="w-full px-3 py-1.5 border border-slate-200 rounded-xl bg-white text-slate-800 focus:outline-none focus:border-[#0a0a0a]/30" />
                  </div>
                  <div>
                    <label className="block text-[9.5px] text-slate-500 uppercase">Issuing organization / Body</label>
                    <input value={newAwardBody} onChange={(e) => setNewAwardBody(e.target.value)} placeholder="Sports Authority of India..." className="w-full px-3 py-1.5 border border-slate-200 rounded-xl bg-white text-slate-800 focus:outline-none focus:border-[#0a0a0a]/30" />
                  </div>
                </div>
                <div className="flex gap-2 font-mono">
                  <button type="submit" className="px-4 py-1.5 bg-slate-900 text-white text-xs font-bold uppercase tracking-wider rounded-lg transition border-none">
                    Validate Award
                  </button>
                  <button type="button" onClick={() => setActiveEditSection(null)} className="px-3 py-1.5 border border-slate-200 text-xs uppercase rounded-lg">
                    Cancel
                  </button>
                </div>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs font-semibold">
          {mergedMedals.length === 0 && (
            <div className="col-span-full p-4 bg-slate-50 rounded-xl text-center text-slate-500 text-xs font-bold border border-dashed border-slate-200">
              No awards added yet. Use the button above to add your first achievement.
            </div>
          )}
          {mergedMedals.map((aw) => (
            <div key={aw.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex justify-between items-start gap-2 group">
              <div className="space-y-1 min-w-0">
                <h4 className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                  <Award size={14} className="text-[#525252] shrink-0" />
                  <span className="truncate">{aw.name || aw.title}</span>
                </h4>
                <p className="text-[10px] text-slate-500 ml-5 truncate">{aw.body}</p>
              </div>
              <button
                type="button"
                onClick={() => handleDeleteAward(aw)}
                className="opacity-0 group-hover:opacity-100 p-1 text-[#525252] hover:text-[#0a0a0a] transition rounded-lg hover:bg-slate-100 shrink-0 border-none bg-transparent"
              >
                <Trash2 size={12} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div className="flex justify-between items-center border-b border-slate-100 pb-3 gap-2 flex-wrap">
          <h3 className="text-xs font-black uppercase text-slate-800 tracking-wider">Competition History</h3>
          <button
            type="button"
            onClick={() => setActiveEditSection(activeEditSection === 'history' ? null : 'history')}
            className="px-2 py-1 hover:bg-slate-50 text-slate-500 rounded-lg border border-slate-200 text-[10.5px] font-bold uppercase flex items-center gap-1 transition"
          >
            <Plus size={11} />
            <span>{activeEditSection === 'history' ? 'Close' : 'Add Match History'}</span>
          </button>
        </div>

        <AnimatePresence>
          {activeEditSection === 'history' && (
            <motion.form
              onSubmit={handleAddComp}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs font-sans text-slate-700 font-bold space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 font-semibold text-xs">
                  <div className="space-y-1">
                    <label className="block text-[9.5px] text-slate-500 uppercase">Championship Name</label>
                    <input required value={newCompTitle} onChange={(e) => setNewCompTitle(e.target.value)} className="w-full px-3 py-1.5 text-xs border border-slate-200 rounded-xl bg-white text-slate-800 focus:outline-none focus:border-[#0a0a0a]/30" />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[9.5px] text-slate-500 uppercase">Podium Position</label>
                    <input value={newCompPos} onChange={(e) => setNewCompPos(e.target.value)} placeholder="Gold (1st)" className="w-full px-3 py-1.5 text-xs border border-slate-200 rounded-xl bg-white text-slate-800 focus:outline-none focus:border-[#0a0a0a]/30" />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[9.5px] text-slate-500 uppercase">Timing / Score result</label>
                    <input value={newCompScore} onChange={(e) => setNewCompScore(e.target.value)} placeholder="10.45s" className="w-full px-3 py-1.5 text-xs border border-slate-200 rounded-xl bg-white text-slate-800 focus:outline-none focus:border-[#0a0a0a]/30" />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[9.5px] text-slate-500 uppercase">Match rating</label>
                    <select value={newCompRating} onChange={(e) => setNewCompRating(e.target.value)} className="w-full px-3 py-1.5 text-xs border border-slate-200 rounded-xl bg-white text-slate-800 focus:outline-none focus:border-[#0a0a0a]/30">
                      <option value="9.8">9.8/10 Elite</option>
                      <option value="9.0">9.0/10 Excellent</option>
                      <option value="8.5">8.5/10 Very Good</option>
                      <option value="7.5">7.5/10 Standard</option>
                    </select>
                  </div>
                </div>
                <div className="flex gap-2 flex-wrap">
                  <button type="submit" className="px-4 py-1.5 bg-slate-900 text-white rounded-xl font-mono uppercase text-xs font-bold border-none transition">
                    Register match logs
                  </button>
                  <button type="button" onClick={() => setActiveEditSection(null)} className="px-3 py-1.5 border border-slate-200 text-xs uppercase rounded-xl">
                    Cancel
                  </button>
                </div>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        <div className="overflow-x-auto border border-slate-200 rounded-2xl">
          <table className="w-full text-xs font-bold leading-relaxed border-collapse text-left text-slate-700">
            <thead>
              <tr className="border-b border-slate-200 text-[9.5px] font-black text-slate-500 uppercase tracking-wider font-mono bg-slate-50">
                <th className="p-3">Tournament / Cup</th>
                <th className="p-3">Position</th>
                <th className="p-3">Date</th>
                <th className="p-3">Timing</th>
                <th className="p-3 text-right">Verdict rating</th>
              </tr>
            </thead>
            <tbody>
              {compsHistory.map((comp) => (
                <tr key={comp.id} className="border-b border-slate-200 bg-white hover:bg-slate-50 transition last:border-0 font-semibold">
                  <td className="p-3 font-extrabold text-slate-800 font-sans">{comp.title}</td>
                  <td className="p-3 text-[#0a0a0a]">{comp.position}</td>
                  <td className="p-3 font-mono text-[10.5px] text-slate-500 font-bold">{comp.date}</td>
                  <td className="p-3 font-mono font-black text-slate-800">{comp.score}</td>
                  <td className="p-3 text-right font-mono font-black text-[#0a0a0a]">{comp.rating} / 10</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">

        <div className="flex justify-between items-center border-b border-slate-100 pb-3 gap-2 flex-wrap">
          <h3 className="text-xs font-black uppercase text-slate-800 tracking-wider">Media Showcase Studio</h3>
          <button
            type="button"
            onClick={() => setActiveEditSection(activeEditSection === 'media' ? null : 'media')}
            className="px-2 py-1 hover:bg-slate-50 text-slate-500 rounded-lg border border-slate-200 text-[10.5px] font-bold uppercase flex items-center gap-1 transition"
          >
            <Plus size={11} />
            <span>{activeEditSection === 'media' ? 'Close' : 'Upload Media'}</span>
          </button>
        </div>

        <AnimatePresence>
          {activeEditSection === 'media' && (
            <motion.form
              onSubmit={handleAddMedia}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs font-sans text-slate-700 font-bold space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold">
                  <div className="space-y-1">
                    <label className="block text-[9.5px] text-slate-500 uppercase">Highlight Label Description</label>
                    <input required value={newMediaLabel} onChange={(e) => setNewMediaLabel(e.target.value)} placeholder="Squat intervals practice..." className="w-full px-3 py-1.5 border border-slate-200 rounded-xl bg-white text-slate-800 focus:outline-none focus:border-[#0a0a0a]/30" />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[9.5px] text-slate-500 uppercase">Image / Cover URL</label>
                    <input required value={newMediaUrl} onChange={(e) => setNewMediaUrl(e.target.value)} placeholder="https://images.unsplash.com/..." className="w-full px-3 py-1.5 border border-slate-200 rounded-xl bg-white text-slate-800 font-mono focus:outline-none focus:border-[#0a0a0a]/30" />
                  </div>
                </div>
                <div className="flex gap-2 font-mono">
                  <button type="submit" className="px-4 py-1.5 bg-slate-900 text-white rounded-xl text-xs font-bold uppercase border-none transition">
                    Post media highlights
                  </button>
                  <button type="button" onClick={() => setActiveEditSection(null)} className="px-3 py-1.5 border border-slate-200 rounded-xl text-xs uppercase">
                    Cancel
                  </button>
                </div>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 font-semibold text-xs leading-none">
          {mediaItems.map((med) => (
            <div key={med.id} className="relative group rounded-2xl border border-slate-200 overflow-hidden aspect-video bg-slate-100 shadow-sm cursor-pointer">
              <img
                referrerPolicy="no-referrer"
                src={med.url}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                alt={med.label}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent flex flex-col justify-end p-3.5 opacity-0 group-hover:opacity-100 transition duration-200">
                <span className="text-[10px] text-white font-extrabold flex items-center gap-1">
                  <PlayCircle size={13} className="text-[#525252] fill-orange-500 shrink-0" />
                  <span className="truncate">{med.label}</span>
                </span>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setMediaItems((prev) => prev.filter((item) => item.id !== med.id));
                  addSystemLog(`Deleted media highlights element item: "${med.label}"`);
                }}
                className="absolute top-2 right-2 p-1 bg-black/60 hover:bg-[#0a0a0a] rounded text-white opacity-0 group-hover:opacity-100 transition border-none"
                title="Remove highlights element"
              >
                <Trash2 size={12} />
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
