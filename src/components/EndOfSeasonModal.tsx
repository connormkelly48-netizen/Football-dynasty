import React from 'react';
import { DynastyState, SeasonResult } from '../types';
import { Trophy, Shield, ArrowRight, Award, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';

interface EndOfSeasonModalProps {
  state: DynastyState;
  seasonResult: SeasonResult;
  progressedSummary: string[];
  retiredPlayers: string[];
  onProceedNextSeason: () => void;
}

export const EndOfSeasonModal: React.FC<EndOfSeasonModalProps> = ({
  state,
  seasonResult,
  progressedSummary,
  retiredPlayers,
  onProceedNextSeason
}) => {
  React.useEffect(() => {
    if (seasonResult.boardVerdict === 'retained') {
      confetti({ particleCount: 100, spread: 80, origin: { y: 0.5 } });
    }
  }, [seasonResult]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 flex flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-3xl w-full bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6"
      >
        <div className="text-center space-y-2 border-b border-slate-800 pb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold uppercase tracking-wider border border-emerald-500/20">
            <Trophy className="w-3.5 h-3.5" /> Season {seasonResult.seasonNumber} Complete
          </div>
          <h1 className="text-3xl font-extrabold text-white">End of Season Review</h1>
          <p className="text-slate-400 text-sm">
            {seasonResult.clubName} finished <strong className="text-white">#{seasonResult.leaguePosition}</strong> in the league with {seasonResult.points} points.
          </p>
        </div>

        {/* Board Verdict & Confidence */}
        <div className={`p-5 rounded-xl border ${
          seasonResult.boardVerdict === 'sacked'
            ? 'bg-red-950/30 border-red-500/40 text-red-200'
            : seasonResult.boardVerdict === 'warned'
            ? 'bg-amber-950/30 border-amber-500/40 text-amber-200'
            : 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
        }`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Board Verdict</span>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-slate-900">
              Confidence: {seasonResult.boardConfidence}/100
            </span>
          </div>
          <h3 className="text-xl font-extrabold capitalize">
            {seasonResult.boardVerdict === 'sacked' ? 'You have been sacked by the board!' : seasonResult.boardVerdict === 'warned' ? 'Board Issues Final Warning' : 'Board Retains Manager with Confidence'}
          </h3>
        </div>

        {/* Objectives Review */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Board Objectives Evaluation</h4>
          {seasonResult.objectivesMet.map((obj) => (
            <div key={obj.id} className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 flex items-center justify-between text-sm">
              <span className="text-slate-200">{obj.description}</span>
              <span className={`px-2.5 py-1 rounded text-xs font-bold ${
                obj.met ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
              }`}>
                {obj.met ? 'Objective Met' : 'Objective Missed'}
              </span>
            </div>
          ))}
        </div>

        {/* Squad Progression & Retirements */}
        {(progressedSummary.length > 0 || retiredPlayers.length > 0) && (
          <div className="space-y-3 border-t border-slate-800 pt-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Squad Development & Retirements</h4>
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 max-h-[160px] overflow-y-auto space-y-2 text-xs text-slate-300">
              {retiredPlayers.map((rep, idx) => (
                <div key={idx} className="text-red-400 font-semibold">• {rep}</div>
              ))}
              {progressedSummary.map((sum, idx) => (
                <div key={idx}>• {sum}</div>
              ))}
            </div>
          </div>
        )}

        <div className="pt-4 flex justify-center">
          <button
            onClick={onProceedNextSeason}
            className="px-8 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm rounded-xl shadow-xl transition-all inline-flex items-center gap-2"
          >
            {seasonResult.boardVerdict === 'sacked' ? 'View Dynasty Summary' : `Start Season ${seasonResult.seasonNumber + 1}`} <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};
