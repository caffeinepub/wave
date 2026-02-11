import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Trophy, TrendingUp, TrendingDown } from 'lucide-react';
import { Match, BetEntry } from '../../store/types';
import { calculateMatchPL, calculateEntryPL, calculateBookieSummaries } from '../../lib/matchPlCalculations';

interface PostMatchSummaryCardProps {
  match: Match;
  entries: BetEntry[];
}

function formatAmount(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

function getAmountColor(amount: number): string {
  if (amount > 0) return 'text-success';
  if (amount < 0) return 'text-destructive';
  return 'text-muted-foreground';
}

export default function PostMatchSummaryCard({ match, entries }: PostMatchSummaryCardProps) {
  if (!match.declaredWinner) {
    return null;
  }

  const matchPL = calculateMatchPL(entries, match);
  const bookieSummaries = calculateBookieSummaries(entries, match);
  
  const realizedPL = match.declaredWinner === match.team1 ? matchPL.team1Amount : matchPL.team2Amount;
  const isProfit = realizedPL > 0;

  return (
    <div className="space-y-6">
      {/* Realized Result */}
      <Alert className={isProfit ? 'border-success bg-success/10' : 'border-destructive bg-destructive/10'}>
        <Trophy className="h-5 w-5" />
        <AlertTitle className="text-lg font-semibold">Realized Result</AlertTitle>
        <AlertDescription className="mt-2 space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-sm">Winner:</span>
            <Badge variant="default" className="text-base">
              {match.declaredWinner}
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm">Realized P/L:</span>
            <span className={`text-xl font-bold ${getAmountColor(realizedPL)}`}>
              {isProfit ? <TrendingUp className="inline h-5 w-5 mr-1" /> : <TrendingDown className="inline h-5 w-5 mr-1" />}
              {formatAmount(realizedPL)}
            </span>
          </div>
        </AlertDescription>
      </Alert>

      {/* Final P/L Under Both Teams */}
      <Card>
        <CardHeader>
          <CardTitle>Final P/L Under Both Teams</CardTitle>
          <CardDescription>
            Hypothetical outcomes for both teams (realized outcome highlighted)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Team</TableHead>
                <TableHead className="text-right">P/L Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow className={match.declaredWinner === match.team1 ? 'bg-muted/50' : ''}>
                <TableCell className="font-medium">
                  {match.team1}
                  {match.declaredWinner === match.team1 && (
                    <Badge variant="default" className="ml-2">
                      <Trophy className="mr-1 h-3 w-3" />
                      Winner
                    </Badge>
                  )}
                </TableCell>
                <TableCell className={`text-right font-semibold ${getAmountColor(matchPL.team1Amount)}`}>
                  {formatAmount(matchPL.team1Amount)}
                </TableCell>
              </TableRow>
              <TableRow className={match.declaredWinner === match.team2 ? 'bg-muted/50' : ''}>
                <TableCell className="font-medium">
                  {match.team2}
                  {match.declaredWinner === match.team2 && (
                    <Badge variant="default" className="ml-2">
                      <Trophy className="mr-1 h-3 w-3" />
                      Winner
                    </Badge>
                  )}
                </TableCell>
                <TableCell className={`text-right font-semibold ${getAmountColor(matchPL.team2Amount)}`}>
                  {formatAmount(matchPL.team2Amount)}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Match Entries Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Match Entries Breakdown</CardTitle>
          <CardDescription>
            Per-entry P/L under both teams with realized outcome highlighted
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Favorite Team</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Rate</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Bookie</TableHead>
                <TableHead className="text-right">If {match.team1} Wins</TableHead>
                <TableHead className="text-right">If {match.team2} Wins</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {entries.map((entry) => {
                const entryPL = calculateEntryPL(entry, match);
                const realizedEntryPL = match.declaredWinner === match.team1 ? entryPL.team1Amount : entryPL.team2Amount;
                
                return (
                  <TableRow key={entry.id} className={realizedEntryPL !== 0 ? 'bg-muted/30' : ''}>
                    <TableCell className="font-medium">{entry.favoriteTeam}</TableCell>
                    <TableCell>
                      <Badge variant={entry.betType === 'lagaya' ? 'default' : 'secondary'}>
                        {entry.betType}
                      </Badge>
                    </TableCell>
                    <TableCell>{entry.rate.toFixed(2)}</TableCell>
                    <TableCell>{formatAmount(entry.amount)}</TableCell>
                    <TableCell>{entry.bookieName}</TableCell>
                    <TableCell className={`text-right ${match.declaredWinner === match.team1 ? 'font-bold' : ''} ${getAmountColor(entryPL.team1Amount)}`}>
                      {match.declaredWinner === match.team1 && (
                        <Trophy className="inline h-3 w-3 mr-1" />
                      )}
                      {formatAmount(entryPL.team1Amount)}
                    </TableCell>
                    <TableCell className={`text-right ${match.declaredWinner === match.team2 ? 'font-bold' : ''} ${getAmountColor(entryPL.team2Amount)}`}>
                      {match.declaredWinner === match.team2 && (
                        <Trophy className="inline h-3 w-3 mr-1" />
                      )}
                      {formatAmount(entryPL.team2Amount)}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Bookie Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Bookie Breakdown</CardTitle>
          <CardDescription>
            Per-bookie aggregated P/L with realized outcome highlighted
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Bookie Name</TableHead>
                <TableHead className="text-right">If {match.team1} Wins</TableHead>
                <TableHead className="text-right">If {match.team2} Wins</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bookieSummaries.map((bookie) => {
                const realizedBookiePL = match.declaredWinner === match.team1 ? bookie.team1Amount : bookie.team2Amount;
                
                return (
                  <TableRow key={bookie.bookieName} className={realizedBookiePL !== 0 ? 'bg-muted/30' : ''}>
                    <TableCell className="font-medium">{bookie.bookieName}</TableCell>
                    <TableCell className={`text-right ${match.declaredWinner === match.team1 ? 'font-bold' : ''} ${getAmountColor(bookie.team1Amount)}`}>
                      {match.declaredWinner === match.team1 && (
                        <Trophy className="inline h-3 w-3 mr-1" />
                      )}
                      {formatAmount(bookie.team1Amount)}
                    </TableCell>
                    <TableCell className={`text-right ${match.declaredWinner === match.team2 ? 'font-bold' : ''} ${getAmountColor(bookie.team2Amount)}`}>
                      {match.declaredWinner === match.team2 && (
                        <Trophy className="inline h-3 w-3 mr-1" />
                      )}
                      {formatAmount(bookie.team2Amount)}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
