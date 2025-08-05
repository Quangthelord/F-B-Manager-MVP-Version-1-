import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { useCursorContext } from '../../hooks/useCursorContext';

const Container = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
`;

const Content = styled.div`
  max-width: 1200px;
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

const MainContent = styled.div`
  padding: 40px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    padding: 20px;
  }
`;

const InputSection = styled.div`
  background: #f8f9fa;
  padding: 30px;
  border-radius: 15px;
  border: 2px solid #e9ecef;
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  margin-bottom: 20px;
  color: #495057;
  font-weight: 600;
`;

const InputGroup = styled.div`
  margin-bottom: 20px;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: #495057;
`;

const Input = styled.textarea`
  width: 100%;
  padding: 15px;
  border: 2px solid #e9ecef;
  border-radius: 10px;
  font-size: 14px;
  font-family: inherit;
  resize: vertical;
  min-height: 120px;
  transition: border-color 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
  
  &.input {
    cursor: text;
  }
`;

const Button = styled(motion.button)`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 15px 30px;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  width: 100%;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
  
  &.btn {
    cursor: pointer;
  }
`;

const ScheduleSection = styled.div`
  background: #f8f9fa;
  padding: 30px;
  border-radius: 15px;
  border: 2px solid #e9ecef;
`;

const ScheduleItem = styled(motion.div)`
  background: white;
  padding: 20px;
  border-radius: 10px;
  margin-bottom: 15px;
  border-left: 4px solid #667eea;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  
  &.schedule-item {
    cursor: pointer;
  }
`;

const StaffCard = styled(motion.div)`
  background: white;
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 10px;
  border: 1px solid #e9ecef;
  
  &.staff-card {
    cursor: pointer;
  }
`;

const LoadingSpinner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px;
  
  &::after {
    content: '';
    width: 40px;
    height: 40px;
    border: 4px solid #f3f3f3;
    border-top: 4px solid #667eea;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const ErrorMessage = styled.div`
  background: #f8d7da;
  color: #721c24;
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 20px;
  border: 1px solid #f5c6cb;
`;

const SuccessMessage = styled.div`
  background: #d4edda;
  color: #155724;
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 20px;
  border: 1px solid #c3e6cb;
`;

const SchedulingInterface = () => {
  const [staffInput, setStaffInput] = useState('');
  const [constraintsInput, setConstraintsInput] = useState('');
  const [schedule, setSchedule] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const { startProcessing, stopProcessing } = useCursorContext();

  // Mock LLM processing function
  const processSchedule = async () => {
    if (!staffInput.trim()) {
      setError('Please enter staff details');
      return;
    }

    startProcessing('Generating optimal schedule...');
    setError('');
    setSuccess('');

    try {
      // Simulate LLM processing
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Mock schedule generation
      const mockSchedule = {
        shifts: [
          {
            day: 'Monday',
            morning: ['John (VIP Service)', 'Sarah (Bar)', 'Mike (Kitchen)'],
            evening: ['Emma (VIP Service)', 'David (Bar)', 'Lisa (Kitchen)']
          },
          {
            day: 'Tuesday',
            morning: ['Sarah (VIP Service)', 'Mike (Bar)', 'John (Kitchen)'],
            evening: ['David (VIP Service)', 'Lisa (Bar)', 'Emma (Kitchen)']
          }
        ],
        notes: 'Schedule optimized for VIP service coverage and skill distribution'
      };
      
      setSchedule(mockSchedule);
      setSuccess('Schedule generated successfully!');
    } catch (err) {
      setError('Failed to generate schedule. Please try again.');
    } finally {
      stopProcessing();
    }
  };

  const handleScheduleEdit = (day, shift) => {
    setSuccess(`Editing ${shift} shift for ${day}`);
  };

  return (
    <Container>
      <Content>
        <Header>
          <Title>F&B Team Scheduler</Title>
          <Subtitle>AI-Powered Staff Scheduling for Restaurant Excellence</Subtitle>
        </Header>

        <MainContent>
          <InputSection>
            <SectionTitle>Staff & Requirements</SectionTitle>
            
            <InputGroup>
              <Label htmlFor="staff-input">Staff Details & Skills</Label>
              <Input
                id="staff-input"
                className="input"
                placeholder="Enter staff details and skills (e.g., 'Employee A is skilled at serving VIPs, works evening shifts. Employee B has bar experience, prefers morning shifts...')"
                value={staffInput}
                onChange={(e) => setStaffInput(e.target.value)}
              />
            </InputGroup>

            <InputGroup>
              <Label htmlFor="constraints-input">Constraints & Preferences</Label>
              <Input
                id="constraints-input"
                className="input"
                placeholder="Enter scheduling constraints (e.g., 'Need 2 VIP servers per evening shift. Bar staff must have certification. Kitchen needs 3 people minimum...')"
                value={constraintsInput}
                onChange={(e) => setConstraintsInput(e.target.value)}
              />
            </InputGroup>

            <Button
              className="btn"
              onClick={processSchedule}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Generate Optimal Schedule
            </Button>

            {error && <ErrorMessage>{error}</ErrorMessage>}
            {success && <SuccessMessage>{success}</SuccessMessage>}
          </InputSection>

          <ScheduleSection>
            <SectionTitle>Generated Schedule</SectionTitle>
            
            {schedule ? (
              <AnimatePresence>
                {schedule.shifts.map((shift, index) => (
                  <ScheduleItem
                    key={index}
                    className="schedule-item"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => handleScheduleEdit(shift.day, 'full')}
                  >
                    <h3 style={{ marginBottom: '10px', color: '#495057' }}>
                      {shift.day}
                    </h3>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                      <div>
                        <h4 style={{ color: '#667eea', marginBottom: '8px' }}>Morning Shift</h4>
                        {shift.morning.map((staff, idx) => (
                          <StaffCard
                            key={idx}
                            className="staff-card"
                            whileHover={{ scale: 1.01 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleScheduleEdit(shift.day, 'morning');
                            }}
                          >
                            {staff}
                          </StaffCard>
                        ))}
                      </div>
                      
                      <div>
                        <h4 style={{ color: '#667eea', marginBottom: '8px' }}>Evening Shift</h4>
                        {shift.evening.map((staff, idx) => (
                          <StaffCard
                            key={idx}
                            className="staff-card"
                            whileHover={{ scale: 1.01 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleScheduleEdit(shift.day, 'evening');
                            }}
                          >
                            {staff}
                          </StaffCard>
                        ))}
                      </div>
                    </div>
                  </ScheduleItem>
                ))}
              </AnimatePresence>
            ) : (
              <div style={{ textAlign: 'center', color: '#6c757d', padding: '40px' }}>
                <p>Enter staff details and click "Generate Optimal Schedule" to create your schedule</p>
              </div>
            )}
          </ScheduleSection>
        </MainContent>
      </Content>
    </Container>
  );
};

export default SchedulingInterface; 