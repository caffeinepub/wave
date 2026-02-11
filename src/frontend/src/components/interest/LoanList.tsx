import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Pencil, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useWaveData } from '../../store/WaveDataContext';
import { Loan } from '../../store/types';
import { toast } from 'sonner';
import LoanRemindersSchedule from './LoanRemindersSchedule';

interface LoanListProps {
  loans: Loan[];
  onEdit: (loan: Loan) => void;
}

export default function LoanList({ loans, onEdit }: LoanListProps) {
  const { deleteLoan } = useWaveData();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleDelete = () => {
    if (deleteId) {
      deleteLoan(deleteId);
      toast.success('Loan deleted successfully');
      setDeleteId(null);
    }
  };

  if (loans.length === 0) {
    return <div className="text-center py-8 text-muted-foreground">No loans recorded yet</div>;
  }

  return (
    <>
      <div className="space-y-6">
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Lender</TableHead>
                <TableHead>Collateral</TableHead>
                <TableHead>Principal</TableHead>
                <TableHead>Tenure</TableHead>
                <TableHead>Rate</TableHead>
                <TableHead>Disbursement</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loans.map((loan) => (
                <TableRow key={loan.id}>
                  <TableCell className="font-medium">{loan.lenderName}</TableCell>
                  <TableCell>{loan.collateral}</TableCell>
                  <TableCell>₹{loan.principalAmount.toLocaleString('en-IN')}</TableCell>
                  <TableCell>
                    {loan.tenureValue} {loan.tenureUnit}
                  </TableCell>
                  <TableCell>{loan.interestRate}%</TableCell>
                  <TableCell>
                    {loan.disbursementDate
                      ? new Date(loan.disbursementDate).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })
                      : '-'}
                  </TableCell>
                  <TableCell>
                    <Badge variant={loan.status === 'pending' ? 'default' : 'secondary'}>
                      {loan.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" onClick={() => onEdit(loan)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => setDeleteId(loan.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {loans.map((loan) => (
          <LoanRemindersSchedule key={loan.id} loan={loan} />
        ))}
      </div>

      <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Loan</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this loan? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
