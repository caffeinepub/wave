export const SCHEMA_VERSION = '1.1.0';

export type TenureUnit = 'months' | 'years';
export type LoanStatus = 'pending' | 'approved' | 'completed' | 'defaulted';

export interface Loan {
  id: string;
  lenderName: string;
  collateral: string;
  collateralInformation: string;
  principalAmount: number;
  tenureValue: number;
  tenureUnit: TenureUnit;
  interestRate: number;
  status: LoanStatus;
  disbursementDate?: string;
  createdAt: number;
}

export interface Property {
  id: string;
  details: string;
  address: string;
  purchasePrice: number;
  dateOfAcquisition: string;
  createdAt: number;
}

export type MatchType = 'T20' | 'ODI';
export type BetType = 'khaya' | 'lagaya';

export interface Match {
  id: string;
  matchType: MatchType;
  team1: string;
  team2: string;
  createdAt: number;
  declaredWinner?: string;
  winnerDeclaredAt?: number;
}

export interface BetEntry {
  id: string;
  matchId: string;
  favoriteTeam: string;
  rate: number;
  betType: BetType;
  amount: number;
  bookieName: string;
  createdAt: number;
}

export interface CashflowRecord {
  id: string;
  matchId: string;
  bookieName: string;
  realizedAmount: number;
  createdAt: number;
}

export interface WaveData {
  schemaVersion: string;
  loans: Loan[];
  properties: Property[];
  matches: Match[];
  betEntries: BetEntry[];
  cashflowRecords: CashflowRecord[];
}
