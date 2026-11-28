import test from 'node:test';
import assert from 'node:assert/strict';
import {
  classifyIssueFromMetrics,
  computeWardLeaderboard,
  filterIssues,
  calculateBudgetSummary,
} from '../src/utils/civicEngine.js';
import { WARDS, INITIAL_ISSUES, INITIAL_DRIVES, BUDGET_DATA } from '../src/data/civicData.js';

test('classifyIssueFromMetrics detects potholes from keywords and neutral grey pixels', () => {
  const byKeyword = classifyIssueFromMetrics({
    filename: 'road_pothole_2026.jpg',
    description: 'Deep asphalt crack',
  });
  assert.equal(byKeyword.category, 'Road & Pothole');
  assert.equal(byKeyword.severity, 'High');

  const byPixels = classifyIssueFromMetrics({
    avgRed: 85,
    avgGreen: 84,
    avgBlue: 82,
    brightness: 84,
    contrast: 45,
  });
  assert.equal(byPixels.category, 'Road & Pothole');
});

test('classifyIssueFromMetrics detects low-brightness streetlight issues', () => {
  const result = classifyIssueFromMetrics({
    avgRed: 22,
    avgGreen: 25,
    avgBlue: 35,
    brightness: 28,
    contrast: 50,
  });
  assert.equal(result.category, 'Streetlight & Safety');
  assert.ok(result.confidence >= 80);
});

test('computeWardLeaderboard ranks wards and calculates resolution rates', () => {
  const board = computeWardLeaderboard(WARDS, INITIAL_ISSUES, INITIAL_DRIVES);
  assert.equal(board.length, WARDS.length);
  assert.equal(board[0].rank, 1);
  assert.ok(board[0].civicScore >= board[1].civicScore);
  assert.ok(board.every((w) => w.civicScore >= 0 && w.civicScore <= 100));
});

test('filterIssues filters accurately by ward, status, and search query', () => {
  const resolved = filterIssues(INITIAL_ISSUES, { status: 'Resolved' });
  assert.ok(resolved.length >= 2);
  assert.ok(resolved.every((i) => i.status === 'Resolved'));

  const search = filterIssues(INITIAL_ISSUES, { query: 'pothole' });
  assert.equal(search.length, 1);
  assert.equal(search[0].id, 'iss-101');
});

test('calculateBudgetSummary computes totals and percentages accurately', () => {
  const summary = calculateBudgetSummary(BUDGET_DATA);
  assert.equal(summary.totalAllocatedLakhs, 975);
  assert.equal(summary.totalUtilizedLakhs, 759);
  assert.equal(summary.remainingLakhs, 216);
  assert.ok(summary.utilizationPct > 70 && summary.utilizationPct < 85);
});
