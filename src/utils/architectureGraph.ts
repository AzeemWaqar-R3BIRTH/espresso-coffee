// Pure 2D spatial layout & conduit geometry for Chapter 04 Interactive Growth Architecture Explorer.
// Computes guaranteed-unclipped coordinates across all presets and explode slider states.

import { CORE_SERVICES, type CoreService, type ServiceCategory } from '../data/proposalData';

export type ArchitecturePreset = 'all' | ServiceCategory;

export interface PresetOption {
  id: ArchitecturePreset;
  label: string;
  description: string;
}

export const ARCHITECTURE_PRESETS: PresetOption[] = [
  { id: 'all', label: 'All 8 Services', description: 'Complete connected revenue ecosystem' },
  { id: 'demand', label: 'Demand & Content', description: 'Cinema Reels, editorial art direction, and PR' },
  { id: 'trust', label: 'Trust & Search', description: '4 branch Google Maps and AI Search visibility' },
  { id: 'conversion', label: 'Conversion & Tracking', description: 'Paid local acquisition, direct web, and attribution' },
];

export interface OrbitalNodeLayout {
  service: CoreService;
  x: number;
  y: number;
  angleRad: number;
  isHighlighted: boolean;
  ringRadius: number;
}

export interface ConduitArc {
  id: string;
  fromId: string;
  toId: string;
  pathD: string;
  isPrimary: boolean;
  isDimmed: boolean;
}

export const STAGE_VIEWBOX_WIDTH = 920;
export const STAGE_VIEWBOX_HEIGHT = 560;

/**
 * Computes 2D orbital coordinates for all 8 service stations around the central Espresso hub.
 * Clamped safely inside the 920x560 viewBox so labels and nodes never clip on any device.
 */
export function computeOrbitalNodes(
  preset: ArchitecturePreset,
  explodeFactor: number,
  width = STAGE_VIEWBOX_WIDTH,
  height = STAGE_VIEWBOX_HEIGHT
): OrbitalNodeLayout[] {
  const clampedExplode = Math.min(1, Math.max(0, explodeFactor));
  const cx = width / 2;
  const cy = height / 2;

  // Base horizontal & vertical ellipse radii with generous margins for node cards
  const baseRx = width * 0.30;
  const baseRy = height * 0.30;
  const maxRx = width * 0.375;
  const maxRy = height * 0.375;

  const rx = baseRx + (maxRx - baseRx) * clampedExplode;
  const ry = baseRy + (maxRy - baseRy) * clampedExplode;

  const total = CORE_SERVICES.length;

  return CORE_SERVICES.map((service, idx) => {
    // Start at top-left (-112.5 deg) so nodes sit cleanly without vertical collisions
    const angleRad = ((idx / total) * Math.PI * 2) - Math.PI / 2 - Math.PI / 8;
    const isHighlighted = preset === 'all' || service.category === preset;

    // Slight radial pull inward for non-highlighted nodes when a preset filter is active
    const filterPull = preset === 'all' ? 1 : isHighlighted ? 1.03 : 0.90;

    const x = Math.round((cx + Math.cos(angleRad) * rx * filterPull) * 10) / 10;
    const y = Math.round((cy + Math.sin(angleRad) * ry * filterPull) * 10) / 10;

    return {
      service,
      x,
      y,
      angleRad,
      isHighlighted,
      ringRadius: Math.round(((rx + ry) / 2) * filterPull),
    };
  });
}

/**
 * Computes curved quadratic Bezier conduit arcs connecting related services.
 */
export function computeConduitArcs(
  nodes: OrbitalNodeLayout[],
  activeServiceId: string,
  preset: ArchitecturePreset,
  width = STAGE_VIEWBOX_WIDTH,
  height = STAGE_VIEWBOX_HEIGHT
): ConduitArc[] {
  const cx = width / 2;
  const cy = height / 2;
  const byId = new Map(nodes.map((n) => [n.service.id, n]));
  const seen = new Set<string>();
  const arcs: ConduitArc[] = [];

  for (const node of nodes) {
    for (const targetId of node.service.connectedTo) {
      const pairKey = [node.service.id, targetId].sort().join('::');
      if (seen.has(pairKey)) continue;
      seen.add(pairKey);

      const target = byId.get(targetId);
      if (!target) continue;

      // Pull control point slightly toward the center Espresso hub for an architectural orbital curve
      const midX = (node.x + target.x) / 2;
      const midY = (node.y + target.y) / 2;
      const ctrlX = Math.round((midX * 0.65 + cx * 0.35) * 10) / 10;
      const ctrlY = Math.round((midY * 0.65 + cy * 0.35) * 10) / 10;

      const isPrimary = node.service.id === activeServiceId || target.service.id === activeServiceId;
      const bothMatchPreset =
        preset === 'all' || (node.isHighlighted && target.isHighlighted);
      const isDimmed = !isPrimary && !bothMatchPreset;

      arcs.push({
        id: pairKey,
        fromId: node.service.id,
        toId: target.service.id,
        pathD: `M ${node.x} ${node.y} Q ${ctrlX} ${ctrlY} ${target.x} ${target.y}`,
        isPrimary,
        isDimmed,
      });
    }
  }

  return arcs;
}

export function getServicesForPreset(preset: ArchitecturePreset): CoreService[] {
  if (preset === 'all') return CORE_SERVICES;
  return CORE_SERVICES.filter((service) => service.category === preset);
}
