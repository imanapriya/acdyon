import React from 'react';
import { Moon, Sun, Terminal, LogIn, User, LogOut } from 'lucide-react';
import './Navbar.css';

interface NavbarProps {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  onOpenConsole: () => void;
  onOpenAuth: () => void;
  isLoggedIn: boolean;
  userEmail: string;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  theme, 
  toggleTheme, 
  onOpenConsole, 
  onOpenAuth,
  isLoggedIn,
  userEmail,
  onLogout
}) => {
  return (
    <header className="navbar-container">
      <div className="navbar-inner">
        {/* Brand Logo with 3D Emblem */}
        <a href="#" className="navbar-brand">
          <div className="logo-icon logo-3d-wrapper">
            <img src="/logo3d.png" alt="Vigil CI 3D Emblem" className="logo-3d-img" />
          </div>
          <div className="logo-text">
            <span className="brand-name">VIGIL</span>
            <span className="brand-tag">CI</span>
          </div>
          <span className="live-status-pill">
            <span className="status-dot"></span>
            {isLoggedIn ? 'Session Connected' : 'Warm Engine Active'}
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="navbar-links">
          <a href="#proof" className="nav-link">Flake Inspector</a>
          <a href="#quarantine" className="nav-link">Quarantine Simulator</a>
          <a href="#architecture" className="nav-link">Architecture</a>
        </nav>

        {/* Action Controls */}
        <div className="navbar-actions">
          <button 
            onClick={onOpenConsole} 
            className="icon-btn console-btn" 
            title="Telemetry Console"
            aria-label="Open Telemetry Console"
          >
            <Terminal size={17} />
          </button>

          <button 
            onClick={toggleTheme} 
            className="icon-btn theme-toggle"
            title={`Switch to ${theme === 'dark' ? 'Warm Beige' : 'Warm Dark'} Mode`}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          {isLoggedIn ? (
            <div className="user-profile-pill">
              <User size={15} className="amber-icon" />
              <span className="user-email-text">{userEmail || 'engineering@team.com'}</span>
              <button 
                onClick={onLogout} 
                className="logout-icon-btn" 
                title="Sign Out"
                aria-label="Sign Out"
              >
                <LogOut size={14} />
              </button>
            </div>
          ) : (
            <button 
              onClick={onOpenAuth} 
              className="primary-cta-btn"
            >
              <LogIn size={16} />
              <span>Sign In / Demo</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
