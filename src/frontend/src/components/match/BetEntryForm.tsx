import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useWaveData } from '../../store/WaveDataContext';
import { Match, BetEntry, BetType } from '../../store/types';
import { toast } from 'sonner';

interface BetEntryFormProps {
  match: Match;
  entry?: BetEntry | null;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export default function BetEntryForm({ match, entry, onSuccess, onCancel }: BetEntryFormProps) {
  const { addBetEntry, updateBetEntry } = useWaveData();
  
  const [formData, setFormData] = useState({
    favoriteTeam: match.team1,
    rate: '',
    betType: 'lagaya' as BetType,
    amount: '',
    bookieName: '',
  });

  useEffect(() => {
    if (entry) {
      setFormData({
        favoriteTeam: entry.favoriteTeam,
        rate: entry.rate.toString(),
        betType: entry.betType,
        amount: entry.amount.toString(),
        bookieName: entry.bookieName,
      });
    }
  }, [entry]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.rate || !formData.amount || !formData.bookieName) {
      toast.error('Please fill in all required fields');
      return;
    }

    const rate = parseFloat(formData.rate);
    const amount = parseFloat(formData.amount);

    if (isNaN(rate) || rate <= 0) {
      toast.error('Rate must be a positive number');
      return;
    }

    if (isNaN(amount) || amount <= 0) {
      toast.error('Amount must be a positive number');
      return;
    }

    const entryData = {
      matchId: match.id,
      favoriteTeam: formData.favoriteTeam,
      rate,
      betType: formData.betType,
      amount,
      bookieName: formData.bookieName,
    };

    if (entry) {
      updateBetEntry(entry.id, entryData);
      toast.success('Bet entry updated successfully');
    } else {
      addBetEntry(entryData);
      toast.success('Bet entry added successfully');
    }

    setFormData({
      favoriteTeam: match.team1,
      rate: '',
      betType: 'lagaya',
      amount: '',
      bookieName: '',
    });

    onSuccess?.();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="favoriteTeam">Favorite Team *</Label>
          <Select value={formData.favoriteTeam} onValueChange={(value) => setFormData({ ...formData, favoriteTeam: value })}>
            <SelectTrigger id="favoriteTeam">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={match.team1}>{match.team1}</SelectItem>
              <SelectItem value={match.team2}>{match.team2}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="betType">Bet Type *</Label>
          <Select value={formData.betType} onValueChange={(value: BetType) => setFormData({ ...formData, betType: value })}>
            <SelectTrigger id="betType">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="lagaya">Lagaya</SelectItem>
              <SelectItem value="khaya">Khaya</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="rate">Rate *</Label>
          <Input
            id="rate"
            type="number"
            step="0.01"
            value={formData.rate}
            onChange={(e) => setFormData({ ...formData, rate: e.target.value })}
            placeholder="e.g., 1.5, 1.72"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="amount">Bet Amount (₹) *</Label>
          <Input
            id="amount"
            type="number"
            step="0.01"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            placeholder="0.00"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="bookieName">Bookie Name *</Label>
        <Input
          id="bookieName"
          value={formData.bookieName}
          onChange={(e) => setFormData({ ...formData, bookieName: e.target.value })}
          placeholder="Enter bookie name"
        />
      </div>

      <div className="flex gap-2">
        <Button type="submit">{entry ? 'Update Entry' : 'Add Entry'}</Button>
        {entry && onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
