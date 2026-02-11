import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useWaveData } from '../../store/WaveDataContext';
import { Loan, TenureUnit, LoanStatus } from '../../store/types';
import { toast } from 'sonner';

interface LoanFormProps {
  loan?: Loan | null;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export default function LoanForm({ loan, onSuccess, onCancel }: LoanFormProps) {
  const { addLoan, updateLoan } = useWaveData();
  
  const [formData, setFormData] = useState({
    lenderName: '',
    collateral: '',
    collateralInformation: '',
    principalAmount: '',
    tenureValue: '',
    tenureUnit: 'months' as TenureUnit,
    interestRate: '',
    status: 'pending' as LoanStatus,
    disbursementDate: '',
  });

  useEffect(() => {
    if (loan) {
      setFormData({
        lenderName: loan.lenderName,
        collateral: loan.collateral,
        collateralInformation: loan.collateralInformation,
        principalAmount: loan.principalAmount.toString(),
        tenureValue: loan.tenureValue.toString(),
        tenureUnit: loan.tenureUnit,
        interestRate: loan.interestRate.toString(),
        status: loan.status,
        disbursementDate: loan.disbursementDate || '',
      });
    }
  }, [loan]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.lenderName || !formData.collateral || !formData.principalAmount || !formData.tenureValue || !formData.interestRate || !formData.disbursementDate) {
      toast.error('Please fill in all required fields');
      return;
    }

    const principalAmount = parseFloat(formData.principalAmount);
    const tenureValue = parseFloat(formData.tenureValue);
    const interestRate = parseFloat(formData.interestRate);

    if (isNaN(principalAmount) || principalAmount <= 0) {
      toast.error('Principal amount must be a positive number');
      return;
    }

    if (isNaN(tenureValue) || tenureValue <= 0) {
      toast.error('Tenure must be a positive number');
      return;
    }

    if (isNaN(interestRate) || interestRate <= 0) {
      toast.error('Interest rate must be a positive number');
      return;
    }

    const loanData = {
      lenderName: formData.lenderName,
      collateral: formData.collateral,
      collateralInformation: formData.collateralInformation,
      principalAmount,
      tenureValue,
      tenureUnit: formData.tenureUnit,
      interestRate,
      status: formData.status,
      disbursementDate: formData.disbursementDate,
    };

    if (loan) {
      updateLoan(loan.id, loanData);
      toast.success('Loan updated successfully');
    } else {
      addLoan(loanData);
      toast.success('Loan added successfully');
    }

    setFormData({
      lenderName: '',
      collateral: '',
      collateralInformation: '',
      principalAmount: '',
      tenureValue: '',
      tenureUnit: 'months',
      interestRate: '',
      status: 'pending',
      disbursementDate: '',
    });

    onSuccess?.();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="lenderName">Lender's Name *</Label>
          <Input
            id="lenderName"
            value={formData.lenderName}
            onChange={(e) => setFormData({ ...formData, lenderName: e.target.value })}
            placeholder="Enter lender's name"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="collateral">Collateral *</Label>
          <Input
            id="collateral"
            value={formData.collateral}
            onChange={(e) => setFormData({ ...formData, collateral: e.target.value })}
            placeholder="e.g., Land, Property"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="collateralInformation">Collateral Information</Label>
        <Textarea
          id="collateralInformation"
          value={formData.collateralInformation}
          onChange={(e) => setFormData({ ...formData, collateralInformation: e.target.value })}
          placeholder="Additional details about the collateral"
          rows={3}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="principalAmount">Principal Amount (₹) *</Label>
          <Input
            id="principalAmount"
            type="number"
            step="0.01"
            value={formData.principalAmount}
            onChange={(e) => setFormData({ ...formData, principalAmount: e.target.value })}
            placeholder="0.00"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="interestRate">Interest Rate (%) *</Label>
          <Input
            id="interestRate"
            type="number"
            step="0.01"
            value={formData.interestRate}
            onChange={(e) => setFormData({ ...formData, interestRate: e.target.value })}
            placeholder="0.00"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="tenureValue">Tenure *</Label>
          <Input
            id="tenureValue"
            type="number"
            step="0.01"
            value={formData.tenureValue}
            onChange={(e) => setFormData({ ...formData, tenureValue: e.target.value })}
            placeholder="0"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="tenureUnit">Tenure Unit *</Label>
          <Select value={formData.tenureUnit} onValueChange={(value: TenureUnit) => setFormData({ ...formData, tenureUnit: value })}>
            <SelectTrigger id="tenureUnit">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="months">Months</SelectItem>
              <SelectItem value="years">Years</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="disbursementDate">Loan Disbursement Date *</Label>
        <Input
          id="disbursementDate"
          type="date"
          value={formData.disbursementDate}
          onChange={(e) => setFormData({ ...formData, disbursementDate: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="status">Loan Status</Label>
        <Select value={formData.status} onValueChange={(value: LoanStatus) => setFormData({ ...formData, status: value })}>
          <SelectTrigger id="status">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="approved">Approved</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="defaulted">Defaulted</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex gap-2">
        <Button type="submit">{loan ? 'Update Loan' : 'Add Loan'}</Button>
        {loan && onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
