import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loan } from '../../store/types';
import { calculateInterestEarned, calculateMoneyInFlow } from '../../lib/interestCalculations';
import { DollarSign, Wallet } from 'lucide-react';

interface InterestInsightsProps {
  loans: Loan[];
}

export default function InterestInsights({ loans }: InterestInsightsProps) {
  const interestEarned = calculateInterestEarned(loans);
  const moneyInFlow = calculateMoneyInFlow(loans);

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Interest Earned</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            ₹{interestEarned.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Total interest from all loans
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Money in Flow</CardTitle>
          <Wallet className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            ₹{moneyInFlow.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Principal currently outstanding
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
