import React from 'react';
import { Target, Trophy, Award } from 'lucide-react';

const CareerGrowth = () => {
  return (
    <div className="animate-fade-in">
      <h2>Career Growth & Pathing</h2>
      
      <div className="grid grid-cols-3" style={{ marginBottom: '2rem' }}>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ padding: '1rem', backgroundColor: 'var(--bg-hover)', borderRadius: '50%', marginBottom: '1rem', color: 'var(--primary)' }}>
            <Target size={32} />
          </div>
          <h3>Current Goal</h3>
          <p>Senior Frontend Engineer</p>
          <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--bg-hover)', borderRadius: '4px', marginTop: '1rem', overflow: 'hidden' }}>
            <div style={{ width: '75%', height: '100%', backgroundColor: 'var(--primary)' }}></div>
          </div>
          <p style={{fontSize: '0.75rem', marginTop: '0.5rem'}}>75% Ready</p>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ padding: '1rem', backgroundColor: 'var(--bg-hover)', borderRadius: '50%', marginBottom: '1rem', color: 'var(--accent)' }}>
            <Trophy size={32} />
          </div>
          <h3>Completed Projects</h3>
          <p style={{fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-main)'}}>4</p>
          <p style={{fontSize: '0.875rem'}}>This Year</p>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ padding: '1rem', backgroundColor: 'var(--bg-hover)', borderRadius: '50%', marginBottom: '1rem', color: '#10b981' }}>
            <Award size={32} />
          </div>
          <h3>Skills Mastered</h3>
          <p style={{fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-main)'}}>12</p>
          <p style={{fontSize: '0.875rem'}}>Verified Skills</p>
        </div>
      </div>

      <div className="card">
        <h3 style={{marginBottom: '1rem'}}>AI Skill Recommendations</h3>
        <p style={{marginBottom: '1.5rem'}}>To reach <strong>Senior Frontend Engineer</strong>, focus on these areas:</p>
        <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <li style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>1</div>
            <div>
              <h4>System Architecture</h4>
              <p style={{fontSize: '0.875rem', margin: 0}}>Learn about micro-frontends and state management at scale.</p>
            </div>
            <button className="btn btn-outline" style={{marginLeft: 'auto'}}>Find Courses</button>
          </li>
          <li style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>2</div>
            <div>
              <h4>Team Leadership</h4>
              <p style={{fontSize: '0.875rem', margin: 0}}>Apply for a mentorship program or lead a small project.</p>
            </div>
            <button className="btn btn-outline" style={{marginLeft: 'auto'}}>Find Projects</button>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default CareerGrowth;
