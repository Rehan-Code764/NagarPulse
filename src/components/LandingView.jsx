import React from 'react';
import {
  Camera,
  Trophy,
  PieChart,
  BellRing,
  Users,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { DATA_DISCLAIMER } from '../data/civicData.js';

export function LandingView({ onOpenApp, onOpenBrand, issuesCount, resolvedCount }) {
  const pillars = [
    {
      icon: Camera,
      title: 'AI Photo Issue Triage + Privacy Blur',
      desc: 'Snap or upload a street photo. NagarPulse auto-detects the civic category, assigns an SLA, and applies an instant privacy blur option for faces and vehicle plates.',
    },
    {
      icon: Trophy,
      title: 'Ward-Wise Civic Leaderboards',
      desc: 'Turns passive complaints into friendly neighbourhood accountability—ranking wards on resolution speed, verified fixes, and volunteer participation.',
    },
    {
      icon: PieChart,
      title: 'Ward Budget Transparency',
      desc: 'Visualizes where civic funds are allocated vs utilized across roads, sanitation, drainage, and lighting, paired with citizen verification scores.',
    },
    {
      icon: BellRing,
      title: 'Flood & Outage Early Alerts',
      desc: 'Hyperlocal warnings for waterlogging, feeder outages, and safe pedestrian detours verified by citizens on the ground.',
    },
    {
      icon: Users,
      title: 'Weekend Clean-Up & Action Drives',
      desc: 'Converts high-priority hotspots into organized community clean-up and lighting-audit drives with one-click RSVP.',
    },
    {
      icon: ShieldCheck,
      title: 'Civic Points & Citizen Rewards',
      desc: 'Citizens earn points for valid reports, fix verification, and clean-up drives—solving the adoption gap that kills typical reporting apps.',
    },
  ];

  return (
    <div>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="badge badge-teal">
              <Sparkles size={14} /> TuteDude Buildathon · CityFix Track
            </span>
            <h1>
              Civic Reporting Is Just Step One.{' '}
              <span style={{ color: 'var(--primary)' }}>Action Is The Product.</span>
            </h1>
            <p className="hero-sub">
              <strong>NagarPulse</strong> goes beyond broken complaint forms—combining smart
              photo triage, ward-level leaderboards, budget visibility, outage alerts, and
              rewarded volunteer drives so citizens actually use it every week.
            </p>
            <div className="hero-actions">
              <button type="button" className="btn btn-primary" onClick={() => onOpenApp('scanner')}>
                Launch Live Prototype <ArrowRight size={17} />
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => onOpenApp('budget')}>
                Explore Ward Budget (Demo)
              </button>
              <button type="button" className="btn btn-secondary" onClick={onOpenBrand}>
                View Brand Kit
              </button>
            </div>

            <div className="hero-stats" aria-label="Prototype Highlights">
              <div className="stat-card">
                <div className="stat-value">{issuesCount}</div>
                <div className="stat-label">Tracked Civic Issues (Demo)</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{resolvedCount}</div>
                <div className="stat-label">Citizen-Verified Fixes</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">5 Wards</div>
                <div className="stat-label">Live Health Leaderboard</div>
              </div>
            </div>
          </div>

          <div className="hero-panel" aria-label="Why Existing Civic Apps Fail vs NagarPulse">
            <span className="badge badge-amber">Problem Research Summary</span>
            <h3 style={{ marginTop: '0.75rem' }}>Why Citizens Abandon Traditional Civic Apps</h3>
            <div className="pulse-list">
              <div className="pulse-item">
                <div>
                  <strong style={{ color: '#fca5a5' }}>1. Black-Hole Complaints</strong>
                  <div style={{ fontSize: '0.85rem', color: '#cbd5e1', marginTop: '0.2rem' }}>
                    Users file a ticket and never know if anyone saw it or where funds went.
                  </div>
                </div>
                <AlertTriangle size={18} color="#fca5a5" />
              </div>
              <div className="pulse-item">
                <div>
                  <strong style={{ color: '#5eead4' }}>NagarPulse Fix: Open Ward Scorecards</strong>
                  <div style={{ fontSize: '0.85rem', color: '#cbd5e1', marginTop: '0.2rem' }}>
                    Public SLA timers, budget utilization bars, and peer verification loops.
                  </div>
                </div>
                <CheckCircle2 size={18} color="#5eead4" />
              </div>
              <div className="pulse-item">
                <div>
                  <strong style={{ color: '#5eead4' }}>NagarPulse Fix: Rewarded Micro-Action</strong>
                  <div style={{ fontSize: '0.85rem', color: '#cbd5e1', marginTop: '0.2rem' }}>
                    Citizens earn points for confirming alerts, verifying repairs, and joining
                    30-minute ward drives.
                  </div>
                </div>
                <CheckCircle2 size={18} color="#5eead4" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-slate">Go Beyond Reporting</span>
            <h2 style={{ marginTop: '0.5rem' }}>6 Integrated Modules Built Into One Civic Hub</h2>
            <p>
              Designed for real urban adoption: fast 20-second reporting, transparent ward
              accountability, and community-powered action.
            </p>
          </div>
          <div className="card-grid-3">
            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="card">
                  <div className="icon-box">
                    <Icon size={21} />
                  </div>
                  <h3>{item.title}</h3>
                  <p style={{ color: 'var(--ink-muted)', margin: 0, fontSize: '0.92rem' }}>
                    {item.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div
            className="card"
            style={{
              background: 'linear-gradient(135deg, #0f172a 0%, #134e4a 100%)',
              color: '#fff',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1.25rem',
            }}
          >
            <div>
              <span className="badge badge-amber">Ready to Test</span>
              <h2 style={{ color: '#fff', marginTop: '0.5rem' }}>
                Try the Interactive NagarPulse Web App
              </h2>
              <p style={{ color: '#cbd5e1', margin: 0, maxWidth: '58ch' }}>
                Upload any photo or test our sample scenarios, toggle privacy blur, upvote local
                alerts, RSVP to a clean-up drive, and watch the Ward Leaderboard update in real time.
              </p>
            </div>
            <button type="button" className="btn btn-primary" onClick={() => onOpenApp('scanner')}>
              Open Working App <ArrowRight size={17} />
            </button>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', marginTop: '0.9rem' }}>
            {DATA_DISCLAIMER}
          </p>
        </div>
      </section>
    </div>
  );
}
