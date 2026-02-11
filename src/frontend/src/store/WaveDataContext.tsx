import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { WaveData, Loan, Property, Match, BetEntry } from './types';
import { loadFromStorage, saveToStorage, getEmptyData } from './storage';
import { validateImportData, ValidationResult } from './validation';

interface WaveDataContextValue {
  data: WaveData;
  
  // Loan operations
  addLoan: (loan: Omit<Loan, 'id' | 'createdAt'>) => void;
  updateLoan: (id: string, loan: Partial<Loan>) => void;
  deleteLoan: (id: string) => void;
  
  // Property operations
  addProperty: (property: Omit<Property, 'id' | 'createdAt'>) => void;
  updateProperty: (id: string, property: Partial<Property>) => void;
  deleteProperty: (id: string) => void;
  
  // Match operations
  addMatch: (match: Omit<Match, 'id' | 'createdAt'>) => void;
  updateMatch: (id: string, match: Partial<Match>) => void;
  deleteMatch: (id: string) => void;
  
  // Bet entry operations
  addBetEntry: (entry: Omit<BetEntry, 'id' | 'createdAt'>) => void;
  updateBetEntry: (id: string, entry: Partial<BetEntry>) => void;
  deleteBetEntry: (id: string) => void;
  
  // Data portability
  exportData: () => void;
  importData: (data: unknown) => ValidationResult;
}

const WaveDataContext = createContext<WaveDataContextValue | undefined>(undefined);

export function WaveDataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<WaveData>(() => {
    const stored = loadFromStorage();
    if (stored) {
      // Migration: ensure cashflowRecords exists
      if (!stored.cashflowRecords) {
        stored.cashflowRecords = [];
      }
      // Migration: ensure loans have disbursementDate field (can be undefined)
      stored.loans = stored.loans.map(loan => ({
        ...loan,
        disbursementDate: loan.disbursementDate || undefined,
      }));
      return stored;
    }
    return getEmptyData();
  });

  useEffect(() => {
    saveToStorage(data);
  }, [data]);

  const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  // Loan operations
  const addLoan = (loan: Omit<Loan, 'id' | 'createdAt'>) => {
    setData((prev) => ({
      ...prev,
      loans: [...prev.loans, { ...loan, id: generateId(), createdAt: Date.now() }],
    }));
  };

  const updateLoan = (id: string, updates: Partial<Loan>) => {
    setData((prev) => ({
      ...prev,
      loans: prev.loans.map((loan) => (loan.id === id ? { ...loan, ...updates } : loan)),
    }));
  };

  const deleteLoan = (id: string) => {
    setData((prev) => ({
      ...prev,
      loans: prev.loans.filter((loan) => loan.id !== id),
    }));
  };

  // Property operations
  const addProperty = (property: Omit<Property, 'id' | 'createdAt'>) => {
    setData((prev) => ({
      ...prev,
      properties: [...prev.properties, { ...property, id: generateId(), createdAt: Date.now() }],
    }));
  };

  const updateProperty = (id: string, updates: Partial<Property>) => {
    setData((prev) => ({
      ...prev,
      properties: prev.properties.map((prop) => (prop.id === id ? { ...prop, ...updates } : prop)),
    }));
  };

  const deleteProperty = (id: string) => {
    setData((prev) => ({
      ...prev,
      properties: prev.properties.filter((prop) => prop.id !== id),
    }));
  };

  // Match operations
  const addMatch = (match: Omit<Match, 'id' | 'createdAt'>) => {
    setData((prev) => ({
      ...prev,
      matches: [...prev.matches, { ...match, id: generateId(), createdAt: Date.now() }],
    }));
  };

  const updateMatch = (id: string, updates: Partial<Match>) => {
    setData((prev) => ({
      ...prev,
      matches: prev.matches.map((match) => (match.id === id ? { ...match, ...updates } : match)),
    }));
  };

  const deleteMatch = (id: string) => {
    setData((prev) => ({
      ...prev,
      matches: prev.matches.filter((match) => match.id !== id),
      betEntries: prev.betEntries.filter((entry) => entry.matchId !== id),
    }));
  };

  // Bet entry operations
  const addBetEntry = (entry: Omit<BetEntry, 'id' | 'createdAt'>) => {
    setData((prev) => ({
      ...prev,
      betEntries: [...prev.betEntries, { ...entry, id: generateId(), createdAt: Date.now() }],
    }));
  };

  const updateBetEntry = (id: string, updates: Partial<BetEntry>) => {
    setData((prev) => ({
      ...prev,
      betEntries: prev.betEntries.map((entry) => (entry.id === id ? { ...entry, ...updates } : entry)),
    }));
  };

  const deleteBetEntry = (id: string) => {
    setData((prev) => ({
      ...prev,
      betEntries: prev.betEntries.filter((entry) => entry.id !== id),
    }));
  };

  // Data portability
  const exportData = () => {
    const dataStr = JSON.stringify(data, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `wave-data-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const importData = (importedData: unknown): ValidationResult => {
    const validation = validateImportData(importedData);
    if (!validation.success) {
      return validation;
    }
    setData(importedData as WaveData);
    return { success: true };
  };

  return (
    <WaveDataContext.Provider
      value={{
        data,
        addLoan,
        updateLoan,
        deleteLoan,
        addProperty,
        updateProperty,
        deleteProperty,
        addMatch,
        updateMatch,
        deleteMatch,
        addBetEntry,
        updateBetEntry,
        deleteBetEntry,
        exportData,
        importData,
      }}
    >
      {children}
    </WaveDataContext.Provider>
  );
}

export function useWaveData() {
  const context = useContext(WaveDataContext);
  if (!context) {
    throw new Error('useWaveData must be used within WaveDataProvider');
  }
  return context;
}
