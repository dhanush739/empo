import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE = "http://localhost:5000/api";

const SkillGap = () => {
  const [roles, setRoles] = useState([]);
  const [targetRole, setTargetRole] = useState('Senior Frontend Developer');
  const [gapData, setGapData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch roles on mount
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

  const analyzeGap = async (roleName) => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(`${API_BASE}/skills/gap?userId=u1&targetRole=${roleName}`);
      setGapData(res.data);
    } catch (err) {
      console.error("Error fetching gap data", err);
      setError("Failed to analyze skill gap for this role.");
    }
    setLoading(false);
  };

  useEffect(() => {
    analyzeGap(targetRole);
  }, [targetRole]);

  return (
    <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Skill Gap Analyzer 🔍</h2>
        <select 
          value={targetRole} 
          onChange={(e) => setTargetRole(e.target.value)}
          style={{ 
            padding: '0.6rem 1rem', 
            borderRadius: 'var(--radius-md)', 
            border: '1px solid var(--border-color)',
            backgroundColor: 'var(--bg-card)',
            color: 'var(--text-main)',
            fontSize: '0.875rem'
          }}
        >
          {roles.map(r => (
            <option key={r.id} value={r.title}>{r.title}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <p>Analyzing profile using AI Engine...</p>
        </div>
      ) : error ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <p style={{ color: '#ef4444' }}>{error}</p>
        </div>
      ) : gapData && (
        <div style={{ display: 'grid', gap: '2rem' }}>
          
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ color: 'var(--primary)' }}>Target Role: {targetRole}</h3>
              <div className="badge match" style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>
                {gapData.matchPercent}% Ready
              </div>
            </div>
            
            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ color: '#ef4444', marginBottom: '0.75rem', fontSize: '0.9rem' }}>Missing Skills (Priority Learning)</h4>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {gapData.missingSkills.length > 0 ? gapData.missingSkills.map(skill => (
                  <span key={skill} className="badge missing" style={{ fontSize: '0.85rem' }}>
                    {skill}
                  </span>
                )) : (
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>No missing skills! You are ready for this role.</p>
                )}
              </div>
            </div>

            <div>
              <h4 style={{ color: '#10b981', marginBottom: '0.75rem', fontSize: '0.9rem' }}>Mastered Skills for this Role</h4>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {gapData.matchedSkills.map(skill => (
                  <span key={skill} className="badge match" style={{ fontSize: '0.85rem' }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="card">
            <h3 style={{ marginBottom: '1.5rem' }}>📚 Smart Training Recommendations</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ padding: '1rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', background: 'var(--bg-hover)' }}>
                <p style={{ fontWeight: '600', color: 'var(--text-main)', marginBottom: '0.25rem' }}>AI Career Path Recommendation</p>
                <p style={{ fontSize: '0.875rem' }}>
                  You are at level <strong>{gapData.readinessScore} / 5</strong> for the <strong>{targetRole}</strong> track. 
                  Focus on mastering {gapData.missingSkills[0] || 'the remaining few skills'} to bridge the gap.
                </p>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <li style={{ padding: '1rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong style={{ color: 'var(--text-main)' }}>Advanced Career Logic</strong>
                    <p style={{ fontSize: '0.8rem' }}>Internal Training • 15 hours</p>
                  </div>
                  <button className="btn btn-outline" style={{ fontSize: '0.75rem' }}>Enroll</button>
                </li>
              </ul>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default SkillGap;
