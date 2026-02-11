import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useWaveData } from '../store/WaveDataContext';
import MatchForm from '../components/match/MatchForm';
import MatchList from '../components/match/MatchList';
import BetEntryForm from '../components/match/BetEntryForm';
import BetEntryList from '../components/match/BetEntryList';
import MatchPLReport from '../components/match/MatchPLReport';
import BookieSummaryTable from '../components/match/BookieSummaryTable';
import DeclareWinnerCard from '../components/match/DeclareWinnerCard';
import PostMatchSummaryCard from '../components/match/PostMatchSummaryCard';
import { Match, BetEntry } from '../store/types';

export default function MatchPLPage() {
  const { data } = useWaveData();
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [editingEntry, setEditingEntry] = useState<BetEntry | null>(null);

  const matchEntries = selectedMatch
    ? data.betEntries.filter((e) => e.matchId === selectedMatch.id)
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Match P/L</h1>
        <p className="text-muted-foreground">Track betting entries and profit/loss</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Create Match</CardTitle>
            <CardDescription>Add a new match to track bets</CardDescription>
          </CardHeader>
          <CardContent>
            <MatchForm />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Matches</CardTitle>
            <CardDescription>Select a match to manage bets</CardDescription>
          </CardHeader>
          <CardContent>
            <MatchList
              matches={data.matches}
              selectedMatchId={selectedMatch?.id}
              onSelect={setSelectedMatch}
            />
          </CardContent>
        </Card>
      </div>

      {selectedMatch && (
        <>
          <Card>
            <CardHeader>
              <CardTitle>
                {selectedMatch.team1} vs {selectedMatch.team2}
              </CardTitle>
              <CardDescription>Add bet entries for this match</CardDescription>
            </CardHeader>
            <CardContent>
              <BetEntryForm
                match={selectedMatch}
                entry={editingEntry}
                onSuccess={() => setEditingEntry(null)}
                onCancel={() => setEditingEntry(null)}
              />
            </CardContent>
          </Card>

          {matchEntries.length > 0 && (
            <>
              {!selectedMatch.declaredWinner && (
                <>
                  <MatchPLReport match={selectedMatch} entries={matchEntries} />
                  <BookieSummaryTable match={selectedMatch} entries={matchEntries} />
                </>
              )}
              
              <DeclareWinnerCard match={selectedMatch} />
              
              {selectedMatch.declaredWinner && (
                <PostMatchSummaryCard match={selectedMatch} entries={matchEntries} />
              )}
            </>
          )}

          <Card>
            <CardHeader>
              <CardTitle>Bet Entries</CardTitle>
              <CardDescription>All bets for this match</CardDescription>
            </CardHeader>
            <CardContent>
              <BetEntryList entries={matchEntries} onEdit={setEditingEntry} />
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
