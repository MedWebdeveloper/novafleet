import test from 'node:test';
import assert from 'node:assert/strict';
import { initialVehicles, filterVehicles, fleetStats } from '../src/data.js';

test('demo fleet totals', () => {
  const stats = fleetStats(initialVehicles);
  assert.equal(stats.total, 8);
  assert.equal(stats.active, 5);
  assert.equal(stats.parked, 2);
  assert.equal(stats.maintenance, 1);
});
test('search and status filters can be combined', () => {
  assert.equal(filterVehicles(initialVehicles, 'ford', 'All').length, 2);
  assert.deepEqual(filterVehicles(initialVehicles, 'ford', 'Maintenance').map(v => v.id), ['NF-005']);
  assert.equal(filterVehicles(initialVehicles, 'not present', 'All').length, 0);
});
