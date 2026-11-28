# NagarPulse — Friend Handoff Guide (Setup, Testing, Recording & Judge Prep)

Namaste! Agar aapke dost ne aapko yeh folder/repo bheja hai, toh yeh guide aapko **5 minute mein poora project chalane, test karne, video record karne, aur judges ke har sawal ka jawab dene** ke liye kaafi hai.

---

## Step 1: Apne Computer Par Setup Kaise Karein (Windows / Mac)

### Option A: Sabse Aasan Tarika (Windows 1-Click)
1. Apne computer par **Node.js (v18 ya latest LTS)** install hona chahiye (`https://nodejs.org/` se download karein agar nahi hai).
2. Project folder ke andar **`START_APP.bat`** par double-click karein.
   - Yeh khud check karega ki `node_modules` installed hai ya nahi (agar nahi hoga toh `npm install` khud chalega).
   - Automated tests (`npm test`) run karega.
   - Browser mein **`http://localhost:5173`** khol dega aur live app start kar dega!

### Option B: Manual Terminal Commands (Windows / Mac / Linux)
Terminal kholkar project folder ke andar jayein aur yeh chalayein:
```bash
npm install
npm test
npm run dev
```
Terminal mein jo `http://localhost:5173` link aaye, use Chrome/Edge mein khol lein.

> **Important:** Agar app deploy karna hai (Vercel / Netlify), toh command hai:
> - Build Command: `npm run build`
> - Output Folder: `dist`

---

## Step 2: Poora Product Kaise Samjhein (Architecture & Knowledge Cheat Sheet)

Buildathon rule ke mutabik team ko apna code aur design samajh aana chahiye. Yeh simple summary yaad rakhein:

1. **Product ka Naam & Idea:** **NagarPulse** — *"Beyond Civic Reporting"*. Sirf complaint form nahi, balki 6 connected loops:
   - **Smart Photo Triage + Privacy Shield** (`src/components/IssueScanner.jsx`)
   - **Flood, Outage & Clean-Up Alerts + Live Feed** (`src/components/CommunityFeed.jsx`)
   - **Ward-Wise Civic Health Leaderboard + Rewards** (`src/components/WardLeaderboard.jsx`)
   - **Ward Budget Transparency Explorer** (`src/components/BudgetExplorer.jsx`)
   - **Volunteer Clean-Up & Safety Drives** (`src/components/VolunteerDrives.jsx`)
   - **Brand Kit** (`src/components/BrandKitView.jsx` aur `docs/BRAND_KIT.html`)
2. **Tech Stack:**
   - **React 19 + Vite 6** (fast single-page web app, no heavy backend required so public link kabhi down nahi hota).
   - **HTML5 Canvas Image Analyzer:** Photo upload karne par browser ke andar hi pixel RGB, brightness aur contrast nikal kar issue detect karta hai, aur **Privacy Shield** on hone par image ka lower strip blur kar deta hai.
   - **Pure Civic Scoring Engine (`src/utils/civicEngine.js`):** Har ward ka score live compute hota hai (`baseScore * 0.55 + resolutionRate * 0.30 + min(driveParticipants, 50) * 0.30`), aur `tests/civicEngine.test.js` mein 5 automated unit tests pass hote hain.
   - **LocalStorage Persistence:** Aap jo bhi report, upvote, fix verify ya drive join karte hain, woh browser mein save rehta hai. Upar **"Reset Demo"** button se sab wapas initial demo state par aa jata hai.
3. **Compliance Rules (Dhyan Rakhein):**
   - Saara data **Demo / Synthetic Data** hai aur UI mein clearly labelled hai.
   - Koi government logo ya government affiliation claim nahi hai.

---

## Step 3: Screen Recording & Testing Walkthrough (2–3 Min Explainer Video ke Liye)

Recording ke liye **OBS Studio**, **Windows Game Bar (`Win + G`)**, ya **Clipchamp** use karein (1080p, clear mic audio). Video script `docs/VIDEO_SCRIPTS.md` mein hai. Screen par is order mein demo dikhayein:

1. **Landing Page (`/`):**
   - Hero section, "Why Citizens Abandon Traditional Civic Apps" card, aur 6-module grid dikhayein.
2. **Smart Scanner Tab:**
   - **"Pothole Photo Sample"** (ya koi real street photo) click/upload karein.
   - **Privacy Shield** checkbox dikhayein (photo upload par blurred preview dikhega).
   - Auto-detected category, confidence %, aur SLA dikhakar Title bharein aur **Submit** karein → Points badhte hue dikhayein!
3. **Feed & Alerts Tab:**
   - Top par apna naya issue dikhayein.
   - Kisi ek Flood/Outage Alert par **Confirm** click karein.
   - Ek open issue par **Support** aur **Verify Fix** click karein (+20 Civic Points!).
4. **Ward Leaderboard Tab:**
   - Dikhayein ki fix verify karne se ward ka resolution rate aur score live update ho gaya.
   - Neeche **Active Citizen Rewards** section dikhayein aur koi perk redeem karein.
5. **City Budget & Volunteer Drives Tabs:**
   - **City Budget:** Sector-wise spend aur *Citizen Verified %* bars dikhayein (clearly bolna hai ki yeh Demo dataset hai).
   - **Volunteer Drives:** Kisi drive par **"Join Drive & Earn Points"** click karein aur spots count badhte hue dikhayein.
6. **Brand Kit Tab & `docs/BRAND_KIT.html`:**
   - Logo, palette (`#0F172A`, `#0D9488`, `#F59E0B`), aur typography (`Space Grotesk` + `Inter`) dikhayein.

---

## Step 4: Filming & Social Media Rules (Disqualification Se Bachein)
* **Launch Film (60–90 sec):** Agar street shots shoot kar rahe hain, toh **chehre (faces) aur gaadiyon ki number plates blur** karein aur private society/campus mein permission lein.
* **Social Media:** Brand-new **NagarPulse** Instagram aur X accounts banayein (personal accounts valid nahi hain). `docs/SOCIAL_MEDIA_KIT.md` se 5 posts daalein, har post mein `#TutedudeBuildathon` `#BuildForMyCity` lagayein aur organisers ko tag karein.
* **Deadline:** **Saturday, 28 November 2026, 11:59 PM** se pehle saare links Incognito browser mein check kar lein.
