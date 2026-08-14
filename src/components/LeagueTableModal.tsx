import React from 'react';
import { LeagueTableRow, Club } from '../types';
import { Trophy, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

interface LeagueTableModalProps {
  table: LeagueTableRow[];
  club: Club;
  onClose: () => void;
}

export const LeagueTableModal: React.FC<LeagueTableModalProps> = ({ table, club, onClose }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-4">
            <button
              onClick={onClose}
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-extrabold text-white">League Standings</h1>
              <p className="text-xs text-slate-400">Full domestic league table</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800 text-xs text-slate-400 uppercase">
                  <th className="py-3 px-4">Pos</th>
                  <th className="py-3 px-4">Club</th>
                  <th className="py-3 px-2 text-center">P</th>
                  <th className="py-3 px-2 text-center">W</th>
                  <th className="py-3 px-2 text-center">D</th>
                  <th className="py-3 px-2 text-center">L</th>
                  <th className="py-3 px-2 text-center">GF</th>
                  <th className="py-3 px-2 text-center">GA</th>
                  <th className="py-3 px-2 text-center">GD</th>
                  <th className="py-3 px-4 text-center font-bold text-white">Pts</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {table.map((row, idx) => {
                  const isUser = row.teamId === club.id;
                  const gd = row.goalsFor - row.goalsAgainst;
                  return (
                    <tr
                      key={row.teamId}
                      className={isUser ? 'bg-emerald-950/40 border border-emerald-500/30 font-bold' : 'hover:bg-slate-800/30'}
                    >
                      <td className="py-3 px-4 text-slate-400 font-bold">{idx + 1}</td>
                      <td className="py-3 px-4 text-white flex items-center gap-2">
                        {row.teamName}
                        {isUser && <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded">You</span>}
                      </td>
                      <td className="py-3 px-2 text-center text-slate-300">{row.played}</td>
                      <td className="py-3 px-2 text-center text-slate-300">{row.won}</td>
                      <td className="py-3 px-2 text-center text-slate-300">{row.drawn}</td>
                      <td className="py-3 px-2 text-center text-slate-300">{row.lost}</td>
                      <td className="py-3 px-2 text-center text-slate-300">{row.goalsFor}</td>
                      <td className="py-3 px-2 text-center text-slate-300">{row.goalsAgainst}</td>
                      <td className="py-3 px-2 text-center text-slate-300">{gd > 0 ? `+${gd}` : gd}</td>
                      <td className="py-3 px-4 text-center font-black text-emerald-400 text-base">{row.points}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
