import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Smartphone,
  Activity,
  Heart,
  CheckCircle2,
  RotateCw,
  AlertCircle,
  Zap,
  Battery,
  Plus,
  Wifi,
  Bluetooth,
  Watch
} from 'lucide-react';
import { WEARABLE_DEVICES, WEARABLE_LIVE_METRICS } from '../data';
import { WearableDevice } from '../types';

interface SmartwatchIntegrationProps {
  onAddLog: (logText: string) => void;
  onAddTrainingHours: (hours: number) => void;
  isWatchConnected: boolean;
  setIsWatchConnected: (conn: boolean) => void;
  compact?: boolean;
  onNavigateToRealtime?: () => void;
}

const CARDIO_ZONES = [
  { zone: 'Zone 5 (Sprint Redline)', range: '185-205 bpm', pct: '95%', color: 'bg-[#0a0a0a]', desc: 'Short burst sprint pace · Max drive' },
  { zone: 'Zone 4 (Anaerobic Capacity)', range: '165-184 bpm', pct: '85%', color: 'bg-[#0a0a0a]', desc: 'Lactate threshold drill · Stride frequency' },
  { zone: 'Zone 3 (Aerobic Conditioning)', range: '145-164 bpm', pct: '70%', color: 'bg-[#0a0a0a]', desc: 'Tempo building · Stride rhythm endurance' },
  { zone: 'Zone 2 (Active Recovery)', range: '120-144 bpm', pct: '60%', color: 'bg-[#0a0a0a]', desc: 'Dynamic track jog · Quick recovery' }
];

const BRAND_GRADIENT: Record<WearableDevice['brand'], string> = {
  Samsung: 'from-[#0a0a0a] to-[#2a2a2a]',
  Apple: 'from-[#0a0a0a] to-[#2a2a2a]',
  Garmin: 'from-[#0a0a0a] to-[#2a2a2a]',
  Fitbit: 'from-[#0a0a0a] to-[#2a2a2a]',
  'Google Fit': 'from-[#0a0a0a] to-[#2a2a2a]',
  'Health Connect': 'from-[#0a0a0a] to-[#2a2a2a]'
};

function DeviceCard({ device, onToggle }: { device: WearableDevice; onToggle: () => void } & React.Attributes) {
  const grad = BRAND_GRADIENT[device.brand];
  const batteryColor = device.battery >= 60 ? 'text-[#525252]' : device.battery >= 30 ? 'text-[#525252]' : 'text-[#525252]';
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`relative p-3.5 rounded-2xl border text-left flex flex-col gap-2.5 transition-all duration-150 ${
        device.connected
          ? 'border-[#d8d6cf] bg-white shadow-sm'
          : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
      }`}
    >
      <div className="flex items-center justify-between">
        <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${grad} flex items-center justify-center shadow-sm`}>
          <Watch className="h-4 w-4 text-white" />
        </div>
        <div className="flex flex-col items-end gap-0.5">
          {device.connected ? (
            <span className="flex items-center gap-1 text-[8.5px] text-[#0a0a0a] font-black uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0a0a0a] animate-pulse" />
              Live
            </span>
          ) : (
            <span className="text-[8.5px] text-slate-400 font-black uppercase tracking-wider">Offline</span>
          )}
          {device.connected && (
            <span className={`flex items-center gap-0.5 text-[8.5px] font-bold ${batteryColor}`}>
              <Battery size={9} className={device.battery < 20 ? 'animate-pulse' : ''} />
              {device.battery}%
            </span>
          )}
        </div>
      </div>
      <div>
        <div className="text-[9px] font-mono text-slate-500 font-black uppercase tracking-wider">{device.brand}</div>
        <div className="text-xs font-black text-slate-800 leading-tight mt-0.5">{device.model}</div>
      </div>
      <div className="flex items-center justify-between text-[8.5px] font-mono text-slate-500 pt-1.5 border-t border-slate-100">
        {device.connected ? (
          <>
            <span className="flex items-center gap-1 text-[#0a0a0a] font-bold">
              <Bluetooth size={9} /> Synced {device.lastSyncMinutesAgo}m ago
            </span>
          </>
        ) : (
          <span>Click to link</span>
        )}
      </div>
    </button>
  );
}

export default function SmartwatchIntegration({
  onAddLog,
  onAddTrainingHours,
  isWatchConnected,
  setIsWatchConnected,
  compact = false,
  onNavigateToRealtime
}: SmartwatchIntegrationProps) {
  const [devices, setDevices] = useState<WearableDevice[]>(WEARABLE_DEVICES);
  const [loadingSync, setLoadingSync] = useState(false);

  const connectedCount = devices.filter((d) => d.connected).length;
  const totalBattery = devices.filter((d) => d.connected).reduce((s, d) => s + d.battery, 0);
  const avgBattery = connectedCount > 0 ? Math.round(totalBattery / connectedCount) : 0;

  const toggleDevice = (id: string) => {
    setDevices((prev) => {
      const next = prev.map((d) => (d.id === id ? { ...d, connected: !d.connected } : d));
      const anyConnected = next.some((d) => d.connected);
      const target = next.find((d) => d.id === id);
      if (target) {
        onAddLog(
          target.connected
            ? `Linked wearable node ${target.brand} ${target.model}. Telemetry stream opened.`
            : `Disconnected wearable node ${target.brand} ${target.model}.`
        );
      }
      setIsWatchConnected(anyConnected);
      return next;
    });
  };

  const handleManualSync = async () => {
    setLoadingSync(true);
    onAddLog('Initiating full-sync handshaking for connected wearable nodes...');
    await new Promise((resolve) => setTimeout(resolve, 1200));
    onAddTrainingHours(2);
    onAddLog(`Synchronized ${connectedCount} wearable node(s). +2 training hours registered automatically!`);
    setLoadingSync(false);
  };

  if (compact) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="space-y-0.5 min-w-0">
            <span className="px-2 py-0.5 text-[#0a0a0a] bg-[#f1efe9] rounded-full text-[9px] font-black uppercase font-mono border border-[#e2e0db]">
              Active Sync
            </span>
            <h2 className="text-sm font-black text-slate-900 tracking-tight flex items-center gap-2 mt-1.5">
              <Smartphone className="h-4 w-4 text-[#0a0a0a]" />
              <span>Smartwatch &amp; Health Vault</span>
            </h2>
          </div>
          <span
            className={`text-[9.5px] font-mono font-bold px-2 py-0.5 rounded-full border ${
              isWatchConnected
                ? 'text-[#0a0a0a] bg-[#f1efe9] border-[#e2e0db]'
                : 'text-slate-600 bg-slate-100 border-slate-200'
            }`}
          >
            {isWatchConnected ? `${connectedCount} Linked` : 'Standby'}
          </span>
        </div>

        <p className="text-xs text-slate-500 font-medium leading-relaxed">
          {isWatchConnected
            ? `${connectedCount} wearable node(s) live. Streaming heart rate, HRV, recovery, sleep and VO2 Max into your Sports Twin.`
            : 'No biometric devices active. Authorize wearable integrations to automatically sync and compute your physical readiness scores.'}
        </p>

        {isWatchConnected && (
          <div className="grid grid-cols-3 gap-2.5 font-mono text-[10px] bg-slate-50 p-3 rounded-xl border border-slate-200 select-none">
            <div className="text-center">
              <div className="text-slate-500 font-black uppercase text-[8px] tracking-wide">HR</div>
              <div className="mt-0.5 font-black text-[#0a0a0a] flex items-center justify-center gap-1 mx-auto">
                <Heart size={10} className="fill-rose-600 animate-pulse shrink-0" />
                <span>{WEARABLE_LIVE_METRICS.heartRate}</span>
              </div>
            </div>
            <div className="text-center border-x border-slate-200">
              <div className="text-slate-500 font-black uppercase text-[8px] tracking-wide">Recovery</div>
              <div className="mt-0.5 font-black text-[#0a0a0a]">{WEARABLE_LIVE_METRICS.recoveryScore}%</div>
            </div>
            <div className="text-center">
              <div className="text-slate-500 font-black uppercase text-[8px] tracking-wide">VO2 Max</div>
              <div className="mt-0.5 font-black text-slate-800">{WEARABLE_LIVE_METRICS.vo2Max}</div>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
          <button
            type="button"
            onClick={onNavigateToRealtime}
            className="flex-1 flex items-center justify-center gap-1.5 text-center text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white py-2.5 rounded-xl transition border-none shadow-sm"
          >
            <Plus size={14} strokeWidth={3} />
            <span>Add watch</span>
          </button>
          <button
            type="button"
            onClick={onNavigateToRealtime}
            className="flex-1 text-center text-xs font-bold text-[#0a0a0a] bg-[#f1efe9] hover:bg-[#ecebe7] py-2.5 rounded-xl uppercase tracking-wide border border-[#e2e0db] transition"
          >
            <span>Open real-time hub</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2 py-0.5 text-[#0a0a0a] bg-[#f1efe9] rounded-full text-[9px] font-black uppercase font-mono border border-[#e2e0db]">
              Active Sync
            </span>
            <span className="text-[10px] font-mono text-[#0a0a0a] font-bold">
              {connectedCount}/{devices.length} NODES · AVG BATTERY {avgBattery}%
            </span>
          </div>
          <h2 className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Smartphone className="h-5 w-5 text-[#0a0a0a]" />
            <span>Smartwatch &amp; Health Vault</span>
          </h2>
          <p className="text-xs text-slate-500 max-w-xl font-medium">
            Connect Samsung, Apple, Garmin or Fitbit wearables to stream live vitals into the KhelOS Sports Twin.
            All telemetry is cryptographically time-stamped and used to verify physical readiness for trials.
          </p>
        </div>

        {isWatchConnected && (
          <button
            onClick={handleManualSync}
            disabled={loadingSync}
            className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white rounded-xl transition self-start sm:self-center shrink-0 border-none outline-none shadow-sm"
          >
            <RotateCw size={14} className={loadingSync ? 'animate-spin' : ''} />
            <span>{loadingSync ? 'Syncing sensors...' : 'Sync sensors now'}</span>
          </button>
        )}
      </div>

      <div className="space-y-3">
        <h3 className="text-xs font-black uppercase text-slate-500 tracking-wider flex items-center gap-1.5">
          <Zap className="h-4 w-4 text-[#0a0a0a]" />
          <span>Connected wearable devices</span>
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {devices.map((device) => (
            <DeviceCard key={device.id} device={device} onToggle={() => toggleDevice(device.id)} />
          ))}
        </div>
      </div>

      <div className="relative">
        <div
          className={`space-y-6 ${
            !isWatchConnected ? 'opacity-30 blur-sm select-none pointer-events-none transition-all duration-200' : 'transition-all duration-200'
          }`}
        >
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h3 className="text-xs font-black uppercase text-slate-500 tracking-wider flex items-center gap-1.5">
              <Activity className="h-4 w-4 text-[#525252]" />
              <span>Real-time wearables stream</span>
            </h3>
            {isWatchConnected ? (
              <span className="text-[9px] text-[#0a0a0a] font-mono font-black uppercase bg-[#f1efe9] border border-[#e2e0db] px-2 py-0.5 rounded animate-pulse">
                Active telemetry
              </span>
            ) : (
              <span className="text-[9px] text-[#0a0a0a] font-mono font-black uppercase bg-[#f1efe9] border border-[#e2e0db] px-1.5 py-0.5 rounded">
                Locked
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-between min-h-[90px] hover:border-[#d8d6cf] transition-colors">
              <span className="text-[9px] font-mono text-slate-500 uppercase font-black tracking-wider">Steps</span>
              <div className="text-lg font-black text-slate-900 font-mono leading-none mt-1">
                {WEARABLE_LIVE_METRICS.steps.toLocaleString()}
              </div>
              <span className="text-[8.5px] text-slate-500 font-bold leading-normal mt-1">
                {WEARABLE_LIVE_METRICS.distanceKm} km logged
              </span>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-between min-h-[90px] hover:border-[#d8d6cf] transition-colors">
              <div className="flex gap-1.5 items-center">
                <Heart size={10} className="text-[#525252] fill-[#0a0a0a] animate-pulse" />
                <span className="text-[9px] font-mono text-slate-500 uppercase font-black tracking-wider">HR (Live)</span>
              </div>
              <div className="text-lg font-black text-slate-900 font-mono leading-none mt-1">
                {WEARABLE_LIVE_METRICS.heartRate} bpm
              </div>
              <span className="text-[8.5px] text-[#0a0a0a] font-black uppercase leading-normal mt-1">
                RHR {WEARABLE_LIVE_METRICS.restingHeartRate} bpm
              </span>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-between min-h-[90px] hover:border-[#d8d6cf] transition-colors">
              <span className="text-[9px] font-mono text-slate-500 uppercase font-black tracking-wider">VO2 Max</span>
              <div className="text-lg font-black text-slate-900 font-mono leading-none mt-1">
                {WEARABLE_LIVE_METRICS.vo2Max}
              </div>
              <span className="text-[8.5px] text-[#0a0a0a] font-black uppercase leading-normal mt-1">Top 1% class</span>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-between min-h-[90px] hover:border-[#d8d6cf] transition-colors">
              <span className="text-[9px] font-mono text-slate-500 uppercase font-black tracking-wider">Recovery</span>
              <div className="text-lg font-black text-[#0a0a0a] font-mono leading-none mt-1">
                {WEARABLE_LIVE_METRICS.recoveryScore}%
              </div>
              <span className="text-[8.5px] text-[#0a0a0a] font-bold leading-normal mt-1">High readiness</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3.5 font-mono text-[10px]">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-slate-500 font-black uppercase text-[8.5px] tracking-wide">Calories burned</div>
              <div className="mt-1 font-extrabold text-slate-800 text-xs">
                {WEARABLE_LIVE_METRICS.calories.toLocaleString()} kcal
              </div>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-slate-500 font-black uppercase text-[8.5px] tracking-wide">Sleep index</div>
              <div className="mt-1 font-extrabold text-slate-800 text-xs">
                {WEARABLE_LIVE_METRICS.sleepScore} / 100 · {WEARABLE_LIVE_METRICS.sleepHours}h
              </div>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-slate-500 font-black uppercase text-[8.5px] tracking-wide">HRV</div>
              <div className="mt-1 font-extrabold text-slate-800 text-xs">
                {WEARABLE_LIVE_METRICS.hrvMs} ms
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-3">
                  <h4 className="text-xs font-black uppercase text-slate-900 flex items-center gap-1.5 tracking-wide">
                    <Heart size={13} className="text-[#525252] fill-[#0a0a0a] animate-pulse" />
                    <span>Cardio zones</span>
                  </h4>
                  <span className="text-[9px] font-mono font-black text-slate-600 bg-white border border-slate-200 px-1.5 py-0.5 rounded shadow-sm select-none">
                    MHR 205 bpm
                  </span>
                </div>

                <div className="space-y-3.5">
                  {CARDIO_ZONES.map((z, idx) => (
                    <div key={idx} className="space-y-1 text-xs">
                      <div className="flex justify-between items-center text-[10px] sm:text-[10.5px] gap-2">
                        <span className="text-slate-800 font-extrabold truncate">{z.zone}</span>
                        <span className="font-mono text-slate-500 font-bold shrink-0">
                          {z.range} ({z.pct})
                        </span>
                      </div>
                      <div className="w-full bg-slate-200 h-1 rounded-full overflow-hidden">
                        <div className={`h-full ${z.color} rounded-full transition-all duration-500`} style={{ width: z.pct }} />
                      </div>
                      <p className="text-[9px] text-slate-500 font-medium leading-tight">{z.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-indigo-950 p-5 rounded-2xl text-white flex flex-col justify-between border border-slate-800">
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="px-1.5 py-0.5 text-[9px] font-mono font-black text-[#525252] bg-[#0a0a0a]/15 border border-white/20 rounded uppercase tracking-wider">
                      Bio Twin
                    </span>
                    <span className="text-[11px] font-black uppercase tracking-wider text-[#6b6a66]">
                      Clinical insights
                    </span>
                  </div>
                  <span className="text-[9px] font-mono text-[#525252] font-black">STABLE</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-2.5 bg-white/5 border border-white/10 rounded-lg space-y-1">
                    <span className="text-[9px] text-slate-400 font-black uppercase tracking-wider block">
                      SpO2 Sat
                    </span>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-black font-mono text-slate-100">
                        {WEARABLE_LIVE_METRICS.spO2}%
                      </span>
                      <span className="text-[8px] bg-[#0a0a0a]/20 text-[#525252] border border-[#0a0a0a]/30/40 px-1 py-0.5 rounded font-bold uppercase">
                        Normal
                      </span>
                    </div>
                    <div className="h-0.5 bg-white/10 rounded-full overflow-hidden mt-1">
                      <div className="bg-[#0a0a0a] h-full" style={{ width: `${WEARABLE_LIVE_METRICS.spO2}%` }} />
                    </div>
                  </div>
                  <div className="p-2.5 bg-white/5 border border-white/10 rounded-lg space-y-1">
                    <span className="text-[9px] text-slate-400 font-black uppercase tracking-wider block">
                      Training Load
                    </span>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-black font-mono text-slate-100">
                        {WEARABLE_LIVE_METRICS.trainingLoad}/100
                      </span>
                      <span className="text-[8px] bg-[#0a0a0a]/20 text-[#525252] border border-[#0a0a0a]/30/40 px-1 py-0.5 rounded font-bold uppercase">
                        Optimal
                      </span>
                    </div>
                    <div className="h-0.5 bg-white/10 rounded-full overflow-hidden mt-1">
                      <div
                        className="bg-[#525252] h-full"
                        style={{ width: `${WEARABLE_LIVE_METRICS.trainingLoad}%` }}
                      />
                    </div>
                  </div>
                  <div className="p-2.5 bg-white/5 border border-white/10 rounded-lg space-y-1">
                    <span className="text-[9px] text-slate-400 font-black uppercase tracking-wider block">
                      HRV
                    </span>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-black font-mono text-slate-100">
                        {WEARABLE_LIVE_METRICS.hrvMs} ms
                      </span>
                      <span className="text-[8px] bg-[#0a0a0a]/20 text-[#525252] border border-[#0a0a0a]/30/40 px-1 py-0.5 rounded font-bold uppercase">
                        Optimal
                      </span>
                    </div>
                    <div className="h-0.5 bg-white/10 rounded-full overflow-hidden mt-1">
                      <div className="bg-[#0a0a0a] h-full" style={{ width: '85%' }} />
                    </div>
                  </div>
                  <div className="p-2.5 bg-white/5 border border-white/10 rounded-lg space-y-1">
                    <span className="text-[9px] text-slate-400 font-black uppercase tracking-wider block">
                      Body Temp
                    </span>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-black font-mono text-slate-100">
                        {WEARABLE_LIVE_METRICS.bodyTempC}°C
                      </span>
                      <span className="text-[8px] bg-[#0a0a0a]/20 text-[#525252] border border-[#0a0a0a]/30/40 px-1 py-0.5 rounded font-bold uppercase">
                        Normal
                      </span>
                    </div>
                    <div className="h-0.5 bg-white/10 rounded-full overflow-hidden mt-1">
                      <div className="bg-[#525252] h-full" style={{ width: '72%' }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-[#f1efe9] rounded-xl border border-[#e2e0db] flex items-start gap-2.5 text-[10.5px] leading-relaxed text-slate-600 font-semibold">
            <CheckCircle2 size={15} className="text-[#0a0a0a] mt-0.5 shrink-0" />
            <span>
              KhelOS biometric intelligence converts heart rate variability, aerobic sleep hours, and VO2 Max values
              directly into your explainable Khel Score attributes. No manual logging required.
            </span>
          </div>
        </div>

        {!isWatchConnected && (
          <div className="absolute inset-0 bg-white/70 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6 rounded-2xl z-10">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-full shadow-sm animate-bounce">
              <AlertCircle size={28} className="text-slate-600" />
            </div>
            <h4 className="text-sm font-black text-slate-900 uppercase mt-3 tracking-wider">
              Telemetry Interface Standby
            </h4>
            <p className="text-xs text-slate-500 max-w-sm mt-1.5 font-semibold leading-relaxed">
              Connect a Samsung, Apple, Garmin or Fitbit device above to initialize real-time biometric telemetry
              overlays on the KhelOS Sports Twin.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
