import React from 'react';
import { PieChart, CheckCircle2 } from 'lucide-react';
import { BUDGET_DATA, DATA_DISCLAIMER } from '../data/civicData.js';
import { calculateBudgetSummary } from '../utils/civicEngine.js';

export function BudgetExplorer() {
  const summary = calculateBudgetSummary(BUDGET_DATA);

  return (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem' }}>
          <div>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <PieChart size={20} color="var(--primary)" /> Where Does the City Budget Go?
            </h3>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
              Sector-wise allocation vs actual utilization paired with citizen ground-verification scores.
            </p>
          </div>
          <span className="badge badge-amber">Synthetic / Demo Dataset</span>
        </div>

        <div className="hero-stats" style={{ marginTop: '1.1rem' }}>
          <div className="stat-card">
            <div className="stat-value">₹{summary.totalAllocatedLakhs}L</div>
            <div className="stat-label">Total Ward Budget Allocated (Demo)</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">
              ₹{summary.totalUtilizedLakhs}L ({summary.utilizationPct}%)
            </div>
            <div className="stat-label">Reported Utilized Across {summary.totalProjects} Works</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{summary.citizenVerifiedPct}%</div>
            <div className="stat-label">Citizen-Verified Ground Completion</div>
          </div>
        </div>
      </div>

      <div className="card">
        <h3>Sector-Wise Breakdown & Citizen Audit</h3>
        <div style={{ display: 'grid', gap: '1rem', marginTop: '1rem' }}>
          {BUDGET_DATA.map((item) => {
            const utilizedPct = Math.round((item.utilizedLakhs / item.allocatedLakhs) * 100);
            return (
              <div
                key={item.id}
                style={{
                  border: '1px solid var(--border)',
                  borderRadius: '12px',
                  padding: '1rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div>
                    <strong>{item.sector}</strong>
                    <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                      {item.projectsCount} active projects · ₹{item.utilizedLakhs}L spent of ₹
                      {item.allocatedLakhs}L allocated
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <span className="badge badge-teal">{utilizedPct}% Spent</span>
                    <span className="badge badge-green">
                      <CheckCircle2 size={13} /> {item.citizenVerifiedPct}% Citizen Verified
                    </span>
                  </div>
                </div>
                <div className="progress-track" style={{ marginTop: '0.75rem' }}>
                  <div className="progress-fill" style={{ width: `${utilizedPct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', marginTop: '1rem', marginBottom: 0 }}>
          {DATA_DISCLAIMER}
        </p>
      </div>
    </div>
  );
}
