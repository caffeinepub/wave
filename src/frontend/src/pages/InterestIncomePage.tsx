import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useWaveData } from '../store/WaveDataContext';
import LoanForm from '../components/interest/LoanForm';
import LoanList from '../components/interest/LoanList';
import InterestInsights from '../components/interest/InterestInsights';
import { Loan } from '../store/types';

export default function InterestIncomePage() {
  const { data } = useWaveData();
  const [editingLoan, setEditingLoan] = useState<Loan | null>(null);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Interest Income</h1>
        <p className="text-muted-foreground">Manage loans and track interest earnings</p>
      </div>

      <InterestInsights loans={data.loans} />

      <Card>
        <CardHeader>
          <CardTitle>{editingLoan ? 'Edit Loan' : 'Add New Loan'}</CardTitle>
          <CardDescription>Enter loan details to track interest income</CardDescription>
        </CardHeader>
        <CardContent>
          <LoanForm
            loan={editingLoan}
            onSuccess={() => setEditingLoan(null)}
            onCancel={() => setEditingLoan(null)}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Loan Records</CardTitle>
          <CardDescription>All tracked loans</CardDescription>
        </CardHeader>
        <CardContent>
          <LoanList loans={data.loans} onEdit={setEditingLoan} />
        </CardContent>
      </Card>
    </div>
  );
}
