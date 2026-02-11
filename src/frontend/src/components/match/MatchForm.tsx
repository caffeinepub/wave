import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useWaveData } from '../../store/WaveDataContext';
import { MatchType } from '../../store/types';
import { toast } from 'sonner';

export default function MatchForm() {
  const { addMatch } = useWaveData();
  
  const [formData, setFormData] = useState({
    matchType: 'T20' as MatchType,
    team1: '',
    team2: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.team1 || !formData.team2) {
      toast.error('Please enter both team names');
      return;
    }

    addMatch(formData);
    toast.success('Match created successfully');

    setFormData({
      matchType: 'T20',
      team1: '',
      team2: '',
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="matchType">Match Type *</Label>
        <Select value={formData.matchType} onValueChange={(value: MatchType) => setFormData({ ...formData, matchType: value })}>
          <SelectTrigger id="matchType">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="T20">T20</SelectItem>
            <SelectItem value="ODI">ODI</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="team1">Team 1 Name *</Label>
        <Input
          id="team1"
          value={formData.team1}
          onChange={(e) => setFormData({ ...formData, team1: e.target.value })}
          placeholder="Enter team 1 name"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="team2">Team 2 Name *</Label>
        <Input
          id="team2"
          value={formData.team2}
          onChange={(e) => setFormData({ ...formData, team2: e.target.value })}
          placeholder="Enter team 2 name"
        />
      </div>

      <Button type="submit">Create Match</Button>
    </form>
  );
}
