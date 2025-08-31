import React from 'react';
import styled, { keyframes } from 'styled-components';

const slideInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 3rem;
  animation: ${slideInUp} 0.8s ease-out;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 800;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 1rem;
`;

const Subtitle = styled.p`
  color: #64748b;
  font-size: 1.1rem;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
  animation: ${slideInUp} 0.8s ease-out 0.2s both;
`;

const StatCard = styled.div`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  text-align: center;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
  }
`;

const StatNumber = styled.div`
  font-size: 2.5rem;
  font-weight: 800;
  color: #667eea;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  color: #64748b;
  font-weight: 600;
  font-size: 1rem;
`;

const StatChange = styled.div`
  font-size: 0.9rem;
  color: ${props => props.positive ? '#10b981' : '#ef4444'};
  font-weight: 600;
  margin-top: 0.5rem;
`;

const ChartsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  animation: ${slideInUp} 0.8s ease-out 0.4s both;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const ChartCard = styled.div`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

const ChartTitle = styled.h3`
  font-size: 1.3rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &::before {
    content: '📊';
    font-size: 1.2rem;
  }
`;

const ChartPlaceholder = styled.div`
  height: 300px;
  background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #64748b;
  font-size: 1.1rem;
  font-weight: 500;
  border: 2px dashed #cbd5e1;
`;

const RecentActivity = styled.div`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  margin-top: 2rem;
  animation: ${slideInUp} 0.8s ease-out 0.6s both;
`;

const ActivityTitle = styled.h3`
  font-size: 1.3rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &::before {
    content: '📈';
    font-size: 1.2rem;
  }
`;

const ActivityList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ActivityItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: #f8fafc;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
`;

const ActivityIcon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
`;

const ActivityContent = styled.div`
  flex: 1;
`;

const ActivityText = styled.div`
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 0.25rem;
`;

const ActivityTime = styled.div`
  font-size: 0.9rem;
  color: #64748b;
`;

const ActivityValue = styled.div`
  font-weight: 600;
  color: #10b981;
`;

const Analytics = () => {
  const stats = [
    { number: '5,678', label: 'Total Scans', change: '+12%', positive: true },
    { number: '1,234', label: 'QR Codes Created', change: '+8%', positive: true },
    { number: '89%', label: 'Success Rate', change: '+3%', positive: true },
    { number: '456', label: 'Active Campaigns', change: '-2%', positive: false },
  ];

  const recentActivity = [
    {
      id: 1,
      text: 'Company Website QR Code scanned',
      time: '2 minutes ago',
      value: '+1 scan'
    },
    {
      id: 2,
      text: 'Contact Info QR Code created',
      time: '15 minutes ago',
      value: 'New QR'
    },
    {
      id: 3,
      text: 'WiFi Network QR Code scanned',
      time: '1 hour ago',
      value: '+1 scan'
    },
    {
      id: 4,
      text: 'Product Link QR Code created',
      time: '2 hours ago',
      value: 'New QR'
    },
    {
      id: 5,
      text: 'Event Details QR Code scanned',
      time: '3 hours ago',
      value: '+1 scan'
    }
  ];

  return (
    <Container>
      <Header>
        <Title>Analytics Dashboard</Title>
        <Subtitle>Track your QR code performance and engagement metrics</Subtitle>
      </Header>

      <StatsGrid>
        {stats.map((stat, index) => (
          <StatCard key={index}>
            <StatNumber>{stat.number}</StatNumber>
            <StatLabel>{stat.label}</StatLabel>
            <StatChange positive={stat.positive}>
              {stat.change} from last month
            </StatChange>
          </StatCard>
        ))}
      </StatsGrid>

      <ChartsGrid>
        <ChartCard>
          <ChartTitle>Scan Trends</ChartTitle>
          <ChartPlaceholder>
            Chart showing scan trends over time
          </ChartPlaceholder>
        </ChartCard>

        <ChartCard>
          <ChartTitle>QR Code Performance</ChartTitle>
          <ChartPlaceholder>
            Chart showing QR code performance comparison
          </ChartPlaceholder>
        </ChartCard>
      </ChartsGrid>

      <RecentActivity>
        <ActivityTitle>Recent Activity</ActivityTitle>
        <ActivityList>
          {recentActivity.map((activity) => (
            <ActivityItem key={activity.id}>
              <ActivityIcon>📱</ActivityIcon>
              <ActivityContent>
                <ActivityText>{activity.text}</ActivityText>
                <ActivityTime>{activity.time}</ActivityTime>
              </ActivityContent>
              <ActivityValue>{activity.value}</ActivityValue>
            </ActivityItem>
          ))}
        </ActivityList>
      </RecentActivity>
    </Container>
  );
};

export default Analytics; 