import React from 'react';
import type { UnitCategory } from '../../types';

/**
 * Props for the CategorySelector component.
 */
interface CategorySelectorProps {
    selectedCategory: UnitCategory;
}

const categories: { id: UnitCategory; label: string; icon: string }[] = [
    { id: 'length', label: 'Length', icon: 'https://img.icons8.com/color/50/ruler.png' },
    { id: 'weight', label: 'Weight', icon: 'https://img.icons8.com/color/50/scales.png' },
    { id: 'temperature', label: 'Temperature', icon: 'https://img.icons8.com/color/50/thermometer.png' },
    { id: 'volume', label: 'Volume', icon: 'https://img.icons8.com/color/50/measuring-cup.png' },
];

/**
 * Allows the user to pick which measurement category (length, weight,
 * temperature, volume) they want to work with.
 */
export const CategorySelector: React.FC<CategorySelectorProps> = ({ selectedCategory }) => {
    return (
        <section className="selection-section">
            <h2>CHOOSE TYPE</h2>
            <div className="category-grid" id="categoryGrid">
                {categories.map((cat) => (
                    <div
                        key={cat.id}
                        className={`category-card ${selectedCategory === cat.id ? 'active' : ''}`}
                        data-category={cat.id}
                    >
                        <div className="icon-box">
                            <img src={cat.icon} alt={cat.label} />
                        </div>
                        <span>{cat.label}</span>
                    </div>
                ))}
            </div>
        </section>
    );
};
