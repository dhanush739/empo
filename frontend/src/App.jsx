import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Marketplace from './pages/Marketplace'; // Represents Job Opportunities
import SkillGap from './pages/SkillGap';

function App() {
  const [role, setRole] = useState('Employee');

  return (
    <Router>
      <div style={{ fontFamily: 'system-ui, sans-serif' }}>
        <nav style={{ padding: '1rem', background: '#2563eb', color: 'white', display: 'flex', gap: '1rem' }}>
          <h2 style={{ margin: 0, paddingRight: '2rem' }}>AI Career Platform</h2>
          <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Dashboard</Link>
          <Link to="/skills" style={{ color: 'white', textDecoration: 'none' }}>Skill Gap Analysis</Link>
          <Link to="/jobs" style={{ color: 'white', textDecoration: 'none' }}>Job Market</Link>
        </nav>
        
        <main style={{ padding: '2rem' }}>
          <Routes>
            <Route path="/" element={<Dashboard role={role} />} />
            <Route path="/jobs" element={<Marketplace role={role} />} />
            <Route path="/skills" element={<SkillGap />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
