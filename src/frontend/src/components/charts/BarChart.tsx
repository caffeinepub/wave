import { MatchSummary } from '../../lib/dashboardInsights';

interface BarChartProps {
  data: MatchSummary[];
}

export default function BarChart({ data }: BarChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex h-[300px] items-center justify-center text-muted-foreground">
        No data to display
      </div>
    );
  }

  const maxAbsValue = Math.max(
    ...data.flatMap((match) => [Math.abs(match.team1PL), Math.abs(match.team2PL)])
  );

  const scale = maxAbsValue > 0 ? 100 / maxAbsValue : 1;

  return (
    <div className="space-y-6">
      {data.map((match) => (
        <div key={match.matchId} className="space-y-2">
          <div className="text-sm font-medium">{match.matchName}</div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-24 text-xs text-muted-foreground truncate">{match.team1}</div>
              <div className="flex-1 h-6 bg-muted rounded-sm overflow-hidden">
                <div
                  className={`h-full ${
                    match.team1PL >= 0 ? 'bg-green-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${Math.abs(match.team1PL) * scale}%` }}
                />
              </div>
              <div className={`w-20 text-xs font-medium text-right ${
                match.team1PL >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
              }`}>
                {match.team1PL >= 0 ? '+' : '-'}₹{Math.abs(match.team1PL).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-24 text-xs text-muted-foreground truncate">{match.team2}</div>
              <div className="flex-1 h-6 bg-muted rounded-sm overflow-hidden">
                <div
                  className={`h-full ${
                    match.team2PL >= 0 ? 'bg-green-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${Math.abs(match.team2PL) * scale}%` }}
                />
              </div>
              <div className={`w-20 text-xs font-medium text-right ${
                match.team2PL >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
              }`}>
                {match.team2PL >= 0 ? '+' : '-'}₹{Math.abs(match.team2PL).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
