/**
 * Demo / Synthetic Civic Dataset for NagarPulse (CityFix Buildathon Prototype).
 * Clearly labelled as synthetic/demo data per TuteDude Buildathon rules.
 */

export const DATA_DISCLAIMER =
  'DEMO / SYNTHETIC DATASET: Ward metrics, budget allocations, and sample incidents below are simulated for the CityFix Buildathon prototype and do not represent official municipal records.';

export const WARDS = [
  {
    id: 'ward-14',
    code: 'W-14',
    name: 'Indiranagar East',
    populationEst: 48500,
    baseScore: 86,
    avgResponseHours: 14,
    activeVolunteers: 142,
    allocatedBudgetLakhs: 185,
  },
  {
    id: 'ward-07',
    code: 'W-07',
    name: 'Civil Lines North',
    populationEst: 52000,
    baseScore: 81,
    avgResponseHours: 19,
    activeVolunteers: 118,
    allocatedBudgetLakhs: 210,
  },
  {
    id: 'ward-22',
    code: 'W-22',
    name: 'Lakeview Colony',
    populationEst: 39000,
    baseScore: 74,
    avgResponseHours: 26,
    activeVolunteers: 96,
    allocatedBudgetLakhs: 140,
  },
  {
    id: 'ward-03',
    code: 'W-03',
    name: 'Old Market Central',
    populationEst: 61000,
    baseScore: 68,
    avgResponseHours: 34,
    activeVolunteers: 84,
    allocatedBudgetLakhs: 245,
  },
  {
    id: 'ward-19',
    code: 'W-19',
    name: 'Tech Corridor South',
    populationEst: 44000,
    baseScore: 91,
    avgResponseHours: 11,
    activeVolunteers: 165,
    allocatedBudgetLakhs: 195,
  },
];

export const INITIAL_ALERTS = [
  {
    id: 'alert-1',
    severity: 'high',
    type: 'Flooding Warning',
    wardId: 'ward-03',
    title: 'Stormwater Backflow Near Underpass Gate 2',
    message:
      'Synthetic Alert: Heavy runoff detected along Old Market underpass. Avoid two-wheeler transit for the next 3 hours; volunteer pump check requested.',
    timestamp: '18 mins ago',
    verifiedBy: 29,
  },
  {
    id: 'alert-2',
    severity: 'medium',
    type: 'Power & Streetlight Outage',
    wardId: 'ward-22',
    title: 'Feeder Line Maintenance (Sector B Streetlights)',
    message:
      'Synthetic Alert: Scheduled feeder repair between 10:00 PM – 12:30 AM. Safe pedestrian route marked via Lakeview Main Road.',
    timestamp: '1 hr ago',
    verifiedBy: 14,
  },
  {
    id: 'alert-3',
    severity: 'low',
    type: 'Clean-Up Mobilization',
    wardId: 'ward-14',
    title: 'Sunday Canal Bank De-Silting Drive Active',
    message:
      'Synthetic Alert: 32 citizens confirmed for Sunday 7:00 AM clean-up. Gloves & segregation bags available at Community Booth 4.',
    timestamp: '3 hrs ago',
    verifiedBy: 41,
  },
];

export const INITIAL_ISSUES = [
  {
    id: 'iss-101',
    title: 'Deep water-filled pothole near School Crossing',
    category: 'Road & Pothole',
    wardId: 'ward-03',
    locationNote: 'Old Market Main Junction (Demo Pin)',
    severity: 'High',
    status: 'In Progress',
    upvotes: 47,
    confidence: 92,
    slaHours: 24,
    pointsReward: 40,
    privacyBlurred: true,
    createdAt: '2 hrs ago',
    description:
      'Two-lane bottleneck causing daily brake hazards during school hours. Auto-tagged via road texture & dark puddle contrast.',
  },
  {
    id: 'iss-102',
    title: 'Overflowing mixed-waste bin blocking footpath',
    category: 'Waste & Sanitation',
    wardId: 'ward-22',
    locationNote: 'Lakeview Bus Stop 4 (Demo Pin)',
    severity: 'High',
    status: 'Open',
    upvotes: 34,
    confidence: 89,
    slaHours: 12,
    pointsReward: 35,
    privacyBlurred: true,
    createdAt: '4 hrs ago',
    description:
      'Footpath inaccessible for wheelchair users and pedestrians. Needs wet/dry bin clearance and weekend volunteer audit.',
  },
  {
    id: 'iss-103',
    title: '4 consecutive LED streetlights dark near Metro Ramp',
    category: 'Streetlight & Safety',
    wardId: 'ward-07',
    locationNote: 'Civil Lines Metro Exit B (Demo Pin)',
    severity: 'Medium',
    status: 'Open',
    upvotes: 28,
    confidence: 94,
    slaHours: 18,
    pointsReward: 30,
    privacyBlurred: true,
    createdAt: '6 hrs ago',
    description:
      'Low-luminance stretch flagged by evening commuters. Safe-walk alert sent to ward subscribers.',
  },
  {
    id: 'iss-104',
    title: 'Broken tactile paving & steep kerb ramp at clinic',
    category: 'Public Accessibility',
    wardId: 'ward-14',
    locationNote: 'Community Health Gate (Demo Pin)',
    severity: 'Medium',
    status: 'Resolved',
    upvotes: 53,
    confidence: 87,
    slaHours: 48,
    pointsReward: 45,
    privacyBlurred: true,
    createdAt: '1 day ago',
    description:
      'Fixed with temporary non-slip ramp and verified by 6 local citizens with before/after photos.',
  },
  {
    id: 'iss-105',
    title: 'Clogged storm drain grate before monsoon curve',
    category: 'Drainage & Flooding',
    wardId: 'ward-19',
    locationNote: 'Tech Corridor Phase 2 (Demo Pin)',
    severity: 'Low',
    status: 'Resolved',
    upvotes: 19,
    confidence: 90,
    slaHours: 24,
    pointsReward: 25,
    privacyBlurred: true,
    createdAt: '2 days ago',
    description:
      'Cleared within 9 hours after ward volunteer drive flagged plastic blockage.',
  },
];

export const BUDGET_DATA = [
  {
    id: 'bud-roads',
    sector: 'Roads & Safe Footpaths',
    allocatedLakhs: 320,
    utilizedLakhs: 248,
    citizenVerifiedPct: 78,
    projectsCount: 14,
  },
  {
    id: 'bud-waste',
    sector: 'Waste & Circular Segregation',
    allocatedLakhs: 210,
    utilizedLakhs: 176,
    citizenVerifiedPct: 84,
    projectsCount: 11,
  },
  {
    id: 'bud-drain',
    sector: 'Stormwater & Flood Resilience',
    allocatedLakhs: 195,
    utilizedLakhs: 122,
    citizenVerifiedPct: 61,
    projectsCount: 7,
  },
  {
    id: 'bud-lights',
    sector: 'Smart Streetlights & Safety',
    allocatedLakhs: 135,
    utilizedLakhs: 119,
    citizenVerifiedPct: 89,
    projectsCount: 18,
  },
  {
    id: 'bud-access',
    sector: 'Accessible Ramps & Parks',
    allocatedLakhs: 115,
    utilizedLakhs: 94,
    citizenVerifiedPct: 82,
    projectsCount: 9,
  },
];

export const INITIAL_DRIVES = [
  {
    id: 'drv-1',
    title: 'Lakeview Storm-Drain Plastic Sweep',
    wardId: 'ward-22',
    dateLabel: 'Sun, 6 Dec · 7:00 AM',
    meetingPoint: 'Lakeview Gate 1 (Demo Spot)',
    spotsTotal: 40,
    spotsJoined: 29,
    pointsReward: 80,
    impactGoal: 'Clear 18 clogged storm grates before winter showers',
  },
  {
    id: 'drv-2',
    title: 'Old Market Night-Walk Lighting Audit',
    wardId: 'ward-03',
    dateLabel: 'Wed, 9 Dec · 6:30 PM',
    meetingPoint: 'Old Market Clock Square (Demo Spot)',
    spotsTotal: 25,
    spotsJoined: 17,
    pointsReward: 65,
    impactGoal: 'Map dark alleys and verify 24 streetlamps with lux meter app',
  },
  {
    id: 'drv-3',
    title: 'Indiranagar Tactile Ramp Accessibility Check',
    wardId: 'ward-14',
    dateLabel: 'Sat, 12 Dec · 8:30 AM',
    meetingPoint: 'Indiranagar Library Corner (Demo Spot)',
    spotsTotal: 30,
    spotsJoined: 22,
    pointsReward: 75,
    impactGoal: 'Audit 15 pedestrian crossings for wheelchair & senior access',
  },
];

export const REWARD_PERKS = [
  {
    id: 'perk-1',
    title: 'Metro / Bus Smart Card Top-Up (₹100 Demo Voucher)',
    cost: 150,
    partner: 'Local Transit Co-op (Demo)',
  },
  {
    id: 'perk-2',
    title: 'Compost Kit & 2 Native Saplings',
    cost: 120,
    partner: 'GreenWard Nursery (Demo)',
  },
  {
    id: 'perk-3',
    title: 'Verified Civic Champion Badge + Ward Spotlight',
    cost: 80,
    partner: 'NagarPulse Community',
  },
];

export const SAMPLE_SCENARIOS = [
  {
    id: 'scn-pothole',
    label: 'Pothole Photo Sample',
    filename: 'pothole_junction_road.jpg',
    description: 'Cracked asphalt crater filled with muddy rainwater near bus lane',
    metrics: { avgRed: 82, avgGreen: 79, avgBlue: 76, brightness: 79, contrast: 58 },
    palette: ['#33373d', '#58554f', '#8e887e'],
  },
  {
    id: 'scn-waste',
    label: 'Garbage Overflow Sample',
    filename: 'overflow_waste_bin.jpg',
    description: 'Mixed plastic and organic waste spilling onto pedestrian footpath',
    metrics: { avgRed: 138, avgGreen: 126, avgBlue: 86, brightness: 120, contrast: 72 },
    palette: ['#8a7c4e', '#4f7a4b', '#d97742'],
  },
  {
    id: 'scn-flood',
    label: 'Waterlogging Sample',
    filename: 'monsoon_flood_drain.jpg',
    description: 'Knee-deep stagnant drainage water blocking street corner',
    metrics: { avgRed: 74, avgGreen: 102, avgBlue: 128, brightness: 98, contrast: 42 },
    palette: ['#3d5c73', '#5f7d95', '#879cb0'],
  },
  {
    id: 'scn-light',
    label: 'Dark Streetlight Sample',
    filename: 'broken_streetlight_night.jpg',
    description: 'Unlit pedestrian crossing after sunset with dark pavement',
    metrics: { avgRed: 28, avgGreen: 30, avgBlue: 42, brightness: 32, contrast: 65 },
    palette: ['#131624', '#262b40', '#f59e0b'],
  },
];
