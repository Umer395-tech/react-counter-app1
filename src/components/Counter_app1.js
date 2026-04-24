import React, { useState } from 'react';
import './Counter.css';

function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [history, setHistory] = useState([]);

  const addToHistory = (action, value) => {
    setHistory(prev => [
      { action, value, time: new Date().toLocaleTimeString() },
      ...prev.slice(0, 4)
    ]);
  };

  const increment = () => {
    setCount(prev => prev + step);
    addToHistory('Increment', count + step);
  };

  const decrement = () => {
    setCount(prev => prev - step);
    addToHistory('Decrement', count - step);
  };

  const reset = () => {
    setCount(0);
    addToHistory('Reset', 0);
  };

  const getCountColor = () => {
    if (count > 0) return '#00ff88';
    if (count < 0) return '#ff4444';
    return '#ffffff';
  };

  return (
    <div className="counter-card">
      <h2 className="counter-title">🔢 Counter</h2>

      <div className="count-display" style={{ color: getCountColor() }}>
        {count}
      </div>

      <div className="step-control">
        <label>Step Size:</label>
        <input
          type="number"
          min="1"
          max="100"
          value={step}
          onChange={(e) => setStep(Number(e.target.value) || 1)}
          className="step-input"
        />
      </div>

      <div className="counter-buttons">
        <button onClick={decrement} className="btn btn-minus">− Decrease</button>
        <button onClick={reset} className="btn btn-reset">↺ Reset</button>
        <button onClick={increment} className="btn btn-plus">+ Increase</button>
      </div>

      {history.length > 0 && (
        <div className="history">
          <h4>Recent Actions:</h4>
          {history.map((item, i) => (
            <div key={i} className="history-item">
              <span className="history-action">{item.action}</span>
              <span className="history-value">→ {item.value}</span>
              <span className="history-time">{item.time}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Counter;
