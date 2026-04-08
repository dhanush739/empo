import React from 'react';
import { Bell, Moon, Sun, User as UserIcon } from 'lucide-react';

const Navbar = ({ theme, toggleTheme, role, userName }) => {
  const firstName = userName ? userName.split(' ')[0] : (role === 'Manager' ? 'Sarah' : 'Alex');
  
  return (
    <header style={styles.header}>
      <div>
        <h1 style={{ fontSize: '1.25rem', margin: 0 }}>Welcome back, {firstName} 👋</h1>
        <p style={{ margin: 0, fontSize: '0.875rem' }}>Here is what's happening with your career today.</p>
      </div>

      <div style={styles.actions}>
        <button onClick={toggleTheme} style={styles.iconBtn}>
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
        <button style={styles.iconBtn}>
          <Bell size={20} />
          <span style={styles.badge}>3</span>
        </button>
        <div style={styles.profile}>
          <div style={styles.avatar}>
            <UserIcon size={20} />
          </div>
          <div style={styles.profileInfo}>
            <span style={{ fontWeight: '600', fontSize: '0.875rem' }}>{userName || (role === 'Manager' ? 'Sarah Jenkins' : 'Alex Doe')}</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{role}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1.5rem 2rem',
    backgroundColor: 'var(--bg-card)',
    borderBottom: '1px solid var(--border-color)',
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  iconBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--text-muted)',
    cursor: 'pointer',
    position: 'relative',
    padding: '0.5rem',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: '0',
    right: '0',
    backgroundColor: '#ef4444',
    color: 'white',
    fontSize: '0.65rem',
    width: '16px',
    height: '16px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
  },
  profile: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    paddingLeft: '1rem',
    borderLeft: '1px solid var(--border-color)',
  },
  avatar: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    backgroundColor: 'var(--bg-hover)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--primary)',
  },
  profileInfo: {
    display: 'flex',
    flexDirection: 'column',
  }
};

export default Navbar;
