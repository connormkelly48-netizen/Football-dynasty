import { Club, ReputationTier, Player, Position } from '../types';
import { FIRST_NAMES, LAST_NAMES, CITIES } from './namesData';

export interface ClubTemplate {
  id: string;
  name: string;
  shortName: string;
  era: string;
  league: string;
  reputationTier: ReputationTier;
  reputation: number;
  budget: number; // in millions
  wageBudget: number; // in thousands per week
  primaryColor: string;
  secondaryColor: string;
}

export const CLUB_TEMPLATES: ClubTemplate[] = [
  // Elite Tier
  {
    id: 'west_london_blues',
    name: 'West London Blues',
    shortName: 'WLB',
    era: '2004/05 Era',
    league: 'Premier Division',
    reputationTier: 'Elite',
    reputation: 92,
    budget: 85,
    wageBudget: 2400,
    primaryColor: '#034694',
    secondaryColor: '#DBA111'
  },
  {
    id: 'north_rhine_fc',
    name: 'FC Rhenish',
    shortName: 'RHE',
    era: '2012/13 Era',
    league: 'Premier Division',
    reputationTier: 'Elite',
    reputation: 90,
    budget: 75,
    wageBudget: 2200,
    primaryColor: '#D00000',
    secondaryColor: '#FFFFFF'
  },
  {
    id: 'capital_spain_cf',
    name: 'Madrid Capital CF',
    shortName: 'MCC',
    era: '2016/17 Era',
    league: 'Premier Division',
    reputationTier: 'Elite',
    reputation: 96,
    budget: 110,
    wageBudget: 3000,
    primaryColor: '#FEBE10',
    secondaryColor: '#00529F'
  },
  {
    id: 'catalonia_fc',
    name: 'Catalonia FC',
    shortName: 'CAT',
    era: '2010/11 Era',
    league: 'Premier Division',
    reputationTier: 'Elite',
    reputation: 95,
    budget: 95,
    wageBudget: 2800,
    primaryColor: '#A50044',
    secondaryColor: '#004D98'
  },
  {
    id: 'piemonte_calcio',
    name: 'Piemonte Athletic',
    shortName: 'PIA',
    era: '1997/98 Era',
    league: 'Premier Division',
    reputationTier: 'Elite',
    reputation: 89,
    budget: 70,
    wageBudget: 2000,
    primaryColor: '#000000',
    secondaryColor: '#FFFFFF'
  },
  {
    id: 'milano_red_black',
    name: 'Milano AC',
    shortName: 'MAC',
    era: '2006/07 Era',
    league: 'Premier Division',
    reputationTier: 'Elite',
    reputation: 91,
    budget: 80,
    wageBudget: 2300,
    primaryColor: '#FB1818',
    secondaryColor: '#000000'
  },
  {
    id: 'bavaria_munich_18',
    name: 'FC Bavaria',
    shortName: 'BAV',
    era: '2019/20 Era',
    league: 'Premier Division',
    reputationTier: 'Elite',
    reputation: 93,
    budget: 90,
    wageBudget: 2600,
    primaryColor: '#DC052D',
    secondaryColor: '#0066B2'
  },
  {
    id: 'paris_fc_star',
    name: 'Paris United',
    shortName: 'PAR',
    era: '2021/22 Era',
    league: 'Premier Division',
    reputationTier: 'Elite',
    reputation: 90,
    budget: 120,
    wageBudget: 3200,
    primaryColor: '#004170',
    secondaryColor: '#DA291C'
  },

  // Strong Tier
  {
    id: 'north_london_red',
    name: 'North London Red',
    shortName: 'NLR',
    era: '2003/04 Era',
    league: 'Premier Division',
    reputationTier: 'Strong',
    reputation: 84,
    budget: 45,
    wageBudget: 1500,
    primaryColor: '#EF0107',
    secondaryColor: '#FFFFFF'
  },
  {
    id: 'merseyside_red',
    name: 'Merseyside Reds',
    shortName: 'MSR',
    era: '2019/20 Era',
    league: 'Premier Division',
    reputationTier: 'Strong',
    reputation: 86,
    budget: 55,
    wageBudget: 1700,
    primaryColor: '#C8102E',
    secondaryColor: '#00B0B9'
  },
  {
    id: 'west_rhine_dort',
    name: 'BV Westphalia',
    shortName: 'WES',
    era: '2011/12 Era',
    league: 'Premier Division',
    reputationTier: 'Strong',
    reputation: 82,
    budget: 40,
    wageBudget: 1300,
    primaryColor: '#FDE100',
    secondaryColor: '#000000'
  },
  {
    id: 'atletico_capital',
    name: 'Metropolitan CF',
    shortName: 'MET',
    era: '2013/14 Era',
    league: 'Premier Division',
    reputationTier: 'Strong',
    reputation: 85,
    budget: 50,
    wageBudget: 1600,
    primaryColor: '#CB3524',
    secondaryColor: '#2B3E50'
  },
  {
    id: 'lazio_rome_blue',
    name: 'Tiber Athletic',
    shortName: 'TIB',
    era: '1999/00 Era',
    league: 'Premier Division',
    reputationTier: 'Strong',
    reputation: 81,
    budget: 38,
    wageBudget: 1250,
    primaryColor: '#87CEEB',
    secondaryColor: '#FFFFFF'
  },
  {
    id: 'valencia_bats',
    name: 'Levant CF',
    shortName: 'LEV',
    era: '2003/04 Era',
    league: 'Premier Division',
    reputationTier: 'Strong',
    reputation: 80,
    budget: 35,
    wageBudget: 1100,
    primaryColor: '#FF6600',
    secondaryColor: '#000000'
  },
  {
    id: 'ajax_amsterdam_classic',
    name: 'Amstel FC',
    shortName: 'AMS',
    era: '1994/95 Era',
    league: 'Premier Division',
    reputationTier: 'Strong',
    reputation: 83,
    budget: 30,
    wageBudget: 1000,
    primaryColor: '#D40000',
    secondaryColor: '#FFFFFF'
  },
  {
    id: 'porto_dragons',
    name: 'Lusitania FC',
    shortName: 'LUS',
    era: '2003/04 Era',
    league: 'Premier Division',
    reputationTier: 'Strong',
    reputation: 82,
    budget: 32,
    wageBudget: 1050,
    primaryColor: '#00458C',
    secondaryColor: '#FFFFFF'
  },

  // Mid-table Tier
  {
    id: 'east_midlands_forest',
    name: 'Sherwood Forest FC',
    shortName: 'SHF',
    era: '1979/80 Era',
    league: 'Premier Division',
    reputationTier: 'Mid-table',
    reputation: 73,
    budget: 20,
    wageBudget: 750,
    primaryColor: '#DD0000',
    secondaryColor: '#FFFFFF'
  },
  {
    id: 'yorkshire_united',
    name: 'Yorkshire Whites',
    shortName: 'YRK',
    era: '2000/01 Era',
    league: 'Premier Division',
    reputationTier: 'Mid-table',
    reputation: 74,
    budget: 22,
    wageBudget: 800,
    primaryColor: '#FFFFFF',
    secondaryColor: '#1B2A4A'
  },
  {
    id: 'claret_blue_midlands',
    name: 'Midlands Villa',
    shortName: 'VIL',
    era: '1981/82 Era',
    league: 'Premier Division',
    reputationTier: 'Mid-table',
    reputation: 75,
    budget: 25,
    wageBudget: 850,
    primaryColor: '#670E36',
    secondaryColor: '#95BFE5'
  },
  {
    id: 'hamburg_seaport',
    name: 'Hansa Seaport FC',
    shortName: 'HAN',
    era: '1982/83 Era',
    league: 'Premier Division',
    reputationTier: 'Mid-table',
    reputation: 72,
    budget: 18,
    wageBudget: 700,
    primaryColor: '#E2001A',
    secondaryColor: '#000000'
  },
  {
    id: 'marseille_phoc',
    name: 'Olympique Phocaean',
    shortName: 'PHO',
    era: '1992/93 Era',
    league: 'Premier Division',
    reputationTier: 'Mid-table',
    reputation: 76,
    budget: 28,
    wageBudget: 900,
    primaryColor: '#2893CC',
    secondaryColor: '#FFFFFF'
  },
  {
    id: 'sevilla_andalusia',
    name: 'Hispalis FC',
    shortName: 'HSP',
    era: '2006/07 Era',
    league: 'Premier Division',
    reputationTier: 'Mid-table',
    reputation: 75,
    budget: 24,
    wageBudget: 820,
    primaryColor: '#FFFFFF',
    secondaryColor: '#EF3340'
  },
  {
    id: 'napoli_partenopei',
    name: 'Partenopei Calcio',
    shortName: 'PAR',
    era: '1989/90 Era',
    league: 'Premier Division',
    reputationTier: 'Mid-table',
    reputation: 77,
    budget: 26,
    wageBudget: 880,
    primaryColor: '#0085C7',
    secondaryColor: '#FFFFFF'
  },
  {
    id: 'celtic_glasgow_67',
    name: 'Caledonian Celtic',
    shortName: 'CEL',
    era: '1966/67 Era',
    league: 'Premier Division',
    reputationTier: 'Mid-table',
    reputation: 74,
    budget: 15,
    wageBudget: 650,
    primaryColor: '#018749',
    secondaryColor: '#FFFFFF'
  },

  // Relegation-threatened Tier
  {
    id: 'lancashire_rovers',
    name: 'Lancashire Rovers',
    shortName: 'LNC',
    era: '1994/95 Era',
    league: 'Premier Division',
    reputationTier: 'Relegation-threatened',
    reputation: 66,
    budget: 12,
    wageBudget: 450,
    primaryColor: '#004C97',
    secondaryColor: '#FFFFFF'
  },
  {
    id: 'east_anglia_fc',
    name: 'Suffolk Town',
    shortName: 'SUF',
    era: '2001/02 Era',
    league: 'Premier Division',
    reputationTier: 'Relegation-threatened',
    reputation: 65,
    budget: 10,
    wageBudget: 400,
    primaryColor: '#000080',
    secondaryColor: '#FFFFFF'
  },
  {
    id: 'westhampton_hammers',
    name: 'East London Irons',
    shortName: 'ELI',
    era: '1998/99 Era',
    league: 'Premier Division',
    reputationTier: 'Relegation-threatened',
    reputation: 68,
    budget: 14,
    wageBudget: 500,
    primaryColor: '#7A263A',
    secondaryColor: '#1BB1E7'
  },
  {
    id: 'basque_bilbao_alt',
    name: 'Bilbao Athletic Club',
    shortName: 'BAC',
    era: '2011/12 Era',
    league: 'Premier Division',
    reputationTier: 'Relegation-threatened',
    reputation: 67,
    budget: 11,
    wageBudget: 420,
    primaryColor: '#EE2d24',
    secondaryColor: '#FFFFFF'
  },
  {
    id: 'torino_granata',
    name: 'Torino FC Alt',
    shortName: 'TOR',
    era: '1975/76 Era',
    league: 'Premier Division',
    reputationTier: 'Relegation-threatened',
    reputation: 64,
    budget: 9,
    wageBudget: 380,
    primaryColor: '#8B0000',
    secondaryColor: '#FFFFFF'
  },
  {
    id: 'bremen_river_fc',
    name: 'Weser River FC',
    shortName: 'WES',
    era: '2003/04 Era',
    league: 'Premier Division',
    reputationTier: 'Relegation-threatened',
    reputation: 68,
    budget: 13,
    wageBudget: 480,
    primaryColor: '#009B48',
    secondaryColor: '#FFFFFF'
  },

  // Lower-league Tier
  {
    id: 'south_coast_saints',
    name: 'Solent Saints',
    shortName: 'SOL',
    era: '1983/84 Era',
    league: 'Premier Division',
    reputationTier: 'Lower-league',
    reputation: 58,
    budget: 6,
    wageBudget: 280,
    primaryColor: '#D71920',
    secondaryColor: '#FFFFFF'
  },
  {
    id: 'sheffield_owls',
    name: 'South Yorkshire Wednesday',
    shortName: 'SYW',
    era: '1991/92 Era',
    league: 'Premier Division',
    reputationTier: 'Lower-league',
    reputation: 56,
    budget: 5,
    wageBudget: 250,
    primaryColor: '#003399',
    secondaryColor: '#FFFFFF'
  },
  {
    id: 'lancashire_lads_burn',
    name: 'Pendle Town FC',
    shortName: 'PEN',
    era: '2020/21 Era',
    league: 'Premier Division',
    reputationTier: 'Lower-league',
    reputation: 55,
    budget: 4,
    wageBudget: 220,
    primaryColor: '#6B1D2F',
    secondaryColor: '#90D2ED'
  },
  {
    id: 'derbyshire_rams',
    name: 'Derwent County',
    shortName: 'DCF',
    era: '2006/07 Era',
    league: 'Premier Division',
    reputationTier: 'Lower-league',
    reputation: 57,
    budget: 6,
    wageBudget: 270,
    primaryColor: '#000000',
    secondaryColor: '#FFFFFF'
  }
];

export function generatePlayerPool(tier: ReputationTier): Player[] {
  const positions: Position[] = ['GK', 'CB', 'CB', 'LB', 'RB', 'CDM', 'CM', 'CM', 'CAM', 'LW', 'RW', 'ST', 'ST', 'CB', 'CM', 'ST', 'GK', 'RB', 'LW', 'CAM'];
  
  let minOvr = 68;
  let maxOvr = 82;
  if (tier === 'Elite') { minOvr = 82; maxOvr = 94; }
  else if (tier === 'Strong') { minOvr = 77; maxOvr = 88; }
  else if (tier === 'Mid-table') { minOvr = 72; maxOvr = 82; }
  else if (tier === 'Relegation-threatened') { minOvr = 67; maxOvr = 76; }
  else if (tier === 'Lower-league') { minOvr = 60; maxOvr = 71; }

  const pool: Player[] = [];
  for (let i = 0; i < 45; i++) {
    const pos = positions[Math.floor(Math.random() * positions.length)];
    const ovr = Math.floor(Math.random() * (maxOvr - minOvr + 1)) + minOvr;
    const age = Math.floor(Math.random() * 16) + 19; // 19 to 34
    const potential = Math.min(99, ovr + Math.floor(Math.random() * 8));
    const wage = Math.round(Math.pow(ovr / 75, 3) * 45 + Math.random() * 10);
    const value = Math.round(Math.pow(ovr / 72, 3.5) * 1.5 * 10) / 10;
    
    const firstName = FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)];
    const lastName = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];

    pool.push({
      id: `p_${Math.random().toString(36).substring(2, 9)}`,
      name: `${firstName} ${lastName}`,
      position: pos,
      overall: ovr,
      age: age,
      potential: Math.max(ovr, potential),
      wage: Math.max(2, wage),
      value: Math.max(0.5, value),
      contractYearsLeft: Math.floor(Math.random() * 3) + 1,
      form: Math.floor(Math.random() * 7) - 2, // -2 to +4 initial
      morale: 80 + Math.floor(Math.random() * 20),
      isCaptainEligible: age >= 25 && ovr >= (maxOvr - 4),
      goalsThisSeason: 0,
      assistsThisSeason: 0,
      matchesPlayedThisSeason: 0
    });
  }

  return pool;
}
