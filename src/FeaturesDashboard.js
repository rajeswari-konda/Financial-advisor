import React from 'react';
import './features.css';

export default function FeaturesDashboard({ setActiveFeature }) {
  const features = [
    { key: 'budget', title: '📊 Budget Planner', desc: 'Track your category-wise spending.' },
    { key: 'goal', title: '🎯 Goal Tracker', desc: 'Monitor your savings progress.' },
    { key: 'tax', title: '🧾 Tax & Bills', desc: 'Never miss a payment or deadline.' },
    { key: 'emergency', title: '🛡 Emergency Mode', desc: 'Limit your daily usage in crisis.' },
  ];

  return (
    <div className="features-dashboard">
      {features.map(f => (
        <div className="feature-card" key={f.key} onClick={() => setActiveFeature(f.key)}>
          <h3>{f.title}</h3>
          <p>{f.desc}</p>
        </div>
      ))}
    </div>
  );
}
