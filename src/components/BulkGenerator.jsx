import React, { useState } from 'react';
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
    content: '📦';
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

const TextArea = styled.textarea`
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 1rem;
  background: rgba(255, 255, 255, 0.95);
  color: #1e293b;
  resize: vertical;
  min-height: 150px;
  transition: all 0.3s ease;

  &:focus {
    border-color: #667eea;
    outline: none;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

const FileInput = styled.input`
  display: none;
`;

const FileInputLabel = styled.label`
  display: block;
  padding: 1rem;
  border: 2px dashed #cbd5e1;
  border-radius: 8px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.95);
  color: #64748b;

  &:hover {
    border-color: #667eea;
    background: rgba(102, 126, 234, 0.05);
  }
`;

const GenerateButton = styled.button`
  width: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 1rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
  margin-top: 1rem;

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

const ResultsSection = styled.div`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  padding: 2.5rem;
  border-radius: 20px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  max-height: 600px;
  overflow-y: auto;
`;

const ResultsTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &::before {
    content: '📱';
    font-size: 1.3rem;
  }
`;

const QRGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 1.5rem;
`;

const QRCard = styled.div`
  background: #f8fafc;
  padding: 1rem;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  text-align: center;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  }
`;

const QRImage = styled.img`
  width: 100px;
  height: 100px;
  border-radius: 8px;
  margin-bottom: 0.5rem;
`;

const QRTitle = styled.div`
  font-weight: 600;
  color: #1e293b;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
  word-break: break-word;
`;

const DownloadButton = styled.button`
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-weight: 600;
  font-size: 0.8rem;
  transition: all 0.3s ease;
  width: 100%;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
  }
`;

const BulkDownloadButton = styled.button`
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.3s ease;
  margin-top: 2rem;
  width: 100%;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(245, 158, 11, 0.3);
  }

  &:disabled {
    background: #cbd5e1;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const BulkGenerator = () => {
  const [qrType, setQrType] = useState('url');
  const [inputMethod, setInputMethod] = useState('text');
  const [qrData, setQrData] = useState('');
  const [qrColor, setQrColor] = useState('#000000');
  const [qrSize, setQrSize] = useState(300);
  const [generatedQRCodes, setGeneratedQRCodes] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const colorOptions = [
    { name: 'Black', color: '#000000' },
    { name: 'Blue', color: '#3B82F6' },
    { name: 'Green', color: '#10B981' },
    { name: 'Purple', color: '#8B5CF6' },
    { name: 'Red', color: '#EF4444' },
    { name: 'Orange', color: '#F97316' },
  ];

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setQrData(e.target.result);
      };
      reader.readAsText(file);
    }
  };

  const generateBulkQRCodes = async () => {
    if (!qrData.trim()) return;

    setIsGenerating(true);
    const lines = qrData.split('\n').filter(line => line.trim());
    const qrCodes = [];

    try {
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;

        let data = '';
        switch (qrType) {
          case 'url':
            data = line.startsWith('http') ? line : `https://${line}`;
            break;
          case 'text':
            data = line;
            break;
          case 'email':
            data = `mailto:${line}`;
            break;
          case 'phone':
            data = `tel:${line}`;
            break;
          default:
            data = line;
        }

        const qrUrl = await QRCode.toDataURL(data, {
          width: qrSize,
          margin: 2,
          color: {
            dark: qrColor,
            light: '#FFFFFF'
          }
        });

        qrCodes.push({
          id: i,
          title: line.length > 20 ? line.substring(0, 20) + '...' : line,
          data: line,
          qrUrl: qrUrl
        });
      }

      setGeneratedQRCodes(qrCodes);
    } catch (error) {
      console.error('Error generating bulk QR codes:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadSingleQR = async (qrCode, format) => {
    try {
      let dataUrl;
      let filename = `qr-${qrCode.id}.${format}`;

      switch (format) {
        case 'png':
          dataUrl = qrCode.qrUrl;
          break;
        case 'svg':
          const svgData = await QRCode.toString(qrCode.data, {
            width: qrSize,
            margin: 2,
            color: { dark: qrColor, light: '#FFFFFF' }
          });
          dataUrl = `data:image/svg+xml;base64,${btoa(svgData)}`;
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

  const downloadAllQRCodes = async () => {
    // This would typically create a ZIP file with all QR codes
    // For now, we'll download them one by one
    for (const qrCode of generatedQRCodes) {
      await downloadSingleQR(qrCode, 'png');
    }
  };

  return (
    <Container>
      <Header>
        <Title>Bulk QR Code Generator</Title>
        <Subtitle>Create multiple QR codes at once for your business needs</Subtitle>
      </Header>

      <MainContent>
        <FormSection>
          <SectionTitle>Bulk Generation Settings</SectionTitle>
          
          <FormGroup>
            <Label>QR Code Type</Label>
            <Select value={qrType} onChange={(e) => setQrType(e.target.value)}>
              <option value="url">URL</option>
              <option value="text">Text</option>
              <option value="email">Email Address</option>
              <option value="phone">Phone Number</option>
            </Select>
          </FormGroup>

          <FormGroup>
            <Label>Input Method</Label>
            <Select value={inputMethod} onChange={(e) => setInputMethod(e.target.value)}>
              <option value="text">Text Input (One per line)</option>
              <option value="file">Upload CSV/TXT File</option>
            </Select>
          </FormGroup>

          <FormGroup>
            <Label>
              {inputMethod === 'text' ? 'Enter Data (One per line)' : 'Upload File'}
            </Label>
            {inputMethod === 'text' ? (
              <TextArea
                value={qrData}
                onChange={(e) => setQrData(e.target.value)}
                placeholder={`Enter your ${qrType}s, one per line...`}
              />
            ) : (
              <FileInputLabel>
                <FileInput
                  type="file"
                  accept=".txt,.csv"
                  onChange={handleFileUpload}
                />
                📁 Click to upload file or drag and drop
              </FileInputLabel>
            )}
          </FormGroup>

          <FormGroup>
            <Label>QR Code Size</Label>
            <Select value={qrSize} onChange={(e) => setQrSize(Number(e.target.value))}>
              <option value={200}>Small (200px)</option>
              <option value={300}>Medium (300px)</option>
              <option value={400}>Large (400px)</option>
            </Select>
          </FormGroup>

          <FormGroup>
            <Label>QR Code Color</Label>
            <Select value={qrColor} onChange={(e) => setQrColor(e.target.value)}>
              {colorOptions.map((color) => (
                <option key={color.name} value={color.color}>
                  {color.name}
                </option>
              ))}
            </Select>
          </FormGroup>

          <GenerateButton 
            onClick={generateBulkQRCodes}
            disabled={!qrData.trim() || isGenerating}
          >
            {isGenerating ? 'Generating...' : `Generate ${qrData.split('\n').filter(line => line.trim()).length} QR Codes`}
          </GenerateButton>
        </FormSection>

        <ResultsSection>
          <ResultsTitle>
            Generated QR Codes ({generatedQRCodes.length})
          </ResultsTitle>
          
          {generatedQRCodes.length > 0 ? (
            <>
              <QRGrid>
                {generatedQRCodes.map((qrCode) => (
                  <QRCard key={qrCode.id}>
                    <QRImage src={qrCode.qrUrl} alt={`QR Code ${qrCode.id}`} />
                    <QRTitle>{qrCode.title}</QRTitle>
                    <DownloadButton onClick={() => downloadSingleQR(qrCode, 'png')}>
                      Download PNG
                    </DownloadButton>
                  </QRCard>
                ))}
              </QRGrid>
              
              <BulkDownloadButton onClick={downloadAllQRCodes}>
                Download All QR Codes
              </BulkDownloadButton>
            </>
          ) : (
            <div style={{ textAlign: 'center', color: '#64748b', padding: '2rem' }}>
              Generated QR codes will appear here
            </div>
          )}
        </ResultsSection>
      </MainContent>
    </Container>
  );
};

export default BulkGenerator; 