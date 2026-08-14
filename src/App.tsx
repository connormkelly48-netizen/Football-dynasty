import React, { useState } from 'react';
import { DynastyState, Club, BoardObjective, MatchFixture, LeagueTableRow, SeasonResult, Player, GamePhase } from './types';
import { AI_CLUBS, generateLeagueFixtures, processPlayerProgressionAndRetirements, generateInitialObjectives } from './utils/gameEngine';
import { ClubWheel } from './components/ClubWheel';
import { SquadDraft } from './components/SquadDraft';
import { DynastyHub } from './components/DynastyHub';
import { MatchView } from './components/MatchView';
import { SquadManagement } from './components/SquadManagement';
import { TransferWindowModal } from './components/TransferWindowModal';
import { EndOfSeasonModal } from './components/EndOfSeasonModal';
import { EndOfDynastyModal } from './components/EndOfDynastyModal';
import { LeagueTableModal } from './components/LeagueTableModal';

export default function App() {
  const [phase, setPhase] = useState<GamePhase>('wheel_spin');
  const [activeSubView, setActiveSubView] = useState<'hub' | 'squad' | 'transfers' | 'table'>('hub');
  const [activeFixture, setActiveFixture] = useState<MatchFixture | null>(null);

  const [dynastyState, setDynastyState] = useState<DynastyState>({
    managerName: 'Alex Ferguson',
    club: {
      id: '',
      name: '',
      shortName: '',
      era: '',
      reputationTier: 'Elite',
      reputation: 90,
      budget: 50,
      wageBudget: 1500,
      squad: [],
      primaryColor: '#000000',
      secondaryColor: '#ffffff'
    },
    currentSeason: 1,
    currentSeasonYear: '2026/27',
    boardConfidence: 80,
    seasonHistory: [],
    currentObjectives: [],
    fixtures: [],
    leagueTable: [],
    currentMatchday: 1,
    transferWindowOpen: false,
    transferWindowType: 'summer',
    formation: '4-3-3',
    tactics: {
      mentality: 'Balanced',
      pressing: 'Normal',
      passing: 'Mixed'
    },
    captainId: null,
    trophyCabinet: [],
    isSacked: false,
    isCompleted: false
  });

  const [lastSeasonResult, setLastSeasonResult] = useState<SeasonResult | null>(null);
  const [progressedSummary, setProgressedSummary] = useState<string[]>([]);
  const [retiredPlayers, setRetiredPlayers] = useState<string[]>([]);

  const handleStartDraft = (club: Club, initialObjectives: BoardObjective[]) => {
    setDynastyState(prev => ({
      ...prev,
      club,
      currentObjectives: initialObjectives
    }));
    setPhase('draft');
  };

  const handleFinishDraft = (completedClub: Club, objectives: BoardObjective[]) => {
    // Initialize league teams: user club + 19 AI clubs
    const allTeams = [
      { id: completedClub.id, name: completedClub.name },
      ...AI_CLUBS.slice(0, 19).map(ai => ({ id: ai.id, name: ai.name }))
    ];

    const fixtures = generateLeagueFixtures(allTeams);

    // Initialize league table
    const table: LeagueTableRow[] = allTeams.map(t => ({
      teamId: t.id,
      teamName: t.name,
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0,
      goalsFor: 0,
      goalsAgainst: 0,
      points: 0,
      form: []
    }));

    setDynastyState(prev => ({
      ...prev,
      club: completedClub,
      currentObjectives: objectives,
      fixtures,
      leagueTable: table,
      currentMatchday: 1
    }));

    setPhase('hub');
    setActiveSubView('hub');
  };

  const handleStartMatch = (fixture: MatchFixture) => {
    setActiveFixture(fixture);
    setPhase('match');
  };

  const handleFinishMatch = (homeScore: number, awayScore: number, events: any[]) => {
    if (!activeFixture) return;

    const isHome = activeFixture.homeTeamId === dynastyState.club.id;
    const userGoals = isHome ? homeScore : awayScore;
    const oppGoals = isHome ? awayScore : homeScore;

    // Update fixtures
    const updatedFixtures = dynastyState.fixtures.map(f => {
      if (f.id === activeFixture.id) {
        return { ...f, homeScore, awayScore, played: true, events };
      }
      return f;
    });

    // Simulate other matches in the same matchday
    const matchdayFixtures = updatedFixtures.filter(f => f.matchday === dynastyState.currentMatchday && !f.played);
    const updatedTable = [...dynastyState.leagueTable];

    // Update user row
    const userRowIdx = updatedTable.findIndex(r => r.teamId === dynastyState.club.id);
    if (userRowIdx !== -1) {
      const r = updatedTable[userRowIdx];
      r.played += 1;
      r.goalsFor += userGoals;
      r.goalsAgainst += oppGoals;
      const resultChar: 'W' | 'D' | 'L' = userGoals > oppGoals ? 'W' : userGoals === oppGoals ? 'D' : 'L';
      if (resultChar === 'W') { r.won += 1; r.points += 3; }
      else if (resultChar === 'D') { r.drawn += 1; r.points += 1; }
      else { r.lost += 1; }
      r.form = [resultChar, ...r.form.slice(0, 4)];
    }

    // Simulate other AI matches in this matchday
    matchdayFixtures.forEach(fix => {
      if (fix.homeTeamId === dynastyState.club.id || fix.awayTeamId === dynastyState.club.id) return;
      const hScore = Math.floor(Math.random() * 3);
      const aScore = Math.floor(Math.random() * 3);

      const hRow = updatedTable.find(r => r.teamId === fix.homeTeamId);
      const aRow = updatedTable.find(r => r.teamId === fix.awayTeamId);

      if (hRow && aRow) {
        hRow.played += 1; hRow.goalsFor += hScore; hRow.goalsAgainst += aScore;
        aRow.played += 1; aRow.goalsFor += aScore; aRow.goalsAgainst += hScore;

        if (hScore > aScore) { hRow.won += 1; hRow.points += 3; aRow.lost += 1; }
        else if (hScore === aScore) { hRow.drawn += 1; hRow.points += 1; aRow.drawn += 1; aRow.points += 1; }
        else { aRow.won += 1; aRow.points += 3; hRow.lost += 1; }

        fix.homeScore = hScore;
        fix.awayScore = aScore;
        fix.played = true;
      }
    });

    // Sort table by Points, then Goal Difference, then Goals For
    updatedTable.sort((a, b) => {
      if (b.points !== a.points) return b.points - a.points;
      const gdA = a.goalsFor - a.goalsAgainst;
      const gdB = b.goalsFor - b.goalsAgainst;
      if (gdB !== gdA) return gdB - gdA;
      return b.goalsFor - a.goalsFor;
    });

    const nextMatchday = dynastyState.currentMatchday + 1;
    const isSeasonOver = nextMatchday > 38; // 38 matchdays for 20 teams

    setDynastyState(prev => ({
      ...prev,
      fixtures: updatedFixtures,
      leagueTable: updatedTable,
      currentMatchday: nextMatchday
    }));

    setActiveFixture(null);
    setPhase('hub');

    if (isSeasonOver) {
      // Trigger End of Season Review
      triggerEndOfSeason(updatedTable, updatedFixtures);
    }
  };

  const triggerEndOfSeason = (table: LeagueTableRow[], fixtures: MatchFixture[]) => {
    const userRow = table.find(r => r.teamId === dynastyState.club.id);
    const position = table.findIndex(r => r.teamId === dynastyState.club.id) + 1;
    const points = userRow ? userRow.points : 0;

    // Evaluate objectives
    let confidenceDelta = 0;
    const evaluatedObjectives = dynastyState.currentObjectives.map(obj => {
      let met = false;
      if (obj.type === 'league_position' || obj.type === 'european_qualification') {
        met = position <= Number(obj.target);
      } else if (obj.type === 'avoid_relegation') {
        met = position <= 17;
      } else if (obj.type === 'cup_run') {
        met = true; // cup default success for simplicity
      } else if (obj.type === 'financial') {
        met = dynastyState.club.budget >= 0;
      }

      if (met) {
        confidenceDelta += Math.round(obj.weight * 25);
      } else {
        confidenceDelta -= Math.round(obj.weight * 30);
      }

      return { ...obj, met };
    });

    const newConfidence = Math.min(100, Math.max(0, dynastyState.boardConfidence + confidenceDelta));
    let verdict: 'retained' | 'warned' | 'sacked' = 'retained';
    if (newConfidence < 25) verdict = 'sacked';
    else if (newConfidence < 45) verdict = 'warned';

    // Player progression & retirements
    const { updatedSquad, retiredPlayers, progressedSummary } = processPlayerProgressionAndRetirements(dynastyState.club.squad);

    const seasonResult: SeasonResult = {
      seasonNumber: dynastyState.currentSeason,
      seasonYear: dynastyState.currentSeasonYear,
      clubName: dynastyState.club.name,
      leaguePosition: position,
      matchesPlayed: userRow ? userRow.played : 38,
      wins: userRow ? userRow.won : 0,
      draws: userRow ? userRow.drawn : 0,
      losses: userRow ? userRow.lost : 0,
      goalsFor: userRow ? userRow.goalsFor : 0,
      goalsAgainst: userRow ? userRow.goalsAgainst : 0,
      points,
      cupResults: [{ competition: 'Domestic Cup', roundReached: 'Semi-Final' }],
      objectivesMet: evaluatedObjectives,
      boardVerdict: verdict,
      boardConfidence: newConfidence,
      trophiesWon: position === 1 ? ['League Title'] : []
    };

    setLastSeasonResult(seasonResult);
    setProgressedSummary(progressedSummary);
    setRetiredPlayers(retiredPlayers.map(p => `${p.name} (${p.age} yrs)`));

    setDynastyState(prev => ({
      ...prev,
      boardConfidence: newConfidence,
      club: { ...prev.club, squad: updatedSquad },
      seasonHistory: [...prev.seasonHistory, seasonResult],
      isSacked: verdict === 'sacked'
    }));

    setPhase('end_of_season');
  };

  const handleProceedNextSeason = () => {
    if (dynastyState.isSacked) {
      setPhase('end_of_dynasty');
      return;
    }

    if (dynastyState.currentSeason >= 10) {
      setDynastyState(prev => ({ ...prev, isCompleted: true }));
      setPhase('end_of_dynasty');
      return;
    }

    // Advance season
    const nextSeasonNum = dynastyState.currentSeason + 1;
    const nextYear = `20${26 + nextSeasonNum - 1}/2${6 + nextSeasonNum}`;
    const newObjectives = generateInitialObjectives(dynastyState.club.reputationTier, lastSeasonResult?.leaguePosition || 10);

    // Regenerate fixtures
    const allTeams = [
      { id: dynastyState.club.id, name: dynastyState.club.name },
      ...AI_CLUBS.slice(0, 19).map(ai => ({ id: ai.id, name: ai.name }))
    ];
    const fixtures = generateLeagueFixtures(allTeams);
    const table: LeagueTableRow[] = allTeams.map(t => ({
      teamId: t.id,
      teamName: t.name,
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0,
      goalsFor: 0,
      goalsAgainst: 0,
      points: 0,
      form: []
    }));

    setDynastyState(prev => ({
      ...prev,
      currentSeason: nextSeasonNum,
      currentSeasonYear: nextYear,
      currentObjectives: newObjectives,
      fixtures,
      leagueTable: table,
      currentMatchday: 1
    }));

    setPhase('hub');
    setActiveSubView('hub');
  };

  const handleRestartDynasty = () => {
    setPhase('wheel_spin');
  };

  return (
    <div>
      {phase === 'wheel_spin' && <ClubWheel onStartDraft={handleStartDraft} />}

      {phase === 'draft' && (
        <SquadDraft
          club={dynastyState.club}
          initialObjectives={dynastyState.currentObjectives}
          onFinishDraft={handleFinishDraft}
        />
      )}

      {phase === 'hub' && activeSubView === 'hub' && (
        <DynastyHub
          state={dynastyState}
          onStartMatch={handleStartMatch}
          onSimulateRemainingMatchday={() => {}}
          onOpenSquad={() => setActiveSubView('squad')}
          onOpenTransfers={() => setActiveSubView('transfers')}
          onOpenTable={() => setActiveSubView('table')}
        />
      )}

      {phase === 'hub' && activeSubView === 'squad' && (
        <SquadManagement
          state={dynastyState}
          onUpdateSquad={(newSquad, newFormation, newTactics, newCaptainId) => {
            setDynastyState(prev => ({
              ...prev,
              club: { ...prev.club, squad: newSquad },
              formation: newFormation,
              tactics: newTactics,
              captainId: newCaptainId
            }));
          }}
          onBack={() => setActiveSubView('hub')}
        />
      )}

      {phase === 'hub' && activeSubView === 'transfers' && (
        <TransferWindowModal
          state={dynastyState}
          onUpdateClubAfterTransfer={(updatedClub) => {
            setDynastyState(prev => ({ ...prev, club: updatedClub }));
          }}
          onClose={() => setActiveSubView('hub')}
        />
      )}

      {phase === 'hub' && activeSubView === 'table' && (
        <LeagueTableModal
          table={dynastyState.leagueTable}
          club={dynastyState.club}
          onClose={() => setActiveSubView('hub')}
        />
      )}

      {phase === 'match' && activeFixture && (
        <MatchView
          fixture={activeFixture}
          club={dynastyState.club}
          tactics={dynastyState.tactics}
          onFinishMatch={handleFinishMatch}
        />
      )}

      {phase === 'end_of_season' && lastSeasonResult && (
        <EndOfSeasonModal
          state={dynastyState}
          seasonResult={lastSeasonResult}
          progressedSummary={progressedSummary}
          retiredPlayers={retiredPlayers}
          onProceedNextSeason={handleProceedNextSeason}
        />
      )}

      {phase === 'end_of_dynasty' && (
        <EndOfDynastyModal
          state={dynastyState}
          onRestartDynasty={handleRestartDynasty}
        />
      )}
    </div>
  );
}
