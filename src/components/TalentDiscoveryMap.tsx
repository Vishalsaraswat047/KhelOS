import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin } from 'lucide-react';
import { HEATMAP_REGIONS, TRENDING_ATHLETES } from '../data';
import { HeatmapRegion } from '../types';

type DiscoveryTab = 'heatmaps' | 'athletes' | 'academies' | 'competitions';

const TABS: { id: DiscoveryTab; label: string }[] = [
  { id: 'heatmaps', label: 'Geographical State Heatmaps' },
  { id: 'athletes', label: 'Top Emerging Athletes' },
  { id: 'academies', label: 'Registered Coach Academy Density' },
  { id: 'competitions', label: 'Championship Cluster Density' }
];

export default function TalentDiscoveryMap() {
  const [activeFilter, setActiveFilter] = useState<DiscoveryTab>('heatmaps');
  const [selectedRegion, setSelectedRegion] = useState<HeatmapRegion | null>(HEATMAP_REGIONS[0]);
  const [stateQuery, setStateQuery] = useState('');
  const [sportFilter, setSportFilter] = useState('All');

  const filteredRegions = useMemo(
    () =>
      HEATMAP_REGIONS.filter((region) => {
        const matchesSearch = region.stateName.toLowerCase().includes(stateQuery.toLowerCase());
        const matchesSport = sportFilter === 'All' || region.topSport.toLowerCase().includes(sportFilter.toLowerCase());
        return matchesSearch && matchesSport;
      }),
    [stateQuery, sportFilter]
  );

  const handleHotspotClick = (region: HeatmapRegion) => {
    setSelectedRegion(region);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-6">

      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-1 bg-[#f1efe9] text-[#0a0a0a] rounded-full text-[10px] font-black uppercase font-mono border border-[#e2e0db]">
              National Discovery Guild
            </span>
            <span className="text-[10px] font-mono text-slate-500 font-semibold uppercase">
              GRID INDEX: ACTIVE
            </span>
          </div>
          <h2 className="text-lg font-black text-slate-800 tracking-tight flex items-center gap-2">
            <MapPin className="h-5 w-5 text-[#0a0a0a]" />
            <span>Athletics Geographical Talent Discovery Grid</span>
          </h2>
          <p className="text-xs text-slate-500 max-w-xl font-medium">
            A real geographic heatmap mapping Indian sports capabilities. Track regional athletic densities, academy installations, and emerging medal contenders.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-slate-100 pb-3 justify-between items-center text-xs">
        <div className="flex flex-wrap gap-2">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeFilter === tab.id ? 'bg-slate-900 text-white shadow-sm' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-6">

        <div className="bg-[#0a0a0a] border border-[#0a0a0a] rounded-3xl p-5 relative overflow-hidden select-none aspect-square shadow-md flex flex-col justify-between min-h-[400px]">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:24px_24px]" />

          <div className="absolute top-4 left-4 z-10 text-[9px] text-[#6b6a66] font-mono tracking-widest font-bold uppercase">
            Interactive India Hotspot Blueprint
          </div>

          <div className="relative flex-grow flex items-center justify-center">
            <div className="w-64 h-80 relative">

              <div className="absolute inset-0 border border-white/[0.04] rounded-full scale-110 pointer-events-none" />
              <div className="absolute inset-x-20 inset-y-10 border border-white/[0.03] rounded-full pointer-events-none" />

              {filteredRegions.length === 0 && (
                <div className="absolute inset-0 flex items-center justify-center text-slate-400 text-xs font-mono font-bold">
                  No state matches current filter
                </div>
              )}

              {filteredRegions.map((region) => {
                const isSelected = selectedRegion?.id === region.id;
                return (
                  <button
                    key={region.id}
                    type="button"
                    onClick={() => handleHotspotClick(region)}
                    className="absolute group/node transition duration-150 border-none bg-transparent p-0 cursor-pointer"
                    style={{ left: `${region.coords.x}%`, top: `${region.coords.y}%` }}
                    aria-label={`Toggle ${region.stateName}`}
                  >
                    <span className="relative flex h-3.5 w-3.5">
                      <span
                        className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                          isSelected ? 'bg-[#0a0a0a]' : 'bg-[#525252]'
                        }`}
                      />
                      <span
                        className={`relative inline-flex rounded-full h-3.5 w-3.5 ${
                          isSelected ? 'bg-[#0a0a0a]' : 'bg-[#0a0a0a]'
                        }`}
                      />
                    </span>

                    <span className="absolute left-1/2 -translate-x-1/2 -top-8 px-2 py-0.5 bg-slate-900 border border-slate-700 text-white rounded text-[8.5px] font-sans font-bold opacity-0 group-hover/node:opacity-100 transition whitespace-nowrap z-30 shadow-lg leading-none pointer-events-none">
                      {region.stateName} ({region.athletesCount} cataloged)
                    </span>
                  </button>
                );
              })}

            </div>
          </div>

          <div className="text-[9px] text-slate-400 font-mono uppercase tracking-wider text-right relative z-10 font-bold">
            Select pulsed node to load state portfolio rosters
          </div>
        </div>

        <div className="space-y-5">

          <div className="space-y-3 p-4 bg-slate-50 border border-slate-200 rounded-2xl">
            <h4 className="text-[10px] font-black uppercase text-slate-500 tracking-wider">Quick State Roster Filter</h4>

            <div className="grid grid-cols-2 gap-3 text-xs leading-none">
              <input
                type="text"
                placeholder="Search state..."
                className="w-full px-3 py-1.5 bg-white border border-slate-200 focus:outline-none focus:border-[#0a0a0a]/30 rounded-xl"
                value={stateQuery}
                onChange={(e) => setStateQuery(e.target.value)}
              />
              <select
                className="px-3.5 py-1.5 bg-white border border-slate-200 focus:outline-none focus:border-[#0a0a0a]/30 rounded-xl"
                value={sportFilter}
                onChange={(e) => setSportFilter(e.target.value)}
              >
                <option value="All">All Sports</option>
                <option value="Sprint">Sprints</option>
                <option value="Wrestling">Wrestling</option>
                <option value="Kabaddi">Kabaddi</option>
              </select>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {selectedRegion ? (
              <motion.div
                key={selectedRegion.id}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="bg-slate-50 border border-slate-200 rounded-3xl p-5 space-y-4"
              >
                <div className="border-b border-slate-200 pb-3">
                  <span className="text-[9px] bg-[#f1efe9] border border-[#e2e0db] text-[#0a0a0a] font-bold px-2 py-0.5 rounded font-mono uppercase">
                    Detailed Hotspot Insights
                  </span>
                  <h3 className="text-base font-black text-slate-800 tracking-tight mt-1.5">{selectedRegion.stateName}</h3>
                </div>

                <div className="grid grid-cols-2 gap-3.5 text-xs font-semibold leading-relaxed">
                  <div>
                    <span className="block text-[10px] text-slate-500 uppercase">Top Talent Class</span>
                    <span className="text-slate-700 font-bold">{selectedRegion.topSport}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-500 uppercase">Cataloged Athletes</span>
                    <span className="text-slate-700 font-bold">{selectedRegion.athletesCount} Verified</span>
                  </div>
                </div>

                <div className="pt-2">
                  <h4 className="text-[10px] font-black uppercase text-slate-500 tracking-wider">Top Performing Roster</h4>

                  <div className="space-y-2 mt-2">
                    {TRENDING_ATHLETES.slice(0, 5).map((ath) => (
                      <div
                        key={ath.rank}
                        className="bg-white p-2.5 rounded-xl border border-slate-200 flex items-center justify-between text-xs"
                      >
                        <div className="flex gap-2 items-center min-w-0">
                          <span className="w-5 h-5 rounded-full bg-[#f1efe9] text-[#0a0a0a] font-mono font-bold flex items-center justify-center text-[10px] shrink-0">
                            {ath.rank}
                          </span>
                          <div className="min-w-0">
                            <h5 className="font-extrabold text-slate-800 leading-none truncate">{ath.name}</h5>
                            <p className="text-[10px] text-slate-500 font-semibold mt-1 truncate">{ath.sport}</p>
                          </div>
                        </div>
                        <span className="font-mono text-[#0a0a0a] font-black shrink-0">{ath.score}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </motion.div>
            ) : (
              <div className="h-40 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-center p-4 bg-slate-50">
                <MapPin className="text-slate-300 h-8 w-8" />
                <p className="text-xs text-slate-500 font-bold mt-1.5 uppercase">Select hotspots on the left</p>
              </div>
            )}
          </AnimatePresence>

        </div>

      </div>

    </div>
  );
}
