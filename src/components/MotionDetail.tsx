import React, { useState } from 'react';
import { Sliders, ShieldCheck, Zap, ArrowRightLeft, Sparkles } from 'lucide-react';
import './MotionDetail.css';

export const MotionDetail: React.FC = () => {
  const [quarantineSensitivity, setQuarantineSensitivity] = useState<number>(3);
  const [autoBranchIsolation, setAutoBranchIsolation] = useState<boolean>(true);

  // Dynamic status based on micro-interaction input
  const getThresholdLabel = () => {
    switch (quarantineSensitivity) {
      case 1:
        return { text: 'Strict (Quarantine on 1st Failure)', color: 'var(--accent-crimson)' };
      case 2:
        return { text: 'Aggressive (Quarantine on 2 Failures)', color: 'var(--accent-amber)' };
      case 3:
        return { text: 'Balanced (Standard ML Telemetry)', color: 'var(--accent-emerald)' };
      case 4:
        return { text: 'Conservative (Require 4+ Failures)', color: 'var(--accent-indigo)' };
      default:
        return { text: 'Custom Policy', color: 'var(--text-primary)' };
    }
  };

  const thresholdInfo = getThresholdLabel();

  return (
    <section className="motion-section" id="quarantine">
      <div className="motion-container">
        <div className="motion-grid">
          {/* Left Column: Text & Micro-interaction Rationale */}
          <div className="motion-text-col">
            <div className="section-badge">
              <Sparkles size={14} className="emerald-text" />
              <span>Restrained Micro-Interaction</span>
            </div>
            <h2 className="motion-heading">Live Quarantine Policy Simulation</h2>
            <p className="motion-copy">
              Instead of static screenshots or marketing claims, tune the quarantine engine policy in real-time below. Notice how the system calculates risk boundaries instantly without restarting runners.
            </p>

            <div className="feature-bullets">
              <div className="bullet-item">
                <ShieldCheck size={18} className="emerald-text" />
                <span>Zero false positives on main branch merges</span>
              </div>
              <div className="bullet-item">
                <Zap size={18} className="amber-text" />
                <span>Instant GitHub PR status comment updates</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Earned Micro-interaction Widget */}
          <div className="interactive-widget glass-panel">
            <div className="widget-header">
              <Sliders size={18} className="emerald-text" />
              <span>Policy Threshold Visualizer</span>
            </div>

            <div className="widget-body">
              {/* Sensitivity Range Control */}
              <div className="control-group">
                <div className="control-label-row">
                  <label htmlFor="sensitivity-slider">Failure Sensitivity Threshold:</label>
                  <span className="control-value" style={{ color: thresholdInfo.color }}>
                    {thresholdInfo.text}
                  </span>
                </div>
                <input
                  id="sensitivity-slider"
                  type="range"
                  min="1"
                  max="4"
                  step="1"
                  value={quarantineSensitivity}
                  onChange={(e) => setQuarantineSensitivity(Number(e.target.value))}
                  className="custom-range-slider"
                />
                <div className="slider-ticks">
                  <span>Strict</span>
                  <span>Aggressive</span>
                  <span>Balanced</span>
                  <span>Relaxed</span>
                </div>
              </div>

              {/* Interactive Toggle */}
              <div className="toggle-row">
                <div className="toggle-label-group">
                  <span className="toggle-title">Auto-Isolate Feature Branches</span>
                  <span className="toggle-sub">Prevent flaky tests from leaking into staging</span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={autoBranchIsolation}
                  onClick={() => setAutoBranchIsolation(!autoBranchIsolation)}
                  className={`switch-btn ${autoBranchIsolation ? 'checked' : ''}`}
                >
                  <span className="switch-thumb"></span>
                </button>
              </div>

              {/* Dynamic Telemetry Calculation Display */}
              <div className="simulated-result-box">
                <div className="result-header">
                  <ArrowRightLeft size={14} />
                  <span>Computed Pipeline Action:</span>
                </div>
                <div className="result-output">
                  {quarantineSensitivity <= 2 ? (
                    <span className="crimson-text">
                      ⚡ Action: Immediate Quarantine (Flagged after {quarantineSensitivity} run failure). PR merge unblocked instantly.
                    </span>
                  ) : (
                    <span className="emerald-text">
                      ✅ Action: Monitor & Flag (Flagged after 3+ consecutive failures). Telemetry logged to database.
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
