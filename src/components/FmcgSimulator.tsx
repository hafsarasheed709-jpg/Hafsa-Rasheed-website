import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  RotateCcw,
  ShieldAlert,
  SlidersHorizontal,
  ArrowRight,
} from 'lucide-react';
import {
  type SimulatorInput,
  type SimulatorOutput,
} from '../data/portfolioData';

interface FmcgSimulatorProps {
  input: SimulatorInput;
  output: SimulatorOutput;
  onChange: (next: SimulatorInput) => void;
}

const PRESETS: { label: string; values: SimulatorInput }[] = [
  {
    label: 'Balanced Turnover',
    values: { currentStock: 110, avgDailySales: 12, demandVariability: 22, reorderLevel: 70 },
  },
  {
    label: 'Post-Promo Overstock',
    values: { currentStock: 265, avgDailySales: 7, demandVariability: 64, reorderLevel: 90 },
  },
  {
    label: 'Uncertain Demand Buffer',
    values: { currentStock: 175, avgDailySales: 9, demandVariability: 55, reorderLevel: 85 },
  },
];

const PIPELINE_STAGES = [
  { id: 'data', label: 'Inventory Data' },
  { id: 'features', label: 'Feature Analysis' },
  { id: 'tree', label: 'Decision Tree Concept' },
  { id: 'prediction', label: 'Risk Prediction' },
  { id: 'decision', label: 'Business Decision' },
] as const;

export function FmcgSimulator({ input, output, onChange }: FmcgSimulatorProps) {
  const [activeStage, setActiveStage] = useState<(typeof PIPELINE_STAGES)[number]['id']>('tree');

  const updateField = (key: keyof SimulatorInput, value: number) => {
    onChange({ ...input, [key]: value });
  };

  // Risk styling (always paired with explicit text + icon)
  const riskMeta =
    output.riskLevel === 'High Risk'
      ? {
          color: '#DC2626',
          bgClass: 'bg-red-50 border-red-200 text-red-900',
          badgeText: 'High Risk',
          Icon: ShieldAlert,
        }
      : output.riskLevel === 'Moderate Risk'
      ? {
          color: '#D97706',
          bgClass: 'bg-amber-50 border-amber-200 text-amber-900',
          badgeText: 'Moderate Risk',
          Icon: AlertTriangle,
        }
      : {
          color: '#059669',
          bgClass: 'bg-emerald-50 border-emerald-200 text-emerald-900',
          badgeText: 'Low Risk',
          Icon: CheckCircle2,
        };

  const RiskIcon = riskMeta.Icon;

  // Semicircle gauge geometry
  const gaugeRadius = 78;
  const gaugeCircumference = Math.PI * gaugeRadius;
  const dashOffset = gaugeCircumference * (1 - output.riskScore / 100);

  // 14-day trajectory SVG coordinate mapping
  const chartW = 520;
  const chartH = 210;
  const padL = 42;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;
  const maxY = Math.max(300, input.currentStock * 1.1, input.reorderLevel * 1.25);

  const mapX = (day: number) => padL + (day / 14) * plotW;
  const mapY = (units: number) => padT + plotH - (Math.min(maxY, Math.max(0, units)) / maxY) * plotH;

  const expectedLineD = output.trajectory
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${mapX(pt.day).toFixed(1)} ${mapY(pt.expectedStock).toFixed(1)}`)
    .join(' ');

  const bandAreaD = [
    ...output.trajectory.map(
      (pt, i) => `${i === 0 ? 'M' : 'L'} ${mapX(pt.day).toFixed(1)} ${mapY(pt.upperBand).toFixed(1)}`
    ),
    ...[...output.trajectory]
      .reverse()
      .map((pt) => `L ${mapX(pt.day).toFixed(1)} ${mapY(pt.lowerBand).toFixed(1)}`),
    'Z',
  ].join(' ');

  const reorderY = mapY(input.reorderLevel);

  const stageDetailMap: Record<(typeof PIPELINE_STAGES)[number]['id'], string> = {
    data: `Inputs captured: Current Stock = ${input.currentStock} units, Avg Daily Sales = ${input.avgDailySales} units/day, Demand Variability = ${input.demandVariability}%, Reorder Level = ${input.reorderLevel} units.`,
    features: `Engineered ratios: Days of Cover = ${output.coverageDays.toFixed(1)}d, 7-Day Projected Cover = ${output.projected7DCoverDays.toFixed(1)}d, Stock-to-Reorder Ratio = ${output.stockToReorderRatio.toFixed(2)}x.`,
    tree: `Decision split trace: ${
      output.treePath.rootExcessCover ? 'Coverage > 28d (True)' : 'Coverage ≤ 28d (False)'
    } → ${
      output.treePath.highReorderBuffer ? 'Stock/Reorder > 1.75x (True)' : 'Stock/Reorder ≤ 1.75x (False)'
    } → ${output.treePath.leafLabel}.`,
    prediction: `Illustrative Risk Score = ${output.riskScore}/100 classified as ${output.riskLevel}.`,
    decision: output.suggestedAction,
  };

  return (
    <section id="simulator" className="py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading + Honest Simulation Disclosure */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#2563EB] tracking-wide mb-2">
              Live Machine Learning Simulation
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1736] text-balance">
              Machine Learning in Action – FMCG Inventory Risk Simulator
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Adjust inventory and demand parameters below to see how stock coverage, demand volatility, and reorder thresholds interact to drive excess inventory risk.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => onChange(preset.values)}
                className="px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-[#F8FAFC] hover:border-[#2563EB] hover:text-[#2563EB] text-slate-700 transition-colors whitespace-nowrap shrink-0"
              >
                {preset.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => onChange(PRESETS[0].values)}
              aria-label="Reset simulator inputs"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* Transparent Scientific Label */}
        <div className="mb-8 rounded-xl bg-[#EEF4FF] border border-[#BFDBFE] px-4 py-3 flex items-start gap-3 text-sm text-[#0B1736]">
          <Info className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Illustrative Interactive Simulation:</strong> This browser simulation demonstrates the feature relationships and decision-tree intuition behind my{' '}
            <a
              href="https://github.com/hafsarasheed709-jpg/fmcg-excess-inventory-risk-prediction-"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-medium text-[#1D4ED8] hover:text-[#0B1736]"
            >
              FMCG Excess Inventory Risk Prediction
            </a>{' '}
            project using a transparent rule-based scoring approximation (not a live connection to the serialized Python <code className="font-mono text-xs">inventory_model.pkl</code>).
          </p>
        </div>

        {/* Interactive Pipeline Flowchart */}
        <div className="mb-10 rounded-2xl bg-[#0B1736] text-white p-5 sm:p-6 border border-[#1E3A8A]/40">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="text-xs font-semibold text-[#93C5FD] tracking-wide">
              Interactive ML Decision Pipeline (Click any stage)
            </span>
            <span className="text-xs font-mono text-slate-300 tabular-nums">
              Active Stage: {PIPELINE_STAGES.find((s) => s.id === activeStage)?.label}
            </span>
          </div>

          <div className="flex flex-wrap lg:flex-nowrap items-center gap-2">
            {PIPELINE_STAGES.map((stage, idx) => (
              <div key={stage.id} className="flex items-center gap-2 flex-1 min-w-[140px]">
                <button
                  type="button"
                  onClick={() => setActiveStage(stage.id)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition-colors whitespace-nowrap truncate ${
                    activeStage === stage.id
                      ? 'bg-[#2563EB] border-[#60A5FA] text-white'
                      : 'bg-white/[0.05] border-white/10 text-slate-200 hover:bg-white/10'
                  }`}
                >
                  <span className="font-mono text-[11px] opacity-75 mr-1.5">0{idx + 1}.</span>
                  {stage.label}
                </button>
                {idx < PIPELINE_STAGES.length - 1 && (
                  <ArrowRight className="hidden lg:block w-4 h-4 text-[#7DD3FC] shrink-0" />
                )}
              </div>
            ))}
          </div>

          <p className="mt-4 pt-3 border-t border-white/10 text-sm text-slate-200 font-mono leading-relaxed">
            {stageDetailMap[activeStage]}
          </p>
        </div>

        {/* Two-Zone Sandbox Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Control Deck (Left 5 Columns) */}
          <div className="lg:col-span-5 rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 sm:p-7 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#2563EB]" />
                <h3 className="text-lg font-bold text-[#0B1736]">Input Parameters</h3>
              </div>
              <span className="text-xs font-mono text-slate-500">Real-Time Update</span>
            </div>

            {/* Slider 1: Current Stock */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="slider-stock" className="text-sm font-semibold text-[#0B1736]">
                  1. Current Stock
                </label>
                <span className="font-mono text-sm font-bold text-[#2563EB] tabular-nums">
                  {input.currentStock} units
                </span>
              </div>
              <input
                id="slider-stock"
                type="range"
                min={20}
                max={300}
                step={1}
                value={input.currentStock}
                onChange={(e) => updateField('currentStock', Number(e.target.value))}
                className="w-full ml-slider"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-500 mt-1 tabular-nums">
                <span>20 units</span>
                <span>160 units</span>
                <span>300 units</span>
              </div>
            </div>

            {/* Slider 2: Average Daily Sales */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="slider-sales" className="text-sm font-semibold text-[#0B1736]">
                  2. Average Daily Sales
                </label>
                <span className="font-mono text-sm font-bold text-[#2563EB] tabular-nums">
                  {input.avgDailySales} units/day
                </span>
              </div>
              <input
                id="slider-sales"
                type="range"
                min={1}
                max={30}
                step={1}
                value={input.avgDailySales}
                onChange={(e) => updateField('avgDailySales', Number(e.target.value))}
                className="w-full ml-slider"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-500 mt-1 tabular-nums">
                <span>1 unit/day</span>
                <span>15 units/day</span>
                <span>30 units/day</span>
              </div>
            </div>

            {/* Slider 3: Demand Variability */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="slider-variability" className="text-sm font-semibold text-[#0B1736]">
                  3. Demand Variability
                </label>
                <span className="font-mono text-sm font-bold text-[#2563EB] tabular-nums">
                  {input.demandVariability}%
                </span>
              </div>
              <input
                id="slider-variability"
                type="range"
                min={0}
                max={100}
                step={1}
                value={input.demandVariability}
                onChange={(e) => updateField('demandVariability', Number(e.target.value))}
                className="w-full ml-slider"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-500 mt-1 tabular-nums">
                <span>0% (Stable)</span>
                <span>50%</span>
                <span>100% (Volatile)</span>
              </div>
            </div>

            {/* Slider 4: Reorder Level */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="slider-reorder" className="text-sm font-semibold text-[#0B1736]">
                  4. Reorder Level
                </label>
                <span className="font-mono text-sm font-bold text-[#2563EB] tabular-nums">
                  {input.reorderLevel} units
                </span>
              </div>
              <input
                id="slider-reorder"
                type="range"
                min={10}
                max={200}
                step={1}
                value={input.reorderLevel}
                onChange={(e) => updateField('reorderLevel', Number(e.target.value))}
                className="w-full ml-slider"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-500 mt-1 tabular-nums">
                <span>10 units</span>
                <span>105 units</span>
                <span>200 units</span>
              </div>
            </div>

            {/* Feature Contribution Bars */}
            <div className="pt-5 border-t border-slate-200 space-y-3.5">
              <div className="text-xs font-semibold text-slate-600">
                Simulated Feature Contribution to Risk Score
              </div>
              {output.contributions.map((item) => {
                const pct = Math.min(100, Math.round((item.value / item.max) * 100));
                return (
                  <div key={item.label}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-medium text-[#0B1736]">{item.label}</span>
                      <span className="font-mono text-slate-600 tabular-nums">
                        +{item.value} pts ({item.detail})
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#2563EB] transition-[width] duration-200 ease-out"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Results & Charts Stage (Right 7 Columns) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Top Output Summary Card: Animated Risk Meter + KPIs */}
            <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                {/* Animated SVG Semicircular Risk Meter */}
                <div className="md:col-span-5 flex flex-col items-center justify-center">
                  <svg
                    viewBox="0 0 200 120"
                    className="w-48 h-28 overflow-visible"
                    role="img"
                    aria-label={`Animated inventory risk meter showing ${output.riskScore} out of 100, classified as ${output.riskLevel}`}
                  >
                    {/* Track */}
                    <path
                      d="M 22 100 A 78 78 0 0 1 178 100"
                      fill="none"
                      stroke="#E2E8F0"
                      strokeWidth="14"
                      strokeLinecap="round"
                    />
                    {/* Animated Progress Arc */}
                    <path
                      d="M 22 100 A 78 78 0 0 1 178 100"
                      fill="none"
                      stroke={riskMeta.color}
                      strokeWidth="14"
                      strokeLinecap="round"
                      strokeDasharray={gaugeCircumference}
                      strokeDashoffset={dashOffset}
                      style={{ transition: 'stroke-dashoffset 220ms cubic-bezier(0.16, 1, 0.3, 1), stroke 200ms ease' }}
                    />
                    <text
                      x="100"
                      y="84"
                      textAnchor="middle"
                      fill="#0B1736"
                      fontSize="30"
                      fontWeight="700"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {output.riskScore}
                    </text>
                    <text
                      x="100"
                      y="102"
                      textAnchor="middle"
                      fill="#64748B"
                      fontSize="11"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      Risk Score / 100
                    </text>
                  </svg>

                  {/* Explicit Dual-Coded Risk Status */}
                  <div
                    className={`mt-2 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border text-sm font-semibold ${riskMeta.bgClass}`}
                  >
                    <RiskIcon className="w-4 h-4 shrink-0" />
                    <span>{riskMeta.badgeText}</span>
                  </div>
                </div>

                {/* Live Calculated Quantitative Readouts */}
                <div className="md:col-span-7 grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4">
                    <div className="text-xs font-medium text-slate-500">
                      Estimated Stock Coverage
                    </div>
                    <div className="mt-1 text-2xl font-bold text-[#0B1736] font-mono tabular-nums">
                      {output.coverageDays.toFixed(1)} days
                    </div>
                    <div className="mt-1 text-[11px] text-slate-500 font-mono tabular-nums">
                      {input.currentStock} ÷ {input.avgDailySales} units/day
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4">
                    <div className="text-xs font-medium text-slate-500">
                      7-Day Forward Cover
                    </div>
                    <div className="mt-1 text-2xl font-bold text-[#0B1736] font-mono tabular-nums">
                      {output.projected7DCoverDays.toFixed(1)} days
                    </div>
                    <div className="mt-1 text-[11px] text-slate-500 font-mono tabular-nums">
                      Stock-to-Reorder: {output.stockToReorderRatio.toFixed(2)}x
                    </div>
                  </div>

                  <div className="col-span-2 rounded-xl bg-[#F8FAFC] border border-slate-200 p-4">
                    <div className="text-xs font-semibold text-[#2563EB] mb-1">
                      Dynamic Interpretation
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {output.explanation}
                    </p>
                  </div>
                </div>
              </div>

              {/* Suggested Inventory Management Action */}
              <div className="mt-5 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-[#0B1736]">
                    Suggested Inventory Management Action
                  </div>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                    {output.suggestedAction}
                  </p>
                </div>
              </div>
            </div>

            {/* Animated 14-Day Stock Trajectory & Uncertainty Band Chart */}
            <div className="rounded-2xl bg-white border border-slate-200 p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h4 className="text-base font-bold text-[#0B1736]">
                    14-Day Stock Depletion &amp; Demand Uncertainty Band
                  </h4>
                  <p className="text-xs text-slate-500">
                    Shaded band widens with Demand Variability ({input.demandVariability}%) relative to Reorder Level ({input.reorderLevel} units).
                  </p>
                </div>
                <div className="flex items-center gap-4 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-0.5 bg-[#2563EB] inline-block" /> Expected Stock
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-0.5 border-t-2 border-dashed border-[#D97706] inline-block" /> Reorder Level
                  </span>
                </div>
              </div>

              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                className="w-full h-52 overflow-visible"
                role="img"
                aria-label="14-day projected stock depletion line chart with demand uncertainty band and reorder threshold"
              >
                {/* Horizontal gridlines */}
                {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                  const val = Math.round(maxY * frac);
                  const y = mapY(val);
                  return (
                    <g key={frac}>
                      <line
                        x1={padL}
                        y1={y}
                        x2={chartW - padR}
                        y2={y}
                        stroke="#E2E8F0"
                        strokeDasharray="3 3"
                      />
                      <text
                        x={padL - 8}
                        y={y + 3}
                        textAnchor="end"
                        fill="#64748B"
                        fontSize="10"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })}

                {/* X-axis day ticks */}
                {[0, 3, 7, 10, 14].map((day) => (
                  <text
                    key={day}
                    x={mapX(day)}
                    y={chartH - 8}
                    textAnchor="middle"
                    fill="#64748B"
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    Day {day}
                  </text>
                ))}

                {/* Uncertainty Envelope */}
                <path
                  d={bandAreaD}
                  fill="rgba(37, 99, 235, 0.14)"
                  style={{ transition: 'd 180ms ease-out' }}
                />

                {/* Reorder Level Threshold */}
                <line
                  x1={padL}
                  y1={reorderY}
                  x2={chartW - padR}
                  y2={reorderY}
                  stroke="#D97706"
                  strokeWidth="1.6"
                  strokeDasharray="5 4"
                />
                <text
                  x={chartW - padR - 4}
                  y={reorderY - 6}
                  textAnchor="end"
                  fill="#B45309"
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  Reorder ({input.reorderLevel} u)
                </text>

                {/* Expected Depletion Curve */}
                <path
                  d={expectedLineD}
                  fill="none"
                  stroke="#2563EB"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Day 7 Marker */}
                {output.trajectory[7] && (
                  <>
                    <circle
                      cx={mapX(7)}
                      cy={mapY(output.trajectory[7].expectedStock)}
                      r="5"
                      fill="#0B1736"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                    <text
                      x={mapX(7) + 8}
                      y={mapY(output.trajectory[7].expectedStock) - 6}
                      fill="#0B1736"
                      fontSize="10"
                      fontWeight="600"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      Day 7: {Math.round(output.trajectory[7].expectedStock)}u
                    </text>
                  </>
                )}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
