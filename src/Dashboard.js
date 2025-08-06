import React, { useState, useEffect } from 'react';
import './styles.css';
import SummaryCards from './SummaryCards';
import TipsSection from './TipsSection';
import BudgetPlanner from './BudgetPlanner';
import GoalTracker from './GoalTracker';
import TaxBillTools from './TaxBillTools';
import EmergencyMode from './EmergencyMode';
import FeaturesDashboard from './FeaturesDashboard';

import TryDemo from './TryDemo';
import dashboardImg from './assets/finance.png';
import ChatBox from './ChatBox';
import database from './firebase';
import { ref, onValue, set } from 'firebase/database';

function Dashboard() {
  const [currentUser, setCurrentUser] = useState(null);
  const [income, setIncome] = useState('');
  const [transactions, setTransactions] = useState([]);
  const [amount, setAmount] = useState('');
  const [reason, setReason] = useState('');
  const [activeSection, setActiveSection] = useState('home');
  const [isEditingIncome, setIsEditingIncome] = useState(true);
  const [activeFeature, setActiveFeature] = useState(null);
  useEffect(() => {
    const user = localStorage.getItem('currentUser');
    if (!user) {
      window.location.href = "/";
      return;
    }
    setCurrentUser(user);

    const incomeRef = ref(database, `transactions/`);
    onValue(incomeRef, (snapshot) => {
      let totalIncome = 0;
      const allTransactions = [];
      snapshot.forEach(child => {
        const data = child.val();
        if (data && data.salary && data.spent && data.reason) {
          if (child.key === user) {
            totalIncome = data.salary;
          }
          allTransactions.push({
            amount: parseInt(data.spent),
            reason: data.reason,
          });
        }
      });
      if (totalIncome > 0) {
        setIncome(totalIncome);
        setIsEditingIncome(false);
      }
      setTransactions(allTransactions);
    });
  }, []);

  useEffect(() => {
    if (!currentUser) return;
    localStorage.setItem(`income_${currentUser}`, income);
    localStorage.setItem(`transactions_${currentUser}`, JSON.stringify(transactions));
  }, [income, transactions, currentUser]);

  const totalSpent = transactions.reduce((sum, t) => sum + parseInt(t.amount), 0);
  const remaining = income - totalSpent;
  const spentPercentage = income > 0 ? (totalSpent / income) * 100 : 0;

  useEffect(() => {
    if (spentPercentage >= 80) {
      alert(`⚠️ You've spent ${Math.round(spentPercentage)}% of your income.\nRemaining: ₹${remaining}`);
    }
  }, [spentPercentage]);

  const handleIncomeSubmit = (e) => {
    e.preventDefault();
    if (!income || income <= 0) return alert('Enter a valid income.');
    setIsEditingIncome(false);

    if (currentUser) {
      const userRef = ref(database, `transactions/${currentUser}`);
      set(userRef, {
        salary: income,
        spent: 0,
        reason: 'Initial Setup',
      });
    }
  };

  const handleAddTransaction = (e) => {
    e.preventDefault();
    if (!amount || !reason) return alert('Enter both amount and reason.');
    setTransactions(prev => [...prev, { amount: parseInt(amount), reason }]);
    setAmount('');
    setReason('');
  };

  return (
    <>
      <nav>
        <h2>FinanceAdvisor AI</h2>
        <ul>
          <li><button onClick={() => setActiveSection('home')} className="link-button">Home</button></li>
          <li><button onClick={() => setActiveSection('add')} className="link-button">Add Transaction</button></li>
          <li><button onClick={() => setActiveSection('features')} className="link-button">Features</button></li>
          <li><button onClick={() => setActiveSection('demo')} className="link-button">Try Demo</button></li>
          <li><button onClick={() => setActiveSection('chat')} className="link-button">💬 Chat AI</button></li>
          <li><a href="#">Help</a></li>
          <li><a href="/" onClick={() => localStorage.removeItem('currentUser')}>Logout</a></li>
        </ul>
      </nav>

      {/* HOME SECTION */}
      {activeSection === 'home' && (
        <>
          <section className="welcome-section">
            <div className="welcome-text">
              <h1>👋 Welcome, {currentUser}!</h1>
              <p>Start planning your financial goals today.</p>
            </div>
            <div className="welcome-img">
              <img src={dashboardImg} alt="Dashboard" />
            </div>
          </section>
          <TipsSection />
        </>
      )}

      {/* ADD TRANSACTION SECTION */}
      {activeSection === 'add' && (
        <section className="center-section">
          <div className="center-form">
            {isEditingIncome ? (
              <form onSubmit={handleIncomeSubmit}>
                <h3>{income ? 'Update Income' : 'Enter Your Monthly Income'}</h3>
                <input
                  type="number"
                  inputMode="numeric"
                  value={income}
                  onChange={e => setIncome(parseInt(e.target.value) || '')}
                  placeholder="Enter income"
                  required
                />
                <button type="submit">Save Income</button>
              </form>
            ) : (
              <div>
                <h3>Monthly Income: ₹{income}</h3>
                <button onClick={() => setIsEditingIncome(true)}>Change Income</button>
              </div>
            )}
          </div>

          <SummaryCards income={income} spent={totalSpent} />

          <h3>Add a Transaction</h3>
          <form onSubmit={handleAddTransaction}>
            <input
              type="number"
              inputMode="numeric"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              placeholder="Amount spent"
              required
            />
            <input
              type="text"
              value={reason}
              onChange={e => setReason(e.target.value)}
              placeholder="Reason"
              required
            />
            <button type="submit">Add</button>
          </form>

          {transactions.length > 0 && (
            <div className="features-grid">
              <h3>🧾 Recent Transactions</h3>
              {transactions.map((t, i) => (
                <div className="card" key={i}><strong>₹{t.amount}</strong><br /><small>{t.reason}</small></div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* FEATURES SECTION */}
     {activeSection === 'features' && (
  <>
    {!activeFeature && (
      <FeaturesDashboard setActiveFeature={setActiveFeature} />
    )}

    {activeFeature === 'budget' && (
      <BudgetPlanner income={income} transactions={transactions} />
    )}

    {activeFeature === 'goal' && <GoalTracker />}
    {activeFeature === 'tax' && <TaxBillTools />}
    {activeFeature === 'emergency' && <EmergencyMode />}

    {activeFeature && (
      <div className="center-section">
        <button onClick={() => setActiveFeature(null)}>⬅ Back to Features</button>
      </div>
    )}
  </>
)}


      {/* DEMO SECTION */}
      {activeSection === 'demo' && (
        <>
          <TryDemo setActiveSection={setActiveSection} />
          <section className="center-section">
            <h2>💡 Understand Your Financial Needs</h2>
            <p>Use our features to manage budgets, set savings goals, track bills, and switch into Emergency Mode when needed.</p>
          </section>
        </>
      )}

      {/* CHAT SECTION */}
      {activeSection === 'chat' && (
        <section className="center-section">
          <ChatBox />
        </section>
      )}

      {activeSection === 'home' && (
  <footer>
    <p>&copy; 2025 FinanceAdvisor. All rights reserved.</p>
  </footer>
)}

    </>
  );
}

export default Dashboard;
