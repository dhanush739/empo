import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'React', level: 85 },
  { name: 'Node.js', level: 65 },
  { name: 'Python', level: 40 },
  { name: 'UI/UX', level: 75 },
  { name: 'Cloud', level: 50 },
];

const Dashboard = ({ role }) => {
  const [backendMessage, setBackendMessage] = useState('');
  const [errorStatus, setErrorStatus] = useState('');

  const checkBackend = async () => {
    try {
      setErrorStatus('');
      setBackendMessage('Loading...');
      const response = await fetch("http://localhost:5000/api/test");
      if (!response.ok) {
        throw new Error('Network error');
      }
      const data = await response.json();
      console.log('API Response:', data);
      setBackendMessage(data.message);
    } catch (error) {
      console.error('API Error:', error);
      setErrorStatus('Failed to connect to backend.');
      setBackendMessage('');
    }
  };

  if (role === 'Manager') {
    return (
      <div className="animate-fade-in">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2>Manager Dashboard</h2>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            {errorStatus && <span style={{ color: 'red', fontSize: '0.875rem' }}>{errorStatus}</span>}
            {backendMessage && <span style={{ color: '#10b981', fontSize: '0.875rem' }}>{backendMessage}</span>}
            <button className="btn btn-primary" onClick={checkBackend}>Check Backend</button>
          </div>
        </div>
        <div className="grid grid-cols-3">
          <div className="card">
            <h3>Active Projects</h3>
            <p style={{fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)', margin: '1rem 0'}}>12</p>
            <p>+2 since last month</p>
          </div>
          <div className="card">
            <h3>Pending Applications</h3>
            <p style={{fontSize: '2rem', fontWeight: 'bold', color: 'var(--accent)', margin: '1rem 0'}}>24</p>
            <p>Needs review</p>
          </div>
          <div className="card">
            <h3>Talent Placed</h3>
            <p style={{fontSize: '2rem', fontWeight: 'bold', color: '#10b981', margin: '1rem 0'}}>8</p>
            <p>This quarter</p>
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
          {errorStatus && <span style={{ color: 'red', fontSize: '0.875rem' }}>{errorStatus}</span>}
          {backendMessage && <span style={{ color: '#10b981', fontSize: '0.875rem' }}>{backendMessage}</span>}
          <button className="btn btn-primary" onClick={checkBackend}>Check Backend</button>
          <div className="badge" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>Level: Mid-Senior Engineer</div>
        </div>
      </div>

      <div className="grid grid-cols-2" style={{ marginBottom: '2rem' }}>
        <div className="card">
          <h3 style={{marginBottom: '1rem'}}>Profile Strengths</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
            <span className="badge">Frontend Architecture</span>
            <span className="badge">Team Leadership</span>
            <span className="badge">Agile</span>
          </div>
          
          <h3 style={{marginBottom: '1rem', marginTop: '1.5rem'}}>Skills Matrix</h3>
          <div style={{ height: '200px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={80} style={{ fill: 'var(--text-muted)' }} />
                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '8px'}} />
                <Bar dataKey="level" fill="var(--primary)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 style={{marginBottom: '1rem'}}>AI Recommended Projects</h3>
          <p style={{marginBottom: '1.5rem'}}>Based on your skills and career trajectory, we found <strong>3</strong> highly matched projects.</p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { title: 'Global UI System Revamp', match: '92%', matchClass: 'match' },
              { title: 'Customer Portal Backend', match: '85%', matchClass: 'match' },
              { title: 'AI Recommendation Engine', match: '65%', matchClass: 'missing' },
            ].map((proj, i) => (
              <div key={i} style={{ border: '1px solid var(--border-color)', padding: '1rem', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h4 style={{marginBottom: '0.25rem'}}>{proj.title}</h4>
                  <p style={{fontSize: '0.875rem'}}>Duration: 3 months</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span className={`badge ${proj.matchClass}`}>Match: {proj.match}</span>
                  <button className="btn btn-primary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.875rem', marginTop: '0.5rem', display: 'block' }}>View</button>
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
