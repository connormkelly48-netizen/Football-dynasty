import React, { useState, useEffect } from 'react';
import { MatchFixture, MatchEvent, Club, DynastyState } from '../types';
import { simulateMatch } from '../utils/gameEngine';
import { Play, Pause, FastForward, RotateCcw, ArrowRight, Shield, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';

interface MatchViewProps {
  fixture: MatchFixture;
  club: Club;
  tactics: DynastyState['tactics'];
  onFinishMatch: (homeScore: number, awayScore: number, events: MatchEvent[]) => void;
}

export const MatchView: React.FC<MatchViewProps> = ({ fixture, club, tactics, onFinishMatch }) => {
  const isHome = fixture.homeTeamId === club.id;
  const opponentName = isHome ? fixture.awayTeamName : fixture.homeTeamName;
  const opponentRating = 80; // Estimated opponent rating

  const [simResult] = useState(() => simulateMatch(club, opponentName, opponentRating, isHome, tactics));
  const [currentMinute, setCurrentMinute] = useState(0);
  const [displayedEvents, setDisplayedEvents] = useState<MatchEvent[]>([]);
  const [isPaused, setIsPaused] = useState(false);
  const [matchEnded, setMatchEnded] = useState(false);

  const homeScoreCurrent = displayedEvents.filter(e => e.type === 'goal' && e.team === 'home').length;
  const awayScoreCurrent = displayedEvents.filter(e => e.type === 'goal' && e.team === 'away').length;

  // Real-time ticker simulation
  useEffect(() => {
    if (matchEnded || isPaused) return;

    const timer = setInterval(() => {
      setCurrentMinute(prev => {
        if (prev >= 90) {
          clearInterval(timer);
          setMatchEnded(true);
          // Check if user won or drew and trigger confetti if win
          const finalHome = simResult.homeScore;
          const finalAway = simResult.awayScore;
          const userWon = isHome ? finalHome > finalAway : finalAway > finalHome;
          if (userWon) {
            confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
          }
          return 90;
        }
        const nextMin = prev + 3;
        // Check events matching this minute window
        const matchingEvents = simResult.events.filter(e => e.minute > prev && e.minute <= nextMin);
        if (matchingEvents.length > 0) {
          setDisplayedEvents(curr => [...curr, ...matchingEvents]);
        }
        return nextMin;
      });
    }, 450);

    return () => clearInterval(timer);
  }, [matchEnded, isPaused, simResult]);

  const handleInstantSim = () => {
    setCurrentMinute(90);
    setDisplayedEvents(simResult.events);
    setMatchEnded(true);
    const finalHome = simResult.homeScore;
    const finalAway = simResult.awayScore;
    const userWon = isHome ? finalHome > finalAway : finalAway > finalHome;
    if (userWon) {
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 flex flex-col items-center justify-center">
      <div className="max-w-4xl w-full mx-auto space-y-6">
        
        {/* Match Header Scoreboard */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-wider border border-emerald-500/20">
            {fixture.competition} - Matchday {fixture.matchday}
          </div>

          <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-bold">
            {currentMinute}' {matchEnded ? '(FT)' : "''"}
          </div>

          <div className="grid grid-cols-3 items-center gap-4 pt-6">
            <div className="text-right space-y-2">
              <h2 className="text-xl md:text-2xl font-extrabold text-white">{isHome ? club.name : opponentName}</h2>
              <div className="text-xs text-slate-400">{isHome ? 'Home' : 'Away'}</div>
            </div>

            <div className="flex items-center justify-center gap-4">
              <span className="text-4xl md:text-6xl font-black text-white bg-slate-950 border border-slate-800 px-5 py-2 rounded-2xl shadow-inner">
                {isHome ? homeScoreCurrent : awayScoreCurrent}
              </span>
              <span className="text-2xl text-slate-600 font-bold">-</span>
              <span className="text-4xl md:text-6xl font-black text-white bg-slate-950 border border-slate-800 px-5 py-2 rounded-2xl shadow-inner">
                {isHome ? awayScoreCurrent : homeScoreCurrent}
              </span>
            </div>

            <div className="text-left space-y-2">
              <h2 className="text-xl md:text-2xl font-extrabold text-white">{!isHome ? club.name : opponentName}</h2>
              <div className="text-xs text-slate-400">{!isHome ? 'Home' : 'Away'}</div>
            </div>
          </div>

          {/* Match Progress Bar */}
          <div className="w-full bg-slate-950 rounded-full h-2 border border-slate-800 overflow-hidden">
            <div 
              className="h-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${(currentMinute / 90) * 100}%` }}
            />
          </div>

          {/* Controls */}
          {!matchEnded && (
            <div className="flex justify-center gap-3 pt-2">
              <button
                onClick={() => setIsPaused(!isPaused)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-colors"
              >
                {isPaused ? <Play className="w-4 h-4 fill-white" /> : <Pause className="w-4 h-4 fill-white" />}
                {isPaused ? 'Resume' : 'Pause'}
              </button>
              <button
                onClick={handleInstantSim}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-colors"
              >
                <FastForward className="w-4 h-4" /> Instant Result
              </button>
            </div>
          )}
        </div>

        {/* Commentary & Key Moments Feed */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="font-bold text-white text-base border-b border-slate-800 pb-3">Match Commentary & Key Moments</h3>
          
          <div className="space-y-3 max-h-[280px] overflow-y-auto pr-2">
            {displayedEvents.length === 0 ? (
              <div className="text-center py-8 text-slate-500 text-sm">Match kicking off... Follow the action live.</div>
            ) : (
              displayedEvents.map((ev, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 flex items-center gap-3 text-sm"
                >
                  <span className="px-2 py-1 rounded bg-emerald-500/10 text-emerald-400 text-xs font-bold">
                    {ev.minute}'
                  </span>
                  <span className="text-slate-200">{ev.description}</span>
                </motion.div>
              ))
            )}
          </div>
        </div>

        {/* Post Match Continue Button */}
        {matchEnded && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center pt-2"
          >
            <button
              onClick={() => onFinishMatch(simResult.homeScore, simResult.awayScore, simResult.events)}
              className="px-8 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm rounded-xl shadow-xl transition-all inline-flex items-center gap-2"
            >
              Continue to Hub <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}

      </div>
    </div>
  );
};
