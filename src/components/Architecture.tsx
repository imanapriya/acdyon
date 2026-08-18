import React from 'react';
import { Cpu, GitFork, Lock, Activity, FileCode } from 'lucide-react';
import './Architecture.css';

export const Architecture: React.FC = () => {
  return (
    <section className="arch-section" id="architecture">
      <div className="arch-container">
        {/* Section Title */}
        <div className="section-header">
          <div className="section-badge">
            <Cpu size={14} className="indigo-text" />
            <span>Under The Hood</span>
          </div>
          <h2 className="section-title">Zero-Overhead Webhook Architecture</h2>
          <p className="section-desc">
            No heavy agents, no runner CPU overhead. Vigil receives pipeline event payloads directly from your CI provider via webhook or OIDC tokens.
          </p>
        </div>

        {/* Diagram Flow Cards */}
        <div className="arch-flow-grid">
          <div className="flow-card glass-panel">
            <div className="flow-step">Step 01</div>
            <div className="flow-icon-box">
              <FileCode size={24} className="emerald-text" />
            </div>
            <h3>Test Execution & Log Parsing</h3>
            <p>Runs standard Jest/PyTest XML reporters in your existing workflow without changing your test code.</p>
            <div className="tech-tag">JUnit XML / JSON</div>
          </div>

          <div className="flow-connector">
            <GitFork size={20} className="connector-icon" />
          </div>

          <div className="flow-card glass-panel highlight-card">
            <div className="flow-step">Step 02</div>
            <div className="flow-icon-box">
              <Activity size={24} className="indigo-text" />
            </div>
            <h3>Async Statistical Analysis</h3>
            <p>Vigil engine evaluates failure signatures against 30-day historical execution patterns to compute confidence scores.</p>
            <div className="tech-tag">Sub-100ms Inference</div>
          </div>

          <div className="flow-connector">
            <GitFork size={20} className="connector-icon" />
          </div>

          <div className="flow-card glass-panel">
            <div className="flow-step">Step 03</div>
            <div className="flow-icon-box">
              <Lock size={24} className="crimson-text" />
            </div>
            <h3>Non-Blocking Quarantine</h3>
            <p>Automatically posts GitHub Check annotations and updates status checks so green code merges without delay.</p>
            <div className="tech-tag">GitHub Check API</div>
          </div>
        </div>
      </div>
    </section>
  );
};
