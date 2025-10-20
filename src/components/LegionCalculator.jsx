import React, { useState } from 'react';
import { 
  calculateLegionMultiplier, 
  reverseLegionMultiplier, 
  formatCurrency 
} from '../utils/calculators';

function LegionCalculator() {
  const [amount, setAmount] = useState('');
  const [targetMultiplier, setTargetMultiplier] = useState('');
  const [forwardResult, setForwardResult] = useState(null);
  const [reverseResult, setReverseResult] = useState(null);

  const handleAmountChange = (e) => {
    const value = e.target.value;
    setAmount(value);
    
    if (value && !isNaN(value) && parseFloat(value) >= 0) {
      const result = calculateLegionMultiplier(parseFloat(value));
      setForwardResult(result);
    } else {
      setForwardResult(null);
    }
  };

  const handleMultiplierChange = (e) => {
    const value = e.target.value;
    setTargetMultiplier(value);
    
    if (value && !isNaN(value) && parseFloat(value) >= 0) {
      const result = reverseLegionMultiplier(parseFloat(value));
      setReverseResult(result);
    } else {
      setReverseResult(null);
    }
  };

  return (
    <div className="calculator-container">
      <h2>Legion Presale Multiplier Calculator</h2>
      
      <div className="calculator-section">
        <h3>Calculate Multiplier from Allocation Amount</h3>
        <div className="input-group">
          <label>Allocation Amount (USD):</label>
          <input
            type="number"
            placeholder="Enter allocation amount"
            value={amount}
            onChange={handleAmountChange}
            min="0"
            step="0.01"
          />
        </div>
        
        {forwardResult && (
          <div className="result-box">
            <div className="result-main">
              <span className="result-label">Multiplier:</span>
              <span className="result-value">{forwardResult.multiplier.toFixed(1)}x</span>
            </div>
            <div className="result-tier">{forwardResult.tier}</div>
          </div>
        )}
      </div>

      <div className="calculator-section">
        <h3>Calculate Required Amount for Target Multiplier</h3>
        <div className="input-group">
          <label>Target Multiplier:</label>
          <input
            type="number"
            placeholder="Enter target multiplier (e.g., 5.5)"
            value={targetMultiplier}
            onChange={handleMultiplierChange}
            min="1.0"
            max="10.0"
            step="0.1"
          />
        </div>
        
        {reverseResult && (
          <div className="result-box">
            {reverseResult.error ? (
              <div className="result-error">{reverseResult.error}</div>
            ) : (
              <>
                <div className="result-main">
                  <span className="result-label">Required Amount:</span>
                  <span className="result-value">{formatCurrency(reverseResult.amount)}</span>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      <div className="info-section">
        <h4>Multiplier Rules:</h4>
        <ul>
          <li>$1 to $100 → Base 1.0x</li>
          <li>$100 to $10,000 → Linear scaling from 1.0x to 10.0x</li>
          <li>Above $10,000 → Capped at 10.0x</li>
        </ul>
      </div>
    </div>
  );
}

export default LegionCalculator;





