import { BetEntry, Match } from '../store/types';

export interface TeamPL {
  team1Amount: number;
  team2Amount: number;
}

export function calculateEntryPL(entry: BetEntry, match: Match): TeamPL {
  const isFavTeam1 = entry.favoriteTeam === match.team1;
  
  if (entry.betType === 'lagaya') {
    const winAmount = (entry.rate - 1) * entry.amount;
    const loseAmount = -entry.amount;
    
    return {
      team1Amount: isFavTeam1 ? winAmount : loseAmount,
      team2Amount: isFavTeam1 ? loseAmount : winAmount,
    };
  } else {
    // khaya
    const winAmount = entry.amount;
    const loseAmount = -(entry.rate - 1) * entry.amount;
    
    return {
      team1Amount: isFavTeam1 ? loseAmount : winAmount,
      team2Amount: isFavTeam1 ? winAmount : loseAmount,
    };
  }
}

export function calculateMatchPL(entries: BetEntry[], match: Match): TeamPL {
  return entries.reduce(
    (total, entry) => {
      const entryPL = calculateEntryPL(entry, match);
      return {
        team1Amount: total.team1Amount + entryPL.team1Amount,
        team2Amount: total.team2Amount + entryPL.team2Amount,
      };
    },
    { team1Amount: 0, team2Amount: 0 }
  );
}

export interface BookieSummary {
  bookieName: string;
  team1Amount: number;
  team2Amount: number;
}

export function calculateBookieSummaries(entries: BetEntry[], match: Match): BookieSummary[] {
  const bookieMap = new Map<string, TeamPL>();
  
  entries.forEach((entry) => {
    const entryPL = calculateEntryPL(entry, match);
    const existing = bookieMap.get(entry.bookieName) || { team1Amount: 0, team2Amount: 0 };
    bookieMap.set(entry.bookieName, {
      team1Amount: existing.team1Amount + entryPL.team1Amount,
      team2Amount: existing.team2Amount + entryPL.team2Amount,
    });
  });
  
  return Array.from(bookieMap.entries()).map(([bookieName, pl]) => ({
    bookieName,
    ...pl,
  }));
}
