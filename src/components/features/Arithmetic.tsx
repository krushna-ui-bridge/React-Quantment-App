import React from 'react';
import type { UnitCategory } from '../../types';

/**
 * Props for the Arithmetic component.
 */
interface ArithmeticProps {
    category: UnitCategory;
}

/**
 * Arithmetic UI shell for performing operations on values in different units.
 * TODO: Implement state and logic for interactive arithmetic.
 */
export const Arithmetic: React.FC<ArithmeticProps> = () => {

    return (
        <section className="conversion-section">
            <div className="conversion-card">
                <div className="input-group" style={{ zIndex: 20 }}>
                    <label>VALUE 1</label>
                    <input
                        type="number"
                        step="any"
                        value="1" // TODO: Make dynamic
                        readOnly // TODO: Add onChange
                    />
                    <div className="custom-dropdown">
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

                <div className="operator-group" style={{ zIndex: 120 }}>
                    <div className="custom-dropdown operator-dropdown">
                        <div className="dropdown-header circular-header">
                            <span>+</span> {/* TODO: Dynamic operator */}
                        </div>
                        <div className="dropdown-options circular-options">
                            {/* TODO: Map over operators */}
                            <div className="option-item active">+</div>
                            <div className="option-item">-</div>
                            <div className="option-item">×</div>
                            <div className="option-item">÷</div>
                        </div>
                    </div>
                </div>

                <div className="input-group" style={{ zIndex: 10 }}>
                    <label>VALUE 2</label>
                    <input
                        type="number"
                        step="any"
                        value="1" // TODO: Make dynamic
                        readOnly // TODO: Add onChange
                    />
                    <div className="custom-dropdown">
                        <div className="dropdown-header">
                            <span>Unit2</span> {/* TODO: Dynamic unit */}
                            <span className="arrow">▲</span>
                        </div>
                        <div className="dropdown-options">
                            {/* TODO: Map over units */}
                            <div className="option-item">Unit1</div>
                            <div className="option-item active">Unit2</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="result-card">
                <label>RESULT</label>
                <div className="result-box">
                    <span>0</span> {/* TODO: Dynamic result */}
                    <div className="result-unit-dropdown" style={{ zIndex: 5 }}>
                        <div className="custom-dropdown">
                            <div className="dropdown-header">
                                <span>Unit1</span> {/* TODO: Dynamic result unit */}
                                <span className="arrow">▲</span>
                            </div>
                            <div className="dropdown-options">
                                {/* TODO: Map over units */}
                                <div className="option-item active">Unit1</div>
                                <div className="option-item">Unit2</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
