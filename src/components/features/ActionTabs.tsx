import React from "react";

export type ActionType = "comparison" | "conversion" | "arithmetic";

/**
 * Props for the ActionTabs component.
 */
interface ActionTabsProps {
}

/**
 * Renders tab-like buttons that let the user switch between comparison,
 * conversion and arithmetic modes.
 */
export const ActionTabs: React.FC<ActionTabsProps> = () => {
  return (
    <section className="selection-section">
      <h2>CHOOSE ACTION</h2>
      <div className="action-tabs">
        <button  className="action-btn active"
        >
          Comparison
        </button>
        <button className="action-btn">Conversion</button>
        <button className="action-btn">Arithmetic</button>
      </div>
    </section>
  );
};
