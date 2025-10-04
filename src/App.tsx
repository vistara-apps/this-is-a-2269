import React, { useState } from 'react';
import { AppShell } from './components/AppShell';
import { Dashboard } from './components/Dashboard';
import { PulseSurvey } from './components/PulseSurvey';
import { WellnessMarketplace } from './components/WellnessMarketplace';
import { AsyncStandups } from './components/AsyncStandups';
import { TeamBonding } from './components/TeamBonding';
import { Analytics } from './components/Analytics';

function App() {
  const [activeView, setActiveView] = useState('dashboard');

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'pulse':
        return <PulseSurvey />;
      case 'wellness':
        return <WellnessMarketplace />;
      case 'standups':
        return <AsyncStandups />;
      case 'bonding':
        return <TeamBonding />;
      case 'analytics':
        return <Analytics />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <AppShell activeView={activeView} onViewChange={setActiveView}>
      {renderView()}
    </AppShell>
  );
}

export default App;