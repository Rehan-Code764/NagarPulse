import React from 'react';
import { BrandMark } from './BrandMark.jsx';

const PALETTE = [
  { name: 'Civic Navy', hex: '#0F172A', role: 'Primary text, high-contrast headers, trust anchor' },
  { name: 'Pulse Teal', hex: '#0D9488', role: 'Primary actions, verified progress, sustainability' },
  { name: 'Signal Amber', hex: '#F59E0B', role: 'Citizen rewards, priority alerts, leaderboard highlights' },
  { name: 'Canvas Slate', hex: '#F6F8FB', role: 'Clean accessible background surface' },
  { name: 'Verify Emerald', hex: '#059669', role: 'Resolved fixes and clean-up milestones' },
];

export function BrandKitView() {
  return (
    <div className="container" style={{ padding: '2rem 0 3.5rem', display: 'grid', gap: '1.5rem' }}>
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <BrandMark size={56} />
          <div>
            <span className="badge badge-teal">Brand Identity System</span>
            <h2 style={{ marginTop: '0.35rem', marginBottom: '0.15rem' }}>NagarPulse Brand Kit</h2>
            <p style={{ margin: 0, color: 'var(--ink-muted)', fontSize: '0.9rem' }}>
              "Your City's Civic Nerve Center — Beyond Issue Reporting." Independent citizen-tech
              visual identity (no government emblems).
            </p>
          </div>
        </div>
        <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
          Printable standalone Brand Kit also saved at <code>docs/BRAND_KIT.html</code> (exportable to PDF).
        </div>
      </div>

      <div className="card">
        <h3>Color System & Accessibility</h3>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
            gap: '0.9rem',
            marginTop: '1rem',
          }}
        >
          {PALETTE.map((c) => (
            <div
              key={c.hex}
              style={{
                border: '1px solid var(--border)',
                borderRadius: '12px',
                overflow: 'hidden',
              }}
            >
              <div style={{ height: '74px', background: c.hex }} />
              <div style={{ padding: '0.8rem' }}>
                <strong>{c.name}</strong>
                <div style={{ fontSize: '0.82rem', fontFamily: 'monospace', color: 'var(--primary-dark)' }}>
                  {c.hex}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', marginTop: '0.25rem' }}>
                  {c.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card-grid-2">
        <div className="card">
          <h3>Typography Pairing</h3>
          <p style={{ color: 'var(--ink-muted)', fontSize: '0.9rem' }}>
            High legibility across low-end Android screens and sunlight outdoor viewing:
          </p>
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.85rem', marginTop: '0.85rem' }}>
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.5rem', fontWeight: 700 }}>
              Space Grotesk — Display & Headings
            </div>
            <p style={{ color: 'var(--ink-muted)', fontSize: '0.9rem', marginTop: '0.4rem' }}>
              Inter — Body copy, ward tables, SLA badges, and accessible form controls (400 / 500 / 600 / 700).
            </p>
          </div>
        </div>

        <div className="card">
          <h3>Logo Rationale & Compliance</h3>
          <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.2rem', color: 'var(--ink-muted)', fontSize: '0.9rem' }}>
            <li>
              <strong>Pulse Line:</strong> Represents real-time civic heartbeat & active neighbourhood monitoring.
            </li>
            <li>
              <strong>Amber Beacon Dot:</strong> Signals citizen alerts, priority hotspots, and reward milestones.
            </li>
            <li>
              <strong>Zero Govt Impersonation:</strong> Original emblem — avoids official municipal seals or state logos per CityFix rules.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
