import { Match, BetEntry } from '../store/types';
import { calculateEntryPL, calculateBookieSummaries } from './matchPlCalculations';

export interface MatchCashflow {
  matchId: string;
  match: Match;
  isFinalized: boolean;
  realizedAmount: number;
  bookieBreakdown: BookieCashflow[];
}

export interface BookieCashflow {
  bookieName: string;
  realizedAmount: number;
}

export interface OverallBookieCashflow {
  bookieName: string;
  totalRealized: number;
}

export function calculateMatchCashflows(
  matches: Match[],
  betEntries: BetEntry[]
): MatchCashflow[] {
  return matches.map((match) => {
    const matchEntries = betEntries.filter((entry) => entry.matchId === match.id);
    const isFinalized = !!match.declaredWinner;

    if (!isFinalized) {
      return {
        matchId: match.id,
        match,
        isFinalized: false,
        realizedAmount: 0,
        bookieBreakdown: [],
      };
    }

    // Calculate per-bookie realized amounts
    const bookieSummaries = calculateBookieSummaries(matchEntries, match);
    const bookieBreakdown: BookieCashflow[] = bookieSummaries.map((summary) => {
      const realizedAmount =
        match.declaredWinner === match.team1 ? summary.team1Amount : summary.team2Amount;
      return {
        bookieName: summary.bookieName,
        realizedAmount,
      };
    });

    const totalRealized = bookieBreakdown.reduce((sum, b) => sum + b.realizedAmount, 0);

    return {
      matchId: match.id,
      match,
      isFinalized: true,
      realizedAmount: totalRealized,
      bookieBreakdown,
    };
  });
}

export function calculateOverallBookieCashflow(
  matchCashflows: MatchCashflow[]
): OverallBookieCashflow[] {
  const bookieMap = new Map<string, number>();

  matchCashflows.forEach((matchCashflow) => {
    if (matchCashflow.isFinalized) {
      matchCashflow.bookieBreakdown.forEach((bookie) => {
        const current = bookieMap.get(bookie.bookieName) || 0;
        bookieMap.set(bookie.bookieName, current + bookie.realizedAmount);
      });
    }
  });

  return Array.from(bookieMap.entries())
    .map(([bookieName, totalRealized]) => ({
      bookieName,
      totalRealized,
    }))
    .sort((a, b) => b.totalRealized - a.totalRealized);
}
