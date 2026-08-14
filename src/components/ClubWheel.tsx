import React, { useState } from 'react';
import { ClubTemplate, CLUB_TEMPLATES, generatePlayerPool } from '../data/clubsData';
import { Club, DynastyState, BoardObjective } from '../types';
import { calculateSquadRating, generateInitialObjectives } from '../utils/gameEngine';
import { Trophy, Shield, Sparkles, Zap, ArrowRight, RotateCw } from 'lucide-react';
import { motion } from 'motion/react';

interface ClubWheelProps {
  onStartDraft: (club: Club, initialObjectives: BoardObjective[]) => void;
}

export const ClubWheel: React.FC<ClubWheelProps> = ({ onStartDraft }) => {
  const [managerName, setManagerName] = useState('Alex Ferguson');
  const [selectedTier, setSelectedTier] = useState<string>('All');
  const [spinning, setSpinning] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [chosenTemplate, setChosenTemplate] = useState<ClubTemplate | null>(null);

  const filteredClubs = selectedTier === 'All' 
    ? CLUB_TEMPLATES 
    : CLUB_TEMPLATES.filter(c => c.reputationTier === selectedTier);

  const handleSpinWheel = () => {
    if (spinning) return;
    setSpinning(true);
    setChosenTemplate(null);

    let counter = 0;
    const maxSteps = 25 + Math.floor(Math.random() * 10);
    const interval = setInterval(() => {
      setHighlightedIndex(prev => (prev + 1) % CLUB_TEMPLATES.length);
      counter++;
      if (counter >= maxSteps) {
        clearInterval(interval);
        setSpinning(false);
        const finalChoice = CLUB_TEMPLATES[Math.floor(Math.random() * CLUB_TEMPLATES.length)];
        setChosenTemplate(finalChoice);
      }
    }, 90);
  };

  const handleSelectClub = (template: ClubTemplate) => {
    const playerPool = generatePlayerPool(template.reputationTier);
    // Pick initial 16 players from pool for draft or direct creation
    const newClub: Club = {
      id: template.id,
      name: template.name,
      shortName: template.shortName,
      era: template.era,
      reputationTier: template.reputationTier,
      reputation: template.reputation,
      budget: template.budget,
      wageBudget: template.wageBudget,
      squad: [],
      primaryColor: template.primaryColor,
      secondaryColor: template.secondaryColor
    };

    const objectives = generateInitialObjectives(template.reputationTier);
    onStartDraft(newClub, objectives);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl w-full mx-auto text-center space-y-4 mb-8"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold uppercase tracking-wider border border-emerald-500/20">
          <Trophy className="w-3.5 h-3.5" /> Dynasty Football Management
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white font-sans">
          Build Your <span className="text-emerald-400">Football Legacy</span>
        </h1>
        <p className="text-slate-400 max-w-xl mx-auto text-sm md:text-base">
          Take charge of a legendary club across eras, draft your squad, master tactical battles, survive board pressure, and claim global supremacy.
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-3xl w-full bg-slate-900/80 backdrop-blur border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6"
      >
        <div>
          <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">
            Manager Name
          </label>
          <input
            type="text"
            value={managerName}
            onChange={(e) => setManagerName(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-emerald-500 transition-colors"
            placeholder="Enter your manager name..."
          />
        </div>

        <div className="border-t border-slate-800 pt-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Shield className="w-5 h-5 text-emerald-400" /> Select Your Starting Club
            </h3>
            <div className="flex items-center gap-2">
              <button
                onClick={handleSpinWheel}
                disabled={spinning}
                className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-semibold text-xs rounded-xl transition-all shadow-lg shadow-emerald-600/20 flex items-center gap-2"
              >
                <RotateCw className={`w-4 h-4 ${spinning ? 'animate-spin' : ''}`} />
                {spinning ? 'Spinning Wheel...' : 'Spin Random Club'}
              </button>
            </div>
          </div>

          {/* Filter Tiers */}
          <div className="flex flex-wrap gap-2 mb-6">
            {['All', 'Elite', 'Strong', 'Mid-table', 'Relegation-threatened', 'Lower-league'].map((tier) => (
              <button
                key={tier}
                onClick={() => setSelectedTier(tier)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  selectedTier === tier
                    ? 'bg-emerald-500 text-slate-950 font-bold'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
                }`}
              >
                {tier}
              </button>
            ))}
          </div>

          {/* Chosen Template Modal / Banner */}
          {chosenTemplate && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-5 mb-6 text-center space-y-3"
            >
              <div className="text-xs text-emerald-400 uppercase tracking-widest font-bold">Wheel Result Selected</div>
              <h2 className="text-2xl font-extrabold text-white">{chosenTemplate.name} <span className="text-emerald-400 text-base font-normal">({chosenTemplate.era})</span></h2>
              <div className="flex justify-center gap-6 text-xs text-slate-300">
                <div>Tier: <span className="text-white font-bold">{chosenTemplate.reputationTier}</span></div>
                <div>Budget: <span className="text-emerald-400 font-bold">£{chosenTemplate.budget}M</span></div>
                <div>Wage Cap: <span className="text-emerald-400 font-bold">£{chosenTemplate.wageBudget}k/w</span></div>
              </div>
              <button
                onClick={() => handleSelectClub(chosenTemplate)}
                className="mt-3 px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg transition-all inline-flex items-center gap-2"
              >
                Proceed to Squad Draft <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}

          {/* Club Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[360px] overflow-y-auto pr-1">
            {filteredClubs.map((club, idx) => {
              const isHighlighted = spinning && highlightedIndex === (idx % CLUB_TEMPLATES.length);
              return (
                <div
                  key={club.id}
                  onClick={() => handleSelectClub(club)}
                  className={`p-4 rounded-xl border text-left transition-all cursor-pointer group ${
                    isHighlighted 
                      ? 'bg-emerald-900/30 border-emerald-500 ring-2 ring-emerald-500/50 scale-[1.02]' 
                      : 'bg-slate-950/60 border-slate-800 hover:border-slate-600 hover:bg-slate-800/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                      {club.reputationTier}
                    </span>
                    <span className="text-xs text-slate-400">{club.era}</span>
                  </div>
                  <h4 className="font-bold text-white text-base group-hover:text-emerald-400 transition-colors">
                    {club.name}
                  </h4>
                  <div className="mt-3 flex items-center justify-between text-xs text-slate-400 border-t border-slate-800/80 pt-2">
                    <span>Budget: <strong className="text-white">£{club.budget}M</strong></span>
                    <span className="text-emerald-400 font-semibold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                      Draft <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </div>
  );
};
