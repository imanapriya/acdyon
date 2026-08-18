import React, { useState } from 'react';
import { X, Sparkles, Check, Copy } from 'lucide-react';
import './EasterEggModal.css';

interface EasterEggModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EasterEggModal: React.FC<EasterEggModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const mockSecretToken = "VIGIL-DEV-KEY-90218-SECRET-EASTER-EGG";

  const handleCopy = () => {
    navigator.clipboard.writeText(mockSecretToken);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-panel" onClick={(e) => e.stopPropagation()}>
        {/* Terminal Header */}
        <div className="modal-header">
          <div className="terminal-title">
            <Sparkles size={16} className="emerald-text" />
            <span>Developer Secret Mode Unlocked</span>
          </div>
          <button onClick={onClose} className="close-btn" aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        {/* Terminal Output Body */}
        <div className="modal-body">
          <div className="terminal-line">
            <span className="term-prompt">$</span> vigil --system-debug --mode=easter-egg
          </div>
          <div className="terminal-output text-emerald">
            [OK] Secret key sequence detected ('v-i-g-i-l')!
          </div>
          <div className="terminal-output text-dim">
            &gt; Initializing engine telemetry override...
            <br />
            &gt; Bypass token generated for take-home assessment evaluation.
          </div>

          <div className="secret-card">
            <span className="secret-label">Evaluation Secret Token:</span>
            <div className="secret-value-row">
              <code>{mockSecretToken}</code>
              <button onClick={handleCopy} className="icon-copy-btn">
                {copied ? <Check size={14} /> : <Copy size={14} />}
              </button>
            </div>
          </div>

          <div className="terminal-output text-muted">
            Press ESC or click close to return to the landing page.
          </div>
        </div>
      </div>
    </div>
  );
};
