import type { UnitData } from '../types';

/**
 * Lookup table of supported units and their factors relative to a base unit
 * for each measurement category.
 */
export const unitData: UnitData = {
    length: {
        'Kilometer': 1000,
        'Meters': 1,
        'Centimeters': 0.01,
        'Millimeters': 0.001,
        'Mile': 1609.34,
        'Yard': 0.9144,
        'Feet': 0.3048,
        'Inch': 0.0254,
    },
    weight: {
        'Ton': 1000000,
        'Kilogram': 1000,
        'Gram': 1,
        'Pound': 453.592,
        'Ounce': 28.3495,
    },
    volume: {
        'Liter': 1,
        'Milliliter': 0.001,
        'Gallon': 3.78541,
        'Cubic Meter': 1000,
    },
    temperature: {
        'Celsius': 1,
        'Fahrenheit': 1,
        'Kelvin': 1,
    }
};
