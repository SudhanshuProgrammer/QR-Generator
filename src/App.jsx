import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import QRGenerator from './components/QRGenerator';
import BulkGenerator from './components/BulkGenerator';
import Templates from './components/Templates';
import Analytics from './components/Analytics';
import UserProfile from './components/UserProfile';
import Login from './components/Login';
import Register from './components/Register';
import GlobalStyles from './styles/GlobalStyles';

const gradientAnimation = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(-45deg, #667eea, #764ba2, #f093fb, #f5576c);
  background-size: 400% 400%;
  animation: ${gradientAnimation} 15s ease infinite;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
`;

function App() {
  return (
    <Router>
      <GlobalStyles />
      <AppContainer>
        <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/generator" element={<QRGenerator />} />
          <Route path="/bulk" element={<BulkGenerator />} />
          <Route path="/templates" element={<Templates />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/profile" element={<UserProfile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </AppContainer>
    </Router>
  );
}

export default App;
