import React from 'react';
import './QuoteSection.css';

const QuoteSection = ({ onBackClick }) => {
  return (
    <section className="quote-section">
      <div className="quote-container">
        <div className="animated-circle">
          <div className="circle-inner">
            <h2 className="quote-text">
              It's 2025, why isn't it normal to 
              talk about how you feel, 
              mentally and sexually?
            </h2>
          </div>
          {/* Optional back button - you can remove this if not needed */}
          <button className="back-button" onClick={onBackClick}>
            ← Back
          </button>
        </div>
      </div>
    </section>
  );
};

export default QuoteSection;