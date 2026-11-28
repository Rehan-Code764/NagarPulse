import React from 'react';
import { Calendar, MapPin, Users } from 'lucide-react';
import { WARDS } from '../data/civicData.js';

export function VolunteerDrives({ drives, joinedDriveIds, onToggleDrive }) {
  const wardById = Object.fromEntries(WARDS.map((w) => [w.id, `${w.code} · ${w.name}`]));

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <Users size={20} color="var(--primary)" /> Volunteer Clean-Up & Safety Drives
          </h3>
          <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
            Turn online reports into real neighbourhood action. Joining a drive boosts your ward's
            Civic Health Score and awards bonus Civic Points.
          </p>
        </div>
        <span className="badge badge-teal">Community Action</span>
      </div>

      <div className="card-grid-3" style={{ marginTop: '1.15rem' }}>
        {drives.map((drive) => {
          const joined = joinedDriveIds.includes(drive.id);
          const pct = Math.min(100, Math.round((drive.spotsJoined / drive.spotsTotal) * 100));
          return (
            <article key={drive.id} className="card" style={{ background: 'var(--surface-alt)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem' }}>
                <span className="badge badge-slate">{wardById[drive.wardId]}</span>
                <span className="badge badge-amber">+{drive.pointsReward} pts</span>
              </div>
              <h4 style={{ marginTop: '0.6rem' }}>{drive.title}</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--ink-muted)', margin: '0.25rem 0 0.7rem' }}>
                Goal: {drive.impactGoal}
              </p>
              <div style={{ fontSize: '0.82rem', color: 'var(--ink)', display: 'grid', gap: '0.3rem', marginBottom: '0.85rem' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Calendar size={14} color="var(--primary)" /> {drive.dateLabel}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <MapPin size={14} color="var(--primary)" /> {drive.meetingPoint}
                </span>
              </div>
              <div style={{ fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                {drive.spotsJoined} / {drive.spotsTotal} citizens joined
              </div>
              <div className="progress-track" style={{ marginBottom: '0.9rem' }}>
                <div className="progress-fill" style={{ width: `${pct}%` }} />
              </div>
              <button
                type="button"
                className={`btn btn-sm ${joined ? 'btn-secondary' : 'btn-primary'}`}
                onClick={() => onToggleDrive(drive.id, drive.pointsReward)}
              >
                {joined ? 'Spot Confirmed (Leave)' : 'Join Drive & Earn Points'}
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
