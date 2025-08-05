import React, { useState } from 'react';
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

const Section = styled.div`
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

const StaffCard = styled(motion.div)`
  background: white;
  padding: 20px;
  border-radius: 10px;
  margin-bottom: 15px;
  border-left: 4px solid #667eea;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  
  &.staff-card {
    cursor: pointer;
  }
`;

const StaffName = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 8px;
  color: #495057;
`;

const StaffRole = styled.div`
  color: #667eea;
  font-weight: 600;
  margin-bottom: 10px;
`;

const StaffSkills = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-bottom: 10px;
`;

const SkillTag = styled.span`
  background: #e9ecef;
  color: #495057;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 0.8rem;
`;

const Availability = styled.div`
  font-size: 0.9rem;
  color: #6c757d;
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
  margin-bottom: 15px;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
  }
  
  &.btn {
    cursor: pointer;
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 12px;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  font-size: 14px;
  margin-bottom: 15px;
  
  &:focus {
    outline: none;
    border-color: #667eea;
  }
  
  &.input {
    cursor: text;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 12px;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  font-size: 14px;
  min-height: 100px;
  resize: vertical;
  margin-bottom: 15px;
  
  &:focus {
    outline: none;
    border-color: #667eea;
  }
  
  &.input {
    cursor: text;
  }
`;

const Label = styled.label`
  display: block;
  margin-bottom: 5px;
  font-weight: 600;
  color: #495057;
`;

const StaffManagement = () => {
  const { startProcessing } = useCursorContext();
  const [staff, setStaff] = useState([
    {
      id: 1,
      name: 'John Smith',
      role: 'VIP Server',
      skills: ['VIP Service', 'Wine Knowledge', 'Customer Relations'],
      availability: 'Evening shifts preferred',
      experience: '5 years'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      role: 'Bar Manager',
      skills: ['Bartending', 'Inventory Management', 'Team Leadership'],
      availability: 'Morning and evening shifts',
      experience: '8 years'
    },
    {
      id: 3,
      name: 'Mike Chen',
      role: 'Kitchen Staff',
      skills: ['Food Preparation', 'Kitchen Safety', 'Fast-paced Environment'],
      availability: 'All shifts available',
      experience: '3 years'
    },
    {
      id: 4,
      name: 'Emma Davis',
      role: 'VIP Server',
      skills: ['VIP Service', 'Event Planning', 'Wine Pairing'],
      availability: 'Evening shifts only',
      experience: '6 years'
    }
  ]);

  const [newStaff, setNewStaff] = useState({
    name: '',
    role: '',
    skills: '',
    availability: '',
    experience: ''
  });

  const handleAddStaff = () => {
    if (!newStaff.name || !newStaff.role) {
      alert('Please fill in name and role');
      return;
    }

    startProcessing('Adding new staff member...');
    
    setTimeout(() => {
      const skillsArray = newStaff.skills.split(',').map(skill => skill.trim());
      const newStaffMember = {
        id: staff.length + 1,
        name: newStaff.name,
        role: newStaff.role,
        skills: skillsArray,
        availability: newStaff.availability,
        experience: newStaff.experience
      };
      
      setStaff([...staff, newStaffMember]);
      setNewStaff({
        name: '',
        role: '',
        skills: '',
        availability: '',
        experience: ''
      });
    }, 1500);
  };

  const handleStaffClick = (staffMember) => {
    startProcessing(`Loading ${staffMember.name}'s details...`);
    // Handle staff member selection
  };

  return (
    <Container>
      <Content>
        <Header>
          <Title>Staff Management</Title>
          <Subtitle>Manage your team members and their skills</Subtitle>
        </Header>

        <MainContent>
          <Section>
            <SectionTitle>Current Staff</SectionTitle>
            <AnimatePresence>
              {staff.map((member, index) => (
                <StaffCard
                  key={member.id}
                  className="staff-card"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => handleStaffClick(member)}
                >
                  <StaffName>{member.name}</StaffName>
                  <StaffRole>{member.role}</StaffRole>
                  <StaffSkills>
                    {member.skills.map((skill, idx) => (
                      <SkillTag key={idx}>{skill}</SkillTag>
                    ))}
                  </StaffSkills>
                  <Availability>
                    <strong>Experience:</strong> {member.experience} | 
                    <strong> Availability:</strong> {member.availability}
                  </Availability>
                </StaffCard>
              ))}
            </AnimatePresence>
          </Section>

          <Section>
            <SectionTitle>Add New Staff Member</SectionTitle>
            
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              className="input"
              type="text"
              placeholder="Enter full name"
              value={newStaff.name}
              onChange={(e) => setNewStaff({...newStaff, name: e.target.value})}
            />

            <Label htmlFor="role">Role</Label>
            <Input
              id="role"
              className="input"
              type="text"
              placeholder="e.g., VIP Server, Bar Manager, Kitchen Staff"
              value={newStaff.role}
              onChange={(e) => setNewStaff({...newStaff, role: e.target.value})}
            />

            <Label htmlFor="skills">Skills (comma-separated)</Label>
            <TextArea
              id="skills"
              className="input"
              placeholder="e.g., VIP Service, Wine Knowledge, Customer Relations"
              value={newStaff.skills}
              onChange={(e) => setNewStaff({...newStaff, skills: e.target.value})}
            />

            <Label htmlFor="availability">Availability</Label>
            <Input
              id="availability"
              className="input"
              type="text"
              placeholder="e.g., Evening shifts preferred"
              value={newStaff.availability}
              onChange={(e) => setNewStaff({...newStaff, availability: e.target.value})}
            />

            <Label htmlFor="experience">Experience</Label>
            <Input
              id="experience"
              className="input"
              type="text"
              placeholder="e.g., 5 years"
              value={newStaff.experience}
              onChange={(e) => setNewStaff({...newStaff, experience: e.target.value})}
            />

            <Button
              className="btn"
              onClick={handleAddStaff}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Add Staff Member
            </Button>
          </Section>
        </MainContent>
      </Content>
    </Container>
  );
};

export default StaffManagement; 