import React, { useState, useEffect } from 'react';
import './features.css';

export default function TaxBillTools() {
  const stored = JSON.parse(localStorage.getItem('bills')) || [];
  const [bills, setBills] = useState(stored);

  useEffect(() => {
    localStorage.setItem('bills', JSON.stringify(bills));
  }, [bills]);

  const addBill = () => {
    const name = prompt('Bill name?');
    const due = prompt('Due date (YYYY-MM-DD)?');
    const amount = parseInt(prompt('Amount?'), 10);
    if (name && due && amount) {
      setBills(prev => [...prev, { name, due, amount }]);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="feature-section">
      <h2>🧾 Tax & Bill Tracker</h2>
      <button className="primary-btn" onClick={addBill}>+ Add Bill</button>
      <div className="feature-grid">
        {bills.map((b, i) => {
          const isMissed = today > b.due;
          const isUpcoming = today <= b.due && new Date(b.due) - new Date(today) < 7 * 86400000;
          return (
            <div key={i} className={`feature-card-box ${isMissed ? 'missed' : isUpcoming ? 'upcoming' : ''}`}>
              <h4>{b.name}</h4>
              <p>Amount: ₹{b.amount}</p>
              <p>Due: {b.due}</p>
              {isMissed && <span className="label red">Missed</span>}
              {isUpcoming && !isMissed && <span className="label orange">Upcoming</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
