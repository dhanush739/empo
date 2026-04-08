import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Briefcase, TrendingUp, BarChart3, Settings, Users } from 'lucide-react';

const Sidebar = ({ role, setRole }) => {
  const navItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Marketplace', path: '/marketplace', icon: <Briefcase size={20} /> },
    { name: 'Skill Gap Analysis', path: '/skills', icon: <BarChart3 size={20} /> },
    { name: 'Career Growth', path: '/career', icon: <TrendingUp size={20} /> },
  ];

  return (
    <aside style={styles.sidebar}>
      <div style={styles.logo}>
        <div style={styles.logoIcon}>TF</div>
        <h2>TalentFlow <span style={{ color: 'var(--primary)'}}>AI</span></h2>
      </div>

      <nav style={styles.nav}>
        {navItems.map((item) => (
           <NavLink 
            key={item.name} 
            to={item.path} 
            style={({ isActive }) => ({
              ...styles.navLink,
              ...(isActive ? styles.activeLink : {})
            })}
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div style={styles.roleToggle}>
        <p style={{fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem'}}>Demo Role Toggle</p>
        <button 
          className={role === 'Employee' ? 'btn btn-primary' : 'btn btn-outline'} 
          onClick={() => setRole('Employee')}
          style={{ width: '100%', marginBottom: '0.5rem' }}
        >
          <Users size={16} /> Employee
        </button>
        <button 
          className={role === 'Manager' ? 'btn btn-primary' : 'btn btn-outline'} 
          onClick={() => setRole('Manager')}
          style={{ width: '100%' }}
        >
          <Briefcase size={16} /> Manager
        </button>
      </div>
    </aside>
  );
};

const styles = {
  sidebar: {
    width: '260px',
    backgroundColor: 'var(--bg-card)',
    borderRight: '1px solid var(--border-color)',
    display: 'flex',
    flexDirection: 'column',
    padding: '1.5rem',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    marginBottom: '2.5rem',
  },
  logoIcon: {
    background: 'linear-gradient(135deg, var(--primary), var(--accent))',
    color: 'white',
    width: '40px',
    height: '40px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
  },
  nav: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    flex: 1,
  },
  navLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0.75rem 1rem',
    borderRadius: 'var(--radius-md)',
    color: 'var(--text-muted)',
    transition: 'all 0.2s',
    fontWeight: '500',
  },
  activeLink: {
    backgroundColor: 'var(--bg-hover)',
    color: 'var(--primary)',
  },
  roleToggle: {
    marginTop: 'auto',
    padding: '1rem',
    backgroundColor: 'var(--bg-hover)',
    borderRadius: 'var(--radius-md)',
  }
};

export default Sidebar;
