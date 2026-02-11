import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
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
import { Pencil, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useWaveData } from '../../store/WaveDataContext';
import { BetEntry } from '../../store/types';
import { toast } from 'sonner';

interface BetEntryListProps {
  entries: BetEntry[];
  onEdit: (entry: BetEntry) => void;
}

export default function BetEntryList({ entries, onEdit }: BetEntryListProps) {
  const { deleteBetEntry } = useWaveData();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleDelete = () => {
    if (deleteId) {
      deleteBetEntry(deleteId);
      toast.success('Bet entry deleted successfully');
      setDeleteId(null);
    }
  };

  if (entries.length === 0) {
    return <div className="text-center py-8 text-muted-foreground">No bet entries yet</div>;
  }

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Favorite Team</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Rate</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Bookie</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {entries.map((entry) => (
              <TableRow key={entry.id}>
                <TableCell className="font-medium">{entry.favoriteTeam}</TableCell>
                <TableCell>
                  <Badge variant={entry.betType === 'lagaya' ? 'default' : 'secondary'}>
                    {entry.betType}
                  </Badge>
                </TableCell>
                <TableCell>{entry.rate}</TableCell>
                <TableCell>₹{entry.amount.toLocaleString('en-IN')}</TableCell>
                <TableCell>{entry.bookieName}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon" onClick={() => onEdit(entry)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => setDeleteId(entry.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Bet Entry</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this bet entry? This action cannot be undone.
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
