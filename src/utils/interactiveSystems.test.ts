import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseCssColor,
  relativeLuminance,
  resolveCursorThemeFromStack,
} from './cursorLuminance';
import {
  ARCHITECTURE_PRESETS,
  STAGE_VIEWBOX_HEIGHT,
  STAGE_VIEWBOX_WIDTH,
  computeConduitArcs,
  computeOrbitalNodes,
  getServicesForPreset,
} from './architectureGraph';
import { CORE_SERVICES } from '../data/proposalData';

test('adaptive cursor luminance resolves Deep Forest as dark and Warm Stone / Ivory as light', () => {
  const forest = parseCssColor('#093B32');
  const stone = parseCssColor('#F2EFE9');
  const ivory = parseCssColor('#FAF8F4');
  assert.ok(forest && stone && ivory);

  assert.ok(relativeLuminance(forest.r, forest.g, forest.b) < 0.1);
  assert.ok(relativeLuminance(stone.r, stone.g, stone.b) > 0.8);
  assert.ok(relativeLuminance(ivory.r, ivory.g, ivory.b) > 0.9);

  assert.equal(
    resolveCursorThemeFromStack([
      { backgroundColor: 'rgba(0, 0, 0, 0)' },
      { backgroundColor: 'rgb(9, 59, 50)' },
    ]),
    'dark'
  );

  assert.equal(
    resolveCursorThemeFromStack([
      { backgroundColor: 'transparent' },
      { backgroundColor: 'rgb(242, 239, 233)' },
    ]),
    'light'
  );

  assert.equal(
    resolveCursorThemeFromStack([
      { explicitTheme: 'dark', backgroundColor: 'rgb(250, 248, 244)' },
    ]),
    'dark'
  );
});

test('Chapter 04 2D orbital graph presets filter cleanly and stay inside viewBox bounds', () => {
  assert.equal(ARCHITECTURE_PRESETS.length, 4);
  assert.equal(getServicesForPreset('all').length, 8);
  assert.equal(getServicesForPreset('demand').length, 3);
  assert.equal(getServicesForPreset('trust').length, 2);
  assert.equal(getServicesForPreset('conversion').length, 3);

  const compactNodes = computeOrbitalNodes('all', 0);
  const expandedNodes = computeOrbitalNodes('all', 1);
  assert.equal(compactNodes.length, 8);
  assert.equal(expandedNodes.length, 8);

  // Every node must stay comfortably within viewBox margins so no station card (136x50) clips
  for (const node of [...compactNodes, ...expandedNodes]) {
    assert.ok(node.x >= 80 && node.x <= STAGE_VIEWBOX_WIDTH - 80, `x out of bounds: ${node.x}`);
    assert.ok(node.y >= 40 && node.y <= STAGE_VIEWBOX_HEIGHT - 40, `y out of bounds: ${node.y}`);
  }

  // Exploded nodes must expand radially outward from compact nodes
  assert.ok(expandedNodes[0].ringRadius > compactNodes[0].ringRadius);

  const arcs = computeConduitArcs(expandedNodes, CORE_SERVICES[0].id, 'all');
  assert.ok(arcs.length >= 10, 'Expected interconnected service conduits');
  assert.ok(arcs.some((a) => a.isPrimary), 'Active service should highlight primary conduit arcs');
});
