import React, { useState } from "react";


export default function Bluemodel({ isOpen, onClose }) {
  const [selected, setSelected] = useState(null);
  const [text, setText] = useState("");

  if (!isOpen) return null;

  const options = [
    "Product",
    "Information",
    "Support",
    "Brand assets",
    "Consultation",
    "Dresses for summer",
  ];

  const handleTextChange = (e) => {
    const words = e.target.value.trim().split(/\s+/);
    if (words.length <= 100) {
      setText(e.target.value);
    }
  };

  const handleCircleClick = () => {
    console.log("Circle clicked!");
    // Add your click functionality here
  };

  return (
    <div className="modal-overlay">
      <div className="blue-modal">
        <button className="close-btn" onClick={onClose}>×</button>
        <h2>Hello, what are you looking for today?</h2>
        
        <div className="ai-powered-text">AI powered search</div>
        
        <div className="options">
          {options.map((opt) => (
            <button
              key={opt}
              className={selected === opt ? "active" : ""}
              onClick={() => setSelected(opt)}
            >
              {opt}
            </button>
          ))}
        </div>

        {/* Search bar with textarea */}
        <div className="search-bar">
          <textarea
            placeholder="Ask anything..."
            value={text}
            onChange={handleTextChange}
            className="search-textarea"
          />
          <button className="mic-btn"></button>
          <img src="/img/circle.png" alt="Circle" className="circle-decoration" onClick={handleCircleClick} />
        </div>
        
        <div className="logo">
          <img src="/img/isInverted=false.svg" alt="Logo" className="logo-desktop" />
          <img src="/img/isInverted=true.svg" alt="Logo" className="logo-mobile" />
        </div>
      </div>
    </div>
  );
}
