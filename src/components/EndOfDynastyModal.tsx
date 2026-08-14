import React from 'react';
import { DynastyState } from '../types';
import { Trophy, Shield, Award, RotateCcw, Share2, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';

interface EndOfDynastyModalProps {
  state: DynastyState;
  onRestartDynasty: () => void;
}

export const EndOfDynastyModal: React.FC<EndOfDynastyModalProps> = ({ state, onRestartDynasty }) => {
  const isCompleted = state.isCompleted;

  React.useEffect(() => {
    if (isCompleted) {
      confetti({ particleCount: 150, spread: 100, origin: { y: 0.4 } });
    }
  }, [isCompleted]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 flex flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-3xl w-full bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6 text-center"
      >
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold uppercase tracking-wider border border-emerald-500/20">
            <Trophy className="w-3.5 h-3.5" /> Dynasty Summary Card
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white">
            {isCompleted ? 'Dynasty Completed: Hall of Fame' : 'Dynasty Terminated'}
          </h1>
          <p className="text-slate-400 text-sm max-w-lg mx-auto">
            {isCompleted 
              ? `Congratulations, Manager ${state.managerName}! You successfully completed all 10 seasons at ${state.club.name} and cemented your legacy.`
              : `Your journey as manager of ${state.club.name} has come to an end after ${state.currentSeason} seasons following board dismissal.`}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
            <div className="text-xs text-slate-400">Seasons Managed</div>
            <div className="text-2xl font-black text-white mt-1">{state.currentSeason}</div>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
            <div className="text-xs text-slate-400">Trophies Won</div>
            <div className="text-2xl font-black text-emerald-400 mt-1">{state.trophyCabinet.length}</div>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
            <div className="text-xs text-slate-400">Club Reputation</div>
            <div className="text-2xl font-black text-white mt-1">{state.club.reputation}</div>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
            <div className="text-xs text-slate-400">Final Status</div>
            <div className={`text-sm font-extrabold mt-2 ${isCompleted ? 'text-emerald-400' : 'text-red-400'}`}>
              {isCompleted ? 'Legendary' : 'Sacked'}
            </div>
          </div>
        </div>

        {/* Season History Recap */}
        <div className="space-y-3 text-left">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Season History Recap</h4>
          <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 max-h-[200px] overflow-y-auto space-y-2 text-xs">
            {state.seasonHistory.map((res) => (
              <div key={res.seasonNumber} className="flex items-center justify-between border-b border-slate-900 pb-2">
                <span className="font-bold text-white">Season {res.seasonNumber} ({res.seasonYear})</span>
                <span className="text-slate-300">Finished #{res.leaguePosition} ({res.points} pts)</span>
                <span className={`font-semibold capitalize ${res.boardVerdict === 'retained' ? 'text-emerald-400' : 'text-red-400'}`}>
                  {res.boardVerdict}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 flex justify-center gap-4">
          <button
            onClick={onRestartDynasty}
            className="px-8 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm rounded-xl shadow-xl transition-all inline-flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" /> Start New Dynasty
          </button>
        </div>
      </motion.div>
    </div>
  );
};
