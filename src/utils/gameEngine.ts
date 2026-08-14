import { Player, Club, BoardObjective, MatchFixture, MatchEvent, LeagueTableRow, DynastyState } from '../types';
import { FIRST_NAMES, LAST_NAMES } from '../data/namesData';

export function calculateSquadRating(squad: Player[]): number {
  if (squad.length === 0) return 65;
  const sorted = [...squad].sort((a, b) => b.overall - a.overall);
  // Take top 11
  const top11 = sorted.slice(0, 11);
  const sum = top11.reduce((acc, p) => acc + p.overall, 0);
  return Math.round(sum / Math.max(1, top11.length));
}

export function generateInitialObjectives(tier: string, lastPos: number = 10): BoardObjective[] {
  const objectives: BoardObjective[] = [];

  if (tier === 'Elite') {
    objectives.push({
      id: 'obj_1',
      type: 'league_position',
      description: 'Win the League Title or Finish Top 2',
      target: 2,
      weight: 0.6,
      met: null
    });
    objectives.push({
      id: 'obj_2',
      type: 'cup_run',
      description: 'Reach the Domestic Cup Final',
      target: 'Final',
      weight: 0.4,
      met: null
    });
  } else if (tier === 'Strong') {
    objectives.push({
      id: 'obj_1',
      type: 'european_qualification',
      description: 'Qualify for Continental Competition (Top 4)',
      target: 4,
      weight: 0.6,
      met: null
    });
    objectives.push({
      id: 'obj_2',
      type: 'cup_run',
      description: 'Reach Domestic Cup Semi-Finals',
      target: 'Semi-Final',
      weight: 0.4,
      met: null
    });
  } else if (tier === 'Mid-table') {
    const targetPos = Math.max(6, Math.min(12, lastPos));
    objectives.push({
      id: 'obj_1',
      type: 'league_position',
      description: `Finish in the Top ${targetPos} or higher`,
      target: targetPos,
      weight: 0.7,
      met: null
    });
    objectives.push({
      id: 'obj_2',
      type: 'financial',
      description: 'Maintain Positive Transfer Balance',
      target: 0,
      weight: 0.3,
      met: null
    });
  } else if (tier === 'Relegation-threatened') {
    objectives.push({
      id: 'obj_1',
      type: 'avoid_relegation',
      description: 'Avoid Relegation (Finish 17th or higher)',
      target: 17,
      weight: 0.8,
      met: null
    });
    objectives.push({
      id: 'obj_2',
      type: 'cup_run',
      description: 'Reach Domestic Cup Quarter-Finals',
      target: 'Quarter-Final',
      weight: 0.2,
      met: null
    });
  } else {
    // Lower-league
    objectives.push({
      id: 'obj_1',
      type: 'avoid_relegation',
      description: 'Avoid Relegation in your debut season',
      target: 17,
      weight: 0.9,
      met: null
    });
    objectives.push({
      id: 'obj_2',
      type: 'financial',
      description: 'Keep wage bill within budget',
      target: 1,
      weight: 0.1,
      met: null
    });
  }

  return objectives;
}

export function generateLeagueFixtures(teams: { id: string; name: string }[]): MatchFixture[] {
  const fixtures: MatchFixture[] = [];
  const n = teams.length;
  const rounds = (n - 1) * 2;
  
  // Round-robin scheduler
  const schedTeams = [...teams];
  if (schedTeams.length % 2 !== 0) {
    schedTeams.push({ id: 'BYE', name: 'BYE' });
  }

  const numTeams = schedTeams.length;
  const half = numTeams / 2;
  const matchWeeks: { home: string; away: string }[][] = [];

  for (let r = 0; r < numTeams - 1; r++) {
    const week: { home: string; away: string }[] = [];
    for (let i = 0; i < half; i++) {
      const t1 = (r + i) % (numTeams - 1);
      let t2 = (numTeams - 1 - i + r) % (numTeams - 1);
      if (i === 0) {
        t2 = numTeams - 1;
      }
      // Alternate home/away
      if (r % 2 === 0) {
        week.push({ home: schedTeams[t1].id, away: schedTeams[t2].id });
      } else {
        week.push({ home: schedTeams[t2].id, away: schedTeams[t1].id });
      }
    }
    matchWeeks.push(week);
  }

  // Second half (reverse fixtures)
  const secondHalf: { home: string; away: string }[][] = matchWeeks.map(week =>
    week.map(match => ({ home: match.away, away: match.home }))
  );

  const allWeeks = [...matchWeeks, ...secondHalf];

  let matchdayCounter = 1;
  allWeeks.forEach((week) => {
    week.forEach(m => {
      if (m.home === 'BYE' || m.away === 'BYE') return;
      const homeTeamObj = teams.find(t => t.id === m.home);
      const awayTeamObj = teams.find(t => t.id === m.away);
      if (!homeTeamObj || !awayTeamObj) return;

      fixtures.push({
        id: `fix_${matchdayCounter}_${m.home}_${m.away}`,
        matchday: matchdayCounter,
        homeTeamId: homeTeamObj.id,
        homeTeamName: homeTeamObj.name,
        awayTeamId: awayTeamObj.id,
        awayTeamName: awayTeamObj.name,
        isHome: false, // will be evaluated per user club
        competition: 'League',
        played: false,
        userControlled: false,
        events: []
      });
    });
    matchdayCounter++;
  });

  return fixtures;
}

export const AI_CLUBS = [
  { id: 'ai_1', name: 'Manchester City Legends', rating: 88 },
  { id: 'ai_2', name: 'Real Madrid Galacticos', rating: 90 },
  { id: 'ai_3', name: 'Bayern Munich 2013', rating: 87 },
  { id: 'ai_4', name: 'AC Milan Invincibles', rating: 86 },
  { id: 'ai_5', name: 'Barcelona Tiki-Taka', rating: 89 },
  { id: 'ai_6', name: 'Arsenal Invincibles 04', rating: 85 },
  { id: 'ai_7', name: 'Inter Milan Treble', rating: 84 },
  { id: 'ai_8', name: 'Juventus Bianconeri', rating: 83 },
  { id: 'ai_9', name: 'Borussia Dortmund Yellow', rating: 81 },
  { id: 'ai_10', name: 'Atletico Madrid Grit', rating: 82 },
  { id: 'ai_11', name: 'Ajax Amsterdam 95', rating: 80 },
  { id: 'ai_12', name: 'Porto Dragons 04', rating: 79 },
  { id: 'ai_13', name: 'Valencia Los Che', rating: 78 },
  { id: 'ai_14', name: 'Lazio Roman Eagles', rating: 78 },
  { id: 'ai_15', name: 'Sevilla FC Masters', rating: 76 },
  { id: 'ai_16', name: 'Napoli Diego Era', rating: 77 },
  { id: 'ai_17', name: 'Lyon 7-in-a-row', rating: 76 },
  { id: 'ai_18', name: 'Monaco Starlets 17', rating: 75 },
  { id: 'ai_19', name: 'Villarreal Yellow Sub', rating: 74 },
  { id: 'ai_20', name: 'Bayer Leverkusen Inv', rating: 77 }
];

export function simulateMatch(
  userTeam: Club,
  opponentName: string,
  opponentRating: number,
  isHome: boolean,
  tactics: DynastyState['tactics']
): { homeScore: number; awayScore: number; events: MatchEvent[] } {
  const userSquadRating = calculateSquadRating(userTeam.squad);
  
  let userPower = userSquadRating;
  if (isHome) userPower += 4; // home advantage

  // Tactics modifier
  if (tactics.mentality === 'Attacking') userPower += 3;
  if (tactics.mentality === 'Defensive') userPower -= 2;
  if (tactics.pressing === 'High') userPower += 2;

  const diff = userPower - opponentRating;
  const baseLambdaUser = 1.4 + diff * 0.05;
  const baseLambdaOpp = 1.3 - diff * 0.05;

  const lambdaUser = Math.max(0.2, baseLambdaUser);
  const lambdaOpp = Math.max(0.2, baseLambdaOpp);

  // Poisson generator
  const getPoisson = (lambda: number) => {
    let L = Math.exp(-lambda);
    let k = 0;
    let p = 1;
    do {
      k++;
      p *= Math.random();
    } while (p > L);
    return k - 1;
  };

  const userGoals = getPoisson(lambdaUser);
  const oppGoals = getPoisson(lambdaOpp);

  const homeScore = isHome ? userGoals : oppGoals;
  const awayScore = isHome ? oppGoals : userGoals;

  const events: MatchEvent[] = [];
  const possibleMinutes = [12, 24, 38, 45, 53, 67, 74, 82, 89];

  // Generate goal events
  for (let i = 0; i < homeScore; i++) {
    const min = possibleMinutes[Math.floor(Math.random() * possibleMinutes.length)] + Math.floor(Math.random() * 3);
    const scorers = userTeam.squad.filter(p => ['ST', 'LW', 'RW', 'CAM', 'CM'].includes(p.position));
    const scorer = scorers.length > 0 ? scorers[Math.floor(Math.random() * scorers.length)].name : 'Star Striker';
    events.push({
      minute: Math.min(90, min + i),
      type: 'goal',
      player: isHome ? scorer : `${opponentName} Forward`,
      team: 'home',
      description: `GOAL! ${isHome ? scorer : `${opponentName} Forward`} scores with a clinical finish!`
    });
  }

  for (let i = 0; i < awayScore; i++) {
    const min = possibleMinutes[Math.floor(Math.random() * possibleMinutes.length)] + Math.floor(Math.random() * 3);
    const scorers = userTeam.squad.filter(p => ['ST', 'LW', 'RW', 'CAM', 'CM'].includes(p.position));
    const scorer = scorers.length > 0 ? scorers[Math.floor(Math.random() * scorers.length)].name : 'Away Star';
    const awayScorer = !isHome ? scorer : `${opponentName} Striker`;
    events.push({
      minute: Math.min(90, min + i),
      type: 'goal',
      player: awayScorer,
      team: 'away',
      description: `GOAL! ${awayScorer} finds the net!`
    });
  }

  // Sort events by minute
  events.sort((a, b) => a.minute - b.minute);

  return { homeScore, awayScore, events };
}

export function processPlayerProgressionAndRetirements(squad: Player[]): { updatedSquad: Player[]; retiredPlayers: Player[]; progressedSummary: string[] } {
  const updatedSquad: Player[] = [];
  const retiredPlayers: Player[] = [];
  const progressedSummary: string[] = [];

  for (const player of squad) {
    let newOvr = player.overall;
    let newAge = player.age + 1;
    let retired = false;

    // Retirement logic: rising probability curve starting around 34
    if (newAge >= 33) {
      const retireChance = (newAge - 33) * 0.25 + (100 - player.overall) * 0.05;
      if (Math.random() < retireChance || newAge >= 38) {
        retired = true;
      }
    }

    if (retired) {
      retiredPlayers.push(player);
      progressedSummary.push(`${player.name} (${player.age} yrs, OVR ${player.overall}) has retired from professional football.`);
      continue;
    }

    // Development / Decline
    if (newAge <= 23) {
      // Young player development towards potential
      if (player.overall < player.potential) {
        const growth = Math.random() < 0.7 ? Math.floor(Math.random() * 3) + 1 : 0;
        newOvr = Math.min(player.potential, player.overall + growth);
        if (growth > 0) {
          progressedSummary.push(`${player.name} developed rapidly, gaining +${growth} OVR (now ${newOvr}).`);
        }
      }
    } else if (newAge >= 30) {
      // Aging decline
      const declineChance = (newAge - 29) * 0.25;
      if (Math.random() < declineChance) {
        const drop = Math.floor(Math.random() * 2) + 1;
        newOvr = Math.max(50, player.overall - drop);
        progressedSummary.push(`${player.name} experienced natural aging decline (-${drop} OVR, now ${newOvr}).`);
      }
    } else {
      // Prime years (24-29)
      if (Math.random() < 0.3 && player.overall < player.potential) {
        newOvr = Math.min(player.potential, player.overall + 1);
        progressedSummary.push(`${player.name} hit peak form and gained +1 OVR (now ${newOvr}).`);
      }
    }

    updatedSquad.push({
      ...player,
      age: newAge,
      overall: newOvr,
      potential: Math.max(newOvr, player.potential),
      contractYearsLeft: Math.max(0, player.contractYearsLeft - 1),
      goalsThisSeason: 0,
      assistsThisSeason: 0,
      matchesPlayedThisSeason: 0
    });
  }

  return { updatedSquad, retiredPlayers, progressedSummary };
}
