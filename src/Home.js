import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './styles.css';
import financeImg from './assets/finance.png';

const initialBudget = {
  rent: 0,
  groceries: 0,
  utilities: 0,
  entertainment: 0,
  savingsGoal: 0,
};

function Home() {
  const [activeModal, setActiveModal] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const firstInputRef = useRef(null);

  const openModal = (id) => {
    setActiveModal(id);
    setError('');
  };

  const closeModal = () => {
    setActiveModal(null);
    setError('');
  };

  useEffect(() => {
    if (activeModal && firstInputRef.current) {
      firstInputRef.current.focus();
    }
  }, [activeModal]);

  const scrollToFeatures = () => {
    const section = document.getElementById('features');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleEscKey = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', handleEscKey);
    return () => window.removeEventListener('keydown', handleEscKey);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    let username;

    if (activeModal === 'signup') {
      const password = formData.get('password');
      const confirmPassword = formData.get('confirmPassword');
      username = formData.get('name').trim();

      if (!username) {
        setError('Name cannot be empty');
        return;
      }

      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }

      const currentMonth = new Date().toISOString().slice(0, 7);
      localStorage.setItem(`lastMonth_${username}`, currentMonth);

    } else if (activeModal === 'login') {
      username = formData.get('username').trim();

      if (!username) {
        setError('Username cannot be empty');
        return;
      }

      const lastMonthKey = `lastMonth_${username}`;
      if (!localStorage.getItem(lastMonthKey)) {
        setError('User does not exist. Please sign up first.');
        return;
      }
    }

    localStorage.setItem('currentUser', username);

    const currentMonth = new Date().toISOString().slice(0, 7);
    const budgetKey = `budget_${username}_${currentMonth}`;
    const transactionsKey = `transactions_${username}_${currentMonth}`;

    if (!localStorage.getItem(budgetKey)) {
      localStorage.setItem(budgetKey, JSON.stringify(initialBudget));
    }
    if (!localStorage.getItem(transactionsKey)) {
      localStorage.setItem(transactionsKey, JSON.stringify([]));
    }

    localStorage.setItem(`lastMonth_${username}`, currentMonth);
    setError('');
    closeModal();
    navigate('/dashboard');
  };

  return (
    <>
      <nav>
        <h2>FinanceAdvisor AI</h2>
        <ul>
          <li><Link to="/contact" className="link-button">Contact</Link></li>
          <li><button onClick={() => openModal('signup')} className="link-button">Sign Up</button></li>
          <li><button onClick={() => openModal('login')} className="link-button">Log In</button></li>
          <li><Link to="/about" className="link-button">About</Link></li>
        </ul>
      </nav>

      <header className="hero">
        <img src={financeImg} alt="Finance" className="hero-img" />
        <div className="hero-text">
          <h1>Your AI-Powered Finance Companion</h1>
          <p>Track. Save. Plan. Smarter than ever.</p>
        </div>
      </header>

      <section className="info-box">
        <h2>Why Choose FinanceAdvisor AI?</h2>
        <p>
          FinanceAdvisor AI is your personal assistant for managing monthly budgets, tracking expenses,
          setting financial goals, and planning for the future. Built with simplicity and intelligence,
          it helps you save more, spend better, and plan wisely with visual insights and smart tips.
        </p>
      </section>

      {activeModal && (
        <div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modalTitle"
          tabIndex={-1}
          onClick={closeModal}
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={closeModal} aria-label="Close modal">
              &times;
            </button>
            <h2 id="modalTitle">{activeModal === 'signup' ? 'Sign Up' : 'Login'}</h2>
            <form onSubmit={handleSubmit}>
              {activeModal === 'signup' && (
                <>
                  <input
                    ref={firstInputRef}
                    type="text"
                    name="name"
                    placeholder="Name"
                    required
                    autoComplete="name"
                  /><br />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    required
                    autoComplete="email"
                  /><br />
                </>
              )}
              {activeModal === 'login' && (
                <input
                  ref={firstInputRef}
                  type="text"
                  name="username"
                  placeholder="Username"
                  required
                  autoComplete="username"
                />
              )}
              {activeModal === 'login' && <br />}
              <input
                type="password"
                name="password"
                placeholder="Password"
                required
                autoComplete={activeModal === 'signup' ? 'new-password' : 'current-password'}
              /><br />
              {activeModal === 'signup' && (
                <>
                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    required
                    autoComplete="new-password"
                  /><br />
                </>
              )}
              {error && <p style={{ color: 'red' }}>{error}</p>}
              <button type="submit">{activeModal === 'signup' ? 'Create Account' : 'Log In'}</button>
            </form>
          </div>
        </div>
      )}

      <footer>
        <p style={{ backgroundColor: 'powderblue' }}>
          &copy; 2025 FinanceAdvisor. All rights reserved.
        </p>
      </footer>
    </>
  );
}

export default Home;
