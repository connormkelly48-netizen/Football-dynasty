import React, { useState } from 'react';
import { Club, Player, DynastyState } from '../types';
import { calculateSquadRating } from '../utils/gameEngine';
import { Users, Shield, Zap, Award, DollarSign, ArrowLeft, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';

interface SquadManagementProps {
  state: DynastyState;
  onUpdateSquad: (newSquad: Player[], newFormation: DynastyState['formation'], newTactics: DynastyState['tactics'], newCaptainId: string | null) => void;
  onBack: () => void;
}

export const SquadManagement: React.FC<SquadManagementProps> = ({ state, onUpdateSquad, onBack }) => {
  const [squad, setSquad] = useState<Player[]>([...state.club.squad]);
  const [formation, setFormation] = useState<DynastyState['formation']>(state.formation);
  const [tactics, setTactics] = useState<DynastyState['tactics']>({ ...state.tactics });
  const [captainId, setCaptainId] = useState<string | null>(state.captainId);
  const [activeTab, setActiveTab] = useState<'squad' | 'tactics'>('squad');

  const squadOvr = calculateSquadRating(squad);

  const handleRenewContract = (playerId: string) => {
    setSquad(curr => curr.map(p => {
      if (p.id === playerId) {
        if (state.club.budget < 5) {
          alert('Insufficient budget to renew contract (£5M required)');
          return p;
        }
        return { ...p, contractYearsLeft: p.contractYearsLeft + 2 };
      }
      return p;
    }));
  };

  const handleSave = () => {
    onUpdateSquad(squad, formation, tactics, captainId);
    onBack();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-4">
            <button
              onClick={handleSave}
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-extrabold text-white">Squad & Tactics Management</h1>
              <p className="text-xs text-slate-400">Squad OVR: <strong className="text-emerald-400">{squadOvr}</strong> | Total Players: {squad.length}</p>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('squad')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                activeTab === 'squad' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Squad Roster
            </button>
            <button
              onClick={() => setActiveTab('tactics')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                activeTab === 'tactics' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Tactics & Formation
            </button>
          </div>
        </div>

        {activeTab === 'squad' ? (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="font-bold text-white text-base border-b border-slate-800 pb-3">Player Roster & Contracts</h3>

            <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
              {squad.map((player) => {
                const isCaptain = captainId === player.id;
                return (
                  <div
                    key={player.id}
                    className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4 w-full md:w-auto">
                      <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center font-black text-emerald-400">
                        {player.overall}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-slate-800 text-emerald-400 text-xs font-bold">
                            {player.position}
                          </span>
                          <h4 className="font-bold text-white text-base">{player.name}</h4>
                          {isCaptain && (
                            <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 text-xs font-bold border border-amber-500/20">
                              Captain
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-slate-400 mt-1 space-x-3">
                          <span>Age: <strong className="text-slate-200">{player.age}</strong></span>
                          <span>Potential: <strong className="text-emerald-400">{player.potential}</strong></span>
                          <span>Wage: <strong className="text-slate-200">£{player.wage}k/w</strong></span>
                          <span>Contract: <strong className={player.contractYearsLeft <= 1 ? 'text-red-400 font-bold' : 'text-slate-200'}>{player.contractYearsLeft} yrs left</strong></span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 w-full md:w-auto justify-end">
                      <button
                        onClick={() => setCaptainId(player.id)}
                        disabled={isCaptain}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-xs font-semibold text-white transition-colors"
                      >
                        {isCaptain ? 'Captain' : 'Make Captain'}
                      </button>

                      <button
                        onClick={() => handleRenewContract(player.id)}
                        className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white transition-colors flex items-center gap-1"
                      >
                        <RefreshCw className="w-3 h-3" /> Renew (+2 yrs)
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
            <h3 className="font-bold text-white text-base border-b border-slate-800 pb-3">Tactical Setup & Formation</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">
                  Formation
                </label>
                <select
                  value={formation}
                  onChange={(e) => setFormation(e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-emerald-500"
                >
                  <option value="4-3-3">4-3-3 (Balanced / Attacking)</option>
                  <option value="4-4-2">4-4-2 (Classic Solid)</option>
                  <option value="3-5-2">3-5-2 (Dominant Midfield)</option>
                  <option value="4-2-3-1">4-2-3-1 (Modern Press)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">
                  Mentality
                </label>
                <select
                  value={tactics.mentality}
                  onChange={(e) => setTactics({ ...tactics, mentality: e.target.value as any })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-emerald-500"
                >
                  <option value="Attacking">Attacking (+3 Attack Power)</option>
                  <option value="Balanced">Balanced (Standard)</option>
                  <option value="Defensive">Defensive (+3 Def Power)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">
                  Pressing Intensity
                </label>
                <select
                  value={tactics.pressing}
                  onChange={(e) => setTactics({ ...tactics, pressing: e.target.value as any })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-emerald-500"
                >
                  <option value="High">High Press (+2 Power)</option>
                  <option value="Normal">Normal</option>
                  <option value="Low">Low Block (Conservative)</option>
                </select>
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                onClick={handleSave}
                className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg transition-all"
              >
                Save & Return to Hub
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
