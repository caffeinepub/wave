import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Calendar, AlertCircle } from 'lucide-react';
import { Loan } from '../../store/types';
import { generateReminderSchedule, formatINR, formatDate } from '../../lib/interestReminderSchedule';

interface LoanRemindersScheduleProps {
  loan: Loan;
}

export default function LoanRemindersSchedule({ loan }: LoanRemindersScheduleProps) {
  if (!loan.disbursementDate) {
    return (
      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          Please set the loan disbursement date to view the collection schedule.
        </AlertDescription>
      </Alert>
    );
  }

  const schedule = generateReminderSchedule(loan);

  if (schedule.length === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Collection Schedule
        </CardTitle>
        <CardDescription>
          Interest collection reminders for {loan.lenderName}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Period</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead className="text-right">Amount to Collect</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {schedule.map((item) => (
                <TableRow key={item.period}>
                  <TableCell className="font-medium">Month {item.period}</TableCell>
                  <TableCell>{formatDate(item.dueDate)}</TableCell>
                  <TableCell className="text-right font-semibold text-primary">
                    {formatINR(item.amount)}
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
