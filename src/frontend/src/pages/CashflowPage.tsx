import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import { useWaveData } from '../store/WaveDataContext';
import { calculateMatchCashflows, calculateOverallBookieCashflow } from '../lib/cashflowCalculations';

export default function CashflowPage() {
  const { data } = useWaveData();

  const matchCashflows = calculateMatchCashflows(data.matches, data.betEntries);
  const overallBookieCashflow = calculateOverallBookieCashflow(matchCashflows);

  const finalizedMatches = matchCashflows.filter((mc) => mc.isFinalized);
  const pendingMatches = matchCashflows.filter((mc) => !mc.isFinalized);

  const formatAmount = (amount: number) => {
    const formatted = Math.abs(amount).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    return `₹${formatted}`;
  };

  const getAmountColor = (amount: number) => {
    if (amount > 0) return 'text-green-600 dark:text-green-400';
    if (amount < 0) return 'text-red-600 dark:text-red-400';
    return 'text-muted-foreground';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">CASHFLOW</h1>
        <p className="text-muted-foreground">Realized match outcomes and bookie settlements</p>
      </div>

      {data.matches.length === 0 && (
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            No matches recorded yet. Add matches in the M(P/L) module to see cashflow data.
          </AlertDescription>
        </Alert>
      )}

      {overallBookieCashflow.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Overall by Bookie</CardTitle>
            <CardDescription>
              Aggregated realized amounts across all finalized matches
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Bookie Name</TableHead>
                    <TableHead className="text-right">Total Realized</TableHead>
                    <TableHead className="text-right">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {overallBookieCashflow.map((bookie) => (
                    <TableRow key={bookie.bookieName}>
                      <TableCell className="font-medium">{bookie.bookieName}</TableCell>
                      <TableCell className={`text-right font-semibold ${getAmountColor(bookie.totalRealized)}`}>
                        {formatAmount(bookie.totalRealized)}
                      </TableCell>
                      <TableCell className="text-right">
                        {bookie.totalRealized > 0 ? (
                          <Badge variant="default" className="gap-1">
                            <TrendingUp className="h-3 w-3" />
                            Collect
                          </Badge>
                        ) : bookie.totalRealized < 0 ? (
                          <Badge variant="destructive" className="gap-1">
                            <TrendingDown className="h-3 w-3" />
                            Pay
                          </Badge>
                        ) : (
                          <Badge variant="secondary">Even</Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}

      {finalizedMatches.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Finalized Matches</CardTitle>
            <CardDescription>Matches with declared winners and realized P/L</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {finalizedMatches.map((matchCashflow) => (
              <div key={matchCashflow.matchId} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">
                      {matchCashflow.match.team1} vs {matchCashflow.match.team2}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Winner: {matchCashflow.match.declaredWinner} • {matchCashflow.match.matchType}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Total Realized</p>
                    <p className={`text-lg font-bold ${getAmountColor(matchCashflow.realizedAmount)}`}>
                      {formatAmount(matchCashflow.realizedAmount)}
                    </p>
                  </div>
                </div>

                {matchCashflow.bookieBreakdown.length > 0 && (
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Bookie</TableHead>
                          <TableHead className="text-right">Realized Amount</TableHead>
                          <TableHead className="text-right">Action</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {matchCashflow.bookieBreakdown.map((bookie) => (
                          <TableRow key={bookie.bookieName}>
                            <TableCell className="font-medium">{bookie.bookieName}</TableCell>
                            <TableCell className={`text-right font-semibold ${getAmountColor(bookie.realizedAmount)}`}>
                              {formatAmount(bookie.realizedAmount)}
                            </TableCell>
                            <TableCell className="text-right">
                              {bookie.realizedAmount > 0 ? (
                                <span className="text-sm text-green-600 dark:text-green-400">Collect</span>
                              ) : bookie.realizedAmount < 0 ? (
                                <span className="text-sm text-red-600 dark:text-red-400">Pay</span>
                              ) : (
                                <span className="text-sm text-muted-foreground">Even</span>
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {pendingMatches.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Pending Matches</CardTitle>
            <CardDescription>Matches without declared winners</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {pendingMatches.map((matchCashflow) => (
                <div
                  key={matchCashflow.matchId}
                  className="flex items-center justify-between p-3 rounded-md border"
                >
                  <div>
                    <p className="font-medium">
                      {matchCashflow.match.team1} vs {matchCashflow.match.team2}
                    </p>
                    <p className="text-sm text-muted-foreground">{matchCashflow.match.matchType}</p>
                  </div>
                  <Badge variant="outline">Not Finalized</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
