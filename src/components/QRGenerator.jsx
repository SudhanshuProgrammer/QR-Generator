import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import QRCode from 'qrcode';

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

const MainContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  animation: ${slideInUp} 0.8s ease-out 0.2s both;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const FormSection = styled.div`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  padding: 2.5rem;
  border-radius: 20px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &::before {
    content: '⚙️';
    font-size: 1.3rem;
  }
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  display: block;
  font-weight: 600;
  color: #374151;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
`;

const Select = styled.select`
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 1rem;
  background: rgba(255, 255, 255, 0.95);
  color: #1e293b;
  transition: all 0.3s ease;

  &:focus {
    border-color: #667eea;
    outline: none;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 1rem;
  background: rgba(255, 255, 255, 0.95);
  color: #1e293b;
  transition: all 0.3s ease;

  &:focus {
    border-color: #667eea;
    outline: none;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }

  &::placeholder {
    color: #9ca3af;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 1rem;
  background: rgba(255, 255, 255, 0.95);
  color: #1e293b;
  resize: vertical;
  min-height: 100px;
  transition: all 0.3s ease;

  &:focus {
    border-color: #667eea;
    outline: none;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

const ColorSection = styled.div`
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid #e5e7eb;
`;

const ColorGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
`;

const ColorOption = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  padding: 1rem;
  border-radius: 8px;
  transition: all 0.3s ease;
  border: 2px solid ${props => props.selected ? '#667eea' : 'transparent'};

  &:hover {
    background: rgba(102, 126, 234, 0.05);
  }
`;

const ColorSwatch = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${props => props.color};
  border: 2px solid #e5e7eb;
`;

const ColorName = styled.span`
  font-size: 0.8rem;
  color: #64748b;
  text-align: center;
`;

const QRDisplay = styled.div`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  padding: 2.5rem;
  border-radius: 20px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
`;

const QRImage = styled.img`
  max-width: 300px;
  max-height: 300px;
  border-radius: 12px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
`;

const Placeholder = styled.div`
  width: 300px;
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
  margin-bottom: 2rem;
`;

const DownloadButtons = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  justify-content: center;
`;

const DownloadButton = styled.button`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
  }

  &:disabled {
    background: #cbd5e1;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const QRGenerator = () => {
  const [qrType, setQrType] = useState('url');
  const [qrData, setQrData] = useState('');
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [qrColor, setQrColor] = useState('#000000');
  const [qrSize, setQrSize] = useState(300);

  // WiFi specific fields
  const [wifiData, setWifiData] = useState({
    ssid: '',
    password: '',
    encryption: 'WPA'
  });

  // Contact specific fields
  const [contactData, setContactData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    company: '',
    title: ''
  });

  const colorOptions = [
    { name: 'Black', color: '#000000' },
    { name: 'Blue', color: '#3B82F6' },
    { name: 'Green', color: '#10B981' },
    { name: 'Purple', color: '#8B5CF6' },
    { name: 'Red', color: '#EF4444' },
    { name: 'Orange', color: '#F97316' },
  ];

  useEffect(() => {
    generateQRCode();
  }, [qrType, qrData, wifiData, contactData, qrColor, qrSize]);

  const generateQRCode = async () => {
    try {
      let data = '';

      switch (qrType) {
        case 'url':
          data = qrData;
          break;
        case 'text':
          data = qrData;
          break;
        case 'wifi':
          data = `WIFI:S:${wifiData.ssid};T:${wifiData.encryption};P:${wifiData.password};;`;
          break;
        case 'contact':
          data = `BEGIN:VCARD\nVERSION:3.0\nFN:${contactData.firstName} ${contactData.lastName}\nORG:${contactData.company}\nTITLE:${contactData.title}\nTEL:${contactData.phone}\nEMAIL:${contactData.email}\nEND:VCARD`;
          break;
        case 'email':
          data = `mailto:${qrData}`;
          break;
        case 'phone':
          data = `tel:${qrData}`;
          break;
        default:
          data = qrData;
      }

      if (data) {
        const qrUrl = await QRCode.toDataURL(data, {
          width: qrSize,
          margin: 2,
          color: {
            dark: qrColor,
            light: '#FFFFFF'
          }
        });
        setQrCodeUrl(qrUrl);
      } else {
        setQrCodeUrl('');
      }
    } catch (error) {
      console.error('Error generating QR code:', error);
    }
  };

  const downloadQR = async (format) => {
    if (!qrCodeUrl) return;

    try {
      let dataUrl;
      let filename = `qr-code.${format}`;

      switch (format) {
        case 'png':
          dataUrl = qrCodeUrl;
          break;
        case 'svg':
          const svgData = await QRCode.toString(qrData || 'data', {
            width: qrSize,
            margin: 2,
            color: { dark: qrColor, light: '#FFFFFF' }
          });
          dataUrl = `data:image/svg+xml;base64,${btoa(svgData)}`;
          break;
        case 'jpg':
          dataUrl = await QRCode.toDataURL(qrData || 'data', {
            width: qrSize,
            margin: 2,
            color: { dark: qrColor, light: '#FFFFFF' },
            type: 'image/jpeg'
          });
          break;
        default:
          return;
      }

      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Error downloading QR code:', error);
    }
  };

  const renderFormFields = () => {
    switch (qrType) {
      case 'wifi':
        return (
          <>
            <FormGroup>
              <Label>Network Name (SSID)</Label>
              <Input
                type="text"
                value={wifiData.ssid}
                onChange={(e) => setWifiData({ ...wifiData, ssid: e.target.value })}
                placeholder="Enter WiFi network name"
              />
            </FormGroup>
            <FormGroup>
              <Label>Password</Label>
              <Input
                type="password"
                value={wifiData.password}
                onChange={(e) => setWifiData({ ...wifiData, password: e.target.value })}
                placeholder="Enter WiFi password"
              />
            </FormGroup>
            <FormGroup>
              <Label>Encryption Type</Label>
              <Select
                value={wifiData.encryption}
                onChange={(e) => setWifiData({ ...wifiData, encryption: e.target.value })}
              >
                <option value="WPA">WPA/WPA2/WPA3</option>
                <option value="WEP">WEP</option>
                <option value="nopass">No Password</option>
              </Select>
            </FormGroup>
          </>
        );

      case 'contact':
        return (
          <>
            <FormGroup>
              <Label>First Name</Label>
              <Input
                type="text"
                value={contactData.firstName}
                onChange={(e) => setContactData({ ...contactData, firstName: e.target.value })}
                placeholder="Enter first name"
              />
            </FormGroup>
            <FormGroup>
              <Label>Last Name</Label>
              <Input
                type="text"
                value={contactData.lastName}
                onChange={(e) => setContactData({ ...contactData, lastName: e.target.value })}
                placeholder="Enter last name"
              />
            </FormGroup>
            <FormGroup>
              <Label>Phone Number</Label>
              <Input
                type="tel"
                value={contactData.phone}
                onChange={(e) => setContactData({ ...contactData, phone: e.target.value })}
                placeholder="Enter phone number"
              />
            </FormGroup>
            <FormGroup>
              <Label>Email</Label>
              <Input
                type="email"
                value={contactData.email}
                onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                placeholder="Enter email address"
              />
            </FormGroup>
            <FormGroup>
              <Label>Company</Label>
              <Input
                type="text"
                value={contactData.company}
                onChange={(e) => setContactData({ ...contactData, company: e.target.value })}
                placeholder="Enter company name"
              />
            </FormGroup>
            <FormGroup>
              <Label>Job Title</Label>
              <Input
                type="text"
                value={contactData.title}
                onChange={(e) => setContactData({ ...contactData, title: e.target.value })}
                placeholder="Enter job title"
              />
            </FormGroup>
          </>
        );

      default:
        return (
          <FormGroup>
            <Label>
              {qrType === 'url' && 'URL'}
              {qrType === 'text' && 'Text'}
              {qrType === 'email' && 'Email Address'}
              {qrType === 'phone' && 'Phone Number'}
            </Label>
            {qrType === 'text' ? (
              <TextArea
                value={qrData}
                onChange={(e) => setQrData(e.target.value)}
                placeholder={`Enter your ${qrType}...`}
              />
            ) : (
              <Input
                type={qrType === 'email' ? 'email' : qrType === 'phone' ? 'tel' : 'url'}
                value={qrData}
                onChange={(e) => setQrData(e.target.value)}
                placeholder={`Enter your ${qrType}...`}
              />
            )}
          </FormGroup>
        );
    }
  };

  return (
    <Container>
      <Header>
        <Title>Advanced QR Code Generator</Title>
        <Subtitle>Create professional QR codes with multiple types and customization options</Subtitle>
      </Header>

      <MainContent>
        <FormSection>
          <SectionTitle>QR Code Settings</SectionTitle>
          
          <FormGroup>
            <Label>QR Code Type</Label>
            <Select value={qrType} onChange={(e) => setQrType(e.target.value)}>
              <option value="url">URL</option>
              <option value="text">Text</option>
              <option value="wifi">WiFi Network</option>
              <option value="contact">Contact Information</option>
              <option value="email">Email Address</option>
              <option value="phone">Phone Number</option>
            </Select>
          </FormGroup>

          {renderFormFields()}

          <FormGroup>
            <Label>QR Code Size</Label>
            <Select value={qrSize} onChange={(e) => setQrSize(Number(e.target.value))}>
              <option value={200}>Small (200px)</option>
              <option value={300}>Medium (300px)</option>
              <option value={400}>Large (400px)</option>
              <option value={500}>Extra Large (500px)</option>
            </Select>
          </FormGroup>

          <ColorSection>
            <Label>QR Code Color</Label>
            <ColorGrid>
              {colorOptions.map((color) => (
                <ColorOption
                  key={color.name}
                  selected={qrColor === color.color}
                  onClick={() => setQrColor(color.color)}
                >
                  <ColorSwatch color={color.color} />
                  <ColorName>{color.name}</ColorName>
                </ColorOption>
              ))}
            </ColorGrid>
          </ColorSection>
        </FormSection>

        <QRDisplay>
          {qrCodeUrl ? (
            <>
              <QRImage src={qrCodeUrl} alt="Generated QR Code" />
              <DownloadButtons>
                <DownloadButton onClick={() => downloadQR('png')}>
                  Download PNG
                </DownloadButton>
                <DownloadButton onClick={() => downloadQR('svg')}>
                  Download SVG
                </DownloadButton>
                <DownloadButton onClick={() => downloadQR('jpg')}>
                  Download JPG
                </DownloadButton>
              </DownloadButtons>
            </>
          ) : (
            <>
              <Placeholder>
                QR Code will appear here
              </Placeholder>
              <DownloadButtons>
                <DownloadButton disabled>Download PNG</DownloadButton>
                <DownloadButton disabled>Download SVG</DownloadButton>
                <DownloadButton disabled>Download JPG</DownloadButton>
              </DownloadButtons>
            </>
          )}
        </QRDisplay>
      </MainContent>
    </Container>
  );
};

export default QRGenerator; 