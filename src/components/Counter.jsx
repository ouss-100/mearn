import React, { useState, useEffect } from 'react';

const MAX = 50; // Challenge 1: upper bound
const MIN = -50; // Challenge 1: lower bound

export default function Counter() {
  // Step 5: initialize count from localStorage (or fallback to 0)
  const [count, setCount] = useState(() => {
    const saved = localStorage.getItem('mon_compteur_valeur');
    const parsed = saved !== null ? parseInt(saved, 10) : 0;
    return Number.isNaN(parsed) ? 0 : parsed;
  });
  const [step, setStep] = useState(1);
  const [message, setMessage] = useState('No clicks yet');
  const [totalClics, setTotalClics] = useState(0);

  // Challenge 2: restore the full history from localStorage (JSON.parse)
  const [historique, setHistorique] = useState(() => {
    try {
      const saved = localStorage.getItem('mon_compteur_historique');
      const parsed = saved !== null ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  // Challenge 1: warning shown when a threshold is hit
  const [warning, setWarning] = useState('');

  // Increment handler with simple variables
  const handleIncrement = () => {
    const nouveauCompte = count + step;

    // Challenge 1: block the operation above the upper bound
    if (nouveauCompte > MAX) {
      setWarning('Maximum threshold of 50 reached!');
      return;
    }
    setWarning('');

    setCount(nouveauCompte);
    setMessage('Added ' + step);
    setTotalClics(totalClics + 1);

    const action = '+' + step;
    setHistorique([...historique, action]);
  };

  // Decrement handler
  const handleDecrement = () => {
    const nouveauCompte = count - step;

    // Challenge 1: block the operation below the lower bound
    if (nouveauCompte < MIN) {
      setWarning('Minimum threshold of -50 reached!');
      return;
    }
    setWarning('');

    setCount(nouveauCompte);
    setMessage('Subtracted ' + step);
    setTotalClics(totalClics + 1);

    const action = '-' + step;
    setHistorique([...historique, action]);
  };

  // Reset handler
  const handleReset = () => {
    setCount(0);
    setMessage('Reset to zero');
    setTotalClics(totalClics + 1);
    setHistorique([]);
    setWarning('');
  };

  // EFFECT A: synchronize browser tab title
  useEffect(() => {
    document.title = 'Counter: ' + count;
  }, [count]); // Re-runs strictly when `count` changes!

  // EFFECT B: automatically persist count to localStorage
  useEffect(() => {
    localStorage.setItem('mon_compteur_valeur', count.toString());
  }, [count]);

  // Challenge 2 - EFFECT C: persist the history array (serialized with JSON.stringify)
  useEffect(() => {
    localStorage.setItem('mon_compteur_historique', JSON.stringify(historique));
  }, [historique]);

  // Challenge 3 - EFFECT D: keyboard control with MANDATORY cleanup
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Let the step <select> keep its native arrow-key behavior
      if (e.target && e.target.tagName === 'SELECT') return;

      if (e.key === 'ArrowUp') {
        e.preventDefault(); // avoid scrolling the page
        handleIncrement();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        handleDecrement();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    // CLEANUP: remove the listener before re-running or on unmount
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
    // The handlers read these values, so the listener is re-attached when they change
  }, [count, step, totalClics, historique]);

  // Dynamic styling based on counter sign
  const getStyleClass = () => {
    if (count > 0) return 'counter-display positive';
    if (count < 0) return 'counter-display negative';
    return 'counter-display zero';
  };

  return (
    <div className="counter-card">
      <div className={getStyleClass()}>{count}</div>

      <div className="btn-group">
        <button className="btn btn-dec" onClick={handleDecrement}>
          -{step}
        </button>
        <button className="btn btn-reset" onClick={handleReset}>
          Reset
        </button>
        <button className="btn btn-inc" onClick={handleIncrement}>
          +{step}
        </button>
      </div>

      {warning && (
        <div className="warning" role="alert">
          {warning}
        </div>
      )}

      <div className="step-control">
        <label>Increment Step:</label>
        <select value={step} onChange={(e) => setStep(parseInt(e.target.value, 10))}>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="5">5</option>
          <option value="10">10</option>
        </select>
      </div>

      <div className="history-card">
        <p>
          <strong>Last Action:</strong> {message}
        </p>
        <p>
          <strong>Total Clicks:</strong> {totalClics}
        </p>
        {historique.length > 0 && (
          <p>
            <strong>History:</strong> {historique.join(', ')}
          </p>
        )}
      </div>
    </div>
  );
}
