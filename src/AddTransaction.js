import React, { useState } from 'react';
import { ref, set, push } from 'firebase/database';
import database from './firebase';
import './styles.css';

function AddTransaction() {
  const [income, setIncome] = useState('');
  const [spent, setSpent] = useState('');
  const [reason, setReason] = useState('');
  const [transactions, setTransactions] = useState([]);
  const [message, setMessage] = useState('');

  const handleIncomeSave = () => {
    if (!income || income <= 0) return alert("Enter valid income");
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) return;
    const userRef = ref(database, `transactions/${currentUser}`);
    set(userRef, {
      salary: parseInt(income),
      spent: 0,
      reason: 'Initial Setup',
    });
    setMessage("Income updated successfully");
  };

  const handleTransactionSubmit = (e) => {
    e.preventDefault();
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser || !spent || !reason) return alert("Fill all fields");

    const tRef = ref(database, `transactions/${currentUser}/expenses`);
    const transaction = { amount: parseInt(spent), reason, date: new Date().toISOString() };
    push(tRef, transaction);
    setTransactions([...transactions, transaction]);
    setSpent('');
    setReason('');
    setMessage("Transaction added!");
  };

  const totalSpent = transactions.reduce((sum, t) => sum + t.amount, 0);
  const remaining = income - totalSpent;

  return (
    <>
      <nav>
        <h2>FinanceAdvisor AI</h2>
        <ul>
          <li><a href="/dashboard">Home</a></li>
          <li><a href="/dashboard/add">Add Transaction</a></li>
          <li><a href="#">Help</a></li>
          <li><a href="#">About Us</a></li>
          <li><a href="/">Logout</a></li>
        </ul>
      </nav>

      <section className="welcome-section">
        <div className="welcome-text">
          <h2>Update Monthly Income</h2>
          <input type="number" value={income} onChange={e => setIncome(e.target.value)} placeholder="Enter your income" />
          <button onClick={handleIncomeSave}>Save Income</button>

          <h2>Add a Transaction</h2>
          <form onSubmit={handleTransactionSubmit}>
            <input type="number" value={spent} onChange={e => setSpent(e.target.value)} placeholder="Amount spent" required />
            <input type="text" value={reason} onChange={e => setReason(e.target.value)} placeholder="Reason" required />
            <button type="submit">Add Transaction</button>
          </form>

          {message && <p style={{ color: 'green' }}>{message}</p>}

          <div className="summary-box">
            <h3>💰 Income: ₹{income}</h3>
            <h3>💸 Spent: ₹{totalSpent}</h3>
            <h3>🏦 Remaining: ₹{remaining}</h3>
          </div>
        </div>
      </section>
    </>
  );
}

export default AddTransaction;
