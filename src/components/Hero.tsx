import React from 'react';
import { ArrowRight, CheckCircle2, ShieldAlert, GitBranch, Sparkles } from 'lucide-react';
import './Hero.css';

interface HeroProps {
  onOpenAuth: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenAuth }) => {
  return (
    <section className="hero-section" id="hero-cta">
      <div className="hero-glow-bg"></div>
      
      <div className="hero-container">
        {/* Soothing Top Warm Badge */}
        <div className="hero-badge-wrapper">
          <div className="hero-badge">
            <Sparkles size={14} className="badge-icon" />
            <span>Built for engineering teams who hate flaky CI pipelines</span>
          </div>
        </div>

        {/* Soothing Warm Value Proposition */}
        <h1 className="hero-title">
          Quarantine Flaky Tests <br className="desktop-only" />
          <span className="hero-highlight">Before They Break Main</span>
        </h1>

        {/* Honest, High-Impact Subtitle */}
        <p className="hero-subtitle">
          Vigil CI connects directly to GitHub Actions and GitLab CI to detect non-deterministic test failures, quarantine them from blocking PR merges, and isolate root causes across build history.
        </p>

        {/* Call to Actions */}
        <div className="hero-cta-group">
          <button onClick={onOpenAuth} className="btn-primary">
            <span>Start Free Account</span>
            <ArrowRight size={18} />
          </button>
          <a href="#proof" className="btn-secondary">
            <GitBranch size={18} />
            <span>Explore Live Demo</span>
          </a>
        </div>

        {/* Honest Transparency Specs Banner */}
        <div className="hero-specs-grid">
          <div className="spec-card glass-panel">
            <div className="spec-header">
              <CheckCircle2 size={16} className="emerald-text" />
              <span className="spec-title">Zero Pipeline Latency</span>
            </div>
            <p className="spec-desc">Runs asynchronously via native Webhooks & OIDC without slowing runner speeds.</p>
          </div>

          <div className="spec-card glass-panel">
            <div className="spec-header">
              <ShieldAlert size={16} className="amber-text" />
              <span className="spec-title">Automated Quarantine</span>
            </div>
            <p className="spec-desc">Isolates flaky specs with high confidence before PR approval blocks.</p>
          </div>

          <div className="spec-card glass-panel">
            <div className="spec-header">
              <GitBranch size={16} className="indigo-text" />
              <span className="spec-title">Framework Agnostic</span>
            </div>
            <p className="spec-desc">Supports Jest, Playwright, Vitest, PyTest, Go Test, and JUnit XML outputs.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
