import { WaveData, SCHEMA_VERSION } from './types';

export interface ValidationResult {
  success: boolean;
  error?: string;
}

export function validateImportData(data: unknown): ValidationResult {
  if (!data || typeof data !== 'object') {
    return { success: false, error: 'Invalid data format: expected an object' };
  }

  const d = data as Partial<WaveData>;

  if (!d.schemaVersion) {
    return { success: false, error: 'Missing schemaVersion field' };
  }

  if (d.schemaVersion !== SCHEMA_VERSION) {
    return {
      success: false,
      error: `Incompatible schema version: expected ${SCHEMA_VERSION}, got ${d.schemaVersion}`,
    };
  }

  if (!Array.isArray(d.loans)) {
    return { success: false, error: 'Invalid or missing loans array' };
  }

  if (!Array.isArray(d.properties)) {
    return { success: false, error: 'Invalid or missing properties array' };
  }

  if (!Array.isArray(d.matches)) {
    return { success: false, error: 'Invalid or missing matches array' };
  }

  if (!Array.isArray(d.betEntries)) {
    return { success: false, error: 'Invalid or missing betEntries array' };
  }

  if (!Array.isArray(d.cashflowRecords)) {
    return { success: false, error: 'Invalid or missing cashflowRecords array' };
  }

  return { success: true };
}
