import React, { useState } from 'react';
import { X, ShieldCheck, GitBranch, Mail, Lock, ArrowRight, CheckCircle2 } from 'lucide-react';
import './AuthModal.css';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (email: string) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [email, setEmail] = useState<string>('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubmitted(true);
    }
  };

  const handleFinishLogin = () => {
    onLoginSuccess(email || 'engineering@team.com');
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="auth-overlay" onClick={onClose}>
      <div className="auth-card glass-panel" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="auth-close-btn" aria-label="Close modal">
          <X size={18} />
        </button>

        {!isSubmitted ? (
          <div className="auth-body">
            <div className="auth-header">
              <div className="auth-logo-badge">
                <ShieldCheck size={24} className="amber-text" />
              </div>
              <h2>Welcome to Vigil CI</h2>
              <p>Connect your repository to isolate flaky pipeline builds automatically.</p>
            </div>

            {/* SSO Action */}
            <button 
              type="button" 
              onClick={() => setIsSubmitted(true)}
              className="github-sso-btn"
            >
              <GitBranch size={18} />
              <span>Continue with GitHub Organization</span>
            </button>

            <div className="auth-divider">
              <span>or sign in with email</span>
            </div>

            {/* Email Form */}
            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label htmlFor="auth-email">Work Email</label>
                <div className="input-with-icon">
                  <Mail size={16} className="input-icon" />
                  <input
                    id="auth-email"
                    type="email"
                    required
                    placeholder="engineering@team.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="auth-password">Password</label>
                <div className="input-with-icon">
                  <Lock size={16} className="input-icon" />
                  <input
                    id="auth-password"
                    type="password"
                    required
                    placeholder="••••••••••••"
                  />
                </div>
              </div>

              <button type="submit" className="auth-submit-btn">
                <span>Access Telemetry Dashboard</span>
                <ArrowRight size={16} />
              </button>
            </form>

            <div className="auth-footer-note">
              <span>Honest SLA: Free tier includes 10,000 monthly test runs. No credit card required.</span>
            </div>
          </div>
        ) : (
          <div className="auth-success-state">
            <CheckCircle2 size={48} className="emerald-text" />
            <h3>Workspace Provisioned!</h3>
            <p>Welcome to Vigil CI. We've logged you into your demo environment session.</p>
            <button onClick={handleFinishLogin} className="auth-submit-btn">
              Return to Telemetry Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
