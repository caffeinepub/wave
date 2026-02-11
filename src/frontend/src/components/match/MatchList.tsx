import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Match } from '../../store/types';
import { Trash2 } from 'lucide-react';
import { useWaveData } from '../../store/WaveDataContext';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useState } from 'react';
import { toast } from 'sonner';

interface MatchListProps {
  matches: Match[];
  selectedMatchId?: string;
  onSelect: (match: Match) => void;
}

export default function MatchList({ matches, selectedMatchId, onSelect }: MatchListProps) {
  const { deleteMatch } = useWaveData();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleDelete = () => {
    if (deleteId) {
      deleteMatch(deleteId);
      toast.success('Match deleted successfully');
      setDeleteId(null);
    }
  };

  if (matches.length === 0) {
    return <div className="text-center py-8 text-muted-foreground">No matches created yet</div>;
  }

  return (
    <>
      <ScrollArea className="h-[300px]">
        <div className="space-y-2">
          {matches.map((match) => (
            <div
              key={match.id}
              className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-colors ${
                selectedMatchId === match.id ? 'bg-accent' : 'hover:bg-accent/50'
              }`}
              onClick={() => onSelect(match)}
            >
              <div className="flex-1">
                <div className="font-medium">
                  {match.team1} vs {match.team2}
                </div>
                <Badge variant="outline" className="mt-1">
                  {match.matchType}
                </Badge>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={(e) => {
                  e.stopPropagation();
                  setDeleteId(match.id);
                }}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      </ScrollArea>

      <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Match</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this match? All associated bet entries will also be deleted. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
