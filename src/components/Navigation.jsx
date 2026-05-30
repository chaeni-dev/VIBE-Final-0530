/* src/components/Navigation.jsx */
import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import './Navigation.css';

export default function Navigation() {
  const { 
    isAuthenticated, 
    userSchool, 
    currentUserProfile, 
    activeTab, 
    setActiveTab, 
    chatRooms,
    logout 
  } = useContext(AppContext);

  if (!isAuthenticated) return null;

  // Tabs structure
  const menuItems = [
    { id: 'feed', label: '매칭 피드', icon: '🚀' },
    { id: 'talent', label: '인재 풀', icon: '👥' },
    { id: 'chat', label: '커피챗', icon: '☕️', badge: true },
    { id: 'profile', label: '내 프로필', icon: '👤' }
  ];

  // Active chat rooms that are pending or active
  const pendingChatCount = chatRooms.filter(r => r.status === 'pending').length;

  return (
    <>
      {/* 1. Desktop Sidebar Navigation */}
      <aside className="desktop-sidebar glass-panel">
        <div className="sidebar-brand">
          <span className="brand-icon">✨</span>
          <span className="brand-text">CROSS-MATCHING</span>
        </div>

        {/* User Info Card in Sidebar */}
        <div className="sidebar-profile">
          <div className="avatar-wrapper">
            <div className="avatar-placeholder">
              {currentUserProfile.level === 'master' ? '🔥' : '🌱'}
            </div>
            <span className="school-tag">{userSchool || '학사'}</span>
          </div>
          <div className="user-details">
            <h3 className="user-name">{currentUserProfile.name}</h3>
            <p className="user-dept">{currentUserProfile.dept}</p>
          </div>
        </div>

        {/* Vertical Menu */}
        <nav className="sidebar-menu">
          {menuItems.map((item) => {
            const isActive = activeTab === item.id;
            const hasBadge = item.badge && pendingChatCount > 0;
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`menu-item ${isActive ? 'active' : ''}`}
              >
                <span className="menu-icon">{item.icon}</span>
                <span className="menu-label">{item.label}</span>
                {hasBadge && (
                  <span className="menu-badge-alert">{pendingChatCount}</span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Footer actions */}
        <div className="sidebar-footer">
          <button onClick={logout} className="logout-btn">
            🚪 로그아웃
          </button>
        </div>
      </aside>

      {/* 2. Mobile Bottom Navigation Bar */}
      <nav className="mobile-bottom-nav">
        {menuItems.map((item) => {
          const isActive = activeTab === item.id;
          const hasBadge = item.badge && pendingChatCount > 0;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`mobile-nav-item ${isActive ? 'active' : ''}`}
            >
              <div className="mobile-nav-wrapper">
                <span className="mobile-nav-icon">{item.icon}</span>
                <span className="mobile-nav-label">{item.label}</span>
                {hasBadge && (
                  <span className="mobile-nav-badge-alert">{pendingChatCount}</span>
                )}
              </div>
            </button>
          );
        })}
      </nav>
    </>
  );
}
