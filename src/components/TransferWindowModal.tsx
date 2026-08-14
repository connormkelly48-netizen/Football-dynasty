import React, { useState } from 'react';
import { Club, Player, DynastyState } from '../types';
import { generatePlayerPool } from '../data/clubsData';
import { DollarSign, Shield, ArrowLeft, Plus, Trash2, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface TransferWindowModalProps {
  state: DynastyState;
  onUpdateClubAfterTransfer: (updatedClub: Club) => void;
  onClose: () => void;
}

export const TransferWindowModal: React.FC<TransferWindowModalProps> = ({ state, onUpdateClubAfterTransfer, onClose }) => {
  const [activeTab, setActiveTab] = useState<'sign' | 'sell'>('sign');
  const [club, setClub] = useState<Club>({ ...state.club });
  const [marketPool, setMarketPool] = useState<Player[]>(() => generatePlayerPool(club.reputationTier));

  const handleBuyPlayer = (player: Player) => {
    if (club.budget < player.value) {
      alert('Insufficient transfer budget to sign this player.');
      return;
    }

    const updatedBudget = Math.round((club.budget - player.value) * 10) / 10;
    const updatedWageBudget = club.wageBudget - player.wage;
    const updatedSquad = [...club.squad, { ...player, contractYearsLeft: 3 }];

    const updatedClub: Club = {
      ...club,
      budget: updatedBudget,
      wageBudget: updatedWageBudget,
      squad: updatedSquad
    };

    setClub(updatedClub);
    setMarketPool(curr => curr.filter(p => p.id !== player.id));
    onUpdateClubAfterTransfer(updatedClub);
  };

  const handleSellPlayer = (playerId: string) => {
    const playerToSell = club.squad.find(p => p.id === playerId);
    if (!playerToSell) return;

    if (club.squad.length <= 15) {
      alert('Cannot sell player: Squad must retain at least 15 players.');
      return;
    }

    const updatedSquad = club.squad.filter(p => p.id !== playerId);
    const saleValue = playerToSell.value;
    const updatedBudget = Math.round((club.budget + saleValue) * 10) / 10;

    const updatedClub: Club = {
      ...club,
      budget: updatedBudget,
      wageBudget: club.wageBudget + playerToSell.wage,
      squad: updatedSquad
    };

    setClub(updatedClub);
    onUpdateClubAfterTransfer(updatedClub);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-4">
            <button
              onClick={onClose}
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-extrabold text-white">Transfer Window Market</h1>
              <p className="text-xs text-slate-400">Budget: <strong className="text-emerald-400">£{club.budget}M</strong> | Wage Cap: <strong className="text-emerald-400">£{club.wageBudget}k/w</strong></p>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('sign')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                activeTab === 'sign' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Sign Players
            </button>
            <button
              onClick={() => setActiveTab('sell')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                activeTab === 'sell' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Sell Players ({club.squad.length})
            </button>
          </div>
        </div>

        {activeTab === 'sign' ? (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="font-bold text-white text-base border-b border-slate-800 pb-3">Available Transfer Targets</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[500px] overflow-y-auto pr-2">
              {marketPool.map((player) => (
                <div
                  key={player.id}
                  className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-between space-y-4"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-xs font-bold">
                        {player.position}
                      </span>
                      <span className="text-xl font-extrabold text-white">
                        {player.overall} <span className="text-xs text-slate-500 font-normal">OVR</span>
                      </span>
                    </div>
                    <h4 className="font-bold text-white text-base">{player.name}</h4>
                    <div className="text-xs text-slate-400 space-y-1 mt-2">
                      <div>Age: <strong className="text-slate-200">{player.age}</strong> | Potential: <strong className="text-emerald-400">{player.potential}</strong></div>
                      <div>Wage: <strong className="text-slate-200">£{player.wage}k/w</strong></div>
                      <div>Fee: <strong className="text-emerald-400">£{player.value}M</strong></div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleBuyPlayer(player)}
                    className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1 shadow-md"
                  >
                    <Plus className="w-4 h-4" /> Sign Player (£{player.value}M)
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="font-bold text-white text-base border-b border-slate-800 pb-3">Sell Squad Players</h3>

            <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
              {club.squad.map((player) => (
                <div
                  key={player.id}
                  className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center font-black text-emerald-400">
                      {player.overall}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded bg-slate-800 text-emerald-400 text-xs font-bold">
                          {player.position}
                        </span>
                        <h4 className="font-bold text-white text-base">{player.name}</h4>
                      </div>
                      <div className="text-xs text-slate-400 mt-1 space-x-3">
                        <span>Age: <strong className="text-slate-200">{player.age}</strong></span>
                        <span>Value: <strong className="text-emerald-400">£{player.value}M</strong></span>
                        <span>Wage: <strong className="text-slate-200">£{player.wage}k/w</strong></span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleSellPlayer(player.id)}
                    className="px-4 py-2 rounded-lg bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-500/30 text-xs font-bold transition-colors flex items-center gap-1"
                  >
                    <Trash2 className="w-4 h-4" /> Transfer List (£{player.value}M)
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
