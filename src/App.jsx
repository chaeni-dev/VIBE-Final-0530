/* src/App.jsx */
import React, { useContext } from 'react';
import { AppContext } from './context/AppContext';

// Import Components
import OnboardingModal from './components/OnboardingModal';
import Navigation from './components/Navigation';
import FeedTab from './components/FeedTab';
import TalentTab from './components/TalentTab';
import CoffeeChatHub from './components/CoffeeChatHub';
import ProfileTab from './components/ProfileTab';

export default function App() {
  const { isAuthenticated, activeTab, toasts } = useContext(AppContext);

  // Render the currently active tab component
  const renderActiveTab = () => {
    switch (activeTab) {
      case 'feed':
        return <FeedTab />;
      case 'talent':
        return <TalentTab />;
      case 'chat':
        return <CoffeeChatHub />;
      case 'profile':
        return <ProfileTab />;
      default:
        return <FeedTab />;
    }
  };

  return (
    <>
      {/* 1. Global Toasts Layer */}
      {toasts.length > 0 && (
        <div className="toast-container">
          {toasts.map((toast) => (
            <div key={toast.id} className="toast">
              <span className="toast-icon">🛎️</span>
              <p className="toast-text">{toast.message}</p>
            </div>
          ))}
        </div>
      )}

      {/* 2. Onboarding Gate (Univ Email Verification) */}
      {!isAuthenticated && <OnboardingModal />}

      {/* 3. Main Dashboard Layout (Only visible if authenticated) */}
      {isAuthenticated && (
        <div className="app-container">
          {/* Responsive Nav: Left Sidebar (Desktop) or Bottom Tab Bar (Mobile) */}
          <Navigation />

          {/* Primary View Scrollable Panel */}
          <main className="main-content">
            {renderActiveTab()}
          </main>
        </div>
      )}
    </>
  );
}
