import React, { useState } from 'react';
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

const TemplateGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  animation: ${slideInUp} 0.8s ease-out 0.2s both;
`;

const TemplateCard = styled.div`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 20px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  overflow: hidden;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
  }
`;

const TemplateImage = styled.div`
  height: 200px;
  background: ${props => props.gradient};
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 120px;
    height: 120px;
    background: rgba(255, 255, 255, 0.2);
    border-radius: 50%;
  }
`;

const TemplateContent = styled.div`
  padding: 1.5rem;
`;

const TemplateTitle = styled.h3`
  font-size: 1.3rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 0.5rem;
`;

const TemplateDescription = styled.p`
  color: #64748b;
  font-size: 0.9rem;
  line-height: 1.5;
  margin-bottom: 1rem;
`;

const TemplateFeatures = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
`;

const FeatureTag = styled.span`
  background: rgba(102, 126, 234, 0.1);
  color: #667eea;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
`;

const UseTemplateButton = styled.button`
  width: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 0.75rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.9rem;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(102, 126, 234, 0.3);
  }
`;

const Templates = () => {
  const templates = [
    {
      id: 1,
      title: 'Business Professional',
      description: 'Clean and professional design perfect for corporate use',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      features: ['Corporate', 'Clean', 'Professional'],
      category: 'business'
    },
    {
      id: 2,
      title: 'Creative Modern',
      description: 'Bold and modern design with vibrant colors',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      features: ['Creative', 'Modern', 'Vibrant'],
      category: 'creative'
    },
    {
      id: 3,
      title: 'Minimalist',
      description: 'Simple and clean design focusing on content',
      gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      features: ['Minimal', 'Clean', 'Simple'],
      category: 'minimal'
    },
    {
      id: 4,
      title: 'Tech Startup',
      description: 'Modern tech-inspired design with gradients',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      features: ['Tech', 'Modern', 'Gradient'],
      category: 'tech'
    },
    {
      id: 5,
      title: 'Elegant Classic',
      description: 'Timeless design with sophisticated styling',
      gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
      features: ['Elegant', 'Classic', 'Sophisticated'],
      category: 'elegant'
    },
    {
      id: 6,
      title: 'Bold Marketing',
      description: 'Eye-catching design perfect for marketing campaigns',
      gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
      features: ['Bold', 'Marketing', 'Eye-catching'],
      category: 'marketing'
    }
  ];

  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredTemplates = selectedCategory === 'all' 
    ? templates 
    : templates.filter(template => template.category === selectedCategory);

  const handleUseTemplate = (template) => {
    // This would typically navigate to the generator with the template pre-selected
    console.log('Using template:', template.title);
  };

  return (
    <Container>
      <Header>
        <Title>Professional Templates</Title>
        <Subtitle>Choose from our collection of professionally designed QR code templates</Subtitle>
      </Header>

      <TemplateGrid>
        {filteredTemplates.map((template) => (
          <TemplateCard key={template.id} onClick={() => handleUseTemplate(template)}>
            <TemplateImage gradient={template.gradient} />
            <TemplateContent>
              <TemplateTitle>{template.title}</TemplateTitle>
              <TemplateDescription>{template.description}</TemplateDescription>
              <TemplateFeatures>
                {template.features.map((feature, index) => (
                  <FeatureTag key={index}>{feature}</FeatureTag>
                ))}
              </TemplateFeatures>
              <UseTemplateButton>Use This Template</UseTemplateButton>
            </TemplateContent>
          </TemplateCard>
        ))}
      </TemplateGrid>
    </Container>
  );
};

export default Templates; 