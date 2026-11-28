import { useState, useRef, type PointerEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ExternalLink, Play } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

type MathMode = 'boundary' | 'hilbert' | 'gradient';

const SAMPLE_POINTS = [
  { x: 78, y: 245, label: 0 },
  { x: 112, y: 215, label: 0 },
  { x: 96, y: 175, label: 0 },
  { x: 145, y: 235, label: 0 },
  { x: 162, y: 188, label: 0 },
  { x: 132, y: 142, label: 0 },
  { x: 195, y: 222, label: 0 },
  { x: 255, y: 160, label: 1 },
  { x: 288, y: 112, label: 1 },
  { x: 318, y: 145, label: 1 },
  { x: 342, y: 96, label: 1 },
  { x: 295, y: 74, label: 1 },
  { x: 356, y: 158, label: 1 },
  { x: 248, y: 102, label: 1 },
];

export function HeroSection() {
  const [mode, setMode] = useState<MathMode>('boundary');
  const [probe, setProbe] = useState({ x: 265, y: 132 });
  const svgRef = useRef<SVGSVGElement | null>(null);

  const handlePointerMove = (e: PointerEvent<SVGSVGElement>) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 440;
    const y = ((e.clientY - rect.top) / rect.height) * 320;
    setProbe({
      x: Math.max(48, Math.min(400, x)),
      y: Math.max(36, Math.min(284, y)),
    });
  };

  // Non-linear decision boundary curve y_b(x)
  const boundaryY = (x: number) => 260 - 0.52 * (x - 40) + 18 * Math.sin((x - 40) / 52);
  const probeInRiskRegion = probe.y < boundaryY(probe.x);

  // Feature coordinates normalized [0, 1] for display
  const normCover = ((probe.x - 40) / 370).toFixed(2);
  const normVar = ((284 - probe.y) / 250).toFixed(2);

  return (
    <section
      id="hero"
      className="relative bg-[#0B1736] text-white overflow-hidden navy-grid-bg border-b border-white/10"
    >
      {/* Subtle radial depth behind canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[620px] h-[620px] rounded-full bg-[#2563EB]/15 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-6 pt-14 pb-12 lg:pt-20 lg:pb-16 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Typographic Identity */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between py-2"
          >
            <div>
              <p className="text-sm font-medium text-[#7DD3FC] tracking-wide mb-4">
                Portfolio · BS Mathematics &amp; Applied Machine Learning
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.06] text-white text-balance">
                {PORTFOLIO_PROFILE.name}
              </h1>

              <p className="mt-4 text-lg sm:text-xl font-medium text-slate-200 leading-snug max-w-xl">
                {PORTFOLIO_PROFILE.headline}
              </p>

              <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-xl">
                {PORTFOLIO_PROFILE.tagline}{' '}
                <span className="font-[family-name:var(--font-serif-italic)] italic text-[#93C5FD]">
                  Bridging functional analysis, optimization theory, and real-world predictive systems.
                </span>
              </p>

              {/* Clean unboxed metadata line */}
              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-slate-300">
                <span>Intern — Bank Alfalah</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span>BZU Multan</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span>{PORTFOLIO_PROFILE.location}</span>
              </div>
            </div>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-4">
              <a
                href="#simulator"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 fill-current" />
                Run ML Simulator
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/20 hover:border-white/40 hover:bg-white/5 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              >
                View My Projects
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={PORTFOLIO_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-[#93C5FD] hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                Connect on LinkedIn
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Mathematical & Decision Boundary Canvas */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col rounded-2xl bg-[#10204A]/90 border border-white/12 p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h2 className="text-sm font-semibold text-white">
                  Interactive Mathematical Space
                </h2>
                <p className="text-xs text-slate-300 mt-0.5">
                  Move pointer across the coordinate plane to evaluate{' '}
                  <span className="font-mono text-[#93C5FD]">f : X → &#123;0, 1&#125;</span>
                </p>
              </div>

              {/* Segmented Mathematical Mode Controls */}
              <div className="flex items-center gap-1 p-1 rounded-lg bg-[#08122C] border border-white/10">
                {(
                  [
                    { id: 'boundary', label: 'Decision Boundary' },
                    { id: 'hilbert', label: 'Hilbert Projection' },
                    { id: 'gradient', label: 'Gradient Flow' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setMode(tab.id)}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      mode === tab.id
                        ? 'bg-[#2563EB] text-white'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative flex-1 min-h-[280px] rounded-xl bg-[#08122B] border border-white/10 overflow-hidden">
              <svg
                ref={svgRef}
                onPointerMove={handlePointerMove}
                viewBox="0 0 440 320"
                className="w-full h-full cursor-crosshair select-none"
                role="img"
                aria-label="Interactive mathematical visualization showing decision boundary and projection geometry"
              >
                <defs>
                  <linearGradient id="riskRegionGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#2563EB" stopOpacity="0.04" />
                  </linearGradient>
                  <linearGradient id="curveGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="100%" stopColor="#93C5FD" />
                  </linearGradient>
                </defs>

                {/* Coordinate grid */}
                {[80, 140, 200, 260].map((y) => (
                  <line
                    key={`h-${y}`}
                    x1="40"
                    y1={y}
                    x2="415"
                    y2={y}
                    stroke="rgba(148,163,184,0.12)"
                    strokeDasharray="3 4"
                  />
                ))}
                {[110, 185, 260, 335].map((x) => (
                  <line
                    key={`v-${x}`}
                    x1={x}
                    y1="28"
                    x2={x}
                    y2="284"
                    stroke="rgba(148,163,184,0.12)"
                    strokeDasharray="3 4"
                  />
                ))}

                {/* Axes */}
                <line x1="40" y1="284" x2="418" y2="284" stroke="rgba(226,232,240,0.4)" strokeWidth="1.2" />
                <line x1="40" y1="26" x2="40" y2="284" stroke="rgba(226,232,240,0.4)" strokeWidth="1.2" />
                <text x="348" y="302" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                  x₁ (Coverage)
                </text>
                <text x="12" y="42" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                  x₂
                </text>

                {mode === 'boundary' && (
                  <>
                    {/* Shaded Risk Half-Space */}
                    <path
                      d={`M 40 26 L 415 26 L 415 ${boundaryY(415)} Q 225 ${
                        boundaryY(225) + 12
                      } 40 ${boundaryY(40)} Z`}
                      fill="url(#riskRegionGrad)"
                    />
                    {/* Decision Boundary Curve */}
                    <path
                      d={Array.from({ length: 38 }, (_, i) => {
                        const x = 40 + i * 10;
                        return `${i === 0 ? 'M' : 'L'} ${x} ${boundaryY(x).toFixed(1)}`;
                      }).join(' ')}
                      fill="none"
                      stroke="url(#curveGrad)"
                      strokeWidth="2.5"
                    />
                    {/* Data Points */}
                    {SAMPLE_POINTS.map((pt, idx) => (
                      <circle
                        key={idx}
                        cx={pt.x}
                        cy={pt.y}
                        r="5"
                        fill={pt.label === 1 ? '#38BDF8' : '#0B1736'}
                        stroke={pt.label === 1 ? '#E0F2FE' : '#94A3B8'}
                        strokeWidth="1.8"
                      />
                    ))}
                    {/* Interactive Probe Vector */}
                    <line
                      x1={probe.x}
                      y1={probe.y}
                      x2={probe.x}
                      y2="284"
                      stroke="rgba(147,197,253,0.35)"
                      strokeDasharray="3 3"
                    />
                    <line
                      x1="40"
                      y1={probe.y}
                      x2={probe.x}
                      y2={probe.y}
                      stroke="rgba(147,197,253,0.35)"
                      strokeDasharray="3 3"
                    />
                    <circle
                      cx={probe.x}
                      cy={probe.y}
                      r="11"
                      fill={probeInRiskRegion ? 'rgba(56,189,248,0.22)' : 'rgba(148,163,184,0.22)'}
                    />
                    <circle
                      cx={probe.x}
                      cy={probe.y}
                      r="5.5"
                      fill={probeInRiskRegion ? '#38BDF8' : '#F8FAFC'}
                      stroke="#0B1736"
                      strokeWidth="1.5"
                    />
                    <text x="54" y="48" fill="#7DD3FC" fontSize="11" fontFamily="Fraunces, serif" fontStyle="italic">
                      ŷ = 1 (Excess Risk Region)
                    </text>
                    <text x="240" y="268" fill="#CBD5E1" fontSize="11" fontFamily="Fraunces, serif" fontStyle="italic">
                      ŷ = 0 (Balanced Stock)
                    </text>
                  </>
                )}

                {mode === 'hilbert' && (
                  <>
                    {/* Subspace M */}
                    <line
                      x1="60"
                      y1="265"
                      x2="385"
                      y2="90"
                      stroke="#38BDF8"
                      strokeWidth="2.5"
                    />
                    <text x="335" y="84" fill="#7DD3FC" fontSize="12" fontFamily="Fraunces, serif" fontStyle="italic">
                      Subspace M ⊂ H
                    </text>
                    {/* Orthogonal projection calculation onto line through (60,265) -> (385,90) */}
                    {(() => {
                      const ax = 60, ay = 265, bx = 385, by = 90;
                      const dx = bx - ax, dy = by - ay;
                      const t = Math.max(
                        0.1,
                        Math.min(0.95, ((probe.x - ax) * dx + (probe.y - ay) * dy) / (dx * dx + dy * dy))
                      );
                      const px = ax + t * dx;
                      const py = ay + t * dy;
                      return (
                        <>
                          {/* Vector from origin (60,265) to probe */}
                          <line x1={ax} y1={ay} x2={probe.x} y2={probe.y} stroke="#F8FAFC" strokeWidth="2" />
                          {/* Orthogonal residual vector x - P_M x */}
                          <line
                            x1={probe.x}
                            y1={probe.y}
                            x2={px}
                            y2={py}
                            stroke="#F59E0B"
                            strokeWidth="1.8"
                            strokeDasharray="4 4"
                          />
                          {/* Projected point P_M(x) */}
                          <circle cx={px} cy={py} r="5.5" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.5" />
                          <circle cx={probe.x} cy={probe.y} r="5.5" fill="#FFFFFF" />
                          <text
                            x={probe.x + 10}
                            y={probe.y - 8}
                            fill="#F8FAFC"
                            fontSize="11"
                            fontFamily="IBM Plex Mono, monospace"
                          >
                            x
                          </text>
                          <text
                            x={px + 8}
                            y={py + 16}
                            fill="#7DD3FC"
                            fontSize="11"
                            fontFamily="IBM Plex Mono, monospace"
                          >
                            P_M(x)
                          </text>
                          <text
                            x="64"
                            y="50"
                            fill="#CBD5E1"
                            fontSize="11"
                            fontFamily="IBM Plex Mono, monospace"
                          >
                            ‖x − P_M(x)‖ = min_{'{m∈M}'} ‖x − m‖
                          </text>
                        </>
                      );
                    })()}
                  </>
                )}

                {mode === 'gradient' && (
                  <>
                    {/* Concentric Loss Contours around optimum (240, 155) */}
                    {[32, 62, 95, 130].map((rx, idx) => (
                      <ellipse
                        key={rx}
                        cx="240"
                        cy="155"
                        rx={rx}
                        ry={rx * 0.62}
                        transform="rotate(-14 240 155)"
                        fill="none"
                        stroke={`rgba(56, 189, 248, ${0.42 - idx * 0.08})`}
                        strokeWidth="1.4"
                      />
                    ))}
                    <circle cx="240" cy="155" r="4.5" fill="#38BDF8" />
                    <text x="248" y="152" fill="#7DD3FC" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                      θ* (min L)
                    </text>

                    {/* Iterative gradient steps from current pointer */}
                    {(() => {
                      const pts: { x: number; y: number }[] = [{ x: probe.x, y: probe.y }];
                      let cx = probe.x;
                      let cy = probe.y;
                      for (let i = 0; i < 6; i++) {
                        cx = cx + 0.34 * (240 - cx);
                        cy = cy + 0.34 * (155 - cy);
                        pts.push({ x: cx, y: cy });
                      }
                      const pathD = pts
                        .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
                        .join(' ');
                      return (
                        <>
                          <path d={pathD} fill="none" stroke="#F8FAFC" strokeWidth="1.8" strokeDasharray="3 3" />
                          {pts.map((p, i) => (
                            <circle
                              key={i}
                              cx={p.x}
                              cy={p.y}
                              r={i === 0 ? 5.5 : 3.2}
                              fill={i === 0 ? '#F59E0B' : '#93C5FD'}
                            />
                          ))}
                        </>
                      );
                    })()}
                    <text x="54" y="48" fill="#CBD5E1" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                      θ_{'{t+1}'} = θ_t − η ∇L(θ_t)
                    </text>
                  </>
                )}
              </svg>
            </div>

            {/* Live Mathematical Readout Bar */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs font-mono tabular-nums text-slate-300">
              <div className="flex items-center gap-4">
                <span>
                  x₁ = <strong className="text-white">{normCover}</strong>
                </span>
                <span>
                  x₂ = <strong className="text-white">{normVar}</strong>
                </span>
              </div>
              <span className="text-[#93C5FD]">
                {mode === 'boundary'
                  ? probeInRiskRegion
                    ? 'Prediction: Class 1 (Excess Risk)'
                    : 'Prediction: Class 0 (Nominal)'
                  : mode === 'hilbert'
                  ? 'Orthogonal Projection Active'
                  : '6-Step Descent Trajectory'}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Metric Strip below Hero Split */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-white/10 pt-8">
          {PORTFOLIO_PROFILE.heroMetrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl bg-white/[0.04] border border-white/10 px-5 py-4"
            >
              <div className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-mono tabular-nums">
                {metric.value}
              </div>
              <div className="mt-1 text-xs sm:text-sm text-slate-300 leading-snug">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
