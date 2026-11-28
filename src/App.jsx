import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  Camera,
  Globe,
  Layers,
  MessageSquareWarning,
  Palette,
  PieChart,
  RotateCcw,
  Trophy,
  Users,
} from 'lucide-react';
import {
  DATA_DISCLAIMER,
  INITIAL_ALERTS,
  INITIAL_DRIVES,
  INITIAL_ISSUES,
  WARDS,
} from './data/civicData.js';
import { computeWardLeaderboard } from './utils/civicEngine.js';
import { BrandMark } from './components/BrandMark.jsx';
import { LandingView } from './components/LandingView.jsx';
import { IssueScanner } from './components/IssueScanner.jsx';
import { CommunityFeed } from './components/CommunityFeed.jsx';
import { WardLeaderboard } from './components/WardLeaderboard.jsx';
import { BudgetExplorer } from './components/BudgetExplorer.jsx';
import { VolunteerDrives } from './components/VolunteerDrives.jsx';
import { BrandKitView } from './components/BrandKitView.jsx';

const STORAGE_KEY = 'nagarpulse_cityfix_v1';

const DEFAULT_STATE = {
  issues: INITIAL_ISSUES,
  alerts: INITIAL_ALERTS,
  drives: INITIAL_DRIVES,
  points: 110,
  joinedDriveIds: [],
  claimedPerks: [],
  subscribedWards: ['ward-14'],
};

function loadInitialState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_STATE, ...parsed };
  } catch {
    return DEFAULT_STATE;
  }
}

export function App() {
  const [view, setView] = useState('landing');
  const [appTab, setAppTab] = useState('scanner');
  const [state, setState] = useState(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted preview modes
    }
  }, [state]);

  const leaderboard = useMemo(
    () => computeWardLeaderboard(WARDS, state.issues, state.drives),
    [state.issues, state.drives],
  );

  const resolvedCount = useMemo(
    () => state.issues.filter((i) => i.status === 'Resolved').length,
    [state.issues],
  );

  function openApp(tab = 'scanner') {
    setView('app');
    setAppTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleAddIssue(newIssue) {
    setState((prev) => ({
      ...prev,
      issues: [newIssue, ...prev.issues],
      points: prev.points + newIssue.pointsReward,
    }));
    setAppTab('feed');
  }

  function handleUpvoteIssue(issueId) {
    setState((prev) => ({
      ...prev,
      issues: prev.issues.map((item) =>
        item.id === issueId ? { ...item, upvotes: item.upvotes + 1 } : item,
      ),
      points: prev.points + 5,
    }));
  }

  function handleResolveIssue(issueId) {
    setState((prev) => ({
      ...prev,
      issues: prev.issues.map((item) =>
        item.id === issueId ? { ...item, status: 'Resolved' } : item,
      ),
      points: prev.points + 20,
    }));
  }

  function handleVerifyAlert(alertId) {
    setState((prev) => ({
      ...prev,
      alerts: prev.alerts.map((a) =>
        a.id === alertId ? { ...a, verifiedBy: a.verifiedBy + 1 } : a,
      ),
      points: prev.points + 10,
    }));
  }

  function handleToggleWardAlert(wardId) {
    setState((prev) => {
      const exists = prev.subscribedWards.includes(wardId);
      return {
        ...prev,
        subscribedWards: exists
          ? prev.subscribedWards.filter((id) => id !== wardId)
          : [...prev.subscribedWards, wardId],
      };
    });
  }

  function handleToggleDrive(driveId, pointsReward) {
    setState((prev) => {
      const joined = prev.joinedDriveIds.includes(driveId);
      return {
        ...prev,
        joinedDriveIds: joined
          ? prev.joinedDriveIds.filter((id) => id !== driveId)
          : [...prev.joinedDriveIds, driveId],
        drives: prev.drives.map((d) =>
          d.id === driveId
            ? { ...d, spotsJoined: Math.max(0, d.spotsJoined + (joined ? -1 : 1)) }
            : d,
        ),
        points: Math.max(0, prev.points + (joined ? -pointsReward : pointsReward)),
      };
    });
  }

  function handleClaimPerk(perk) {
    setState((prev) => {
      if (prev.claimedPerks.includes(perk.id) || prev.points < perk.cost) return prev;
      return {
        ...prev,
        claimedPerks: [...prev.claimedPerks, perk.id],
        points: prev.points - perk.cost,
      };
    });
  }

  function handleResetDemo() {
    setState(DEFAULT_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }

  return (
    <div>
      <div className="demo-ribbon">
        <strong>CITYFIX BUILDATHON PROTOTYPE:</strong> Independent citizen-tech platform (not affiliated with any government body). All ward metrics &amp; budgets use clearly labelled <strong>Demo / Synthetic Data</strong>.
      </div>

      <header className="navbar">
        <div className="container navbar-inner">
          <button
            type="button"
            className="brand-link"
            onClick={() => setView('landing')}
            aria-label="NagarPulse Home"
          >
            <BrandMark size={34} />
            <span>NagarPulse</span>
          </button>

          <nav className="nav-tabs" aria-label="Primary Navigation">
            <button
              type="button"
              className={`nav-tab ${view === 'landing' ? 'active' : ''}`}
              onClick={() => setView('landing')}
            >
              <Globe size={15} /> Landing Page
            </button>
            <button
              type="button"
              className={`nav-tab ${view === 'app' ? 'active' : ''}`}
              onClick={() => openApp(appTab)}
            >
              <Layers size={15} /> Live Civic App
            </button>
            <button
              type="button"
              className={`nav-tab ${view === 'brand' ? 'active' : ''}`}
              onClick={() => setView('brand')}
            >
              <Palette size={15} /> Brand Kit
            </button>
          </nav>

          <button type="button" className="nav-cta" onClick={() => openApp('scanner')}>
            <Camera size={15} /> Report &amp; Triage
          </button>
        </div>
      </header>

      <main>
        {view === 'landing' && (
          <LandingView
            onOpenApp={openApp}
            onOpenBrand={() => setView('brand')}
            issuesCount={state.issues.length}
            resolvedCount={resolvedCount}
          />
        )}

        {view === 'brand' && <BrandKitView />}

        {view === 'app' && (
          <div className="container app-shell">
            <div className="app-header">
              <div>
                <h2 style={{ marginBottom: '0.15rem' }}>NagarPulse Live Workspace</h2>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                  Test smart photo classification, ward alerts, budget audits, and community drives.
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                <div className="points-pill" aria-label="Citizen Reward Points">
                  <Award size={17} color="#fbbf24" />
                  <span>{state.points}</span> Civic Points
                </div>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={handleResetDemo}
                  title="Reset synthetic demo data"
                >
                  <RotateCcw size={14} /> Reset Demo
                </button>
              </div>
            </div>

            <div className="subtabs" role="tablist" aria-label="Civic App Modules">
              <button
                type="button"
                role="tab"
                aria-selected={appTab === 'scanner'}
                className={`subtab ${appTab === 'scanner' ? 'active' : ''}`}
                onClick={() => setAppTab('scanner')}
              >
                <Camera size={16} /> Smart Scanner
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={appTab === 'feed'}
                className={`subtab ${appTab === 'feed' ? 'active' : ''}`}
                onClick={() => setAppTab('feed')}
              >
                <MessageSquareWarning size={16} /> Feed &amp; Alerts ({state.issues.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={appTab === 'leaderboard'}
                className={`subtab ${appTab === 'leaderboard' ? 'active' : ''}`}
                onClick={() => setAppTab('leaderboard')}
              >
                <Trophy size={16} /> Ward Leaderboard
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={appTab === 'budget'}
                className={`subtab ${appTab === 'budget' ? 'active' : ''}`}
                onClick={() => setAppTab('budget')}
              >
                <PieChart size={16} /> City Budget
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={appTab === 'drives'}
                className={`subtab ${appTab === 'drives' ? 'active' : ''}`}
                onClick={() => setAppTab('drives')}
              >
                <Users size={16} /> Volunteer Drives
              </button>
            </div>

            {appTab === 'scanner' && <IssueScanner onAddIssue={handleAddIssue} />}
            {appTab === 'feed' && (
              <CommunityFeed
                issues={state.issues}
                alerts={state.alerts}
                subscribedWards={state.subscribedWards}
                onToggleWardAlert={handleToggleWardAlert}
                onUpvoteIssue={handleUpvoteIssue}
                onResolveIssue={handleResolveIssue}
                onVerifyAlert={handleVerifyAlert}
              />
            )}
            {appTab === 'leaderboard' && (
              <WardLeaderboard
                leaderboard={leaderboard}
                points={state.points}
                claimedPerks={state.claimedPerks}
                onClaimPerk={handleClaimPerk}
              />
            )}
            {appTab === 'budget' && <BudgetExplorer />}
            {appTab === 'drives' && (
              <VolunteerDrives
                drives={state.drives}
                joinedDriveIds={state.joinedDriveIds}
                onToggleDrive={handleToggleDrive}
              />
            )}
          </div>
        )}
      </main>

      <footer className="footer">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <strong>NagarPulse</strong> · Built for TuteDude Buildathon (Problem Statement: CityFix).
          </div>
          <div style={{ maxWidth: '64ch' }}>{DATA_DISCLAIMER}</div>
        </div>
      </footer>
    </div>
  );
}

export default App;
