import { useState } from 'react';
import {
  Edit3,
  CheckCircle2,
  ShieldCheck,
  Download,
  Sparkles,
  X,
  Save,
  Zap,
  Award,
  MapPin,
  Trophy,
  Activity,
  TrendingUp,
  HelpCircle
} from 'lucide-react';
import { AthleteProfile } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface HeroBannerProps {
  profile: AthleteProfile;
  onUpdateProfile: (updated: Partial<AthleteProfile>) => void;
  onOpenVision: () => void;
  stats: any[];
}

const getIconSmall = (name: string) => {
  switch (name) {
    case 'Zap':
      return <Zap className="h-3.5 w-3.5 text-[#525252] shrink-0" />;
    case 'Award':
      return <Award className="h-3.5 w-3.5 text-[#525252] shrink-0" />;
    case 'MapPin':
      return <MapPin className="h-3.5 w-3.5 text-[#525252] shrink-0" />;
    case 'Trophy':
      return <Trophy className="h-3.5 w-3.5 text-[#525252] shrink-0" />;
    case 'Activity':
      return <Activity className="h-3.5 w-3.5 text-[#525252] shrink-0" />;
    case 'TrendingUp':
      return <TrendingUp className="h-3.5 w-3.5 text-[#525252] shrink-0" />;
    default:
      return <HelpCircle className="h-3.5 w-3.5 text-slate-400 shrink-0" />;
  }
};

export default function HeroBanner({ profile, onUpdateProfile, onOpenVision, stats }: HeroBannerProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(profile.name);
  const [editedSport, setEditedSport] = useState(profile.sport);
  const [editedCategory, setEditedCategory] = useState(profile.category);
  const [editedAvatar, setEditedAvatar] = useState(profile.avatarUrl);
  const [editedBanner, setEditedBanner] = useState(profile.bannerUrl);
  const [showPassport, setShowPassport] = useState(false);
  const [passportDownloaded, setPassportDownloaded] = useState(false);

  const handleSave = () => {
    onUpdateProfile({
      name: editedName,
      sport: editedSport,
      category: editedCategory,
      avatarUrl: editedAvatar,
      bannerUrl: editedBanner
    });
    setIsEditing(false);
  };

  const handleDownloadPassport = () => {
    setPassportDownloaded(true);
    setTimeout(() => {
      setPassportDownloaded(false);
      setShowPassport(false);
    }, 2500);
  };

  const openEditor = () => {
    setEditedName(profile.name);
    setEditedSport(profile.sport);
    setEditedCategory(profile.category);
    setEditedAvatar(profile.avatarUrl);
    setEditedBanner(profile.bannerUrl);
    setIsEditing(true);
  };

  return (
    <div
      id="hero-banner-container"
      className="relative w-full bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200"
    >
      <div className="relative h-44 sm:h-56 md:h-64 lg:h-64 bg-slate-900 overflow-hidden group">
        <img
          src={profile.bannerUrl}
          alt="KhelOS Athletic Stadium"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-bottom brightness-75 contrast-105 opacity-70 group-hover:opacity-80 transition-opacity"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent" />

        <div className="absolute top-4 right-4 flex items-center gap-2">
          <button
            id="system-spec-btn"
            onClick={onOpenVision}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#0a0a0a]/90 hover:bg-[#2a2a2a] text-white text-xs font-semibold rounded-xl backdrop-blur-sm shadow-lg border border-white/20 transition-all hover:scale-105 active:scale-95 z-20"
          >
            <Sparkles className="h-3.5 w-3.5 animate-pulse" />
            <span>KhelOS Spec v1.0</span>
          </button>
        </div>

        <button
          onClick={openEditor}
          className="absolute bottom-4 right-4 bg-black/50 hover:bg-slate-900 border border-white/20 text-white/95 text-[10px] font-bold uppercase px-3 py-1.5 rounded-xl z-20 flex items-center gap-1.5 transition shadow-md active:translate-y-0.5 backdrop-blur-sm"
        >
          <Edit3 className="h-3 w-3 text-[#6b6a66]" />
          <span>Edit Cover</span>
        </button>
      </div>

      <div className="relative px-5 sm:px-6 pb-5 pt-1 md:flex md:items-end md:justify-between gap-4">
        <div
          id="profile-details-left"
          className="flex flex-col sm:flex-row sm:items-end gap-5 -mt-16 md:-mt-20 relative z-10"
        >
          <div className="relative shrink-0 group">
            <div className="absolute -inset-1 bg-[#0a0a0a] rounded-3xl blur opacity-70 group-hover:opacity-100 transition duration-300" />
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-2xl overflow-hidden border-4 border-white bg-slate-100">
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div
                onClick={openEditor}
                className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-[11px] font-extrabold cursor-pointer select-none"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && openEditor()}
              >
                <Edit3 className="h-4 w-4 mb-1 text-[#6b6a66]" />
                <span>Edit Photo</span>
              </div>
            </div>
            <div className="absolute -bottom-1 -right-1 bg-[#0a0a0a] text-white p-1.5 rounded-xl shadow-md border-2 border-white flex items-center justify-center">
              <ShieldCheck className="h-4 w-4" />
            </div>
          </div>

          <div className="pb-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl md:text-2xl font-black tracking-tight leading-none text-white drop-shadow-[0_2px_6px_rgba(15,23,42,0.55)]">
                {profile.name}
              </h1>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-[#f1efe9] text-[#0a0a0a] text-[10px] font-bold uppercase tracking-wider rounded-lg border border-[#e2e0db]">
                State-Verified
              </span>
            </div>
            <p className="text-slate-500 text-xs font-semibold mt-1">
              {profile.sport} · <span className="text-slate-700 font-bold">{profile.category}</span> · India
            </p>
            <div className="flex items-center gap-3 mt-2 flex-wrap">
              <div className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-mono rounded-lg border border-slate-200">
                <span className="text-[9px] font-medium text-slate-500">UID:</span>
                <span className="font-bold tracking-tight">{profile.id}</span>
              </div>
              <button
                id="edit-profile-btn"
                onClick={openEditor}
                className="p-1 px-2 text-slate-500 hover:text-[#0a0a0a] hover:bg-slate-100 rounded-lg transition-all border border-slate-200"
                title="Edit sports identity"
              >
                <span className="text-[10px] font-bold text-slate-600 flex items-center gap-1">
                  <Edit3 className="h-3 w-3" /> Edit Profile
                </span>
              </button>
            </div>
          </div>
        </div>

        <div
          id="profile-actions-right"
          className="mt-4 md:mt-0 flex flex-wrap items-center gap-3 relative z-10"
        >
          <button
            id="download-passport-btn"
            onClick={() => setShowPassport(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold rounded-xl transition-all shadow-sm active:translate-y-0.5 hover:scale-105"
          >
            <Download className="h-3.5 w-3.5 text-[#525252]" />
            <span>Digital Sports Passport</span>
          </button>
        </div>
      </div>

      <div className="p-4 bg-slate-50 border-t border-slate-200">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-white rounded-xl px-3 py-3 shadow-sm border border-slate-200 hover:shadow-md hover:border-[#d8d6cf] transition-all min-w-0"
            >
              <div className="flex items-center gap-1.5 text-slate-500 text-[10px] font-black uppercase tracking-wider">
                {getIconSmall(s.iconName)}
                <span className="truncate">{s.label}</span>
              </div>
              <div className="mt-1.5 text-base font-black text-slate-800 leading-none">{s.value}</div>
              <div className="text-[9.5px] font-bold text-[#0a0a0a] truncate mt-1">{s.change}</div>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {isEditing && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200"
            >
              <div className="p-5 bg-[#0a0a0a] text-white flex justify-between items-center">
                <div>
                  <h3 className="text-base font-bold">Edit Athlete Identity</h3>
                  <p className="text-[10px] text-white/65 mt-0.5">Under-17 Verification Profile</p>
                </div>
                <button
                  onClick={() => setIsEditing(false)}
                  className="p-1.5 text-white/65 hover:text-white rounded-lg"
                  aria-label="Close editor"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">Athlete full name</label>
                  <input
                    type="text"
                    value={editedName}
                    onChange={(e) => setEditedName(e.target.value)}
                    className="w-full px-4 py-2 text-sm border border-slate-200 focus:border-[#0a0a0a]/30 focus:outline-none rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">Sporting focus</label>
                  <input
                    type="text"
                    value={editedSport}
                    onChange={(e) => setEditedSport(e.target.value)}
                    className="w-full px-4 py-2 text-sm border border-slate-200 focus:border-[#0a0a0a]/30 focus:outline-none rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">Class/Category</label>
                  <input
                    type="text"
                    value={editedCategory}
                    onChange={(e) => setEditedCategory(e.target.value)}
                    className="w-full px-4 py-2 text-sm border border-slate-200 focus:border-[#0a0a0a]/30 focus:outline-none rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">Avatar image URL</label>
                  <input
                    type="text"
                    value={editedAvatar}
                    onChange={(e) => setEditedAvatar(e.target.value)}
                    className="w-full px-4 py-2 text-sm border border-slate-200 focus:border-[#0a0a0a]/30 focus:outline-none rounded-xl font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">Banner image URL</label>
                  <input
                    type="text"
                    value={editedBanner}
                    onChange={(e) => setEditedBanner(e.target.value)}
                    className="w-full px-4 py-2 text-sm border border-slate-200 focus:border-[#0a0a0a]/30 focus:outline-none rounded-xl font-mono"
                  />
                </div>
                <div className="p-3 bg-[#f1efe9] rounded-xl border border-[#e2e0db] flex items-start gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-[#0a0a0a] shrink-0 mt-0.5" />
                  <p className="text-[10px] text-[#0a0a0a] leading-snug">
                    <strong>Note:</strong> Modifying identity fields resets verification check pipelines. A local
                    credential request is queued on the KhelOS Sports Passport.
                  </p>
                </div>
              </div>

              <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-2">
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-500 hover:bg-slate-100 rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-[#0a0a0a] hover:bg-[#2a2a2a] text-white rounded-xl transition shadow-md shadow-[#0a0a0a]/8"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>Save Profile</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showPassport && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="w-full max-w-xl bg-[#0a0a0a] rounded-2xl shadow-2xl overflow-hidden border border-slate-800 text-white relative max-h-[90vh] overflow-y-auto"
            >
              <div className="absolute inset-0  pointer-events-none" />
              <div className="absolute -top-16 -left-16 w-60 h-60 bg-[#0a0a0a]/10 rounded-full blur-3xl pointer-events-none" />

              <div className="p-5 sm:p-6 border-b border-slate-800 flex justify-between items-center relative z-10">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-6 h-6 bg-[#0a0a0a] rounded-lg flex items-center justify-center shrink-0">
                    <span className="text-[10px] font-black tracking-tight">K</span>
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">
                      Digital Sports Passport
                    </h3>
                    <p className="text-[9px] text-[#525252] font-mono">STATUS: CRYPTO-SECURE MATCH LEDGER</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowPassport(false)}
                  className="p-1.5 hover:bg-slate-900 text-slate-400 hover:text-white rounded-lg transition-colors shrink-0"
                  aria-label="Close passport"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 sm:p-7 space-y-6 relative z-10 font-mono">
                <div className="flex flex-col sm:flex-row gap-6">
                  <div className="shrink-0 text-center">
                    <div className="w-28 h-28 mx-auto rounded-xl overflow-hidden border-2 border-slate-800 bg-slate-900">
                      <img
                        src={profile.avatarUrl}
                        alt="Vishal"
                        className="w-full h-full object-cover grayscale"
                      />
                    </div>
                    <div className="mt-2 text-[9px] text-slate-500">BIOMETRIC MATCH VERIFIED</div>
                  </div>

                  <div className="grow grid grid-cols-2 gap-4 text-xs font-mono">
                    <div>
                      <span className="block text-[10px] text-slate-500 uppercase">Surname</span>
                      <span className="font-semibold text-slate-200">SARASWAT</span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-500 uppercase">Given Names</span>
                      <span className="font-semibold text-slate-200">VISHAL</span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-500 uppercase">Sporting Discipline</span>
                      <span className="font-semibold text-[#525252]">{profile.sport.toUpperCase()}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-500 uppercase">State Affiliation</span>
                      <span className="font-semibold text-slate-200">UTTAR PRADESH (UP)</span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-500 uppercase">National Rank</span>
                      <span className="font-semibold text-[#525252]">U-17 RANK #12</span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-500 uppercase">Best Official Time</span>
                      <span className="font-semibold text-[#525252]">10.45s (+0.5 m/s)</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[10px] text-slate-400">
                  <div className="space-y-1 min-w-0">
                    <div>ISSUED BY: KHELOS SPORTS ASSOCIATION DEPT (GOV-AFFILIATED)</div>
                    <div>
                      DIGITAL HASH:{' '}
                      <span className="font-bold text-slate-300 select-all break-all">0x8FB4...C0AA92</span>
                    </div>
                    <div className="text-slate-600">VALID TILL RETIREMENT · LIFELONG SPORTS ID ENTITY</div>
                  </div>
                  <div className="shrink-0 flex items-center justify-center p-2 bg-white rounded-lg w-16 h-16 self-center">
                    <div className="grid grid-cols-5 gap-1 w-full h-full" aria-hidden="true">
                      {Array.from({ length: 25 }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-full h-full rounded ${
                            (i * 7 + 13) % 4 === 0 || i % 6 === 0 ? 'bg-[#0a0a0a]' : 'bg-slate-200'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-slate-900 border-t border-slate-950 flex justify-between items-center relative z-10 flex-wrap gap-2">
                <span className="text-[10px] text-slate-500">Security standards compliant with ISO/IEC 18013-5</span>
                <button
                  onClick={handleDownloadPassport}
                  disabled={passportDownloaded}
                  className={`px-4 py-1.5 text-xs font-bold rounded-lg font-sans transition-all active:scale-95 flex items-center gap-1 ${
                    passportDownloaded
                      ? 'bg-[#0a0a0a] text-white'
                      : 'bg-[#0a0a0a] hover:bg-[#2a2a2a] text-white'
                  }`}
                >
                  {passportDownloaded ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Saved to Wallet!</span>
                    </>
                  ) : (
                    <span>Download Ledger File</span>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
