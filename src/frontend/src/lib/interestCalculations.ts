import { Loan } from '../store/types';

export function calculateInterestEarned(loans: Loan[]): number {
  return loans.reduce((total, loan) => {
    const tenureInYears = loan.tenureUnit === 'years' ? loan.tenureValue : loan.tenureValue / 12;
    const interest = (loan.principalAmount * loan.interestRate * tenureInYears) / 100;
    return total + interest;
  }, 0);
}

export function calculateMoneyInFlow(loans: Loan[]): number {
  return loans
    .filter((loan) => loan.status === 'pending' || loan.status === 'approved')
    .reduce((total, loan) => total + loan.principalAmount, 0);
}
