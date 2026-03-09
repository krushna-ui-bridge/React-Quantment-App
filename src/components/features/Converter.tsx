import React from 'react';

/**
 * Props for the Converter component.
 */
interface ConverterProps {
}

/**
 * Unit converter UI shell for a single measurement category.
 * TODO: Implement state and logic for interactive conversion.
 */
export const Converter: React.FC<ConverterProps> = () => {

    return (
        <section className="conversion-section">
            <div className="conversion-card" style={{ display: 'flex', gap: '2rem' }}>
                <div className="input-group" style={{ zIndex: 20 }}>
                    <label>FROM</label>
                    <input
                        type="number"
                        step="any"
                        value="1" // TODO: Make dynamic
                        readOnly // TODO: Add onChange
                    />
                    <div
                        className="custom-dropdown"
                        // TODO: Add onClick to toggle dropdown
                    >
                        <div className="dropdown-header">
                            <span>Unit1</span> {/* TODO: Dynamic unit */}
                            <span className="arrow">▲</span>
                        </div>
                        <div className="dropdown-options">
                            {/* TODO: Map over units */}
                            <div className="option-item active">Unit1</div>
                            <div className="option-item">Unit2</div>
                        </div>
                    </div>
                </div>

                <div className="input-group" style={{ zIndex: 10 }}>
                    <label>TO</label>
                    <input
                        type="text"
                        value="0.00" // TODO: Dynamic output
                        readOnly
                    />
                    <div
                        className="custom-dropdown"
                        // TODO: Add onClick to toggle dropdown
                    >
                        <div className="dropdown-header">
                            <span>Unit2</span> {/* TODO: Dynamic unit */}
                            <span className="arrow">▲</span>
                        </div>
                        <div className={`dropdown-options`}>
                            {/* TODO: Map over units */}
                            <div className="option-item">Unit1</div>
                            <div className="option-item active">Unit2</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
