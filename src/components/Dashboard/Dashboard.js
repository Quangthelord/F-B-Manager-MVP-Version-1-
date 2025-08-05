import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useCursorContext } from '../../hooks/useCursorContext';

const DashboardContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
`;

const DashboardContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  background: white;
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

const Header = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 30px;
  text-align: center;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 10px;
  font-weight: 700;
`;

const Subtitle = styled.p`
  font-size: 1.1rem;
  opacity: 0.9;
`;

const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 30px;
  padding: 40px;
  
  @media (max-width: 1200px) {
    grid-template-columns: 1fr 1fr;
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    padding: 20px;
  }
`;

const Card = styled(motion.div)`
  background: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  border: 2px solid #e9ecef;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  }
`;

const CardTitle = styled.h3`
  font-size: 1.3rem;
  margin-bottom: 15px;
  color: #495057;
  font-weight: 600;
`;

const StatNumber = styled.div`
  font-size: 2.5rem;
  font-weight: 700;
  color: #667eea;
  margin-bottom: 10px;
`;

const StatLabel = styled.div`
  font-size: 0.9rem;
  color: #6c757d;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const QuickActionButton = styled(motion.button)`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 15px 25px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  width: 100%;
  margin-top: 15px;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
  }
  
  &.btn {
    cursor: pointer;
  }
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 8px;
  background: #e9ecef;
  border-radius: 4px;
  overflow: hidden;
  margin: 15px 0;
`;

const ProgressFill = styled.div`
  height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 4px;
  transition: width 0.3s ease;
  width: ${props => props.percentage}%;
`;

const RecentActivity = styled.div`
  margin-top: 20px;
`;

const ActivityItem = styled.div`
  padding: 10px 0;
  border-bottom: 1px solid #e9ecef;
  font-size: 0.9rem;
  
  &:last-child {
    border-bottom: none;
  }
`;

const ActivityTime = styled.span`
  color: #6c757d;
  font-size: 0.8rem;
`;

const Dashboard = () => {
  const { startProcessing } = useCursorContext();
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data for dashboard
  const stats = {
    totalStaff: 24,
    scheduledShifts: 168,
    coverageRate: 95,
    efficiencyScore: 87
  };

  const recentActivities = [
    { action: 'Schedule generated for next week', time: '2 hours ago' },
    { action: 'Staff member Sarah updated availability', time: '4 hours ago' },
    { action: 'VIP service requirements modified', time: '1 day ago' },
    { action: 'New staff member John added', time: '2 days ago' }
  ];

  const handleQuickAction = (action) => {
    startProcessing(`Processing ${action}...`);
    // Simulate processing
    setTimeout(() => {
      // Handle action completion
    }, 2000);
  };

  return (
    <DashboardContainer>
      <DashboardContent>
        <Header>
          <Title>F&B Team Dashboard</Title>
          <Subtitle>Comprehensive Overview & Quick Actions</Subtitle>
        </Header>

        <DashboardGrid>
          {/* Overview Stats */}
          <Card
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <CardTitle>Team Overview</CardTitle>
            <StatNumber>{stats.totalStaff}</StatNumber>
            <StatLabel>Total Staff Members</StatLabel>
            <ProgressBar>
              <ProgressFill percentage={stats.coverageRate} />
            </ProgressBar>
            <div style={{ fontSize: '0.9rem', color: '#6c757d' }}>
              {stats.coverageRate}% Coverage Rate
            </div>
          </Card>

          {/* Scheduling Stats */}
          <Card
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <CardTitle>Scheduling Status</CardTitle>
            <StatNumber>{stats.scheduledShifts}</StatNumber>
            <StatLabel>Shifts Scheduled This Week</StatLabel>
            <QuickActionButton
              className="btn"
              onClick={() => handleQuickAction('schedule generation')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Generate New Schedule
            </QuickActionButton>
          </Card>

          {/* Efficiency Metrics */}
          <Card
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <CardTitle>Efficiency Score</CardTitle>
            <StatNumber>{stats.efficiencyScore}%</StatNumber>
            <StatLabel>Overall Efficiency</StatLabel>
            <ProgressBar>
              <ProgressFill percentage={stats.efficiencyScore} />
            </ProgressBar>
            <div style={{ fontSize: '0.9rem', color: '#6c757d' }}>
              Based on skill matching & coverage
            </div>
          </Card>

          {/* Quick Actions */}
          <Card
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <CardTitle>Quick Actions</CardTitle>
            <QuickActionButton
              className="btn"
              onClick={() => handleQuickAction('staff management')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{ marginBottom: '10px' }}
            >
              Manage Staff
            </QuickActionButton>
            <QuickActionButton
              className="btn"
              onClick={() => handleQuickAction('constraints update')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{ marginBottom: '10px' }}
            >
              Update Constraints
            </QuickActionButton>
            <QuickActionButton
              className="btn"
              onClick={() => handleQuickAction('schedule optimization')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Optimize Schedule
            </QuickActionButton>
          </Card>

          {/* Recent Activity */}
          <Card
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <CardTitle>Recent Activity</CardTitle>
            <RecentActivity>
              {recentActivities.map((activity, index) => (
                <ActivityItem key={index}>
                  <div>{activity.action}</div>
                  <ActivityTime>{activity.time}</ActivityTime>
                </ActivityItem>
              ))}
            </RecentActivity>
          </Card>

          {/* Performance Insights */}
          <Card
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <CardTitle>Performance Insights</CardTitle>
            <div style={{ marginBottom: '15px' }}>
              <div style={{ fontSize: '0.9rem', color: '#6c757d', marginBottom: '5px' }}>
                VIP Service Coverage
              </div>
              <ProgressBar>
                <ProgressFill percentage={92} />
              </ProgressBar>
              <div style={{ fontSize: '0.8rem', color: '#6c757d' }}>92%</div>
            </div>
            <div style={{ marginBottom: '15px' }}>
              <div style={{ fontSize: '0.9rem', color: '#6c757d', marginBottom: '5px' }}>
                Skill Utilization
              </div>
              <ProgressBar>
                <ProgressFill percentage={88} />
              </ProgressBar>
              <div style={{ fontSize: '0.8rem', color: '#6c757d' }}>88%</div>
            </div>
            <div>
              <div style={{ fontSize: '0.9rem', color: '#6c757d', marginBottom: '5px' }}>
                Shift Balance
              </div>
              <ProgressBar>
                <ProgressFill percentage={95} />
              </ProgressBar>
              <div style={{ fontSize: '0.8rem', color: '#6c757d' }}>95%</div>
            </div>
          </Card>
        </DashboardGrid>
      </DashboardContent>
    </DashboardContainer>
  );
};

export default Dashboard; 