import React, { useState, useEffect } from 'react';
import './features.css';

export default function EmergencyMode() {
  const stored = JSON.parse(localStorage.getItem('emergency')) || { enabled: false, limit: 0 };
  const [enabled, setEnabled] = useState(stored.enabled);
  const [limit, setLimit] = useState(stored.limit);

  useEffect(() => {
    localStorage.setItem('emergency', JSON.stringify({ enabled, limit }));
  }, [enabled, limit]);

  return (
    <div className="feature-section">
      <h2>🛡 Emergency Mode</h2>
      <div className="feature-card-box">
        <label>
          <input
            type="checkbox"
            checked={enabled}
            onChange={() => setEnabled(!enabled)}
          />{' '}
          <strong>Enable Emergency Mode</strong>
        </label>

        {enabled && (
          <div style={{ marginTop: '1rem' }}>
            <p>Set your daily limit:</p>
            <input
              type="number"
              className="input-field"
              value={limit}
              onChange={e => setLimit(parseInt(e.target.value))}
            />
            <p><strong>Daily Limit:</strong> ₹{limit}</p>
          </div>
        )}
      </div>
    </div>
  );
}
