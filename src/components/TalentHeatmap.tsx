import { useState, useMemo } from 'react';
import { HEATMAP_REGIONS } from '../data';
import { HeatmapRegion } from '../types';
import { Map, MapPin, Sparkles, Filter, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SPORT_FILTERS = [
  { value: 'all', label: 'All Sports' },
  { value: 'athletics', label: 'Athletics' },
  { value: 'wrestling', label: 'Wrestling' },
  { value: 'boxing', label: 'Boxing' }
];

interface TalentHeatmapProps {
  highlightState?: string;
}

export default function TalentHeatmap({ highlightState }: TalentHeatmapProps = {}) {
  const initialRegion = useMemo(() => {
    if (highlightState) {
      const match = HEATMAP_REGIONS.find(
        (r) => r.stateName.toLowerCase() === highlightState.toLowerCase()
      );
      if (match) return match;
    }
    return HEATMAP_REGIONS[0];
  }, [highlightState]);

  const [selectedRegion, setSelectedRegion] = useState<HeatmapRegion | null>(initialRegion);
  const [hoveredRegion, setHoveredRegion] = useState<HeatmapRegion | null>(null);
  const [sportFilter, setSportFilter] = useState('all');

  const filteredRegions =
    sportFilter === 'all'
      ? HEATMAP_REGIONS
      : HEATMAP_REGIONS.filter((r) => r.topSport.toLowerCase().includes(sportFilter));

  const isHomeRegion = (regionId: string) => {
    if (!highlightState) return false;
    const r = HEATMAP_REGIONS.find((x) => x.id === regionId);
    return r ? r.stateName.toLowerCase() === highlightState.toLowerCase() : false;
  };

  return (
    <div id="talent-heatmap-card" className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-base font-bold text-slate-800 tracking-tight flex items-center gap-2">
            <Map className="h-5 w-5 text-[#0a0a0a]" />
            <span>National Talent Discovery Grid</span>
          </h3>
          <p className="text-[10px] text-slate-500 mt-0.5">
            Grassroots athletes density mapping in India by state &amp; sport
          </p>
        </div>

        <div className="flex items-center gap-1 bg-slate-50 p-1 rounded-xl self-start border border-slate-200">
          <Filter className="h-3.5 w-3.5 text-slate-500 ml-1.5" />
          <select
            value={sportFilter}
            onChange={(e) => setSportFilter(e.target.value)}
            className="bg-transparent text-[10px] font-bold text-slate-600 focus:outline-none pr-1 cursor-pointer"
          >
            {SPORT_FILTERS.map((f) => (
              <option key={f.value} value={f.value}>
                {f.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 relative h-72 sm:h-80 rounded-2xl bg-[#f1efe9]/40 border border-[#e2e0db] overflow-hidden flex items-center justify-center p-2">
          <div className="absolute inset-0 bg-[radial-gradient(#E2E8F0_1px,transparent_1px)] [background-size:16px_16px] opacity-70" />

          <svg
            viewBox="0 0 100 100"
            className="w-full h-full max-h-72 text-slate-200"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              d="M41 12 L45 8 L48 10 L51 16 L53 20 L58 22 L62 25 L65 30 L64 35 L68 38 L72 37 L78 35 L84 39 L92 40 L90 42 L80 44 L78 48 L73 50 L71 55 L74 62 L78 65 L76 70 L72 73 L68 70 L65 74 L61 80 L54 85 L48 89 L45 92 L40 85 L39 78 L37 72 L36 65 L32 58 L30 52 L31 46 L27 42 L25 35 L28 32 L35 25 L38 20 Z"
              className="text-[#a3a19c]"
            />
            <line x1="41" y1="12" x2="45" y2="92" stroke="#EEF2F6" strokeWidth="0.2" />
            <line x1="32" y1="58" x2="88" y2="41" stroke="#EEF2F6" strokeWidth="0.2" />
          </svg>

          {filteredRegions.map((region) => {
            const isSelected = selectedRegion?.id === region.id;
            const isHome = isHomeRegion(region.id);
            return (
              <button
                key={region.id}
                id={`heatmap-pin-${region.id}`}
                onClick={() => setSelectedRegion(region)}
                onMouseEnter={() => setHoveredRegion(region)}
                onMouseLeave={() => setHoveredRegion(null)}
                onFocus={() => setHoveredRegion(region)}
                onBlur={() => setHoveredRegion(null)}
                style={{ left: `${region.coords.x}%`, top: `${region.coords.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0a0a0a] rounded-full"
                aria-label={`View ${region.stateName} details`}
              >
                <span
                  className={`absolute inline-flex rounded-full opacity-75 animate-ping ${
                    isSelected
                      ? 'h-5 w-5 -left-1.5 -top-1.5 bg-[#0a0a0a]'
                      : isHome
                        ? 'h-4 w-4 -left-1 -top-1 bg-[#0a0a0a]'
                        : 'h-3.5 w-3.5 -left-0.5 -top-0.5 bg-[#0a0a0a]'
                  }`}
                />
                <div
                  className={`rounded-full shadow-md transition-all duration-150 ${
                    isSelected
                      ? 'w-4 h-4 bg-[#0a0a0a] ring-4 ring-white border border-[#d8d6cf]'
                      : isHome
                        ? 'w-3.5 h-3.5 bg-[#0a0a0a] ring-2 ring-[#d8d6cf] border border-[#e2e0db]'
                        : 'w-3 h-3 bg-[#0a0a0a] hover:scale-125'
                  }`}
                />

                <AnimatePresence>
                  {hoveredRegion?.id === region.id && !isSelected && (
                    <motion.div
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: -10 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[9px] font-bold py-1 px-2.5 rounded-lg whitespace-nowrap z-30 shadow-md font-mono pointer-events-none"
                    >
                      {region.stateName} ({region.athletesCount})
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-5 h-full flex flex-col justify-between space-y-4 min-w-0">
          <AnimatePresence mode="wait">
            {selectedRegion ? (
              <motion.div
                key={selectedRegion.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex-1 flex flex-col justify-between min-w-0"
              >
                <div>
                  <div className="flex items-center gap-1.5 text-[#0a0a0a] flex-wrap min-w-0">
                    <MapPin className="h-4 w-4 shrink-0" />
                    <span className="text-xs font-extrabold font-mono tracking-tight truncate">
                      {selectedRegion.stateName.toUpperCase()}
                    </span>
                  </div>

                  <div className="mt-3.5 space-y-2">
                    <div className="min-w-0">
                      <span className="text-[10px] text-slate-500 block font-medium">Scouted athletes pool</span>
                      <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                        <Users className="h-4 w-4 text-slate-500 shrink-0" />
                        <span className="text-xs sm:text-sm font-black text-slate-800 break-words">
                          {selectedRegion.athletesCount} verified competitors
                        </span>
                      </div>
                    </div>

                    <div className="min-w-0">
                      <span className="text-[10px] text-slate-500 block font-medium">Dominant athletics disciplines</span>
                      <span className="inline-block text-[11px] font-bold text-slate-700 bg-white px-2.5 py-1 rounded-lg border border-slate-200 mt-1 max-w-full truncate">
                        {selectedRegion.topSport}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3.5 border-t border-slate-200 flex items-center gap-2 min-w-0">
                  <div className="p-1 px-1.5 bg-[#ecebe7] rounded-md shrink-0">
                    <Sparkles className="h-3.5 w-3.5 text-[#0a0a0a]" />
                  </div>
                  <p className="text-[9px] text-slate-500 leading-snug break-words">
                    AI Talent Intelligence indices assess this state region as a{' '}
                    <strong>High-Potential {selectedRegion.topSport.split(' ')[0]} Hub</strong> for selection trials.
                  </p>
                </div>
              </motion.div>
            ) : (
              <div className="bg-slate-50 p-5 rounded-2xl text-center border border-slate-200 flex-1 flex flex-col justify-center">
                <p className="text-xs text-slate-500">Select states on the grid to query provincial athletic cohorts.</p>
              </div>
            )}
          </AnimatePresence>

          <p className="text-[9px] text-slate-500 leading-normal">
            National map represents integrated academy feeds from Uttar Pradesh, Haryana, Manipur, Punjab, Kerala, and
            Bangalore centers.
          </p>
        </div>
      </div>
    </div>
  );
}
