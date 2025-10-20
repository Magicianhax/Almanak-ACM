import React from 'react';

function StakingInfo() {
  return (
    <div className="calculator-container">
      <h2>$COOKIE Staking Multiplier</h2>
      
      <div className="staking-info">
        <p className="staking-description">
          The $COOKIE staking multiplier is based on your tier level. 
          This is a fixed tier-based system, not calculated from an amount.
        </p>

        <div className="tier-table">
          <div className="tier-row tier-header">
            <div className="tier-col">Tier Level</div>
            <div className="tier-col">Multiplier</div>
          </div>
          
          <div className="tier-row">
            <div className="tier-col">
              <strong>Tier 5 (Diamond)</strong>
            </div>
            <div className="tier-col">
              <span className="multiplier-badge">5.0x</span>
            </div>
          </div>
          
          <div className="tier-row">
            <div className="tier-col">
              <strong>Tier 4 (Platinum)</strong>
            </div>
            <div className="tier-col">
              <span className="multiplier-badge">2.0x</span>
            </div>
          </div>
          
          <div className="tier-row">
            <div className="tier-col">
              <strong>Other Tiers</strong>
            </div>
            <div className="tier-col">
              <span className="multiplier-badge no-multiplier">No multiplier</span>
            </div>
          </div>
        </div>

        <div className="info-section">
          <h4>How it Works:</h4>
          <ul>
            <li>If you have achieved <strong>Diamond tier (Tier 5)</strong>, you receive a <strong>5x multiplier</strong></li>
            <li>If you have achieved <strong>Platinum tier (Tier 4)</strong>, you receive a <strong>2x multiplier</strong></li>
            <li>All other tiers receive <strong>no multiplier bonus</strong></li>
            <li>This multiplier is fixed based on your tier and does not scale with amount</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default StakingInfo;





