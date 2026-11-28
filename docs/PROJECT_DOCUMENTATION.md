# NagarPulse — Project Documentation & Research Validation

## 1. Problem Statement & Research Validation
### The Real-World Urban Challenge
Urban residents face recurring civic breakdowns—waterlogged roads, uncollected waste, broken streetlights, and inaccessible footpaths. While municipal portals exist, citizen adoption remains low.

### Why Existing Civic Solutions Fail (Problem Analysis)
1. **One-Way "Black Hole" Reporting:** Citizens upload a complaint and receive a ticket number with zero visibility into priority, SLA, or whether municipal budgets were actually spent on a fix.
2. **Zero Motivation for Repeat Use:** Reporting feels like unpaid bureaucratic labor, so only a tiny fraction of citizens participate.
3. **Privacy & Safety Hesitation:** Citizens hesitate to share street photos containing bystanders' faces or vehicle number plates.
4. **No Action Beyond Logging:** Complaints don't connect neighbours who are willing to run a 1-hour weekend clean-up or safety lighting audit.

### Suggested Field / Survey Validation Plan (For Team Customization)
> **Note:** Before submitting, add your own team's actual survey responses (e.g., 15–25 classmates/neighbours) or local observations here. Do **not** fabricate survey numbers.
- *Template Question 1:* "Have you ever noticed a pothole, broken streetlight, or garbage dump and NOT reported it? Why?"
- *Template Question 2:* "Would ward-level leaderboards, budget visibility, or transit/community rewards motivate you to verify local fixes?"

---

## 2. How NagarPulse Solves It
NagarPulse reframes civic tech around **closed-loop community accountability**:
- **20-Second Smart Triage:** Upload a photo → client-side canvas analyzer extracts RGB, brightness, and contrast cues to pre-fill category, severity, and SLA hours.
- **Built-In Privacy Shield:** Automatically applies a canvas blur filter over lower/edge zones (where plates and pedestrians commonly appear) with a clear toggle.
- **Ward-Wise Accountability:** Live leaderboard computes each ward's *Civic Health Score* from base score, issue resolution rate, and active volunteer drive participation.
- **Budget Visibility:** Shows sector-wise allocation vs utilization alongside a *Citizen Verified %* metric so spending matches ground reality.
- **Rewarded Micro-Actions:** Upvoting issues (+5 pts), confirming alerts (+10 pts), verifying fixes (+20 pts), reporting issues (+25–45 pts), and joining drives (+65–80 pts).

---

## 3. Technical Approach & Architecture
- **Frontend Stack:** React 19 + Vite 6 + Vanilla CSS design system (`Space Grotesk` + `Inter` + `lucide-react`).
- **Pure Domain Engine (`src/utils/civicEngine.js`):**
  - `classifyIssueFromMetrics()` — Deterministic hybrid heuristic combining canvas pixel stats (`avgRed`, `avgGreen`, `avgBlue`, `brightness`, `contrast`) with text/filename cues.
  - `computeWardLeaderboard()` — Real-time composite Civic Health Score formula:
    `round(baseScore * 0.55 + resolutionRate * 0.30 + min(driveParticipants, 50) * 0.30)` clamped to `[0, 100]`.
  - `filterIssues()` & `calculateBudgetSummary()` — Pure filtering and budget aggregation.
- **Persistence:** Browser `localStorage` (`nagarpulse_cityfix_v1`) ensures reports, upvotes, resolved fixes, points, alert subscriptions, and drive RSVPs persist across reloads, with a 1-click **Reset Demo** control.
- **Deployment Design:** Static-bundle friendly (`base: './'` in `vite.config.js`), enabling instant free hosting on Vercel, Netlify, or GitHub Pages with zero backend downtime risk during judging.

---

## 4. Implementation Decisions & Trade-offs
- **Client-Side Canvas Triage vs Mandatory External Vision API:** We chose a deterministic client-side HTML5 Canvas analyzer so the public demo link never breaks due to API rate limits or leaked keys during judging, while keeping the interface cleanly extensible to a cloud Vision model (e.g., Gemini Vision API) via a backend proxy.
- **Unified Single-URL App (Landing + Product + Brand Kit):** Judges can inspect the Landing Page, test the Live App, and review the Brand Kit from a single public URL without broken cross-links.
- **Synthetic Data Labelling:** All demo wards, incidents, and budgets are explicitly marked as `DEMO / SYNTHETIC DATA` in the top banner, footer, and cards to guarantee compliance with Buildathon rules.

---

## 5. Limitations & Future Improvements
### Current Limitations
- Image classification uses pixel heuristics + keyword cues rather than a fine-tuned pothole/waste computer vision model.
- State is stored locally per browser (`localStorage`) rather than synced across multiple users via a shared database.
- Budget and ward metrics are synthetic demo datasets rather than live municipal open-data feeds.

### Future Roadmap
1. **Cloud Backend + Geospatial Clustering:** PostgreSQL/PostGIS + duplicate-report radius deduplication.
2. **Real Vision Model + Automated Face/Plate Detection:** On-device TensorFlow.js / MediaPipe bounding-box blurring for exact face and license-plate redaction.
3. **Open Civic Data Connectors:** Integration with city open-data APIs (311 / Smart Cities Open Data Portal) where publicly authorized.
4. **Multilingual Voice Reporting:** Regional Indian language voice-to-ticket support for higher citizen accessibility.
