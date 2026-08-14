export type Position = 'GK' | 'CB' | 'LB' | 'RB' | 'CDM' | 'CM' | 'CAM' | 'LW' | 'RW' | 'ST';

export type ReputationTier = 'Elite' | 'Strong' | 'Mid-table' | 'Relegation-threatened' | 'Lower-league';

export interface Player {
  id: string;
  name: string;
  position: Position;
  overall: number; // 1-99
  age: number;
  potential: number; // ceiling 1-99
  wage: number; // weekly wage in thousands (£)
  value: number; // transfer value in millions (£)
  contractYearsLeft: number;
  form: number; // -10 to +10
  morale: number; // 0 to 100
  isCaptainEligible: boolean;
  goalsThisSeason?: number;
  assistsThisSeason?: number;
  matchesPlayedThisSeason?: number;
}

export interface Club {
  id: string;
  name: string;
  shortName: string;
  era: string; // e.g. "1999/00 Era"
  reputationTier: ReputationTier;
  reputation: number; // 1-100
  budget: number; // transfer budget in millions (£)
  wageBudget: number; // weekly wage budget in thousands (£)
  squad: Player[];
  primaryColor: string;
  secondaryColor: string;
}

export type ObjectiveType = 'league_position' | 'avoid_relegation' | 'cup_run' | 'european_qualification' | 'financial';

export interface BoardObjective {
  id: string;
  type: ObjectiveType;
  description: string;
  target: number | string;
  weight: number; // 0 to 1, all objectives sum to 1
  met: boolean | null; // null until season ends
  progressText?: string;
}

export interface SeasonResult {
  seasonNumber: number;
  seasonYear: string;
  clubName: string;
  leaguePosition: number;
  matchesPlayed: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  points: number;
  cupResults: { competition: string; roundReached: string; winner?: boolean }[];
  objectivesMet: BoardObjective[];
  boardVerdict: 'retained' | 'warned' | 'sacked';
  boardConfidence: number; // 0-100
  trophiesWon: string[];
}

export interface MatchEvent {
  minute: number;
  type: 'goal' | 'yellow_card' | 'red_card' | 'substitution' | 'injury' | 'save' | 'miss';
  player: string;
  team: 'home' | 'away';
  description: string;
}

export interface MatchFixture {
  id: string;
  matchday: number;
  homeTeamId: string;
  homeTeamName: string;
  awayTeamId: string;
  awayTeamName: string;
  isHome: boolean;
  competition: 'League' | 'Domestic Cup' | 'Continental Cup';
  homeScore?: number;
  awayScore?: number;
  events: MatchEvent[];
  played: boolean;
  userControlled: boolean;
}

export interface LeagueTableRow {
  teamId: string;
  teamName: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  points: number;
  form: ('W' | 'D' | 'L')[];
}

export interface CupMatchup {
  id: string;
  round: string;
  homeTeam: string;
  awayTeam: string;
  homeScore?: number;
  awayScore?: number;
  winner?: string;
  played: boolean;
}

export type GamePhase =
  | 'wheel_spin'
  | 'draft'
  | 'hub'
  | 'match'
  | 'transfer_window'
  | 'end_of_season'
  | 'end_of_dynasty';

export interface DynastyState {
  managerName: string;
  club: Club;
  currentSeason: number; // 1 to 10
  currentSeasonYear: string; // e.g. "2026/27"
  boardConfidence: number; // 0 to 100
  seasonHistory: SeasonResult[];
  currentObjectives: BoardObjective[];
  fixtures: MatchFixture[];
  leagueTable: LeagueTableRow[];
  currentMatchday: number;
  transferWindowOpen: boolean;
  transferWindowType: 'summer' | 'winter';
  formation: '4-3-3' | '4-4-2' | '3-5-2' | '4-2-3-1';
  tactics: {
    mentality: 'Attacking' | 'Balanced' | 'Defensive';
    pressing: 'High' | 'Normal' | 'Low';
    passing: 'Direct' | 'Mixed' | 'Short';
  };
  captainId: string | null;
  trophyCabinet: { season: number; trophy: string }[];
  isSacked: boolean;
  isCompleted: boolean;
}

export interface TransferListing {
  id: string;
  player: Player;
  askingPrice: number;
  clubOrigin: string;
}
