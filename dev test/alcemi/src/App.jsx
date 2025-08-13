import React, { useState } from "react";
import "./index.css";
import Bluemodel from "./Bluemodel"; // ✅ variable name starts uppercase

export default function App() {
  const [open, setOpen] = useState(false);
  const [buttonVisible, setButtonVisible] = useState(true);

  const handleAIClick = () => {
    setOpen(true);
    setButtonVisible(false);
  };

  const handleClose = () => {
    setOpen(false);
    setButtonVisible(true);
  };

  return (
    <div className="app" role="main">
      {/* AI Search Button - only visible when buttonVisible is true */}
      {buttonVisible && (
        <button
          className="ai-search-btn"
          onClick={handleAIClick}
          aria-label="Open AI powered search"
        >
          <span className="icon" aria-hidden>
            🔍
          </span>
          <span>AI powered search</span>
        </button>
      )}

      {/* Blue Modal */}
      <Bluemodel isOpen={open} onClose={handleClose} />
    </div>
  );
}
