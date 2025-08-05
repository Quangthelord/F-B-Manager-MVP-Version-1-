import React, { useState } from 'react';
import { CursorProvider } from './hooks/useCursorContext';
import CursorProviderComponent from './components/CustomCursor/CursorProvider';
import Navigation from './components/Navigation/Navigation';
import Dashboard from './components/Dashboard/Dashboard';
import SchedulingInterface from './components/SchedulingInterface/SchedulingInterface';
import StaffManagement from './components/StaffManagement/StaffManagement';

function App() {
  const [activeView, setActiveView] = useState('dashboard');

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'scheduler':
        return <SchedulingInterface />;
      case 'staff':
        return <StaffManagement />;
      case 'analytics':
        return <div style={{ paddingTop: '80px', textAlign: 'center' }}>
          <h2>Analytics</h2>
          <p>Analytics features coming soon...</p>
        </div>;
      default:
        return <Dashboard />;
    }
  };

  return (
    <CursorProvider>
      <CursorProviderComponent>
        <div className="App">
          <Navigation activeView={activeView} onViewChange={setActiveView} />
          <div style={{ paddingTop: '80px' }}>
            {renderActiveView()}
          </div>
        </div>
      </CursorProviderComponent>
    </CursorProvider>
  );
}

export default App; 