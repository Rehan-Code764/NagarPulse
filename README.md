# NagarPulse — Beyond Civic Reporting (TuteDude Buildathon · CityFix)

> **Tagline:** *Your City's Civic Nerve Center — Turning Passive Complaints Into Verified Action.*

NagarPulse is a working civic-tech web application, public landing page, and brand system built for the **TuteDude Buildathon (Problem Statement: CityFix)**.

---

## 1. Why NagarPulse? (Beyond Reporting)
Most civic apps stop at a complaint form—users submit a photo, hear nothing back, and uninstall. **NagarPulse** closes the loop with six integrated modules:
1. **Smart Photo Issue Triage + Privacy Shield:** Client-side HTML5 Canvas visual analyzer inspects pixel brightness, contrast, RGB profile, and user context to classify issues (*Road & Pothole, Waste & Sanitation, Drainage & Flooding, Streetlight & Safety, Public Accessibility*), estimate SLA, and blur lower-frame faces/vehicle number plates before publishing.
2. **Hyperlocal Flood, Outage & Clean-Up Alerts:** Ward-level warning cards with citizen confirmation counts and 1-click ward subscription.
3. **Live Community Feed & Fix Verification:** Searchable/filterable ward feed where citizens upvote issues and verify completed fixes.
4. **Dynamic Ward Civic Health Leaderboard:** Real-time ward rankings calculated from resolution rate, base response time, and active drive participation.
5. **City Budget Transparency Explorer:** Sector-wise allocation vs utilization paired with citizen-verified completion percentages *(clearly labelled Demo/Synthetic data)*.
6. **Volunteer Clean-Up Drives & Citizen Rewards:** Citizens earn Civic Points for reports, verifications, and clean-up RSVPs, redeemable for demo community perks.

---

## 2. Quick Setup & Execution

### Prerequisites
- Node.js 18+ (verified on Node v24.22.0) and npm

### Run Locally
> **Teammate / Windows 1-Click Setup:** Double-click `START_APP.bat` and read `FRIEND_HANDOFF_GUIDE.md` for full setup, testing, screen-recording, and judge Q&A instructions.

```bash
npm install
npm run dev
```

### Run Automated Tests
```bash
npm test
```

### Build for Public Deployment (Vercel / Netlify / GitHub Pages)
```bash
npm run build
npm run preview
```
Deploying `dist/` (or connecting this repo to Vercel/Netlify) gives you a single **public link** covering the **Landing Page**, **Live Civic App**, and **Interactive Brand Kit**.

---

## 3. Project Structure
- `src/App.jsx` — Main application shell, LocalStorage state persistence, and navigation
- `src/components/LandingView.jsx` — Public landing page & problem research summary
- `src/components/IssueScanner.jsx` — Canvas photo analyzer, Privacy Shield blur, & report publisher
- `src/components/CommunityFeed.jsx` — Ward alerts, filtering, upvotes, and fix verification
- `src/components/WardLeaderboard.jsx` — Dynamic ward rankings & citizen rewards
- `src/components/BudgetExplorer.jsx` — Sector budget transparency & citizen verification
- `src/components/VolunteerDrives.jsx` — Clean-up & safety audit drive RSVPs
- `src/components/BrandKitView.jsx` — In-app visual identity showcase
- `src/utils/civicEngine.js` — Pure classification, leaderboard scoring, filtering, and budget logic
- `src/data/civicData.js` — Clearly labelled synthetic/demo civic datasets
- `tests/civicEngine.test.js` — Unit tests for core civic logic
- `docs/PROJECT_DOCUMENTATION.md` — Problem research, technical approach, limitations, & roadmap
- `docs/BRAND_KIT.html` — Standalone printable Brand Kit (open in browser → Save as PDF)
- `docs/VIDEO_SCRIPTS.md` — 60–90s Launch Film & 2–3 min Explainer Video scripts
- `docs/SOCIAL_MEDIA_KIT.md` — 5+ ready-to-post Instagram & X captions + compliance rules
- `docs/SUBMISSION_CHECKLIST.md` — Final pre-deadline verification checklist

---

## 4. Tools, Libraries, APIs & AI Disclosure
Per TuteDude Buildathon rules, all external tools and libraries used are disclosed below:
- **Frontend Framework & Bundler:** React 19, Vite 6 (MIT License)
- **Icons:** `lucide-react` (ISC License)
- **Typography:** Google Fonts — *Space Grotesk* & *Inter* (SIL Open Font License)
- **Testing:** Built-in Node.js test runner (`node --test`)
- **AI Assistance Disclosure:** AI coding assistance was used to accelerate UI scaffolding, documentation structuring, and unit test authoring; all architecture, product logic, and demo scenarios were reviewed and verified locally.
- **Data Disclosure:** All ward metrics, budgets, alerts, and initial issue entries are **synthetic/demo datasets** created for this prototype and explicitly labelled in the UI.
- **Compliance:** NagarPulse is an independent citizen-tech prototype and carries **no official government logos or affiliation claims**.
