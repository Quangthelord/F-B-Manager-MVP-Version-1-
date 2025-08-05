import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useCursorContext } from '../../hooks/useCursorContext';

const NavContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid #e9ecef;
  z-index: 1000;
  padding: 15px 0;
`;

const NavContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
`;

const Logo = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: #667eea;
  cursor: pointer;
  
  &:hover {
    color: #764ba2;
  }
`;

const NavTabs = styled.div`
  display: flex;
  gap: 10px;
`;

const NavTab = styled(motion.button)`
  background: ${props => props.active ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent'};
  color: ${props => props.active ? 'white' : '#495057'};
  border: 2px solid ${props => props.active ? 'transparent' : '#e9ecef'};
  padding: 10px 20px;
  border-radius: 25px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: ${props => props.active ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#f8f9fa'};
    transform: translateY(-2px);
  }
  
  &.btn {
    cursor: pointer;
  }
`;

const UserSection = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
`;

const UserAvatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  cursor: pointer;
  
  &:hover {
    transform: scale(1.1);
  }
`;

const NotificationBadge = styled.div`
  position: relative;
  cursor: pointer;
  
  &::after {
    content: '3';
    position: absolute;
    top: -5px;
    right: -5px;
    background: #f5576c;
    color: white;
    border-radius: 50%;
    width: 18px;
    height: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 10px;
    font-weight: 600;
  }
`;

const NotificationIcon = styled.div`
  font-size: 1.2rem;
  color: #6c757d;
  
  &:hover {
    color: #495057;
  }
`;

const Navigation = ({ activeView, onViewChange }) => {
  const { startProcessing } = useCursorContext();
  const [notifications] = useState(3);

  const handleTabClick = (view) => {
    startProcessing(`Loading ${view}...`);
    setTimeout(() => {
      onViewChange(view);
    }, 500);
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'scheduler', label: 'Scheduler', icon: '📅' },
    { id: 'staff', label: 'Staff', icon: '👥' },
    { id: 'analytics', label: 'Analytics', icon: '📈' }
  ];

  return (
    <NavContainer>
      <NavContent>
        <Logo onClick={() => handleTabClick('dashboard')}>
          🍽️ F&B Manager
        </Logo>
        
        <NavTabs>
          {tabs.map((tab) => (
            <NavTab
              key={tab.id}
              active={activeView === tab.id}
              onClick={() => handleTabClick(tab.id)}
              className="btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {tab.icon} {tab.label}
            </NavTab>
          ))}
        </NavTabs>
        
        <UserSection>
          <NotificationBadge>
            <NotificationIcon>🔔</NotificationIcon>
          </NotificationBadge>
          <UserAvatar>JD</UserAvatar>
        </UserSection>
      </NavContent>
    </NavContainer>
  );
};

export default Navigation; 