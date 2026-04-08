import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import axios from 'axios';

const API_BASE = "http://localhost:5000/api";

const Dashboard = ({ role }) => {
  const [userData, setUserData] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const userId = role === 'Manager' ? 'u3' : 'u1';
        
        // Fetch User Profile
        const userRes = await axios.get(`${API_BASE}/user/profile?userId=${userId}`);
        setUserData(userRes.data);

        // Fetch Recommended Jobs
        const jobsRes = await axios.get(`${API_BASE}/jobs?userId=${userId}`);
        setRecommendations(jobsRes.data.slice(0, 3)); // Just top 3 for dashboard
        
        setLoading(false);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
        setError("Failed to load dashboard data. Please make sure the backend is running.");
        setLoading(false);
      }
    };

    fetchData();
  }, [role]);

  if (loading) return <div className="animate-fade-in"><p>Loading your career insights...</p></div>;
  if (error) return <div className="animate-fade-in"><p style={{ color: '#ef4444' }}>{error}</p></div>;

  const chartData = userData?.skills?.map(skill => ({
    name: skill,
    level: Math.floor(Math.random() * 40) + 60 // Simulated levels since mock data doesn't have it
  })) || [];

  if (role === 'Manager') {
    return (
      <div className="animate-fade-in">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2>Manager Dashboard</h2>
        </div>
        <div className="grid grid-cols-3">
          <div className="card">
            <h3>Active Projects</h3>
            <p style={{fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)', margin: '1rem 0'}}>12</p>
            <p>+2 since last month</p>
          </div>
          <div className="card">
            <h3>Department Skill Match</h3>
            <p style={{fontSize: '2rem', fontWeight: 'bold', color: 'var(--accent)', margin: '1rem 0'}}>78%</p>
            <p>Across Engineering team</p>
          </div>
          <div className="card">
            <h3>Talent Placed</h3>
            <p style={{fontSize: '2rem', fontWeight: 'bold', color: '#10b981', margin: '1rem 0'}}>{userData?.projectsCompleted || 0}</p>
            <p>Internal transitions</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2>Employee Overview</h2>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div className="badge" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
            Score: {userData?.performanceScore}% Match
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2" style={{ marginBottom: '2rem' }}>
        <div className="card">
          <h3 style={{marginBottom: '1rem'}}>Profile Strengths</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
            {userData?.skills?.map(skill => (
              <span key={skill} className="badge">{skill}</span>
            ))}
          </div>
          
          <h3 style={{marginBottom: '1rem', marginTop: '1.5rem'}}>Skills Matrix</h3>
          <div style={{ height: '200px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={80} style={{ fill: 'var(--text-muted)', fontSize: '12px' }} />
                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '8px'}} />
                <Bar dataKey="level" fill="var(--primary)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 style={{marginBottom: '1rem'}}>AI Recommended Projects</h3>
          <p style={{marginBottom: '1.5rem'}}>Based on your skills and career trajectory, we found <strong>{recommendations.length}</strong> highly matched projects.</p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {recommendations.map((proj, i) => (
              <div key={i} style={{ border: '1px solid var(--border-color)', padding: '1rem', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h4 style={{marginBottom: '0.25rem'}}>{proj.title}</h4>
                  <p style={{fontSize: '0.875rem'}}>{proj.department} • {proj.salaryRange}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span className={`badge ${proj.matchPercent >= 80 ? 'match' : proj.matchPercent < 50 ? 'missing' : ''}`}>
                    Match: {proj.matchPercent}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
