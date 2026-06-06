import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Users,
  Award,
  MapPin,
  Star,
  Calendar,
  CheckCircle2,
  X,
  GraduationCap,
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { COACH_NETWORK } from '../data';
import { CoachProfile } from '../types';

interface CoachesNetworkProps {
  onAddLog: (logText: string) => void;
}

export default function CoachesNetwork({ onAddLog }: CoachesNetworkProps) {
  const [selectedCoach, setSelectedCoach] = useState<CoachProfile | null>(null);
  const [filter, setFilter] = useState<'all' | 'available'>('all');
  const [bookedSlot, setBookedSlot] = useState<string | null>(null);

  const filtered = filter === 'available'
    ? COACH_NETWORK.filter((c) => c.availability.length > 0)
    : COACH_NETWORK;

  const handleBook = (coach: CoachProfile, slot: string) => {
    setBookedSlot(`${coach.id}::${slot}`);
    onAddLog(`Booked coaching session with ${coach.name} on ${slot}`);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-5">
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-1 bg-[#f1efe9] text-[#0a0a0a] rounded-full text-[10px] font-black uppercase font-mono border border-[#e2e0db]">
              Verified Network
            </span>
            <span className="text-[10px] font-mono text-slate-500 font-bold">
              {COACH_NETWORK.length} Coaches · 4 Sport Disciplines
            </span>
          </div>
          <h2 className="text-lg font-black text-slate-800 tracking-tight flex items-center gap-2">
            <Users className="h-5 w-5 text-[#0a0a0a]" />
            <span>Coach Network</span>
          </h2>
          <p className="text-xs text-slate-500 max-w-xl font-semibold">
            Verified AFI / NIS-certified coaches with public experience, athlete rosters, certifications, and live
            booking slots. No fake profile cards.
          </p>
        </div>
        <div className="flex items-center gap-1 bg-slate-50 p-1 rounded-xl self-start border border-slate-200">
          {(['all', 'available'] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition ${
                filter === f ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-100'
              }`}
            >
              {f === 'all' ? 'All Coaches' : 'Available Now'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {filtered.map((coach) => (
          <motion.button
            type="button"
            key={coach.id}
            whileHover={{ y: -2 }}
            onClick={() => {
              setSelectedCoach(coach);
              setBookedSlot(null);
            }}
            className="text-left p-4 bg-slate-50 hover:bg-[#f1efe9] border border-slate-200 hover:border-[#d8d6cf] rounded-2xl transition flex flex-col gap-3 cursor-pointer"
          >
            <div className="flex items-start gap-3 min-w-0">
              <div className="w-12 h-12 shrink-0 rounded-full bg-[#0a0a0a] flex items-center justify-center text-white font-black text-base shadow-sm">
                {coach.initials}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-black text-slate-800 leading-tight truncate">{coach.name}</h3>
                  <span className="flex items-center gap-0.5 text-[10px] text-[#525252] font-black shrink-0">
                    <Star size={11} className="fill-amber-500" />
                    {coach.rating}
                  </span>
                </div>
                <p className="text-[10px] text-[#0a0a0a] font-bold mt-0.5 uppercase tracking-wider">
                  {coach.sport}
                </p>
                <p className="text-[10px] text-slate-500 mt-1 font-semibold truncate flex items-center gap-1">
                  <MapPin size={9} className="shrink-0" />
                  {coach.city}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center border-t border-slate-200 pt-3">
              <div>
                <div className="text-base font-black text-slate-800 leading-none">
                  {coach.experienceYears}
                </div>
                <div className="text-[8.5px] text-slate-500 uppercase font-mono mt-1 tracking-wider">Years</div>
              </div>
              <div>
                <div className="text-base font-black text-slate-800 leading-none">
                  {coach.athletesTrained}+
                </div>
                <div className="text-[8.5px] text-slate-500 uppercase font-mono mt-1 tracking-wider">
                  Athletes
                </div>
              </div>
              <div>
                <div className="text-base font-black text-slate-800 leading-none">{coach.reviews}</div>
                <div className="text-[8.5px] text-slate-500 uppercase font-mono mt-1 tracking-wider">
                  Reviews
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-1">
              {coach.badges.slice(0, 2).map((b) => (
                <span
                  key={b}
                  className="text-[8.5px] bg-white border border-slate-200 text-slate-700 font-bold uppercase tracking-wider px-1.5 py-0.5 rounded font-mono"
                >
                  {b}
                </span>
              ))}
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selectedCoach && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto"
            onClick={() => setSelectedCoach(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200 max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6 bg-[#0a0a0a] text-white relative overflow-hidden">
                <div className="absolute right-0 top-0 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
                <div className="relative flex items-start justify-between gap-3">
                  <div className="flex gap-3 min-w-0">
                    <div className="w-16 h-16 shrink-0 rounded-2xl bg-[#0a0a0a] flex items-center justify-center text-white font-black text-2xl shadow-lg">
                      {selectedCoach.initials}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <h3 className="text-lg font-black tracking-tight">{selectedCoach.name}</h3>
                        <ShieldCheck size={16} className="text-[#525252]" />
                      </div>
                      <p className="text-[11px] text-white/65 font-bold uppercase tracking-wider mt-1">
                        {selectedCoach.sport} · {selectedCoach.experienceYears} Years
                      </p>
                      <p className="text-[10px] text-slate-300 mt-1 flex items-center gap-1">
                        <MapPin size={10} /> {selectedCoach.institution} · {selectedCoach.city}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedCoach(null)}
                    className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition border-none shrink-0"
                    aria-label="Close"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-5">
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-[#f1efe9] border border-[#e2e0db] p-3 rounded-xl text-center">
                    <Star size={14} className="text-[#525252] fill-amber-500 mx-auto" />
                    <div className="text-base font-black text-slate-800 mt-1">{selectedCoach.rating}/5</div>
                    <div className="text-[9px] text-slate-500 font-mono mt-0.5 uppercase">Rating</div>
                  </div>
                  <div className="bg-[#f1efe9] border border-[#e2e0db] p-3 rounded-xl text-center">
                    <Users size={14} className="text-[#525252] mx-auto" />
                    <div className="text-base font-black text-slate-800 mt-1">
                      {selectedCoach.athletesTrained}+
                    </div>
                    <div className="text-[9px] text-slate-500 font-mono mt-0.5 uppercase">Athletes</div>
                  </div>
                  <div className="bg-[#f1efe9] border border-[#e2e0db] p-3 rounded-xl text-center">
                    <Award size={14} className="text-[#525252] mx-auto" />
                    <div className="text-base font-black text-slate-800 mt-1">
                      {selectedCoach.reviews}
                    </div>
                    <div className="text-[9px] text-slate-500 font-mono mt-0.5 uppercase">Reviews</div>
                  </div>
                </div>

                <div>
                  <h4 className="text-[10px] font-black uppercase text-slate-500 tracking-wider mb-1.5 flex items-center gap-1">
                    <Sparkles size={11} className="text-[#0a0a0a]" /> About
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed font-medium">{selectedCoach.bio}</p>
                </div>

                <div>
                  <h4 className="text-[10px] font-black uppercase text-slate-500 tracking-wider mb-1.5 flex items-center gap-1">
                    <GraduationCap size={11} className="text-[#0a0a0a]" /> Certifications
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCoach.certifications.map((cert) => (
                      <span
                        key={cert}
                        className="text-[10px] bg-slate-50 border border-slate-200 text-slate-700 font-bold px-2 py-1 rounded-lg"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-[10px] font-black uppercase text-slate-500 tracking-wider mb-2 flex items-center gap-1">
                    <Calendar size={11} className="text-[#0a0a0a]" /> Available Booking Slots
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {selectedCoach.availability.map((slot) => {
                      const isBooked = bookedSlot === `${selectedCoach.id}::${slot}`;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => !isBooked && handleBook(selectedCoach, slot)}
                          disabled={isBooked}
                          className={`px-2.5 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider border transition ${
                            isBooked
                              ? 'bg-[#f1efe9] text-[#0a0a0a] border-[#d8d6cf]'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-[#0a0a0a] hover:bg-[#f1efe9]'
                          }`}
                        >
                          {isBooked ? (
                            <span className="flex items-center gap-1 justify-center">
                              <CheckCircle2 size={10} /> Booked
                            </span>
                          ) : (
                            slot
                          )}
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-[10px] text-slate-500 mt-2 font-semibold">
                    Session fee:{' '}
                    <span className="text-slate-800 font-black">{selectedCoach.feePerSession}</span>
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
                  {selectedCoach.badges.map((b) => (
                    <span
                      key={b}
                      className="text-[9px] bg-[#f1efe9] border border-[#e2e0db] text-[#0a0a0a] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md font-mono"
                    >
                      {b}
                    </span>
                  ))}
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedCoach(null)}
                    className="px-4 py-2 text-xs font-bold text-slate-500 hover:bg-slate-100 rounded-xl border-none"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onAddLog(`Initiated chat handshake with ${selectedCoach.name}`)
                    }
                    className="px-5 py-2 text-xs font-bold bg-[#0a0a0a] hover:bg-[#2a2a2a] text-white rounded-xl transition border-none flex items-center gap-1.5"
                  >
                    <Users size={12} /> Connect Now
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
