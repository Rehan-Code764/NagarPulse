import React, { useMemo, useState } from 'react';
import { BellRing, CheckCircle2, Search, ThumbsUp, ShieldCheck } from 'lucide-react';
import { WARDS } from '../data/civicData.js';
import { filterIssues, ISSUE_CATEGORIES } from '../utils/civicEngine.js';

export function CommunityFeed({
  issues,
  alerts,
  subscribedWards,
  onToggleWardAlert,
  onUpvoteIssue,
  onResolveIssue,
  onVerifyAlert,
}) {
  const [wardId, setWardId] = useState('all');
  const [category, setCategory] = useState('all');
  const [status, setStatus] = useState('all');
  const [query, setQuery] = useState('');

  const wardNameById = useMemo(
    () => Object.fromEntries(WARDS.map((w) => [w.id, `${w.code} · ${w.name}`])),
    [],
  );

  const filteredIssues = useMemo(
    () => filterIssues(issues, { wardId, category, status, query }),
    [issues, wardId, category, status, query],
  );

  return (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      <section className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <BellRing size={20} color="var(--accent)" /> Hyperlocal Flood, Outage & Drive Alerts
            </h3>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
              Synthetic demo alerts — subscribe to a ward or verify an active hazard to warn neighbours (+10 pts).
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {WARDS.map((w) => {
              const active = subscribedWards.includes(w.id);
              return (
                <button
                  key={w.id}
                  type="button"
                  className={`btn btn-sm ${active ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => onToggleWardAlert(w.id)}
                >
                  {active ? `Subscribed: ${w.code}` : `Alert Me: ${w.code}`}
                </button>
              );
            })}
          </div>
        </div>

        <div className="card-grid-3" style={{ marginTop: '1rem' }}>
          {alerts.map((alert) => (
            <article key={alert.id} className={`card alert-card ${alert.severity}`}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', alignItems: 'center' }}>
                <span
                  className={`badge ${
                    alert.severity === 'high'
                      ? 'badge-red'
                      : alert.severity === 'medium'
                        ? 'badge-amber'
                        : 'badge-green'
                  }`}
                >
                  {alert.type}
                </span>
                <span style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>{alert.timestamp}</span>
              </div>
              <h4 style={{ marginTop: '0.55rem' }}>{alert.title}</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--ink-muted)', margin: '0.25rem 0 0.8rem' }}>
                {alert.message}
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>
                  {wardNameById[alert.wardId]}
                </span>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => onVerifyAlert(alert.id)}
                >
                  <ShieldCheck size={14} /> Confirm ({alert.verifiedBy})
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.8rem', marginBottom: '1rem' }}>
          <div>
            <h3>Live Community Civic Feed ({filteredIssues.length})</h3>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
              Upvote priority issues (+5 pts) or verify a completed fix (+20 pts) to boost ward resolution rates.
            </p>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '0.75rem',
            marginBottom: '1.15rem',
          }}
        >
          <div className="field">
            <label htmlFor="filter-search">Search</label>
            <div style={{ position: 'relative' }}>
              <Search size={15} style={{ position: 'absolute', left: 10, top: 12, color: 'var(--ink-muted)' }} />
              <input
                id="filter-search"
                style={{ paddingLeft: '2rem' }}
                placeholder="Pothole, Metro, Drain..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="filter-ward">Ward</label>
            <select id="filter-ward" value={wardId} onChange={(e) => setWardId(e.target.value)}>
              <option value="all">All Wards</option>
              {WARDS.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.code} — {w.name}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="filter-cat">Category</label>
            <select id="filter-cat" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="all">All Categories</option>
              {ISSUE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="filter-status">Status</label>
            <select id="filter-status" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="all">All Statuses</option>
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'grid', gap: '0.85rem' }}>
          {filteredIssues.length === 0 ? (
            <p style={{ color: 'var(--ink-muted)', margin: 0 }}>
              No civic reports match the selected filters.
            </p>
          ) : (
            filteredIssues.map((issue) => (
              <article
                key={issue.id}
                style={{
                  border: '1px solid var(--border)',
                  borderRadius: '12px',
                  padding: '1rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  flexWrap: 'wrap',
                  gap: '1rem',
                }}
              >
                <div style={{ flex: '1 1 320px' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
                    <span
                      className={`badge ${
                        issue.status === 'Resolved'
                          ? 'badge-green'
                          : issue.status === 'In Progress'
                            ? 'badge-amber'
                            : 'badge-red'
                      }`}
                    >
                      {issue.status}
                    </span>
                    <span className="badge badge-teal">{issue.category}</span>
                    <span className="badge badge-slate">{wardNameById[issue.wardId]}</span>
                    {issue.privacyBlurred && (
                      <span className="badge badge-slate">Privacy Shield On</span>
                    )}
                  </div>
                  <h4 style={{ marginTop: '0.55rem', marginBottom: '0.25rem' }}>{issue.title}</h4>
                  <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                    {issue.description}
                  </p>
                  <div style={{ fontSize: '0.79rem', color: 'var(--ink-muted)', marginTop: '0.45rem' }}>
                    {issue.locationNote} · AI Confidence {issue.confidence}% · SLA {issue.slaHours}h ·{' '}
                    {issue.createdAt}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => onUpvoteIssue(issue.id)}
                  >
                    <ThumbsUp size={14} /> Support ({issue.upvotes})
                  </button>
                  {issue.status !== 'Resolved' && (
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => onResolveIssue(issue.id)}
                    >
                      <CheckCircle2 size={14} /> Verify Fix
                    </button>
                  )}
                </div>
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
