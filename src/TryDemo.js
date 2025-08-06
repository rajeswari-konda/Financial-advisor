import React, { useState } from 'react';
import './styles.css';

export default function TryDemo({ setActiveSection }) {
  const [demoIncome, setDemoIncome] = useState(50000);
  const [demoTransactions, setDemoTransactions] = useState([
    { amount: 10000, reason: 'Rent' },
    { amount: 2000, reason: 'Groceries' },
    { amount: 1500, reason: 'Movies' }
  ]);
  const [demoGoals, setDemoGoals] = useState([
    { name: 'Laptop', target: 10000, saved: 6000 },
    { name: 'Emergency Fund', target: 25000, saved: 5000 }
  ]);
  const [amount, setAmount] = useState('');
  const [reason, setReason] = useState('');

  const totalSpent = demoTransactions.reduce((sum, t) => sum + parseInt(t.amount), 0);
  const remaining = demoIncome - totalSpent;

  const handleAddTransaction = (e) => {
    e.preventDefault();
    if (!amount || !reason) return alert("Please enter both amount and reason.");
    const newTxn = { amount: parseInt(amount), reason };
    setDemoTransactions([...demoTransactions, newTxn]);
    setAmount('');
    setReason('');
  };

  const addGoal = () => {
    const name = prompt("Goal name?");
    const target = parseInt(prompt("Target amount?"), 10);
    if (name && target) {
      setDemoGoals([...demoGoals, { name, target, saved: 0 }]);
    }
  };

  const addSaving = (index) => {
    const amount = parseInt(prompt("Add amount to saving:"), 10);
    if (!isNaN(amount)) {
      const updated = [...demoGoals];
      updated[index].saved += amount;
      setDemoGoals(updated);
    }
  };

  return (
    <section className="try-demo">
      <h2>🚀 Try Demo</h2>
      <p>Interact with a simulated financial dashboard.</p>

      {/* Income and Spending */}
      <div className="demo-card">
        <h3>💰 Income & Spending</h3>
        <p><strong>Demo Income:</strong> ₹{demoIncome}</p>
        <p><strong>Total Spent:</strong> ₹{totalSpent}</p>
        <p><strong>Remaining:</strong> ₹{remaining}</p>
      </div>

      {/* Add Transaction */}
      <div className="demo-card">
        <h3>➕ Add Transaction</h3>
        <form onSubmit={handleAddTransaction}>
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={e => setAmount(e.target.value)}
          />
          <input
            type="text"
            placeholder="Reason"
            value={reason}
            onChange={e => setReason(e.target.value)}
          />
          <button type="submit">Add</button>
        </form>

        {demoTransactions.length > 0 && (
          <ul style={{ marginTop: '1rem' }}>
            {demoTransactions.map((t, idx) => (
              <li key={idx}>₹{t.amount} – {t.reason}</li>
            ))}
          </ul>
        )}
      </div>

      {/* Savings Goals */}
      <div className="demo-card">
        <h3>🎯 Savings Goals</h3>
        <button onClick={addGoal}>+ Add Goal</button>
        {demoGoals.map((goal, idx) => {
          const pct = ((goal.saved / goal.target) * 100).toFixed(1);
          return (
            <div key={idx}>
              <p>{goal.name}: ₹{goal.saved} / ₹{goal.target} ({pct}%)</p>
              <div className="progress-bar">
                <div className="filled" style={{ width: `${pct}%` }}></div>
              </div>
              <button onClick={() => addSaving(idx)}>+ Add Saving</button>
            </div>
          );
        })}
      </div>

      {/* Emergency Mode Preview */}
      <div className="demo-card">
        <h3>🛡 Emergency Mode</h3>
        <p>Daily Budget in Emergency: ₹800</p>
        <p>Non-essentials paused: ❌ Movies, ❌ Dining</p>
      </div>

      {/* Return to real dashboard */}
      <button className="try-demo-button" onClick={() => setActiveSection('home')}>
        🎯 Start Real Dashboard
      </button>
    </section>
  );
}
