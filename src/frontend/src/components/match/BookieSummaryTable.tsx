import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Match, BetEntry } from '../../store/types';
import { calculateBookieSummaries } from '../../lib/matchPlCalculations';
import { Info } from 'lucide-react';

interface BookieSummaryTableProps {
  match: Match;
  entries: BetEntry[];
}

export default function BookieSummaryTable({ match, entries }: BookieSummaryTableProps) {
  const bookieSummaries = calculateBookieSummaries(entries, match);

  const formatAmount = (amount: number) => {
    const formatted = `₹${Math.abs(amount).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
    return amount >= 0 ? `+${formatted}` : `-${formatted}`;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Bookie Summary</CardTitle>
        <CardDescription>P/L breakdown by bookie</CardDescription>
      </CardHeader>
      <CardContent>
        <Alert className="mb-4">
          <Info className="h-4 w-4" />
          <AlertDescription>
            Each bookie is a counterparty: you pay them if you lose and receive money from them if you win.
          </AlertDescription>
        </Alert>

        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Bookie Name</TableHead>
                <TableHead>If {match.team1} Wins</TableHead>
                <TableHead>If {match.team2} Wins</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bookieSummaries.map((summary) => (
                <TableRow key={summary.bookieName}>
                  <TableCell className="font-medium">{summary.bookieName}</TableCell>
                  <TableCell>
                    <span
                      className={
                        summary.team1Amount >= 0
                          ? 'text-green-600 dark:text-green-400 font-semibold'
                          : 'text-red-600 dark:text-red-400 font-semibold'
                      }
                    >
                      {formatAmount(summary.team1Amount)}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span
                      className={
                        summary.team2Amount >= 0
                          ? 'text-green-600 dark:text-green-400 font-semibold'
                          : 'text-red-600 dark:text-red-400 font-semibold'
                      }
                    >
                      {formatAmount(summary.team2Amount)}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
