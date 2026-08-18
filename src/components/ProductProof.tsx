import React, { useState } from 'react';
import { Terminal, ShieldAlert, CheckCircle, Flame, RefreshCw, Copy, Check } from 'lucide-react';
import './ProductProof.css';

interface TestRun {
  id: string;
  name: string;
  suite: string;
  status: 'passed' | 'flaky' | 'failed';
  duration: string;
  flakinessScore: number;
  lastRuns: ('pass' | 'fail')[];
  stackTrace?: string;
  isolated: boolean;
}

const initialTestRuns: TestRun[] = [
  {
    id: 'test-1',
    name: 'auth.spec.ts › should handle concurrent OAuth token refresh',
    suite: 'Integration / Auth',
    status: 'flaky',
    duration: '1.42s',
    flakinessScore: 88,
    lastRuns: ['pass', 'fail', 'pass', 'pass', 'fail'],
    stackTrace: `TimeoutError: page.waitForResponse: Timeout 5000ms exceeded.
  at AuthService.refreshToken (/src/services/auth.ts:84:12)
  at Context.<anonymous> (tests/auth.spec.ts:42:9)`,
    isolated: true,
  },
  {
    id: 'test-2',
    name: 'checkout.test.tsx › should calculate taxes for multi-region cart',
    suite: 'E2E / Billing',
    status: 'passed',
    duration: '640ms',
    flakinessScore: 2,
    lastRuns: ['pass', 'pass', 'pass', 'pass', 'pass'],
    isolated: false,
  },
  {
    id: 'test-3',
    name: 'pipeline_webhook_test.go › TestStripeWebhookIdempotency',
    suite: 'Backend / Webhooks',
    status: 'flaky',
    duration: '3.10s',
    flakinessScore: 74,
    lastRuns: ['fail', 'pass', 'fail', 'pass', 'pass'],
    stackTrace: `--- FAIL: TestStripeWebhookIdempotency (3.10s)
    webhook_test.go:102: expected HTTP 200, got HTTP 429 Rate Limit Exceeded
    FAIL: DB transaction collision during async retry`,
    isolated: true,
  },
  {
    id: 'test-4',
    name: 'user_repository.py › test_postgres_deadlock_recovery',
    suite: 'Database / Models',
    status: 'passed',
    duration: '210ms',
    flakinessScore: 0,
    lastRuns: ['pass', 'pass', 'pass', 'pass', 'pass'],
    isolated: false,
  },
];

export const ProductProof: React.FC = () => {
  const [runs, setRuns] = useState<TestRun[]>(initialTestRuns);
  const [selectedTestId, setSelectedTestId] = useState<string>('test-1');
  const [copied, setCopied] = useState<boolean>(false);

  const selectedTest = runs.find((t) => t.id === selectedTestId) || runs[0];

  const toggleQuarantine = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setRuns((prev) =>
      prev.map((item) => (item.id === id ? { ...item, isolated: !item.isolated } : item))
    );
  };

  const handleCopyTrace = () => {
    if (selectedTest.stackTrace) {
      navigator.clipboard.writeText(selectedTest.stackTrace);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section className="proof-section" id="proof">
      <div className="proof-container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Flame size={14} className="crimson-text" />
            <span>Interactive Telemetry Inspector</span>
          </div>
          <h2 className="section-title">Show, Don't Tell: Real Pipeline Telemetry</h2>
          <p className="section-desc">
            Interact with a live mock pipeline run. Click test suites to inspect stack traces, analyze historical confidence scores, and toggle automated quarantine rules.
          </p>
        </div>

        {/* Dashboard Shell Mockup */}
        <div className="dashboard-window glass-panel">
          {/* Window Titlebar */}
          <div className="window-bar">
            <div className="window-controls">
              <span className="dot dot-red"></span>
              <span className="dot dot-yellow"></span>
              <span className="dot dot-green"></span>
            </div>
            <div className="window-title">
              <Terminal size={14} />
              <span>Vigil Telemetry Console — PR #1402 (branch: feature/auth-retry)</span>
            </div>
            <div className="window-actions">
              <span className="live-tag">
                <RefreshCw size={12} className="spin-icon" /> Live Engine
              </span>
            </div>
          </div>

          {/* Main Dashboard Layout Grid */}
          <div className="dashboard-grid">
            {/* Left Column: Test Suites List */}
            <div className="test-list-panel">
              <div className="panel-header">
                <span className="panel-title">Pipeline Test Matrix (4 Runs Analyzed)</span>
                <span className="badge-count">2 Flaky Isolated</span>
              </div>

              <div className="test-items">
                {runs.map((test) => (
                  <div
                    key={test.id}
                    className={`test-item ${selectedTestId === test.id ? 'active' : ''} ${
                      test.status === 'flaky' ? 'flaky-border' : ''
                    }`}
                    onClick={() => setSelectedTestId(test.id)}
                  >
                    <div className="test-item-main">
                      <div className="test-status-icon">
                        {test.status === 'flaky' ? (
                          <Flame size={16} className="crimson-text" />
                        ) : (
                          <CheckCircle size={16} className="emerald-text" />
                        )}
                      </div>
                      <div className="test-details">
                        <span className="test-name">{test.name}</span>
                        <span className="test-suite">{test.suite} • {test.duration}</span>
                      </div>
                    </div>

                    <div className="test-item-actions">
                      {test.status === 'flaky' && (
                        <button
                          onClick={(e) => toggleQuarantine(test.id, e)}
                          className={`quarantine-pill ${test.isolated ? 'active-quarantine' : ''}`}
                          title="Toggle auto-quarantine for this spec"
                        >
                          {test.isolated ? 'Quarantined' : 'Quarantine'}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Deep Diagnostic Inspector */}
            <div className="inspector-panel">
              <div className="panel-header">
                <span className="panel-title">Diagnostic Trace & Flakiness Score</span>
                <span className="score-pill">
                  Score: {selectedTest.flakinessScore}/100 {selectedTest.flakinessScore > 50 ? '⚠️ High Flake Risk' : '✅ Stable'}
                </span>
              </div>

              <div className="inspector-content">
                <div className="inspector-summary-card">
                  <h4>{selectedTest.name}</h4>
                  <div className="history-runs">
                    <span className="history-label">Last 5 Runs Execution History:</span>
                    <div className="run-dots">
                      {selectedTest.lastRuns.map((res, idx) => (
                        <span
                          key={idx}
                          className={`run-dot ${res === 'pass' ? 'dot-pass' : 'dot-fail'}`}
                          title={`Run ${idx + 1}: ${res.toUpperCase()}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {selectedTest.stackTrace ? (
                  <div className="code-block-wrapper">
                    <div className="code-block-header">
                      <span>Stack Trace Log</span>
                      <button onClick={handleCopyTrace} className="copy-btn">
                        {copied ? <Check size={14} /> : <Copy size={14} />}
                        <span>{copied ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                    <pre className="code-block">
                      <code>{selectedTest.stackTrace}</code>
                    </pre>
                  </div>
                ) : (
                  <div className="clean-test-box">
                    <CheckCircle size={32} className="emerald-text" />
                    <p>No non-deterministic behavior detected across historical executions.</p>
                  </div>
                )}

                <div className="quarantine-status-banner">
                  <ShieldAlert size={18} className={selectedTest.isolated ? 'crimson-text' : 'emerald-text'} />
                  <div>
                    <strong>Quarantine Rule Status: </strong>
                    <span>
                      {selectedTest.isolated
                        ? 'Active — This test will not fail the build status check on pull requests.'
                        : 'Inactive — Failure will block merge.'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
