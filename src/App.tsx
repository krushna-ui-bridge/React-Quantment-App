import React, { useState } from "react";
import { Header } from "./components/common/Header";
import { CategorySelector } from "./components/features/CategorySelector";
import { ActionTabs, type ActionType } from "./components/features/ActionTabs";
import { Converter } from "./components/features/Converter";
import { Arithmetic } from "./components/features/Arithmetic";
import type { UnitCategory } from "./types";

import "./index.css";

/**
 * Root application component that wires together the header, category
 * selector, action tabs, and the active calculation view.
 */
const App: React.FC = () => {
  const [currentCategory] = useState<UnitCategory>("length");
  const [currentAction] = useState<ActionType>("comparison");

  return (
    <div>
      <Header />
      <main className="container">
        <CategorySelector selectedCategory={currentCategory} />

        <ActionTabs />

        {currentAction === "arithmetic" ? (
          <Arithmetic category={currentCategory} />
        ) : (
          <Converter  />
        )}
      </main>
    </div>
  );
};

export default App;
