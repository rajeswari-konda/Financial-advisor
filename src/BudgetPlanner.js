import React, { useState, useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';
ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function BudgetPlanner({ income, transactions }) {
  const stored = JSON.parse(localStorage.getItem('categories')) || [];
  const [categories, setCategories] = useState(stored);

  useEffect(() => {
    localStorage.setItem('categories', JSON.stringify(categories));
  }, [categories]);

  const spentPerCat = categories.reduce((acc, cat) => {
    const spent = transactions
      .filter(t => t.category === cat.name)
      .reduce((sum, t) => sum + t.amount, 0);
    acc[cat.name] = spent;
    return acc;
  }, {});

  const addCategory = () => {
    const name = prompt('Category name?');
    const limit = parseInt(prompt('Monthly limit?'), 10);
    if (name && limit) setCategories(prev => [...prev, { name, limit }]);
  };

  // ✅ Prepare data for Chart.js
  const chartData = {
    labels: categories.map(cat => cat.name),
    datasets: [
      {
        label: 'Spent',
        data: categories.map(cat => spentPerCat[cat.name] || 0),
        backgroundColor: '#4c8bf5',
        borderRadius: 6,
      },
      {
        label: 'Limit',
        data: categories.map(cat => cat.limit),
        backgroundColor: '#e2e8f0',
        borderRadius: 6,
      },
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top'
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  };

  return (
    <section>
      <h2>📊 Budget Planner</h2>
      <button onClick={addCategory}>+ Add Category</button>

      <div style={{ maxWidth: '800px', margin: '2rem auto' }}>
        <Bar data={chartData} options={chartOptions} />
      </div>

      <table className="budget-table">
        <thead><tr><th>Category</th><th>Limit</th><th>Spent</th><th>Status</th></tr></thead>
        <tbody>
          {categories.map((cat, i) => {
            const spent = spentPerCat[cat.name] || 0;
            const pct = ((spent / cat.limit) * 100).toFixed(1);
            const status = spent > cat.limit ? 'Over 🚨' : `${pct}%`;
            return (
              <tr key={i}>
                <td>{cat.name}</td>
                <td>₹{cat.limit}</td>
                <td>₹{spent}</td>
                <td>{status}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}
