import React from 'react';
import { Award, Gift, Trophy } from 'lucide-react';
import { REWARD_PERKS } from '../data/civicData.js';

export function WardLeaderboard({ leaderboard, points, claimedPerks, onClaimPerk }) {
  return (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      <section className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <Trophy size={20} color="var(--accent)" /> Ward-Wise Civic Health Leaderboard
            </h3>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
              Synthetic ward metrics dynamically recalculated whenever you report, verify fixes, or join drives.
            </p>
          </div>
          <span className="badge badge-amber">Live Computed Scores (Demo)</span>
        </div>

        <div className="table-wrap" style={{ marginTop: '1rem' }}>
          <table>
            <thead>
              <tr>
                <th>Rank</th>
                <th>Ward</th>
                <th>Civic Health Score</th>
                <th>Resolution Rate</th>
                <th>Avg Response</th>
                <th>Active Volunteers</th>
                <th>Open / Total</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((ward) => (
                <tr key={ward.id}>
                  <td>
                    <span
                      className={`badge ${
                        ward.rank === 1
                          ? 'badge-amber'
                          : ward.rank === 2
                            ? 'badge-teal'
                            : 'badge-slate'
                      }`}
                    >
                      #{ward.rank}
                    </span>
                  </td>
                  <td>
                    <strong>{ward.code}</strong> · {ward.name}
                  </td>
                  <td style={{ minWidth: '170px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <div className="progress-track">
                        <div className="progress-fill" style={{ width: `${ward.civicScore}%` }} />
                      </div>
                      <strong>{ward.civicScore}</strong>
                    </div>
                  </td>
                  <td>{ward.resolutionRate}%</td>
                  <td>{ward.avgResponseHours} hrs</td>
                  <td>{ward.activeVolunteers + ward.driveParticipants}</td>
                  <td>
                    {ward.openCount} / {ward.totalIssues}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <Gift size={20} color="var(--primary)" /> Active Citizen Rewards (Demo Perks)
            </h3>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
              Your balance: <strong>{points} Civic Points</strong>. Earn more by reporting issues,
              verifying fixes, or joining clean-up drives.
            </p>
          </div>
        </div>

        <div className="card-grid-3" style={{ marginTop: '1rem' }}>
          {REWARD_PERKS.map((perk) => {
            const claimed = claimedPerks.includes(perk.id);
            const canAfford = points >= perk.cost;
            return (
              <article key={perk.id} className="card" style={{ background: 'var(--surface-alt)' }}>
                <span className="badge badge-teal">
                  <Award size={13} /> {perk.cost} pts
                </span>
                <h4 style={{ marginTop: '0.55rem' }}>{perk.title}</h4>
                <p style={{ fontSize: '0.83rem', color: 'var(--ink-muted)', margin: '0.25rem 0 0.85rem' }}>
                  Partner: {perk.partner}
                </p>
                <button
                  type="button"
                  className={`btn btn-sm ${claimed ? 'btn-secondary' : 'btn-primary'}`}
                  disabled={claimed || !canAfford}
                  onClick={() => onClaimPerk(perk)}
                >
                  {claimed ? 'Redeemed (Demo)' : canAfford ? 'Redeem Reward' : `Need ${perk.cost - points} more pts`}
                </button>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
