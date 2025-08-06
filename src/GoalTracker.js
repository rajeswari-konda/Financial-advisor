import React, { useState, useEffect } from 'react';
import './features.css';

export default function GoalTracker() {
  const stored = JSON.parse(localStorage.getItem('goals')) || [];
  const [goals, setGoals] = useState(stored);

  useEffect(() => {
    localStorage.setItem('goals', JSON.stringify(goals));
  }, [goals]);

  const addGoal = () => {
    const name = prompt('Goal name?');
    const target = parseInt(prompt('Target amount?'), 10);
    if (name && target) {
      setGoals(prev => [...prev, { name, target, saved: 0 }]);
    }
  };

  const updateSaved = (i) => {
    const more = parseInt(prompt('Amount to add?'), 10);
    if (!isNaN(more)) {
      setGoals(prev => {
        const copy = [...prev];
        copy[i].saved += more;
        return copy;
      });
    }
  };

  return (
    <div className="feature-section">
      <h2>🎯 Goal Tracker</h2>
      <button className="primary-btn" onClick={addGoal}>+ New Goal</button>
      <div className="feature-grid">
        {goals.map((g, i) => {
          const pct = ((g.saved / g.target) * 100).toFixed(1);
          return (
            <div key={i} className="feature-card-box">
              <h4>{g.name}</h4>
              <p><strong>Saved:</strong> ₹{g.saved} / ₹{g.target}</p>
              <div className="progress-bar">
                <div className="filled" style={{ width: `${pct}%` }}></div>
              </div>
              <p className="percent-text">{pct}% achieved</p>
              <button onClick={() => updateSaved(i)}>+ Add Saving</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
