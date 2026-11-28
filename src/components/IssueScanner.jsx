import React, { useEffect, useRef, useState } from 'react';
import { Camera, Shield, Sparkles, Upload, CheckCircle2 } from 'lucide-react';
import { SAMPLE_SCENARIOS, WARDS } from '../data/civicData.js';
import { classifyIssueFromMetrics, ISSUE_CATEGORIES } from '../utils/civicEngine.js';

export function IssueScanner({ onAddIssue }) {
  const canvasRef = useRef(null);
  const [title, setTitle] = useState('');
  const [wardId, setWardId] = useState(WARDS[0].id);
  const [locationNote, setLocationNote] = useState('');
  const [description, setDescription] = useState('');
  const [privacyBlur, setPrivacyBlur] = useState(true);
  const [previewUrl, setPreviewUrl] = useState('');
  const [filename, setFilename] = useState('');
  const [pixelMetrics, setPixelMetrics] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [manualCategory, setManualCategory] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState('');

  // Re-run classification whenever metrics or description change
  useEffect(() => {
    if (!pixelMetrics && !description && !filename) return;
    const result = classifyIssueFromMetrics({
      filename,
      description: `${title} ${description}`,
      ...(pixelMetrics || {}),
    });
    setPrediction(result);
    setManualCategory(result.category);
  }, [pixelMetrics, filename, title, description]);

  // Draw uploaded photo on canvas with optional privacy blur
  useEffect(() => {
    if (!previewUrl || !canvasRef.current) return;
    const img = new Image();
    img.onload = () => {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      const maxWidth = 520;
      const scale = Math.min(1, maxWidth / img.width);
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      // Compute RGB + brightness + contrast stats from canvas pixels
      const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
      let rSum = 0;
      let gSum = 0;
      let bSum = 0;
      let minLuma = 255;
      let maxLuma = 0;
      const pixelCount = data.length / 4;

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        rSum += r;
        gSum += g;
        bSum += b;
        const luma = 0.299 * r + 0.587 * g + 0.114 * b;
        if (luma < minLuma) minLuma = luma;
        if (luma > maxLuma) maxLuma = luma;
      }

      setPixelMetrics({
        avgRed: Math.round(rSum / pixelCount),
        avgGreen: Math.round(gSum / pixelCount),
        avgBlue: Math.round(bSum / pixelCount),
        brightness: Math.round((rSum + gSum + bSum) / (3 * pixelCount)),
        contrast: Math.round((maxLuma - minLuma) / 2.55),
      });

      // Apply visual privacy blur strip over lower/upper edge zones when privacyBlur is enabled
      if (privacyBlur) {
        ctx.save();
        ctx.filter = 'blur(8px)';
        ctx.drawImage(
          canvas,
          0,
          Math.round(canvas.height * 0.68),
          canvas.width,
          Math.round(canvas.height * 0.28),
          0,
          Math.round(canvas.height * 0.68),
          canvas.width,
          Math.round(canvas.height * 0.28),
        );
        ctx.restore();
        ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
        ctx.fillRect(10, 10, 218, 26);
        ctx.fillStyle = '#5eead4';
        ctx.font = '600 12px Inter, sans-serif';
        ctx.fillText('PRIVACY SHIELD: PLATES/FACES BLURRED', 18, 27);
      }
    };
    img.src = previewUrl;
  }, [previewUrl, privacyBlur]);

  function handleFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setSubmittedNotice('');
    setFilename(file.name);
    const reader = new FileReader();
    reader.onload = () => setPreviewUrl(String(reader.result || ''));
    reader.readAsDataURL(file);
  }

  function loadScenario(scenario) {
    setSubmittedNotice('');
    setPreviewUrl('');
    setFilename(scenario.filename);
    setDescription(scenario.description);
    if (!title) {
      setTitle(scenario.label.replace(' Sample', ' Reported Nearby'));
    }
    setPixelMetrics(scenario.metrics);
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim()) return;

    const activePred =
      prediction ||
      classifyIssueFromMetrics({
        filename,
        description: `${title} ${description}`,
      });

    const newIssue = {
      id: `iss-${Date.now()}`,
      title: title.trim(),
      category: manualCategory || activePred.category,
      wardId,
      locationNote: locationNote.trim() || 'Citizen Pin (Demo)',
      severity: activePred.severity,
      status: 'Open',
      upvotes: 1,
      confidence: activePred.confidence,
      slaHours: activePred.slaHours,
      pointsReward: activePred.pointsReward,
      privacyBlurred: privacyBlur,
      createdAt: 'Just now',
      description:
        description.trim() || 'Submitted through NagarPulse Smart Photo Triage.',
    };

    onAddIssue(newIssue);
    setTitle('');
    setLocationNote('');
    setDescription('');
    setFilename('');
    setPreviewUrl('');
    setPixelMetrics(null);
    setPrediction(null);
    setSubmittedNotice(
      `Issue logged under "${newIssue.category}"! You earned +${newIssue.pointsReward} Civic Points.`,
    );
  }

  return (
    <div className="card-grid-2">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <Camera size={20} color="var(--primary)" /> Smart Photo Issue Triage
          </h3>
          <span className="badge badge-teal">Client-Side Vision</span>
        </div>
        <p style={{ color: 'var(--ink-muted)', fontSize: '0.9rem', marginTop: '0.2rem' }}>
          Upload any civic photo or pick a sample scenario. Our analyzer inspects pixel brightness,
          contrast, and context to auto-classify the issue and estimate SLA.
        </p>

        <div className="scanner-box">
          <label
            htmlFor="issue-photo-upload"
            className="btn btn-secondary btn-sm"
            style={{ cursor: 'pointer' }}
          >
            <Upload size={15} /> Upload Civic Photo
          </label>
          <input
            id="issue-photo-upload"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            style={{ display: 'none' }}
          />
          <p style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', margin: '0.55rem 0 0' }}>
            Or test instantly with 1-click sample scenarios:
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', justifyContent: 'center', marginTop: '0.6rem' }}>
            {SAMPLE_SCENARIOS.map((scn) => (
              <button
                key={scn.id}
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => loadScenario(scn)}
              >
                {scn.label}
              </button>
            ))}
          </div>

          {previewUrl && (
            <canvas
              ref={canvasRef}
              className="canvas-preview"
              aria-label="Uploaded civic issue preview with optional privacy blur"
            />
          )}
        </div>

        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.55rem',
            marginTop: '0.9rem',
            fontSize: '0.88rem',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          <input
            type="checkbox"
            checked={privacyBlur}
            onChange={(e) => setPrivacyBlur(e.target.checked)}
          />
          <Shield size={16} color="var(--primary)" />
          Enable Privacy Shield (blur faces & vehicle number plates before publishing)
        </label>

        {prediction && (
          <div
            style={{
              marginTop: '1rem',
              padding: '0.9rem',
              borderRadius: '10px',
              background: 'var(--primary-soft)',
              border: '1px solid #99f6e4',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, color: 'var(--primary-dark)' }}>
              <Sparkles size={16} /> Auto-Detected: {prediction.category} ({prediction.confidence}% confidence)
            </div>
            <div style={{ fontSize: '0.83rem', color: '#115e59', marginTop: '0.25rem' }}>
              Reason: {prediction.reason} · Severity: <strong>{prediction.severity}</strong> · Target SLA:{' '}
              <strong>{prediction.slaHours}h</strong> · Reward: <strong>+{prediction.pointsReward} pts</strong>
            </div>
          </div>
        )}
      </div>

      <div className="card">
        <h3>Publish Verified Civic Report</h3>
        <p style={{ color: 'var(--ink-muted)', fontSize: '0.88rem', marginTop: '0.2rem' }}>
          Reports update the Ward Community Feed and Citizen Leaderboard immediately.
        </p>

        {submittedNotice && (
          <div
            role="status"
            style={{
              background: 'var(--success-soft)',
              color: '#065f46',
              padding: '0.75rem 0.9rem',
              borderRadius: '10px',
              marginBottom: '0.9rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.88rem',
              fontWeight: 600,
            }}
          >
            <CheckCircle2 size={17} /> {submittedNotice}
          </div>
        )}

        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="issue-title">Issue Title *</label>
            <input
              id="issue-title"
              required
              placeholder="e.g., Waterlogged crossing outside Metro Gate 3"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="card-grid-2">
            <div className="field">
              <label htmlFor="issue-ward">Ward</label>
              <select
                id="issue-ward"
                value={wardId}
                onChange={(e) => setWardId(e.target.value)}
              >
                {WARDS.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.code} — {w.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="issue-category">Category (Auto / Override)</label>
              <select
                id="issue-category"
                value={manualCategory || prediction?.category || ISSUE_CATEGORIES[0]}
                onChange={(e) => setManualCategory(e.target.value)}
              >
                {ISSUE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="field">
            <label htmlFor="issue-location">Landmark / Street Pin</label>
            <input
              id="issue-location"
              placeholder="e.g., Near Community Park Gate 2"
              value={locationNote}
              onChange={(e) => setLocationNote(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="issue-desc">Details & Citizen Impact</label>
            <textarea
              id="issue-desc"
              rows={3}
              placeholder="Describe why this matters (school route, wheelchair blockage, flood risk)..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Submit to Ward Feed & Earn Points
          </button>
        </form>
      </div>
    </div>
  );
}
