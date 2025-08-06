import React from 'react';
import './SummaryCards.css';

function SummaryCards({ income = 0, spent = 0 }) {
  const remaining = income - spent;

  return (
    <div className="summary-cards">
      <div className="card summary">
        💰 <strong>Income</strong>
        <p>₹{income}</p>
      </div>
      <div className="card summary">
        💸 <strong>Spent</strong>
        <p>₹{spent}</p>
      </div>
      <div className="card summary">
        🏦 <strong>Remaining</strong>
        <p>₹{remaining >= 0 ? remaining : 0}</p>
      </div>
    </div>
  );
}

export default SummaryCards;
