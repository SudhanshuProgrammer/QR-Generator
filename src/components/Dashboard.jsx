import React from 'react';
import { Link } from 'react-router-dom';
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
  font-size: 3rem;
  font-weight: 800;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 1rem;
`;

const Subtitle = styled.p`
  color: #64748b;
  font-size: 1.2rem;
  max-width: 600px;
  margin: 0 auto;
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

const QuickActions = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
  animation: ${slideInUp} 0.8s ease-out 0.4s both;
`;

const ActionCard = styled(Link)`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  text-decoration: none;
  color: inherit;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, #667eea, #764ba2, #f093fb);
  }

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
  }
`;

const ActionIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 1rem;
`;

const ActionTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 0.5rem;
`;

const ActionDescription = styled.p`
  color: #64748b;
  line-height: 1.6;
`;

const RecentSection = styled.div`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  animation: ${slideInUp} 0.8s ease-out 0.6s both;
`;

const SectionTitle = styled.h2`
  font-size: 1.8rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &::before {
    content: '📊';
    font-size: 1.5rem;
  }
`;

const QRGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1.5rem;
`;

const QRCard = styled.div`
  background: #f8fafc;
  padding: 1.5rem;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  }
`;

const QRImage = styled.div`
  width: 100px;
  height: 100px;
  background: #e2e8f0;
  border-radius: 8px;
  margin: 0 auto 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  color: #64748b;
`;

const QRTitle = styled.div`
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 0.5rem;
  text-align: center;
`;

const QRDate = styled.div`
  font-size: 0.9rem;
  color: #64748b;
  text-align: center;
`;

const Dashboard = () => {
  const stats = [
    { number: '1,234', label: 'QR Codes Generated' },
    { number: '5,678', label: 'Total Scans' },
    { number: '89%', label: 'Success Rate' },
    { number: '12', label: 'Active Templates' },
  ];

  const quickActions = [
    {
      icon: '🎯',
      title: 'Create QR Code',
      description: 'Generate a new QR code with advanced customization options',
      path: '/generator'
    },
    {
      icon: '📦',
      title: 'Bulk Generate',
      description: 'Create multiple QR codes at once for your business needs',
      path: '/bulk'
    },
    {
      icon: '🎨',
      title: 'Templates',
      description: 'Choose from professional templates and designs',
      path: '/templates'
    },
    {
      icon: '📈',
      title: 'Analytics',
      description: 'View detailed analytics and scan statistics',
      path: '/analytics'
    }
  ];

  const recentQRCodes = [
    { id: 1, title: 'Company Website', date: '2024-01-15', type: 'URL' },
    { id: 2, title: 'Contact Info', date: '2024-01-14', type: 'vCard' },
    { id: 3, title: 'WiFi Network', date: '2024-01-13', type: 'WiFi' },
    { id: 4, title: 'Product Link', date: '2024-01-12', type: 'URL' },
    { id: 5, title: 'Event Details', date: '2024-01-11', type: 'Text' },
    { id: 6, title: 'Social Media', date: '2024-01-10', type: 'URL' },
  ];

  return (
    <Container>
      <Header>
        <Title>Welcome to QRfy</Title>
        <Subtitle>
          The ultimate QR code generator with advanced features, analytics, and professional templates.
          Create, manage, and track your QR codes with ease.
        </Subtitle>
      </Header>

      <StatsGrid>
        {stats.map((stat, index) => (
          <StatCard key={index}>
            <StatNumber>{stat.number}</StatNumber>
            <StatLabel>{stat.label}</StatLabel>
          </StatCard>
        ))}
      </StatsGrid>

      <QuickActions>
        {quickActions.map((action, index) => (
          <ActionCard key={index} to={action.path}>
            <ActionIcon>{action.icon}</ActionIcon>
            <ActionTitle>{action.title}</ActionTitle>
            <ActionDescription>{action.description}</ActionDescription>
          </ActionCard>
        ))}
      </QuickActions>

      <RecentSection>
        <SectionTitle>Recent QR Codes</SectionTitle>
        <QRGrid>
          {recentQRCodes.map((qr) => (
            <QRCard key={qr.id}>
              <QRImage>📱</QRImage>
              <QRTitle>{qr.title}</QRTitle>
              <QRDate>{qr.date} • {qr.type}</QRDate>
            </QRCard>
          ))}
        </QRGrid>
      </RecentSection>
    </Container>
  );
};

export default Dashboard; 