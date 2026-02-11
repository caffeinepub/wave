import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Match, BetEntry } from '../../store/types';
import { calculateMatchPL } from '../../lib/matchPlCalculations';

interface MatchPLReportProps {
  match: Match;
  entries: BetEntry[];
}

export default function MatchPLReport({ match, entries }: MatchPLReportProps) {
  const pl = calculateMatchPL(entries, match);

  const formatAmount = (amount: number) => {
    const formatted = `₹${Math.abs(amount).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
    return amount >= 0 ? `+${formatted}` : `-${formatted}`;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Match P/L Report</CardTitle>
        <CardDescription>Profit/Loss if each team wins</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="p-4 rounded-lg border">
            <div className="text-sm font-medium text-muted-foreground mb-2">If {match.team1} Wins</div>
            <div
              className={`text-3xl font-bold ${
                pl.team1Amount >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
              }`}
            >
              {formatAmount(pl.team1Amount)}
            </div>
          </div>

          <div className="p-4 rounded-lg border">
            <div className="text-sm font-medium text-muted-foreground mb-2">If {match.team2} Wins</div>
            <div
              className={`text-3xl font-bold ${
                pl.team2Amount >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
              }`}
            >
              {formatAmount(pl.team2Amount)}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
