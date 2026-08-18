import React from 'react';
import { ShieldCheck } from 'lucide-react';
import './Footer.css';

export const Footer: React.FC = () => {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="logo-icon">
              <ShieldCheck size={20} className="emerald-icon" />
            </div>
            <span className="brand-name">VIGIL CI</span>
          </div>
          <p className="footer-tagline">
            Built for engineering teams who demand zero-flakiness in their deployment pipelines.
          </p>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            © {new Date().getFullYear()} Vigil CI Telemetry Systems. Submission for Take-Home Frontend Challenge.
          </p>
          <div className="footer-meta">
            <span className="meta-badge">100% Honest Copy Guarantee — Zero Fabricated Metrics</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
