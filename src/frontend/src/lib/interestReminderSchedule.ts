import { Loan } from '../store/types';

export interface ReminderItem {
  dueDate: Date;
  amount: number;
  period: number;
}

export function generateReminderSchedule(loan: Loan): ReminderItem[] {
  if (!loan.disbursementDate) {
    return [];
  }

  const disbursementDate = new Date(loan.disbursementDate);
  const tenureInMonths = loan.tenureUnit === 'years' ? loan.tenureValue * 12 : loan.tenureValue;
  
  // Calculate interest per period (monthly)
  const monthlyInterestRate = loan.interestRate / 100 / 12;
  const interestPerMonth = loan.principalAmount * monthlyInterestRate;

  const reminders: ReminderItem[] = [];

  for (let i = 1; i <= tenureInMonths; i++) {
    const dueDate = new Date(disbursementDate);
    dueDate.setMonth(dueDate.getMonth() + i);
    
    reminders.push({
      dueDate,
      amount: interestPerMonth,
      period: i,
    });
  }

  return reminders;
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
