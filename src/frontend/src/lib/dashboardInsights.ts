import { WaveData, Match } from '../store/types';
import { calculateInterestEarned } from './interestCalculations';
import { calculateMatchPL } from './matchPlCalculations';

export interface IncomeBySource {
  source: string;
  amount: number;
}

export interface MatchSummary {
  matchId: string;
  matchName: string;
  team1: string;
  team2: string;
  team1PL: number;
  team2PL: number;
}

export function getIncomeBySource(data: WaveData): IncomeBySource[] {
  const interestIncome = calculateInterestEarned(data.loans);
  
  const matchIncomes = data.matches.map((match) => {
    const entries = data.betEntries.filter((e) => e.matchId === match.id);
    const pl = calculateMatchPL(entries, match);
    return {
      matchId: match.id,
      maxProfit: Math.max(pl.team1Amount, pl.team2Amount),
    };
  });
  
  const totalMatchIncome = matchIncomes.reduce((sum, m) => sum + Math.max(0, m.maxProfit), 0);
  
  return [
    { source: 'Interest Income', amount: interestIncome },
    { source: 'Match Betting', amount: totalMatchIncome },
  ];
}

export function getMatchSummaries(data: WaveData): MatchSummary[] {
  return data.matches.map((match) => {
    const entries = data.betEntries.filter((e) => e.matchId === match.id);
    const pl = calculateMatchPL(entries, match);
    
    return {
      matchId: match.id,
      matchName: `${match.team1} vs ${match.team2}`,
      team1: match.team1,
      team2: match.team2,
      team1PL: pl.team1Amount,
      team2PL: pl.team2Amount,
    };
  });
}
