import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Marketplace from './pages/Marketplace';
import CareerGrowth from './pages/CareerGrowth';

function App() {
  const [role, setRole] = useState('Employee'); // Toggle between 'Employee' and 'Manager'
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return (
    <div className="app-container">
      <Sidebar role={role} setRole={setRole} />
      <div className="main-content">
        <Navbar theme={theme} toggleTheme={toggleTheme} role={role} />
        <main className="page-content">
          <Routes>
            <Route path="/" element={<Dashboard role={role} />} />
            <Route path="/marketplace" element={<Marketplace role={role} />} />
            <Route path="/career" element={<CareerGrowth />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
