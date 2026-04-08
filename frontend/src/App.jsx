import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import axios from 'axios';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Marketplace from './pages/Marketplace';
import SkillGap from './pages/SkillGap';
import CareerGrowth from './pages/CareerGrowth';

const API_BASE = "http://localhost:5000/api";

function App() {
  const [role, setRole] = useState('Employee');
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Fetch current user when role changes
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userId = role === 'Manager' ? 'u3' : 'u1';
        const res = await axios.get(`${API_BASE}/user/profile?userId=${userId}`);
        setUser(res.data);
      } catch (err) {
        console.error("Error fetching user profile:", err);
      }
    };
    fetchUser();
  }, [role]);

  return (
    <div className="app-container">
      <Sidebar role={role} setRole={setRole} />
      <div className="main-content">
        <Navbar theme={theme} toggleTheme={toggleTheme} role={role} userName={user?.name} />
        <div className="page-content">
          <Routes>
            <Route path="/" element={<Dashboard role={role} />} />
            <Route path="/marketplace" element={<Marketplace role={role} />} />
            <Route path="/skills" element={<SkillGap />} />
            <Route path="/career" element={<CareerGrowth />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default App;
