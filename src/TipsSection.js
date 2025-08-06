import React from 'react';
import './TipsSection.css';

const tips = [
  "Track your spending daily to avoid surprises.",
  "Set a savings goal and stick to it.",
  "Review your subscriptions monthly.",
  "Use cash for discretionary expenses to avoid overspending.",
  "Automate your savings.",
  "Avoid impulse purchases by waiting 24 hours.",
];

function TipsSection() {
  const randomTip = tips[Math.floor(Math.random() * tips.length)];

  return (
    <section className="tips-section">
      <h2>💡 Finance Tip</h2>
      <p>{randomTip}</p>
    </section>
  );
}

export default TipsSection;
