import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useWaveData } from '../store/WaveDataContext';
import { getIncomeBySource, getMatchSummaries } from '../lib/dashboardInsights';
import { calculateInterestEarned, calculateMoneyInFlow } from '../lib/interestCalculations';
import DonutChart from '../components/charts/DonutChart';
import BarChart from '../components/charts/BarChart';
import { DollarSign, TrendingUp, Wallet } from 'lucide-react';

export default function DashboardPage() {
  const { data } = useWaveData();
  
  const incomeBySource = getIncomeBySource(data);
  const matchSummaries = getMatchSummaries(data);
  const interestEarned = calculateInterestEarned(data.loans);
  const moneyInFlow = calculateMoneyInFlow(data.loans);
  
  const totalIncome = incomeBySource.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Overview of your financial activities</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Interest Earned</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{interestEarned.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Money in Flow</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{moneyInFlow.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Income</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{totalIncome.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Income by Source</CardTitle>
            <CardDescription>Distribution of income across different sources</CardDescription>
          </CardHeader>
          <CardContent>
            {incomeBySource.length > 0 && incomeBySource.some(item => item.amount > 0) ? (
              <DonutChart data={incomeBySource} />
            ) : (
              <div className="flex h-[300px] items-center justify-center text-muted-foreground">
                No income data available
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Match P/L Summary</CardTitle>
            <CardDescription>Profit/Loss potential for each match</CardDescription>
          </CardHeader>
          <CardContent>
            {matchSummaries.length > 0 ? (
              <BarChart data={matchSummaries} />
            ) : (
              <div className="flex h-[300px] items-center justify-center text-muted-foreground">
                No match data available
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Active Loans</CardTitle>
            <CardDescription>Current lending portfolio</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{data.loans.filter(l => l.status === 'pending' || l.status === 'approved').length}</div>
            <p className="text-sm text-muted-foreground mt-1">Total loans: {data.loans.length}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Properties</CardTitle>
            <CardDescription>Owned properties</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{data.properties.length}</div>
            <p className="text-sm text-muted-foreground mt-1">Total properties tracked</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
