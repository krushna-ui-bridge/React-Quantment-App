/**
 * High-level measurement domains supported by the application.
 */
export type UnitCategory = 'length' | 'weight' | 'temperature' | 'volume';

/**
 * Mapping of unit display name to its numeric factor relative to a base unit.
 */
export interface UnitConfig {
  [key: string]: number;
}

/**
 * Mapping of category identifier to its unit configuration table.
 */
export interface UnitData {
  [category: string]: UnitConfig;
}
