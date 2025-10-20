import React, { useState, useEffect } from 'react';
import Tabs from './components/Tabs';
import AlmanakCalculator from './components/AlmanakCalculator';
import LegionCalculator from './components/LegionCalculator';
import StakingInfo from './components/StakingInfo';
import ReferralsCalculator from './components/ReferralsCalculator';

function App() {
  const [activeTab, setActiveTab] = useState('almanak');
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'almanak':
        return <AlmanakCalculator />;
      case 'legion':
        return <LegionCalculator />;
      case 'staking':
        return <StakingInfo />;
      case 'referrals':
        return <ReferralsCalculator />;
      default:
        return <AlmanakCalculator />;
    }
  };

  return (
    <div className="app">
      <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
        {theme === 'light' ? '🌙' : '☀️'}
      </button>
      
      <header className="app-header">
        <h1>Almanak Cookie Multiplier Calculator</h1>
        <p className="subtitle">Calculate your multipliers for Almanak</p>
      </header>
      
      <Tabs activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="app-content">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;





