import React, { useState } from 'react';
import { DynastyState, MatchFixture, LeagueTableRow } from '../types';
import { calculateSquadRating } from '../utils/gameEngine';
import { Trophy, Shield, Users, Calendar, ArrowRight, Play, RefreshCw, Award, TrendingUp, DollarSign, Settings } from 'lucide-react';
import { motion } from 'motion/react';

interface DynastyHubProps {
  state: DynastyState;
  onStartMatch: (fixture: MatchFixture) => void;
  onSimulateRemainingMatchday: () => void;
  onOpenSquad: () => void;
  onOpenTransfers: () => void;
  onOpenTable: () => void;
}

export const DynastyHub: React.FC<DynastyHubProps> = ({
  state,
  onStartMatch,
  onSimulateRemainingMatchday,
  onOpenSquad,
  onOpenTransfers,
  onOpenTable
}) => {
  const squadOvr = calculateSquadRating(state.club.squad);

  // Find next upcoming fixture
  const nextFixture = state.fixtures.find(f => !f.played && f.matchday === state.currentMatchday);
  const userTeamRow = state.leagueTable.find(r => r.teamId === state.club.id) || {
    played: 0, won: 0, drawn: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0
  };

  const currentRank = state.leagueTable.findIndex(r => r.teamId === state.club.id) + 1;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Top Header Card */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-900/80 border border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-black text-2xl shadow-inner">
              {state.club.shortName}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Season {state.currentSeason} ({state.currentSeasonYear})
                </span>
                <span className="text-xs text-slate-400">Manager: <strong className="text-slate-200">{state.managerName}</strong></span>
              </div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-white mt-1">
                {state.club.name} <span className="text-emerald-400 text-lg font-normal">({state.club.era})</span>
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-2.5 text-center">
              <div className="text-xs text-slate-400">Squad OVR</div>
              <div className="text-lg font-bold text-emerald-400">{squadOvr}</div>
            </div>
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-2.5 text-center">
              <div className="text-xs text-slate-400">League Pos</div>
              <div className="text-lg font-bold text-white">#{currentRank || '-'}</div>
            </div>
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-2.5 text-center">
              <div className="text-xs text-slate-400">Budget</div>
              <div className="text-lg font-bold text-emerald-400">£{state.club.budget}M</div>
            </div>
          </div>
        </div>

        {/* Board Confidence & Objectives Banner */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-emerald-400" />
              <h2 className="text-base font-bold text-white">Board Confidence & Objectives</h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-400">Confidence:</span>
              <div className="w-36 bg-slate-950 rounded-full h-3 border border-slate-800 overflow-hidden">
                <div 
                  className={`h-full transition-all duration-500 ${
                    state.boardConfidence > 65 ? 'bg-emerald-500' : state.boardConfidence > 35 ? 'bg-amber-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${Math.min(100, Math.max(0, state.boardConfidence))}%` }}
                />
              </div>
              <span className={`text-xs font-bold ${
                state.boardConfidence > 65 ? 'text-emerald-400' : state.boardConfidence > 35 ? 'text-amber-400' : 'text-red-400'
              }`}>{state.boardConfidence}/100</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-slate-800/80">
            {state.currentObjectives.map(obj => (
              <div key={obj.id} className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-3 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-white">{obj.description}</div>
                  <div className="text-[11px] text-slate-400">Weight: {Math.round(obj.weight * 100)}% importance</div>
                </div>
                <span className="px-2 py-1 rounded bg-slate-900 text-slate-300 text-xs font-semibold">
                  Active
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Main Grid: Next Match / Quick Actions / Mini Standings */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Next Match Card */}
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-emerald-400" />
                <h3 className="font-bold text-white text-lg">Next Fixture (Matchday {state.currentMatchday})</h3>
              </div>
              <span className="text-xs font-semibold px-3 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                {nextFixture ? nextFixture.competition : 'Season Complete'}
              </span>
            </div>

            {nextFixture ? (
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-6 text-center space-y-6">
                <div className="flex items-center justify-around">
                  <div className="text-center space-y-2 flex-1">
                    <div className="font-extrabold text-xl text-white">{nextFixture.homeTeamName}</div>
                    <div className="text-xs text-slate-500">Home</div>
                  </div>
                  <div className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-xl font-black text-emerald-400 text-lg">
                    VS
                  </div>
                  <div className="text-center space-y-2 flex-1">
                    <div className="font-extrabold text-xl text-white">{nextFixture.awayTeamName}</div>
                    <div className="text-xs text-slate-500">Away</div>
                  </div>
                </div>

                <div className="flex justify-center gap-4 pt-2">
                  <button
                    onClick={() => onStartMatch(nextFixture)}
                    className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg shadow-emerald-600/20 flex items-center gap-2"
                  >
                    <Play className="w-4 h-4 fill-white" /> Play Match (Key Moments)
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-8 text-center space-y-4">
                <h3 className="text-xl font-bold text-white">All Fixtures Completed for Season {state.currentSeason}</h3>
                <p className="text-slate-400 text-sm">Proceed to end of season review to evaluate board objectives and progression.</p>
              </div>
            )}

            {/* Hub Quick Navigation Buttons */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
              <button
                onClick={onOpenSquad}
                className="p-3 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-xl text-left transition-all group"
              >
                <Users className="w-5 h-5 text-emerald-400 mb-2" />
                <div className="font-bold text-sm text-white group-hover:text-emerald-400 transition-colors">Squad & Tactics</div>
                <div className="text-[11px] text-slate-400">{state.club.squad.length} Players</div>
              </button>

              <button
                onClick={onOpenTransfers}
                className="p-3 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-xl text-left transition-all group"
              >
                <DollarSign className="w-5 h-5 text-emerald-400 mb-2" />
                <div className="font-bold text-sm text-white group-hover:text-emerald-400 transition-colors">Transfer Market</div>
                <div className="text-[11px] text-slate-400">£{state.club.budget}M Available</div>
              </button>

              <button
                onClick={onOpenTable}
                className="p-3 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-xl text-left transition-all group"
              >
                <Trophy className="w-5 h-5 text-emerald-400 mb-2" />
                <div className="font-bold text-sm text-white group-hover:text-emerald-400 transition-colors">League Table</div>
                <div className="text-[11px] text-slate-400">Rank #{currentRank}</div>
              </button>

              <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-left">
                <Award className="w-5 h-5 text-emerald-400 mb-2" />
                <div className="font-bold text-sm text-white">Trophy Cabinet</div>
                <div className="text-[11px] text-slate-400">{state.trophyCabinet.length} Trophies</div>
              </div>
            </div>

          </div>

          {/* Mini League Standings Sidebar */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                <h3 className="font-bold text-white text-base">League Standings</h3>
                <button
                  onClick={onOpenTable}
                  className="text-xs text-emerald-400 hover:underline font-semibold"
                >
                  Full Table
                </button>
              </div>

              <div className="space-y-1.5 max-h-[340px] overflow-y-auto pr-1">
                {state.leagueTable.slice(0, 10).map((row, idx) => {
                  const isUser = row.teamId === state.club.id;
                  return (
                    <div
                      key={row.teamId}
                      className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium ${
                        isUser ? 'bg-emerald-950/50 border border-emerald-500/40 text-emerald-300 font-bold' : 'bg-slate-950/60 text-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-5 text-slate-500 text-right">{idx + 1}</span>
                        <span className="truncate max-w-[120px]">{row.teamName}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span>{row.played}p</span>
                        <strong className="text-white w-6 text-right">{row.points}</strong>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 text-center">
              <div className="text-xs text-slate-400">Form: {userTeamRow.form.join(' ')}</div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
