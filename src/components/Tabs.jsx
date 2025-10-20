import React from 'react';

function Tabs({ activeTab, onTabChange }) {
  const tabs = [
    { id: 'almanak', label: 'Almanak Deposit' },
    { id: 'referrals', label: 'Referrals Capital' },
    { id: 'legion', label: 'Legion Presale' },
    { id: 'staking', label: '$COOKIE Staking' }
  ];

  return (
    <div className="tabs">
      {tabs.map(tab => (
        <button
          key={tab.id}
          className={`tab ${activeTab === tab.id ? 'active' : ''}`}
          onClick={() => onTabChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export default Tabs;





