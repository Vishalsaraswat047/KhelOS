import React, { useState } from 'react';
import {
  Settings as SettingsIcon,
  User,
  Lock,
  Smartphone,
  Bell,
  Cpu,
  ShieldCheck,
  CreditCard,
  AlertCircle,
  Check
} from 'lucide-react';

interface ExtendedProfile {
  trainer: string;
  [key: string]: string;
}

interface ProductionSettingsProps {
  onAddLog: (logText: string) => void;
  extendedProfile: ExtendedProfile;
  setExtendedProfile: React.Dispatch<React.SetStateAction<ExtendedProfile>>;
}

type SettingsSection = 'Account' | 'Privacy' | 'Devices' | 'Notifications' | 'AI' | 'Security' | 'Subscription';

const SECTIONS: { id: SettingsSection; label: string; icon: React.ComponentType<{ size?: number; className?: string }> }[] = [
  { id: 'Account', label: 'Account Profile', icon: User },
  { id: 'Privacy', label: 'Privacy & Visibility', icon: Lock },
  { id: 'Devices', label: 'Devices & Wearables', icon: Smartphone },
  { id: 'Notifications', label: 'Notification Alerts', icon: Bell },
  { id: 'AI', label: 'AI Preferences', icon: Cpu },
  { id: 'Security', label: 'Security & 2FA', icon: ShieldCheck },
  { id: 'Subscription', label: 'Subscription Plan', icon: CreditCard }
];

const SUBSCRIPTION_TIERS = [
  { id: 'Free', price: 'INR 0 / mo', desc: 'Standard Khel Index tracking' },
  { id: 'Pro', price: 'INR 399 / mo', desc: 'Advanced wearables + AI video audits' },
  { id: 'Elite', price: 'INR 999 / mo', desc: 'Elite scouting broadcast + agency referrals' }
] as const;

export default function ProductionSettings({
  onAddLog,
  extendedProfile,
  setExtendedProfile
}: ProductionSettingsProps) {
  const [activeSegment, setActiveSegment] = useState<SettingsSection>('Account');
  const [username, setUsername] = useState('vishal_sprint');
  const [email, setEmail] = useState('vishal9711047626@gmail.com');
  const [phone, setPhone] = useState('+91 97110 47626');
  const [publicProfile, setPublicProfile] = useState(true);
  const [maskBiometrics, setMaskBiometrics] = useState(true);
  const [notifCompetitions, setNotifCompetitions] = useState(true);
  const [notifRankChanges, setNotifRankChanges] = useState(true);
  const [notifRewards, setNotifRewards] = useState(false);
  const [aiAnalysisParam, setAiAnalysisParam] = useState('High-Accuracy (Sub-centisecond joints tracking)');
  const [subscriptionTier, setSubscriptionTier] = useState<'Free' | 'Pro' | 'Elite'>('Pro');

  const handleSaveSettings = (section: string) => {
    onAddLog(`Saved configuration changes for settings container block: "${section}"`);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-0 overflow-hidden shadow-sm flex flex-col md:flex-row min-h-[550px]">

      <div className="w-full md:w-56 bg-slate-50 border-r border-slate-200 p-3.5 space-y-1 shrink-0">
        <h3 className="text-[10px] font-black uppercase text-slate-500 tracking-wider p-2 flex items-center gap-1.5">
          <SettingsIcon size={12} />
          <span>Settings Console</span>
        </h3>

        {SECTIONS.map((sec) => {
          const isActive = activeSegment === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => setActiveSegment(sec.id)}
              className={`w-full p-2.5 rounded-xl text-left flex items-center gap-2.5 transition-all text-xs font-bold font-sans border-none ${
                isActive ? 'bg-slate-900 text-white shadow-sm' : 'hover:bg-slate-100 text-slate-700'
              }`}
            >
              <sec.icon size={13} className={isActive ? 'text-[#525252]' : 'text-slate-400'} />
              <span>{sec.label}</span>
            </button>
          );
        })}
      </div>

      <div className="flex-grow p-5 sm:p-6 overflow-y-auto space-y-6 min-w-0">

        {activeSegment === 'Account' && (
          <div className="space-y-4 font-semibold text-xs text-slate-700">
            <h4 className="text-sm font-black text-slate-800 border-b border-slate-100 pb-2">Account Credentials</h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block text-[10px] font-black text-slate-500 uppercase">Username Handle</label>
                <input
                  type="text"
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0a0a0a]/30 bg-white text-slate-800"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-black text-slate-500 uppercase">Primary Email</label>
                <input
                  type="email"
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0a0a0a]/30 bg-white text-slate-800"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-black text-slate-500 uppercase">Phone Number</label>
                <input
                  type="text"
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0a0a0a]/30 bg-white text-slate-800"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-black text-slate-500 uppercase">Coach Trainer Assign</label>
                <input
                  type="text"
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0a0a0a]/30 bg-white text-slate-800"
                  value={extendedProfile.trainer}
                  onChange={(e) => setExtendedProfile({ ...extendedProfile, trainer: e.target.value })}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleSaveSettings('Account Details')}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl uppercase tracking-wider text-[10px] transition border-none"
            >
              <Check size={11} className="inline -mt-0.5 mr-1" />
              Save Credentials
            </button>
          </div>
        )}

        {activeSegment === 'Privacy' && (
          <div className="space-y-4 text-xs font-semibold text-slate-700">
            <h4 className="text-sm font-black text-slate-800 border-b border-slate-100 pb-2">Privacy &amp; Directory Visibility</h4>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h5 className="font-extrabold text-slate-800">Public Talent Index Visibility</h5>
                  <p className="text-[10px] text-slate-500 font-medium">Allow scouting firms to inspect your athletic passport without authorization.</p>
                </div>
                <input
                  type="checkbox"
                  checked={publicProfile}
                  onChange={(e) => setPublicProfile(e.target.checked)}
                  className="h-4 w-4 accent-indigo-600"
                />
              </div>

              <div className="flex items-center justify-between border-t border-slate-200 pt-3 gap-3">
                <div>
                  <h5 className="font-extrabold text-slate-800">Private Bio-metrics Logs</h5>
                  <p className="text-[10px] text-slate-500 font-medium">Mask raw heart rhythm fluctuations from default dashboards.</p>
                </div>
                <input
                  type="checkbox"
                  checked={maskBiometrics}
                  onChange={(e) => setMaskBiometrics(e.target.checked)}
                  className="h-4 w-4 accent-indigo-600"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleSaveSettings('Privacy Rules')}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl uppercase tracking-wider text-[10px] transition border-none"
            >
              <Check size={11} className="inline -mt-0.5 mr-1" />
              Save Privacy Rules
            </button>
          </div>
        )}

        {activeSegment === 'Devices' && (
          <div className="space-y-4 text-xs font-semibold text-slate-700">
            <h4 className="text-sm font-black text-slate-800 border-b border-slate-100 pb-2">Connected Athletic Sensors</h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-[#e2e0db] flex justify-between items-center gap-2">
                <div className="min-w-0">
                  <h5 className="font-extrabold text-slate-800 truncate">Garmin Forerunner Series</h5>
                  <p className="text-[10px] text-[#0a0a0a] font-mono mt-0.5 font-bold uppercase">Status: Synced (2h ago)</p>
                </div>
                <span className="w-2 h-2 rounded-full bg-[#0a0a0a] shrink-0" />
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex justify-between items-center gap-2">
                <div className="min-w-0">
                  <h5 className="font-extrabold text-slate-800 truncate">Google Fit cloud</h5>
                  <p className="text-[10px] text-[#0a0a0a] font-mono mt-0.5 font-bold uppercase">Status: Connected</p>
                </div>
                <span className="w-2 h-2 rounded-full bg-[#0a0a0a] shrink-0" />
              </div>
            </div>

            <div className="p-4 bg-[#f1efe9] border border-[#e2e0db] rounded-2xl flex items-start gap-2 max-w-xl text-[10px] text-slate-600">
              <AlertCircle size={15} className="text-[#0a0a0a] mt-0.5 shrink-0" />
              <span>Sensors calibrations occur on-the-fly inside our cloud nodes. No third-party drivers or firmware flashes required.</span>
            </div>
          </div>
        )}

        {activeSegment === 'Notifications' && (
          <div className="space-y-4 text-xs font-semibold text-slate-700">
            <h4 className="text-sm font-black text-slate-800 border-b border-slate-100 pb-2">Roster &amp; Rewards Push Alerts</h4>

            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h5 className="font-bold text-slate-800">National Selection Trial Openings</h5>
                  <p className="text-[10.5px] text-slate-500 font-semibold mt-0.5">Flash alerts when AFI championships entries open.</p>
                </div>
                <input
                  type="checkbox"
                  checked={notifCompetitions}
                  onChange={(e) => setNotifCompetitions(e.target.checked)}
                  className="h-4 w-4 accent-indigo-600"
                />
              </div>

              <div className="flex items-center justify-between border-t border-slate-200 pt-3 gap-3">
                <div>
                  <h5 className="font-bold text-slate-800">Dynamic Score &amp; Rank Shifting</h5>
                  <p className="text-[10.5px] text-slate-500 font-semibold mt-0.5">Notify instantly when competitors timing calibrations re-arrange national lists.</p>
                </div>
                <input
                  type="checkbox"
                  checked={notifRankChanges}
                  onChange={(e) => setNotifRankChanges(e.target.checked)}
                  className="h-4 w-4 accent-indigo-600"
                />
              </div>

              <div className="flex items-center justify-between border-t border-slate-200 pt-3 gap-3">
                <div>
                  <h5 className="font-bold text-slate-800">Rewards &amp; Khel Coins Payouts</h5>
                  <p className="text-[10.5px] text-slate-500 font-semibold mt-0.5">Notify when redeemed rewards are dispatched.</p>
                </div>
                <input
                  type="checkbox"
                  checked={notifRewards}
                  onChange={(e) => setNotifRewards(e.target.checked)}
                  className="h-4 w-4 accent-indigo-600"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleSaveSettings('Alert Prefs')}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl uppercase tracking-wider text-[10px] transition border-none"
            >
              <Check size={11} className="inline -mt-0.5 mr-1" />
              Update Alerts
            </button>
          </div>
        )}

        {activeSegment === 'AI' && (
          <div className="space-y-4 text-xs font-semibold text-slate-700">
            <h4 className="text-sm font-black text-slate-800 border-b border-slate-100 pb-2">AI Posture Estimation Parameters</h4>

            <div className="space-y-3 max-w-md">
              <div className="space-y-1">
                <label className="block text-[10px] font-black text-slate-500 uppercase">Video Core Processing Pipeline</label>
                <select
                  value={aiAnalysisParam}
                  onChange={(e) => setAiAnalysisParam(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-200 focus:outline-none focus:border-[#0a0a0a]/30 rounded-xl"
                >
                  <option>High-Accuracy (Sub-centisecond joints tracking)</option>
                  <option>Economic (Low-bandwidth trials logs preview)</option>
                  <option>Predictive Stride (Automated kinematic projections)</option>
                </select>
              </div>

              <p className="text-[10px] text-slate-500 font-semibold leading-relaxed">
                High-Accuracy renders multi-angle joints estimations mapping stride latency with millimeter-level displacement precision. Consumes more cloud compute tokens.
              </p>
            </div>

            <button
              type="button"
              onClick={() => handleSaveSettings('AI Preferences')}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl uppercase tracking-wider text-[10px] transition border-none"
            >
              <Check size={11} className="inline -mt-0.5 mr-1" />
              Update Preferences
            </button>
          </div>
        )}

        {activeSegment === 'Security' && (
          <div className="space-y-4 text-xs font-semibold text-slate-700">
            <h4 className="text-sm font-black text-slate-800 border-b border-slate-100 pb-2">Security &amp; Two-Factor Authentication</h4>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between gap-3 flex-wrap">
              <div>
                <h5 className="font-extrabold text-slate-800">Two-Factor Authentication (2FA)</h5>
                <p className="text-[10px] text-slate-500 font-semibold mt-0.5">Secure sports passport transactions with OTP challenges.</p>
              </div>
              <span className="text-[9.5px] text-[#0a0a0a] bg-[#f1efe9] px-2 py-0.5 rounded border border-[#e2e0db] font-bold uppercase font-mono">
                ENABLED / ACTIVE
              </span>
            </div>

            <p className="text-[10px] text-slate-500 font-semibold max-w-xl leading-relaxed">
              Passport keys are stored using device-level HSMs. Credentials tracing guarantees absolute resistance against unauthorized selection spoofings.
            </p>
          </div>
        )}

        {activeSegment === 'Subscription' && (
          <div className="space-y-4 text-xs font-semibold text-slate-700">
            <h4 className="text-sm font-black text-slate-800 border-b border-slate-100 pb-2">Licensing Subscription Level</h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {SUBSCRIPTION_TIERS.map((tier) => {
                const isSelected = subscriptionTier === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => {
                      setSubscriptionTier(tier.id);
                      onAddLog(`Switched subscription trial reference level to: ${tier.id}`);
                    }}
                    className={`p-4 rounded-2xl border text-left flex flex-col justify-between min-h-[130px] transition duration-150 ${
                      isSelected ? 'border-[#0a0a0a] bg-[#f1efe9] shadow-sm' : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div>
                      <span className="text-[9px] font-mono font-black uppercase text-slate-500 tracking-wider">Plan</span>
                      <h5 className="font-extrabold text-slate-800 text-[13px]">{tier.id} Tier</h5>
                    </div>
                    <div>
                      <p className="font-black text-slate-800 mt-1 leading-none">{tier.price}</p>
                      <p className="text-[9px] text-slate-500 mt-1.5 font-semibold leading-snug">{tier.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
