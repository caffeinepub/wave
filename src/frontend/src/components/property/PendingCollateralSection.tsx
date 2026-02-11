import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loan } from '../../store/types';
import { Info } from 'lucide-react';

interface PendingCollateralSectionProps {
  loans: Loan[];
}

export default function PendingCollateralSection({ loans }: PendingCollateralSectionProps) {
  const pendingLoans = loans.filter((loan) => loan.status === 'pending');

  return (
    <Card>
      <CardHeader>
        <CardTitle>Land Acquired as Collateral (Pending Loans)</CardTitle>
        <CardDescription>Collateral from loans that are currently pending</CardDescription>
      </CardHeader>
      <CardContent>
        <Alert className="mb-4">
          <Info className="h-4 w-4" />
          <AlertDescription>
            This section displays collateral details from loans marked as "pending". When a loan status changes, it will be removed from this list.
          </AlertDescription>
        </Alert>

        {pendingLoans.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No pending loans with collateral
          </div>
        ) : (
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Lender Name</TableHead>
                  <TableHead>Collateral</TableHead>
                  <TableHead>Collateral Information</TableHead>
                  <TableHead>Principal Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendingLoans.map((loan) => (
                  <TableRow key={loan.id}>
                    <TableCell className="font-medium">{loan.lenderName}</TableCell>
                    <TableCell>{loan.collateral}</TableCell>
                    <TableCell>{loan.collateralInformation || '-'}</TableCell>
                    <TableCell>₹{loan.principalAmount.toLocaleString('en-IN')}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
