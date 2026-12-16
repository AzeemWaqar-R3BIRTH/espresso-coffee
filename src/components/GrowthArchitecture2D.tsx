import { useMemo, useState } from 'react';
import { RotateCcw, Volume2, VolumeX, Layers, Focus } from 'lucide-react';
import { CORE_SERVICES, CLIENT_CONFIG } from '../data/proposalData';
import {
  ARCHITECTURE_PRESETS,
  STAGE_VIEWBOX_HEIGHT,
  STAGE_VIEWBOX_WIDTH,
  computeConduitArcs,
  computeOrbitalNodes,
  getServicesForPreset,
  type ArchitecturePreset,
} from '../utils/architectureGraph';
import { rexAudio } from '../utils/audioEngine';

interface GrowthArchitecture2DProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function GrowthArchitecture2D({
  soundEnabled,
  onToggleSound,
}: GrowthArchitecture2DProps) {
  const [preset, setPreset] = useState<ArchitecturePreset>('all');
  const [activeServiceId, setActiveServiceId] = useState<string>(CORE_SERVICES[0].id);
  const [explodeFactor, setExplodeFactor] = useState<number>(0.35);
  const [focusZoom, setFocusZoom] = useState<boolean>(false);

  const nodes = useMemo(
    () => computeOrbitalNodes(preset, explodeFactor),
    [preset, explodeFactor]
  );

  const conduits = useMemo(
    () => computeConduitArcs(nodes, activeServiceId, preset),
    [nodes, activeServiceId, preset]
  );

  const activeNode = useMemo(
    () => nodes.find((n) => n.service.id === activeServiceId) ?? nodes[0],
    [nodes, activeServiceId]
  );

  const handleSelectService = (serviceId: string, idx: number) => {
    setActiveServiceId(serviceId);
    rexAudio.playServiceChord(idx);
  };

  const handlePresetChange = (nextPreset: ArchitecturePreset) => {
    setPreset(nextPreset);
    const matching = getServicesForPreset(nextPreset);
    if (matching.length > 0 && !matching.some((s) => s.id === activeServiceId)) {
      const firstIdx = CORE_SERVICES.findIndex((s) => s.id === matching[0].id);
      setActiveServiceId(matching[0].id);
      rexAudio.playServiceChord(Math.max(0, firstIdx));
    }
  };

  const handleReset = () => {
    setPreset('all');
    setExplodeFactor(0.35);
    setFocusZoom(false);
    setActiveServiceId(CORE_SERVICES[0].id);
  };

  // Compute smooth 2D SVG camera focus transform when Focus Mode is toggled
  const cameraTransform = useMemo(() => {
    if (!focusZoom || !activeNode) return 'translate(0, 0) scale(1)';
    const cx = STAGE_VIEWBOX_WIDTH / 2;
    const cy = STAGE_VIEWBOX_HEIGHT / 2;
    const scale = 1.24;
    const tx = cx - activeNode.x * scale;
    const ty = cy - activeNode.y * scale;
    // Clamp translation so diagram stays richly framed
    const clampedTx = Math.max(-180, Math.min(180, tx * 0.52));
    const clampedTy = Math.max(-110, Math.min(110, ty * 0.52));
    return `translate(${clampedTx}px, ${clampedTy}px) scale(${scale})`;
  }, [focusZoom, activeNode]);

  const cx = STAGE_VIEWBOX_WIDTH / 2;
  const cy = STAGE_VIEWBOX_HEIGHT / 2;

  return (
    <div className="space-y-6">
      {/* Controls Bar: Presets + Explode Slider + Focus / Reset / Sound */}
      <div className="flex flex-col gap-3 border editorial-hairline bg-[#F2EFE9] p-4 sm:p-5 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Architecture Layer Presets">
          {ARCHITECTURE_PRESETS.map((option) => {
            const isSelected = preset === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handlePresetChange(option.id)}
                className={`whitespace-nowrap px-3 py-1.5 text-xs font-semibold transition-colors ${
                  isSelected
                    ? 'bg-[#093B32] text-[#FAF8F4]'
                    : 'border editorial-hairline bg-[#FAF8F4] text-[#093B32] hover:bg-[#093B32]/10'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-xs font-semibold text-[#093B32]">
            <Layers className="h-3.5 w-3.5 text-[#7A522C]" />
            <span className="whitespace-nowrap">Layer Expand</span>
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(explodeFactor * 100)}
              onChange={(e) => setExplodeFactor(Number(e.target.value) / 100)}
              aria-label="Layer Expand Slider"
              className="h-1.5 w-20 accent-[#093B32] sm:w-24"
            />
            <span className="tabular-metrics w-8 text-right text-[11px] text-[#7A522C]">
              {Math.round(explodeFactor * 100)}%
            </span>
          </label>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setFocusZoom((prev) => !prev)}
              aria-pressed={focusZoom}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                focusZoom
                  ? 'border-[#093B32] bg-[#093B32] text-[#FFCA28]'
                  : 'editorial-hairline bg-[#FAF8F4] text-[#093B32] hover:bg-[#093B32]/10'
              }`}
            >
              <Focus className="h-3.5 w-3.5" />
              <span>{focusZoom ? 'Focused' : 'Focus Node'}</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 whitespace-nowrap border editorial-hairline bg-[#FAF8F4] px-2.5 py-1.5 text-xs font-semibold text-[#093B32] transition-colors hover:bg-[#093B32]/10"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset View</span>
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Mute Architecture Audio' : 'Enable Architecture Audio'}
              className="inline-flex items-center gap-1.5 whitespace-nowrap border editorial-hairline bg-[#FAF8F4] px-2.5 py-1.5 text-xs font-semibold text-[#093B32] transition-colors hover:bg-[#093B32]/10"
            >
              {soundEnabled ? <Volume2 className="h-3.5 w-3.5 text-[#7A522C]" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span>{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Split: Interactive 2D Blueprint Stage + Structured Service Inspector Panel */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Interactive 2D SVG Architectural Stage */}
        <div
          data-cursor-theme="dark"
          data-testid="architecture-2d-stage"
          className="relative overflow-hidden border border-[#093B32] bg-[#093B32] lg:col-span-7 xl:col-span-8"
        >
          <div className="flex items-center justify-between border-b editorial-hairline-dark px-4 py-3 sm:px-5">
            <span className="eyebrow-label-dark">
              Interactive 2D System Blueprint · Select Any Station
            </span>
            <span className="tabular-metrics text-xs text-[#E5C6A0]">
              Station {activeNode.service.index} of 08
            </span>
          </div>

          <div className="relative w-full overflow-hidden bg-gradient-to-b from-[#0b463b] via-[#093B32] to-[#062822] p-2 sm:p-4">
            <svg
              viewBox={`0 0 ${STAGE_VIEWBOX_WIDTH} ${STAGE_VIEWBOX_HEIGHT}`}
              className="block h-auto w-full select-none"
              role="img"
              aria-label="Interactive 2D Commercial Growth Architecture for Espresso showing 8 connected monthly services"
            >
              <defs>
                <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFCA28" stopOpacity="0.28" />
                  <stop offset="55%" stopColor="#E5C6A0" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#093B32" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="cremaSurface" cx="45%" cy="42%" r="55%">
                  <stop offset="0%" stopColor="#FFCA28" />
                  <stop offset="35%" stopColor="#C98A3A" />
                  <stop offset="72%" stopColor="#6D3816" />
                  <stop offset="100%" stopColor="#261108" />
                </radialGradient>
                <filter id="goldSoftGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="2.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <g
                style={{
                  transform: cameraTransform,
                  transformOrigin: `${cx}px ${cy}px`,
                  transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                {/* Architectural grid guides & orbital rings */}
                <circle cx={cx} cy={cy} r={245} fill="url(#hubGlow)" />
                <ellipse
                  cx={cx}
                  cy={cy}
                  rx={STAGE_VIEWBOX_WIDTH * (0.30 + explodeFactor * 0.075)}
                  ry={STAGE_VIEWBOX_HEIGHT * (0.30 + explodeFactor * 0.075)}
                  fill="none"
                  stroke="rgba(229, 198, 160, 0.2)"
                  strokeWidth="1.2"
                  strokeDasharray="5 6"
                />
                <ellipse
                  cx={cx}
                  cy={cy}
                  rx={STAGE_VIEWBOX_WIDTH * 0.16}
                  ry={STAGE_VIEWBOX_HEIGHT * 0.16}
                  fill="none"
                  stroke="rgba(229, 198, 160, 0.14)"
                  strokeWidth="1"
                />

                {/* Crosshair blueprint axes */}
                <line
                  x1={70}
                  y1={cy}
                  x2={STAGE_VIEWBOX_WIDTH - 70}
                  y2={cy}
                  stroke="rgba(229, 198, 160, 0.08)"
                  strokeWidth="1"
                />
                <line
                  x1={cx}
                  y1={42}
                  x2={cx}
                  y2={STAGE_VIEWBOX_HEIGHT - 42}
                  stroke="rgba(229, 198, 160, 0.08)"
                  strokeWidth="1"
                />

                {/* Radial spoke conduits from central Espresso hub to every service node */}
                {nodes.map((node) => {
                  const isActive = node.service.id === activeServiceId;
                  return (
                    <line
                      key={`spoke-${node.service.id}`}
                      x1={cx}
                      y1={cy}
                      x2={node.x}
                      y2={node.y}
                      stroke={
                        isActive
                          ? '#FFCA28'
                          : node.isHighlighted
                            ? 'rgba(229, 198, 160, 0.32)'
                            : 'rgba(229, 198, 160, 0.09)'
                      }
                      strokeWidth={isActive ? 2.2 : 1.1}
                    />
                  );
                })}

                {/* Glowing curved Bezier conduit arcs connecting interdependent services */}
                {conduits.map((arc) => (
                  <path
                    key={arc.id}
                    d={arc.pathD}
                    fill="none"
                    stroke={
                      arc.isPrimary
                        ? '#FFCA28'
                        : arc.isDimmed
                          ? 'rgba(229, 198, 160, 0.09)'
                          : 'rgba(229, 198, 160, 0.34)'
                    }
                    strokeWidth={arc.isPrimary ? 2.6 : 1.25}
                    filter={arc.isPrimary ? 'url(#goldSoftGlow)' : undefined}
                    strokeDasharray={arc.isPrimary ? undefined : '4 5'}
                  />
                ))}

                {/* Central 2D Espresso Signature Demitasse Hub */}
                <g transform={`translate(${cx}, ${cy})`}>
                  <circle r="70" fill="#062822" stroke="#E5C6A0" strokeOpacity="0.45" strokeWidth="1.5" />
                  <circle r="56" fill="#FAF8F4" stroke="#D9A741" strokeWidth="2.2" />
                  {/* Ceramic cup ear handle */}
                  <path
                    d="M 54 -14 C 74 -14, 74 14, 54 14"
                    fill="none"
                    stroke="#FAF8F4"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                  {/* Top-down golden crema shot inside central hub */}
                  <circle r="44" fill="url(#cremaSurface)" />
                  <circle r="31" fill="none" stroke="rgba(255, 202, 40, 0.45)" strokeWidth="1.2" />
                  <circle r="19" fill="none" stroke="rgba(250, 248, 244, 0.38)" strokeWidth="1" />
                  {/* Hub Brand Label */}
                  <text
                    y="4"
                    textAnchor="middle"
                    fill="#FAF8F4"
                    fontFamily="Fraunces, Georgia, serif"
                    fontSize="16"
                    fontWeight="600"
                    letterSpacing="0.03em"
                  >
                    {CLIENT_CONFIG.brandName}
                  </text>
                  <text
                    y="92"
                    textAnchor="middle"
                    fill="#E5C6A0"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fontSize="11"
                    fontWeight="600"
                    letterSpacing="0.16em"
                  >
                    4 KARACHI BRANCHES
                  </text>
                </g>

                {/* 8 Clickable Orbital Service Stations */}
                {nodes.map((node, idx) => {
                  const isSelected = node.service.id === activeServiceId;
                  const isConnectedToActive = activeNode.service.connectedTo.includes(node.service.id);
                  const opacity = !node.isHighlighted && !isSelected ? 0.4 : 1;

                  return (
                    <g
                      key={node.service.id}
                      transform={`translate(${node.x}, ${node.y})`}
                      style={{ opacity, cursor: 'pointer' }}
                      onClick={() => handleSelectService(node.service.id, idx)}
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect service ${node.service.index}: ${node.service.title}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSelectService(node.service.id, idx);
                        }
                      }}
                    >
                      {isSelected && (
                        <rect
                          x="-74"
                          y="-30"
                          width="148"
                          height="60"
                          rx="4"
                          fill="none"
                          stroke="#FFCA28"
                          strokeWidth="2"
                          filter="url(#goldSoftGlow)"
                        />
                      )}

                      <rect
                        x="-68"
                        y="-25"
                        width="136"
                        height="50"
                        rx="3"
                        fill={
                          isSelected
                            ? '#FFCA28'
                            : isConnectedToActive
                              ? '#124D42'
                              : '#062822'
                        }
                        stroke={
                          isSelected
                            ? '#FFCA28'
                            : isConnectedToActive
                              ? '#FFCA28'
                              : 'rgba(229, 198, 160, 0.45)'
                        }
                        strokeWidth={isSelected || isConnectedToActive ? 1.6 : 1}
                      />

                      <text
                        x="0"
                        y="-6"
                        textAnchor="middle"
                        fill={isSelected ? '#093B32' : '#E5C6A0'}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="11"
                        fontWeight="600"
                      >
                        STATION {node.service.index}
                      </text>
                      <text
                        x="0"
                        y="12"
                        textAnchor="middle"
                        fill={isSelected ? '#093B32' : '#FAF8F4'}
                        fontFamily="Plus Jakarta Sans, sans-serif"
                        fontSize="12.5"
                        fontWeight="600"
                      >
                        {node.service.shortLabel}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>

          {/* Quick-tap Station Index Strip for effortless mobile & desktop selection */}
          <div className="grid grid-cols-2 gap-1.5 border-t editorial-hairline-dark bg-[#062822] p-3 sm:grid-cols-4">
            {CORE_SERVICES.map((service, idx) => {
              const isSelected = service.id === activeServiceId;
              const matchesPreset = preset === 'all' || service.category === preset;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => handleSelectService(service.id, idx)}
                  className={`flex items-center gap-2 border px-2.5 py-2 text-left text-xs transition-colors ${
                    isSelected
                      ? 'border-[#FFCA28] bg-[#FFCA28] font-semibold text-[#093B32]'
                      : matchesPreset
                        ? 'border-[#E5C6A0]/25 bg-[#093B32] text-[#FAF8F4] hover:border-[#FFCA28]/70'
                        : 'border-[#E5C6A0]/12 bg-[#062822] text-[#FAF8F4]/45 hover:text-[#FAF8F4]'
                  }`}
                >
                  <span className="tabular-metrics text-[11px] opacity-80">{service.index}</span>
                  <span className="truncate">{service.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Structured Inspector Panel (Classification, Problem Solved, Execution, Commercial Outcome) */}
        <aside
          data-testid="architecture-inspector"
          className="flex flex-col justify-between border editorial-hairline bg-[#F2EFE9] p-6 sm:p-7 lg:col-span-5 xl:col-span-4"
        >
          <div>
            <div className="flex items-center justify-between gap-2 border-b editorial-hairline pb-4">
              <span className="eyebrow-label">Service Station {activeNode.service.index}</span>
              <span className="text-xs font-medium text-[#7A522C]">
                {activeNode.service.classification}
              </span>
            </div>

            <h3 className="mt-4 font-serif text-2xl font-medium leading-snug text-[#093B32]">
              {activeNode.service.title}
            </h3>

            <dl className="mt-6 space-y-5 text-sm leading-relaxed">
              <div>
                <dt className="eyebrow-label">Classification</dt>
                <dd className="mt-1 font-medium text-[#093B32]">
                  {activeNode.service.classification}
                </dd>
              </div>

              <div className="border-t editorial-hairline pt-4">
                <dt className="eyebrow-label text-[#9A3412]">Problem Solved</dt>
                <dd className="mt-1.5 text-[#093B32]/85">
                  {activeNode.service.problemSolved}
                </dd>
              </div>

              <div className="border-t editorial-hairline pt-4">
                <dt className="eyebrow-label">Execution</dt>
                <dd className="mt-1.5 text-[#093B32]/85">
                  {activeNode.service.execution}
                </dd>
              </div>

              <div className="border-t editorial-hairline pt-4">
                <dt className="eyebrow-label">Commercial Outcome</dt>
                <dd className="mt-1.5 font-medium text-[#093B32]">
                  {activeNode.service.commercialOutcome}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 border-t editorial-hairline pt-4">
            <p className="eyebrow-label">Connected Growth Stations</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {activeNode.service.connectedTo.map((connId) => {
                const targetIdx = CORE_SERVICES.findIndex((s) => s.id === connId);
                const target = CORE_SERVICES[targetIdx];
                if (!target) return null;
                return (
                  <button
                    key={connId}
                    type="button"
                    onClick={() => handleSelectService(target.id, targetIdx)}
                    className="border editorial-hairline bg-[#FAF8F4] px-2.5 py-1.5 text-xs font-medium text-[#093B32] transition-colors hover:border-[#093B32] hover:bg-[#093B32] hover:text-[#FAF8F4]"
                  >
                    <span className="tabular-metrics mr-1 text-[#7A522C]">{target.index}</span>
                    {target.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
