import React, { useState, useEffect } from 'react';

const SkillGap = () => {
  const [targetRole, setTargetRole] = useState('Data Scientist');
  const [gapData, setGapData] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyzeGap = async () => {
    setLoading(true);
    try {
      // Fetching from the backend AI Logic endpoint we created earlier
      const res = await fetch('http://localhost:5000/api/skills/gap');
      const data = await res.json();
      setGapData(data);
    } catch (error) {
      console.error("Error fetching gap data", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    analyzeGap();
  }, []);

  return (
    <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Skill Gap Analyzer 🔍</h2>
        <select 
          value={targetRole} 
          onChange={(e) => setTargetRole(e.target.value)}
          style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
        >
          <option value="Data Scientist">Data Scientist</option>
          <option value="Senior Frontend Developer">Senior Frontend Developer</option>
          <option value="Cloud Architect">Cloud Architect</option>
        </select>
      </div>

      {loading || !gapData ? (
        <p>Analyzing profile using AI Engine...</p>
      ) : (
        <div style={{ display: 'grid', gap: '2rem' }}>
          
          <div style={{ background: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
            <h3 style={{ color: '#2563eb', marginBottom: '1rem' }}>Target Role: {targetRole}</h3>
            
            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ color: '#ef4444', marginBottom: '0.5rem' }}>Missing Skills (Priority Learning)</h4>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {gapData.missingSkills.map(skill => (
                  <span key={skill} style={{ background: '#fee2e2', color: '#991b1b', padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.875rem' }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 style={{ color: '#10b981', marginBottom: '0.5rem' }}>Current Mastered Skills</h4>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span style={{ background: '#d1fae5', color: '#065f46', padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.875rem' }}>React</span>
                <span style={{ background: '#d1fae5', color: '#065f46', padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.875rem' }}>Node.js</span>
              </div>
            </div>
          </div>

          <div style={{ background: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
            <h3 style={{ marginBottom: '1rem' }}>📚 Smart Training Recommendations</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ padding: '1rem', border: '1px solid #e5e7eb', borderRadius: '4px', marginBottom: '0.5rem' }}>
                <strong>Advanced Python & ML Logic</strong> - Coursera (Recommended for Data Scientist path)
              </li>
              <li style={{ padding: '1rem', border: '1px solid #e5e7eb', borderRadius: '4px' }}>
                <strong>AWS Certified Solutions Architect</strong> - Internal Training
              </li>
            </ul>
          </div>

        </div>
      )}
    </div>
  );
};

export default SkillGap;
