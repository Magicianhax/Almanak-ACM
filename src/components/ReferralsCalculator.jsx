import React, { useState } from 'react';
import { 
  calculateReferralsMultiplier, 
  reverseReferralsMultiplier, 
  formatCurrency 
} from '../utils/calculators';

function ReferralsCalculator() {
  const [amount, setAmount] = useState('');
  const [ytAmount, setYtAmount] = useState('');
  const [targetMultiplier, setTargetMultiplier] = useState('');
  const [forwardResult, setForwardResult] = useState(null);
  const [reverseResult, setReverseResult] = useState(null);

  const calculateTotal = () => {
    const regularAmount = amount ? parseFloat(amount) : 0;
    const yt = ytAmount ? parseFloat(ytAmount) : 0;
    const ytConverted = yt / 5; // 5:1 ratio
    return regularAmount + ytConverted;
  };

  const handleAmountChange = (e) => {
    const value = e.target.value;
    setAmount(value);
    updateForwardResult(value, ytAmount);
  };

  const handleYtAmountChange = (e) => {
    const value = e.target.value;
    setYtAmount(value);
    updateForwardResult(amount, value);
  };

  const updateForwardResult = (regularValue, ytValue) => {
    const regularAmount = regularValue ? parseFloat(regularValue) : 0;
    const yt = ytValue ? parseFloat(ytValue) : 0;
    const ytConverted = yt / 5;
    const total = regularAmount + ytConverted;
    
    if ((regularAmount >= 0 || yt >= 0) && total > 0) {
      const result = calculateReferralsMultiplier(total);
      setForwardResult({ ...result, ytConverted, total });
    } else {
      setForwardResult(null);
    }
  };

  const handleMultiplierChange = (e) => {
    const value = e.target.value;
    setTargetMultiplier(value);
    
    if (value && !isNaN(value) && parseFloat(value) >= 0) {
      const result = reverseReferralsMultiplier(parseFloat(value));
      setReverseResult(result);
    } else {
      setReverseResult(null);
    }
  };

  return (
    <div className="calculator-container">
      <h2>Referrals Capital Multiplier Calculator</h2>
      
      <div className="calculator-section">
        <h3>Calculate Multiplier from Total Referred Capital</h3>
        <div className="input-group">
          <label>Total Referred Capital (USD):</label>
          <input
            type="number"
            placeholder="Enter total referred capital"
            value={amount}
            onChange={handleAmountChange}
            min="0"
            step="0.01"
          />
        </div>
        
        <div className="input-group">
          <label>YT Amount (5:1 ratio):</label>
          <input
            type="number"
            placeholder="Enter YT amount"
            value={ytAmount}
            onChange={handleYtAmountChange}
            min="0"
            step="0.01"
          />
        </div>
        
        {forwardResult && (
          <div className="result-box">
            {ytAmount && parseFloat(ytAmount) > 0 && (
              <div className="result-detail">
                <span className="result-label">YT Converted:</span>
                <span className="result-value">${forwardResult.ytConverted.toFixed(2)}</span>
                <span className="result-note"> (from {parseFloat(ytAmount).toFixed(2)} YT)</span>
              </div>
            )}
            {ytAmount && parseFloat(ytAmount) > 0 && (
              <div className="result-detail">
                <span className="result-label">Total Capital:</span>
                <span className="result-value">${forwardResult.total.toFixed(2)}</span>
              </div>
            )}
            <div className="result-main">
              <span className="result-label">Multiplier:</span>
              <span className="result-value">{forwardResult.multiplier.toFixed(1)}x</span>
            </div>
            <div className="result-tier">{forwardResult.tier}</div>
          </div>
        )}
      </div>

      <div className="calculator-section">
        <h3>Calculate Required Capital for Target Multiplier</h3>
        <div className="input-group">
          <label>Target Multiplier:</label>
          <input
            type="number"
            placeholder="Enter target multiplier (e.g., 7.0)"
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
                  <span className="result-label">Required Capital:</span>
                  <span className="result-value">{formatCurrency(reverseResult.amount)}</span>
                </div>
                <div className="result-detail">
                  <span className="result-label">Or in YT (5:1 ratio):</span>
                  <span className="result-value">{(reverseResult.amount * 5).toFixed(2)} YT</span>
                  <span className="result-note"> (to reach this target)</span>
                </div>
                <div className="result-tier" style={{marginTop: '15px', padding: '10px', backgroundColor: '#f9f9f9', border: '1px solid #00ff00'}}>
                  <strong>Note:</strong> You can also use a combination of regular capital and YT. For example, 
                  {' '}{formatCurrency(reverseResult.amount / 2)} regular + {((reverseResult.amount / 2) * 5).toFixed(2)} YT
                </div>
              </>
            )}
          </div>
        )}
      </div>

      <div className="info-section">
        <h4>Multiplier Rules:</h4>
        <ul>
          <li>$1,000 to $10,000 → Linear scaling from 1.0x to 4.0x</li>
          <li>$10,000 to $25,000 → Linear scaling from 4.0x to 6.0x</li>
          <li>$25,000 to $50,000 → Linear scaling from 6.0x to 8.0x</li>
          <li>$50,000 to $100,000 → Linear scaling from 8.0x to 10.0x</li>
          <li>Above $100,000 → Capped at 10.0x</li>
        </ul>
      </div>
    </div>
  );
}

export default ReferralsCalculator;





