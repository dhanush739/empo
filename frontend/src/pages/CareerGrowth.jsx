import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Target, Trophy, Award, Search } from 'lucide-react';

const API_BASE = "http://localhost:5000/api";

const CareerGrowth = () => {
  const [targetRole, setTargetRole] = useState('Senior Frontend Developer');
  const [growthData, setGrowthData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [roles, setRoles] = useState([]);

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const res = await axios.get(`${API_BASE}/skills/roles`);
        setRoles(res.data);
      } catch (err) {
        console.error("Error fetching roles", err);
      }
    };
    fetchRoles();
  }, []);

  useEffect(() => {
    const fetchGrowthData = async () => {
      setLoading(true);
      try {
        // Fetch recommendations and career path info
        const [recRes, pathRes] = await Promise.all([
          axios.get(`${API_BASE}/recommendations?userId=u1&targetRole=${targetRole}`),
          axios.get(`${API_BASE}/career/path?userId=u1&targetRole=${targetRole}`)
        ]);
        
        setGrowthData({
          analysis: recRes.data,
          pathing: pathRes.data
        });
        setLoading(false);
      } catch (err) {
        console.error("Error fetching growth data:", err);
        setLoading(false);
      }
    };

    fetchGrowthData();
  }, [targetRole]);

  if (loading) return <div className="animate-fade-in"><p>Building your personalized career roadmap...</p></div>;

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Career Growth & Pathing</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Target:</span>
          <select 
            value={targetRole} 
            onChange={(e) => setTargetRole(e.target.value)}
            style={{ 
              padding: '0.5rem 1rem', 
              borderRadius: 'var(--radius-md)', 
              border: '1px solid var(--border-color)',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--primary)',
              fontWeight: '600'
            }}
          >
            {roles.map(r => (
              <option key={r.id} value={r.title}>{r.title}</option>
            ))}
          </select>
        </div>
      </div>
      
      <div className="grid grid-cols-3" style={{ marginBottom: '2rem' }}>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ padding: '1rem', backgroundColor: 'var(--bg-hover)', borderRadius: '50%', marginBottom: '1rem', color: 'var(--primary)' }}>
            <Target size={32} />
          </div>
          <h3>Path Readiness</h3>
          <p>{targetRole}</p>
          <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--bg-hover)', borderRadius: '4px', marginTop: '1rem', overflow: 'hidden' }}>
            <div style={{ width: `${growthData?.pathing?.currentLevel * 20 || 0}%`, height: '100%', backgroundColor: 'var(--primary)', transition: 'width 1s ease-in-out' }}></div>
          </div>
          <p style={{fontSize: '0.75rem', marginTop: '0.5rem'}}>Level {growthData?.pathing?.currentLevel} of 5</p>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ padding: '1rem', backgroundColor: 'var(--bg-hover)', borderRadius: '50%', marginBottom: '1rem', color: 'var(--accent)' }}>
            <Trophy size={32} />
          </div>
          <h3>Training Progress</h3>
          <p style={{fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-main)'}}>{growthData?.analysis?.upskillCourses?.length || 0}</p>
          <p style={{fontSize: '0.875rem'}}>Recommended Courses</p>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ padding: '1rem', backgroundColor: 'var(--bg-hover)', borderRadius: '50%', marginBottom: '1rem', color: '#10b981' }}>
            <Award size={32} />
          </div>
          <h3>Next Stage</h3>
          <p style={{ fontWeight: '600' }}>{growthData?.pathing?.path?.[growthData?.pathing?.currentLevel]?.stage || 'Goal Reached'}</p>
          <p style={{fontSize: '0.875rem'}}>Projected path</p>
        </div>
      </div>

      <div className="grid grid-cols-2">
        <div className="card">
          <h3 style={{marginBottom: '1.25rem'}}>📚 AI-Powered Course Map</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {growthData?.analysis?.upskillCourses?.map((course, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ 
                  width: '40px', height: '40px', borderRadius: '50%', 
                  backgroundColor: i === 0 ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)', 
                  color: i === 0 ? '#ef4444' : '#f59e0b', 
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' 
                }}>{i + 1}</div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontSize: '0.95rem', marginBottom: '0.1rem' }}>{course.title}</h4>
                  <p style={{fontSize: '0.8rem'}}>{course.provider} • {course.difficulty}</p>
                </div>
                <button className="btn btn-outline" style={{ fontSize: '0.75rem' }}>Enroll</button>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 style={{marginBottom: '1.25rem'}}>🛠️ Recommended Real-world Projects</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {growthData?.analysis?.suggestedProjects?.map((proj, i) => (
              <div key={i} style={{ padding: '1rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                   <h4 style={{ fontSize: '0.95rem' }}>{proj.title}</h4>
                   <span className="badge match">{proj.matchPercent}% Match</span>
                </div>
                <p style={{ fontSize: '0.8rem', marginBottom: '0.75rem' }}>{proj.description}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                   <div style={{ display: 'flex', gap: '0.25rem' }}>
                     {proj.skills.slice(0, 2).map(s => <span key={s} className="badge" style={{ fontSize: '0.7rem' }}>{s}</span>)}
                   </div>
                   <button className="btn btn-primary" style={{ fontSize: '0.75rem', padding: '0.4rem 0.8rem' }}>View Details</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CareerGrowth;
