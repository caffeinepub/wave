import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Badge } from '@/components/ui/badge';
import { Trophy, X } from 'lucide-react';
import { Match } from '../../store/types';
import { useWaveData } from '../../store/WaveDataContext';
import { toast } from 'sonner';

interface DeclareWinnerCardProps {
  match: Match;
}

export default function DeclareWinnerCard({ match }: DeclareWinnerCardProps) {
  const { updateMatch } = useWaveData();
  const [selectedWinner, setSelectedWinner] = useState<string>(match.declaredWinner || '');

  const handleSaveWinner = () => {
    if (!selectedWinner) {
      toast.error('Please select a winner');
      return;
    }

    if (selectedWinner !== match.team1 && selectedWinner !== match.team2) {
      toast.error('Winner must be one of the two teams in this match');
      return;
    }

    updateMatch(match.id, {
      declaredWinner: selectedWinner,
      winnerDeclaredAt: Date.now(),
    });

    toast.success(`Winner declared: ${selectedWinner}`);
  };

  const handleClearWinner = () => {
    updateMatch(match.id, {
      declaredWinner: undefined,
      winnerDeclaredAt: undefined,
    });
    setSelectedWinner('');
    toast.success('Winner declaration cleared');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Trophy className="h-5 w-5" />
          Declare Winner
        </CardTitle>
        <CardDescription>
          Select the winning team to finalize match results and view realized P/L
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {match.declaredWinner ? (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Current Winner:</span>
              <Badge variant="default" className="text-base">
                <Trophy className="mr-1 h-4 w-4" />
                {match.declaredWinner}
              </Badge>
            </div>
            {match.winnerDeclaredAt && (
              <p className="text-xs text-muted-foreground">
                Declared on {new Date(match.winnerDeclaredAt).toLocaleString()}
              </p>
            )}
            <Button variant="outline" onClick={handleClearWinner} className="w-full">
              <X className="mr-2 h-4 w-4" />
              Clear Winner
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <RadioGroup value={selectedWinner} onValueChange={setSelectedWinner}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value={match.team1} id="team1" />
                <Label htmlFor="team1" className="cursor-pointer">
                  {match.team1}
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value={match.team2} id="team2" />
                <Label htmlFor="team2" className="cursor-pointer">
                  {match.team2}
                </Label>
              </div>
            </RadioGroup>
            <Button onClick={handleSaveWinner} className="w-full" disabled={!selectedWinner}>
              <Trophy className="mr-2 h-4 w-4" />
              Save Winner
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
