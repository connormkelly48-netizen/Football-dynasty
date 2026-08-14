import React, { useState } from 'react';
import { Club, Player, Position, BoardObjective } from '../types';
import { generatePlayerPool } from '../data/clubsData';
import { calculateSquadRating } from '../utils/gameEngine';
import { Shield, Users, Award, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface SquadDraftProps {
  club: Club;
  initialObjectives: BoardObjective[];
  onFinishDraft: (completedClub: Club, objectives: BoardObjective[]) => void;
}

const DRAFT_SLOTS: { title: string; position: Position; count: number }[] = [
  { title: 'Goalkeeper (GK)', position: 'GK', count: 2 },
  { title: 'Center Backs (CB)', position: 'CB', count: 4 },
  { title: 'Left Back (LB)', position: 'LB', count: 2 },
  { title: 'Right Back (RB)', position: 'RB', count: 2 },
  { title: 'Central / Def Midfielders (CM/CDM)', position: 'CM', count: 4 },
  { title: 'Attacking Midfielders (CAM)', position: 'CAM', count: 2 },
  { title: 'Wingers (LW/RW)', position: 'LW', count: 2 },
  { title: 'Strikers (ST)', position: 'ST', count: 3 }
];

export const SquadDraft: React.FC<SquadDraftProps> = ({ club, initialObjectives, onFinishDraft }) => {
  const [pool] = useState<Player[]>(() => generatePlayerPool(club.reputationTier));
  const [draftedSquad, setDraftedSquad] = useState<Player[]>([]);
  const [currentSlotIndex, setCurrentSlotIndex] = useState(0);
  const [pickedCountInSlot, setPickedCountInSlot] = useState(0);

  const currentSlot = DRAFT_SLOTS[currentSlotIndex];

  // Get available candidates for current slot position
  const getCandidates = (): Player[] => {
    const draftedIds = new Set(draftedSquad.map(p => p.id));
    const matching = pool.filter(p => {
      if (draftedIds.has(p.id)) return false;
      if (currentSlot.position === 'CM') return p.position === 'CM' || p.position === 'CDM';
      if (currentSlot.position === 'LW') return p.position === 'LW' || p.position === 'RW';
      return p.position === currentSlot.position;
    });

    if (matching.length >= 3) {
      // Shuffle and pick 3
      return [...matching].sort(() => 0.5 - Math.random()).slice(0, 3);
    }
    // Fallback if pool runs low
    return pool.filter(p => !draftedIds.has(p.id)).slice(0, 3);
  };

  const [candidates, setCandidates] = useState<Player[]>(() => getCandidates());

  const handlePickPlayer = (player: Player) => {
    const updatedSquad = [...draftedSquad, player];
    setDraftedSquad(updatedSquad);

    const nextPickedCount = pickedCountInSlot + 1;
    if (nextPickedCount >= currentSlot.count) {
      // Move to next slot
      if (currentSlotIndex + 1 < DRAFT_SLOTS.length) {
        setCurrentSlotIndex(currentSlotIndex + 1);
        setPickedCountInSlot(0);
        // Reset candidates for next slot after state update
        setTimeout(() => {
          const draftedIds = new Set(updatedSquad.map(p => p.id));
          const nextSlot = DRAFT_SLOTS[currentSlotIndex + 1];
          const matching = pool.filter(p => {
            if (draftedIds.has(p.id)) return false;
            if (nextSlot.position === 'CM') return p.position === 'CM' || p.position === 'CDM';
            if (nextSlot.position === 'LW') return p.position === 'LW' || p.position === 'RW';
            return p.position === nextSlot.position;
          });
          setCandidates(matching.length >= 3 ? [...matching].sort(() => 0.5 - Math.random()).slice(0, 3) : pool.filter(p => !draftedIds.has(p.id)).slice(0, 3));
        }, 50);
      } else {
        // Draft completed!
        const finalClub: Club = {
          ...club,
          squad: updatedSquad
        };
        onFinishDraft(finalClub, initialObjectives);
      }
    } else {
      setPickedCountInSlot(nextPickedCount);
      // Refresh candidates for same slot
      const draftedIds = new Set(updatedSquad.map(p => p.id));
      const matching = pool.filter(p => {
        if (draftedIds.has(p.id)) return false;
        if (currentSlot.position === 'CM') return p.position === 'CM' || p.position === 'CDM';
        if (currentSlot.position === 'LW') return p.position === 'LW' || p.position === 'RW';
        return p.position === currentSlot.position;
      });
      setCandidates(matching.length >= 3 ? [...matching].sort(() => 0.5 - Math.random()).slice(0, 3) : pool.filter(p => !draftedIds.has(p.id)).slice(0, 3));
    }
  };

  const squadOvr = calculateSquadRating(draftedSquad);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 flex flex-col items-center justify-center">
      <div className="max-w-4xl w-full mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div>
            <div className="text-xs text-emerald-400 font-bold uppercase tracking-wider mb-1">Squad Initial Draft</div>
            <h1 className="text-2xl font-extrabold text-white">{club.name} <span className="text-slate-400 font-normal">({club.era})</span></h1>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <div className="text-xs text-slate-400">Squad Rating</div>
              <div className="text-2xl font-bold text-emerald-400">{squadOvr} OVR</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-400">Drafted</div>
              <div className="text-xl font-bold text-white">{draftedSquad.length} / 19</div>
            </div>
          </div>
        </div>

        {/* Current Slot Info */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <h2 className="text-lg font-bold text-white">Select: {currentSlot.title}</h2>
              <p className="text-xs text-slate-400">Pick {pickedCountInSlot + 1} of {currentSlot.count} for this position group</p>
            </div>
            <div className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              Step {currentSlotIndex + 1} of {DRAFT_SLOTS.length}
            </div>
          </div>

          {/* 3 Candidate Choices */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {candidates.map((player) => (
              <motion.div
                key={player.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handlePickPlayer(player)}
                className="bg-slate-950/80 border border-slate-800 hover:border-emerald-500/60 rounded-xl p-5 cursor-pointer transition-all flex flex-col justify-between group shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 text-xs font-bold">
                      {player.position}
                    </span>
                    <span className="text-2xl font-black text-white group-hover:text-emerald-400 transition-colors">
                      {player.overall} <span className="text-xs text-slate-500 font-normal">OVR</span>
                    </span>
                  </div>
                  <h3 className="font-bold text-white text-lg mb-1">{player.name}</h3>
                  <div className="text-xs text-slate-400 space-y-1">
                    <div>Age: <strong className="text-slate-200">{player.age}</strong> | Potential: <strong className="text-emerald-400">{player.potential}</strong></div>
                    <div>Wage: <strong className="text-slate-200">£{player.wage}k/w</strong></div>
                  </div>
                </div>
                <button className="mt-5 w-full py-2 bg-slate-800 group-hover:bg-emerald-600 text-slate-200 group-hover:text-white rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1">
                  Draft Player <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Drafted Roster Preview */}
        {draftedSquad.length > 0 && (
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Drafted Players So Far</h4>
            <div className="flex flex-wrap gap-2">
              {draftedSquad.map((p) => (
                <div key={p.id} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300">
                  <span className="text-emerald-400 font-bold">{p.position}</span>
                  <span>{p.name}</span>
                  <span className="text-white font-semibold">({p.overall})</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
