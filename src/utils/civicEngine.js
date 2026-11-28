/**
 * Core deterministic civic intelligence & aggregation helpers for NagarPulse.
 * Pure functions so both the React UI and automated Node tests exercise the exact same logic.
 */

export const ISSUE_CATEGORIES = [
  'Road & Pothole',
  'Waste & Sanitation',
  'Drainage & Flooding',
  'Streetlight & Safety',
  'Public Accessibility',
];

/**
 * Classifies a civic issue using visual canvas metrics (RGB, brightness, contrast)
 * combined with optional filename/description keywords.
 */
export function classifyIssueFromMetrics({
  filename = '',
  description = '',
  avgRed = 100,
  avgGreen = 100,
  avgBlue = 100,
  brightness = 100,
  contrast = 50,
} = {}) {
  const text = `${filename} ${description}`.toLowerCase();

  // Explicit keyword signals take priority when clearly stated by user or filename
  if (/(pothole|road|asphalt|crater|tar|crack)/.test(text)) {
    return buildClassification('Road & Pothole', 93, 'High', 24, 40, 'Road surface & keyword triage');
  }
  if (/(garbage|waste|trash|bin|dump|litter|plastic)/.test(text)) {
    return buildClassification('Waste & Sanitation', 91, 'High', 12, 35, 'Sanitation & litter signature');
  }
  if (/(flood|waterlog|drain|sewer|puddle|stagnant|monsoon)/.test(text)) {
    return buildClassification('Drainage & Flooding', 92, 'High', 12, 45, 'Waterlogging & drainage risk');
  }
  if (/(light|lamp|dark|night|outage|pole|bulb)/.test(text)) {
    return buildClassification('Streetlight & Safety', 90, 'Medium', 18, 30, 'Low-luminance safety triage');
  }
  if (/(ramp|wheelchair|footpath|tactile|sidewalk|access|curb|kerb)/.test(text)) {
    return buildClassification('Public Accessibility', 88, 'Medium', 36, 40, 'Pedestrian accessibility cue');
  }

  // Visual-only fallback from canvas pixel statistics
  if (brightness < 60) {
    return buildClassification(
      'Streetlight & Safety',
      84,
      'High',
      18,
      30,
      'Low ambient brightness detected in photo',
    );
  }
  if (avgBlue > avgRed + 12 && avgBlue >= avgGreen) {
    return buildClassification(
      'Drainage & Flooding',
      82,
      'High',
      12,
      45,
      'Cool reflective water tone detected in photo',
    );
  }
  if (contrast > 62 && avgRed > avgBlue + 18) {
    return buildClassification(
      'Waste & Sanitation',
      80,
      'Medium',
      16,
      35,
      'High color variance & warm clutter signature',
    );
  }
  if (Math.abs(avgRed - avgGreen) < 15 && Math.abs(avgGreen - avgBlue) < 15) {
    return buildClassification(
      'Road & Pothole',
      79,
      'Medium',
      24,
      40,
      'Neutral asphalt/concrete greyscale texture detected',
    );
  }

  return buildClassification(
    'Public Accessibility',
    76,
    'Medium',
    36,
    35,
    'General urban infrastructure visual profile',
  );
}

function buildClassification(category, confidence, severity, slaHours, pointsReward, reason) {
  return {
    category,
    confidence,
    severity,
    slaHours,
    pointsReward,
    reason,
  };
}

/**
 * Computes live ward leaderboard metrics from base ward data, issues, and volunteer drives.
 */
export function computeWardLeaderboard(wards, issues, drives) {
  return wards
    .map((ward) => {
      const wardIssues = issues.filter((item) => item.wardId === ward.id);
      const resolvedCount = wardIssues.filter((item) => item.status === 'Resolved').length;
      const openCount = wardIssues.length - resolvedCount;
      const resolutionRate =
        wardIssues.length > 0 ? Math.round((resolvedCount / wardIssues.length) * 100) : 100;

      const wardDrives = drives.filter((d) => d.wardId === ward.id);
      const driveParticipants = wardDrives.reduce((sum, d) => sum + d.spotsJoined, 0);

      // Composite Civic Health Score bounded cleanly between 0 and 100
      const rawScore = Math.round(
        ward.baseScore * 0.55 + resolutionRate * 0.3 + Math.min(driveParticipants, 50) * 0.3,
      );
      const civicScore = Math.max(0, Math.min(100, rawScore));

      return {
        ...ward,
        totalIssues: wardIssues.length,
        resolvedCount,
        openCount,
        resolutionRate,
        driveParticipants,
        civicScore,
      };
    })
    .sort((a, b) => b.civicScore - a.civicScore)
    .map((ward, idx) => ({
      ...ward,
      rank: idx + 1,
    }));
}

/**
 * Filters civic issues by ward, category, status, and search query.
 */
export function filterIssues(issues, { wardId = 'all', category = 'all', status = 'all', query = '' } = {}) {
  const normalizedQuery = query.trim().toLowerCase();

  return issues.filter((issue) => {
    if (wardId !== 'all' && issue.wardId !== wardId) return false;
    if (category !== 'all' && issue.category !== category) return false;
    if (status !== 'all' && issue.status !== status) return false;

    if (normalizedQuery) {
      const haystack = `${issue.title} ${issue.description} ${issue.locationNote} ${issue.category}`.toLowerCase();
      if (!haystack.includes(normalizedQuery)) return false;
    }

    return true;
  });
}

/**
 * Aggregates city budget totals and utilization percentages.
 */
export function calculateBudgetSummary(budgetItems) {
  const totals = budgetItems.reduce(
    (acc, item) => {
      acc.allocated += item.allocatedLakhs;
      acc.utilized += item.utilizedLakhs;
      acc.projects += item.projectsCount;
      acc.weightedVerified += item.citizenVerifiedPct * item.allocatedLakhs;
      return acc;
    },
    { allocated: 0, utilized: 0, projects: 0, weightedVerified: 0 },
  );

  const utilizationPct =
    totals.allocated > 0 ? Math.round((totals.utilized / totals.allocated) * 100) : 0;
  const citizenVerifiedPct =
    totals.allocated > 0 ? Math.round(totals.weightedVerified / totals.allocated) : 0;

  return {
    totalAllocatedLakhs: totals.allocated,
    totalUtilizedLakhs: totals.utilized,
    remainingLakhs: Math.max(0, totals.allocated - totals.utilized),
    utilizationPct,
    citizenVerifiedPct,
    totalProjects: totals.projects,
  };
}
