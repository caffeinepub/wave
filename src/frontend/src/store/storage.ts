import { WaveData, SCHEMA_VERSION } from './types';

const STORAGE_KEY = 'wave_data';

export function loadFromStorage(): WaveData | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    return JSON.parse(stored);
  } catch (error) {
    console.error('Failed to load data from storage:', error);
    return null;
  }
}

export function saveToStorage(data: WaveData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save data to storage:', error);
  }
}

export function getEmptyData(): WaveData {
  return {
    schemaVersion: SCHEMA_VERSION,
    loans: [],
    properties: [],
    matches: [],
    betEntries: [],
    cashflowRecords: [],
  };
}
