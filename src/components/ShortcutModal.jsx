import React, { useEffect, useState } from 'react';
import { X, Command, Move, Search, Keyboard } from 'lucide-react';

const ShortcutModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="glass-card modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Keyboard size={20} className="cyan" />
            <h3 style={{ margin: 0 }}>Keyboard Shortcuts</h3>
          </div>
          <button className="icon-btn" onClick={onClose}><X size={18} /></button>
        </div>
        
        <div className="shortcut-grid">
          <ShortcutRow keys={['?']} label="Show this help modal" />
          <ShortcutRow keys={['G', 'D']} label="Go to Dashboard" />
          <ShortcutRow keys={['G', 'S']} label="Go to Scan & Track" />
          <ShortcutRow keys={['G', 'R']} label="Go to Part Registration" />
          <ShortcutRow keys={['S']} label="Focus Search" />
          <ShortcutRow keys={['ESC']} label="Close Current Modal" />
          <ShortcutRow keys={['L']} label="Toggle System Logout" />
        </div>

        <div className="modal-footer" style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          Tip: Press <kbd>?</kbd> anytime to view these shortcuts.
        </div>
      </div>
    </div>
  );
};

const ShortcutRow = ({ keys, label }) => (
  <div className="shortcut-row" style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
    <span style={{ fontSize: '0.9rem' }}>{label}</span>
    <div style={{ display: 'flex', gap: '0.25rem' }}>
      {keys.map(k => <kbd key={k} className="kbd-tag">{k}</kbd>)}
    </div>
  </div>
);

export default ShortcutModal;
