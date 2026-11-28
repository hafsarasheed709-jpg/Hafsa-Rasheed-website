import { useState } from 'react';
import { GitBranch, LineChart, BarChart3, Terminal } from 'lucide-react';
import {
  PORTFOLIO_PROFILE,
  type SimulatorInput,
  type SimulatorOutput,
} from '../data/portfolioData';

interface VisualLabProps {
  simInput: SimulatorInput;
  simOutput: SimulatorOutput;
}

type LabTab = 'tree' | 'math' | 'analytics';

const TREE_NODE_DETAILS: Record<string, { title: string; rule: string; note: string }> = {
  root: {
    title: 'Root Split: Projected Coverage Horizon',
    rule: 'Projected_Cover_Days_7D > 21d or Days_Of_Cover > 28d',
    note: 'Mirrors the baseline inventory cover horizon from the FMCG feature pipeline to separate excess accumulation candidates from rapid-turnover SKUs.',
  },
  left: {
    title: 'Branch A: Stock-to-Reorder Ratio',
    rule: 'Current_Stock / Reorder_Level > 1.75x',
    note: 'Checks whether stock on hand exceeds the reorder threshold by more than 75% despite moderate sales velocity.',
  },
  right: {
    title: 'Branch B: Excess Surplus Check',
    rule: 'Current_Stock / Reorder_Level > 1.75x',
    note: 'Evaluates if high days-of-cover coincides with over-buffered replenishment above the reorder ceiling.',
  },
  variability: {
    title: 'Depth-3 Split: Demand Variability',
    rule: 'Demand_Variability_28D > 45%',
    note: 'High coefficient of variation (σ/μ) increases the probability of sudden demand drops leaving dead stock.',
  },
};

export function VisualLab({ simInput, simOutput }: VisualLabProps) {
  const [activeTab, setActiveTab] = useState<LabTab>('tree');
  const [selectedNode, setSelectedNode] = useState<string>('root');

  // Math Graph Tab state: Lp Norm Unit Ball & Gradient Descent Explorer
  const [mathMode, setMathMode] = useState<'lp' | 'gd'>('lp');
  const [pNorm, setPNorm] = useState<number>(2.0);
  const [learningRate, setLearningRate] = useState<number>(0.22);

  // Analytics & Mini-Demos state
  const [spamText, setSpamText] = useState<string>(
    'Congratulations! You won a FREE prize. Click urgent link to claim now!'
  );
  const [calcExpr, setCalcExpr] = useState<string>('sqrt(144) + sin(pi / 2) * 8');

  // Compute Lp unit ball SVG path
  const lpPoints: string[] = [];
  const steps = 120;
  for (let i = 0; i <= steps; i++) {
    const theta = (i / steps) * Math.PI * 2;
    const cosT = Math.cos(theta);
    const sinT = Math.sin(theta);
    const denom = Math.pow(Math.pow(Math.abs(cosT), pNorm) + Math.pow(Math.abs(sinT), pNorm), 1 / pNorm);
    const r = 1 / (denom || 1);
    const x = 180 + r * cosT * 95;
    const y = 140 - r * sinT * 95;
    lpPoints.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  const lpPath = `${lpPoints.join(' ')} Z`;

  // Compute Gradient Descent iterates on f(x) = 0.45 * x^2
  const gdIterates: { step: number; x: number; fx: number }[] = [];
  let gx = -3.4;
  for (let k = 0; k <= 8; k++) {
    gdIterates.push({ step: k, x: gx, fx: 0.45 * gx * gx });
    const grad = 0.9 * gx;
    gx = gx - learningRate * grad;
  }

  // Mini Naive Bayes Spam Keyword Scorer (illustrative demo for spam-detection-ml)
  const spamKeywords = ['free', 'win', 'won', 'urgent', 'claim', 'click', 'prize', 'cash', 'offer', 'limited'];
  const tokens = spamText.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(Boolean);
  const matchedSpam = tokens.filter((t) => spamKeywords.includes(t));
  const spamProb = Math.min(98, Math.round(12 + matchedSpam.length * 22));

  // Safe mathematical expression evaluator (no eval) for Scientific Calculator mini-demo
  const evaluateSafeMath = (expr: string): string => {
    try {
      const cleaned = expr
        .toLowerCase()
        .replace(/\s+/g, '')
        .replace(/pi/g, String(Math.PI))
        .replace(/e(?![a-z])/g, String(Math.E));
      // Allow only numbers, math operators, parentheses, and safe math functions
      const fnReplaced = cleaned
        .replace(/sqrt\(/g, 'Math.sqrt(')
        .replace(/sin\(/g, 'Math.sin(')
        .replace(/cos\(/g, 'Math.cos(')
        .replace(/tan\(/g, 'Math.tan(')
        .replace(/log\(/g, 'Math.log10(')
        .replace(/ln\(/g, 'Math.log(')
        .replace(/abs\(/g, 'Math.abs(')
        .replace(/\^/g, '**');
      if (!/^[0-9+\-*/().,Mathsqrtincoaglbe]+$/.test(fnReplaced)) {
        return 'Unsupported token';
      }
      const result = new Function(`"use strict"; return (${fnReplaced});`)();
      if (typeof result === 'number' && Number.isFinite(result)) {
        return Number(result.toFixed(6)).toString();
      }
      return 'Invalid expression';
    } catch {
      return 'Check syntax';
    }
  };

  const { rootExcessCover, highReorderBuffer, highVariability, leafLabel } = simOutput.treePath;
  const nodeDetail = TREE_NODE_DETAILS[selectedNode] || TREE_NODE_DETAILS.root;

  return (
    <section id="visual-lab" className="py-20 bg-[#F8FAFC] border-b border-slate-200/80 math-grid-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#2563EB] tracking-wide mb-2">
              Interactive Visualizations
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1736] text-balance">
              Mathematics &amp; Machine Learning Visual Lab
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Explore live decision-tree branching synchronized with the simulator, interactive mathematical geometry, and analytical previews.
            </p>
          </div>

          {/* Segmented Visualization Tabs */}
          <div className="flex flex-wrap items-center gap-1 p-1.5 rounded-xl bg-white border border-slate-200 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('tree')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'tree'
                  ? 'bg-[#0B1736] text-white'
                  : 'text-slate-600 hover:text-[#0B1736]'
              }`}
            >
              <GitBranch className="w-4 h-4" />
              Decision Tree
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('math')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'math'
                  ? 'bg-[#0B1736] text-white'
                  : 'text-slate-600 hover:text-[#0B1736]'
              }`}
            >
              <LineChart className="w-4 h-4" />
              Mathematical Graph
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('analytics')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'analytics'
                  ? 'bg-[#0B1736] text-white'
                  : 'text-slate-600 hover:text-[#0B1736]'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              Analytics &amp; Demos
            </button>
          </div>
        </div>

        {/* TAB 1: Animated Decision Tree Visualization */}
        {activeTab === 'tree' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-8 rounded-2xl bg-[#0B1736] text-white p-6 border border-[#1E3A8A]/40">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-lg font-bold text-white">
                    Live Decision Tree Classification Path
                  </h3>
                  <p className="text-xs text-slate-300">
                    Highlighted path reflects your current simulator values ({simInput.currentStock} units, {simInput.avgDailySales}/day, {simInput.demandVariability}% variability). Click a node to inspect.
                  </p>
                </div>
                <span className="text-xs font-mono text-[#7DD3FC]">
                  Active Leaf: {leafLabel}
                </span>
              </div>

              <svg
                viewBox="0 0 680 340"
                className="w-full h-auto"
                role="img"
                aria-label="Interactive decision tree showing classification splits for FMCG excess inventory risk"
              >
                {/* Root -> Left (False) & Right (True) */}
                <path
                  d="M 340 62 L 175 142"
                  stroke={!rootExcessCover ? '#38BDF8' : 'rgba(148,163,184,0.28)'}
                  strokeWidth={!rootExcessCover ? 3 : 1.5}
                />
                <path
                  d="M 340 62 L 505 142"
                  stroke={rootExcessCover ? '#38BDF8' : 'rgba(148,163,184,0.28)'}
                  strokeWidth={rootExcessCover ? 3 : 1.5}
                />
                <text x="236" y="96" fill={!rootExcessCover ? '#7DD3FC' : '#94A3B8'} fontSize="11" fontFamily="IBM Plex Mono, monospace">
                  No (≤ 28d)
                </text>
                <text x="415" y="96" fill={rootExcessCover ? '#7DD3FC' : '#94A3B8'} fontSize="11" fontFamily="IBM Plex Mono, monospace">
                  Yes (&gt; 28d)
                </text>

                {/* Left Child -> Leaf 1 & Leaf 2 */}
                <path
                  d="M 175 186 L 95 268"
                  stroke={!rootExcessCover && !highReorderBuffer ? '#38BDF8' : 'rgba(148,163,184,0.24)'}
                  strokeWidth={!rootExcessCover && !highReorderBuffer ? 3 : 1.5}
                />
                <path
                  d="M 175 186 L 255 268"
                  stroke={!rootExcessCover && highReorderBuffer ? '#38BDF8' : 'rgba(148,163,184,0.24)'}
                  strokeWidth={!rootExcessCover && highReorderBuffer ? 3 : 1.5}
                />

                {/* Right Child -> Leaf 3 & Leaf 4 */}
                <path
                  d="M 505 186 L 425 268"
                  stroke={rootExcessCover && !highReorderBuffer ? '#38BDF8' : 'rgba(148,163,184,0.24)'}
                  strokeWidth={rootExcessCover && !highReorderBuffer ? 3 : 1.5}
                />
                <path
                  d="M 505 186 L 585 268"
                  stroke={rootExcessCover && highReorderBuffer ? '#38BDF8' : 'rgba(148,163,184,0.24)'}
                  strokeWidth={rootExcessCover && highReorderBuffer ? 3 : 1.5}
                />

                {/* Root Node */}
                <g onClick={() => setSelectedNode('root')} className="cursor-pointer">
                  <rect
                    x="220"
                    y="18"
                    width="240"
                    height="48"
                    rx="10"
                    fill="#152B63"
                    stroke="#38BDF8"
                    strokeWidth="2"
                  />
                  <text x="340" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600">
                    Coverage &gt; 28d or 7D &gt; 21d?
                  </text>
                  <text x="340" y="55" textAnchor="middle" fill="#93C5FD" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                    Current: {simOutput.coverageDays.toFixed(1)}d
                  </text>
                </g>

                {/* Depth-2 Left Node */}
                <g onClick={() => setSelectedNode('left')} className="cursor-pointer">
                  <rect
                    x="75"
                    y="142"
                    width="200"
                    height="46"
                    rx="10"
                    fill={!rootExcessCover ? '#1D4ED8' : '#10204A'}
                    stroke={!rootExcessCover ? '#7DD3FC' : 'rgba(255,255,255,0.2)'}
                    strokeWidth="1.8"
                  />
                  <text x="175" y="162" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600">
                    Stock / Reorder &gt; 1.75x?
                  </text>
                  <text x="175" y="178" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                    Ratio: {simOutput.stockToReorderRatio.toFixed(2)}x
                  </text>
                </g>

                {/* Depth-2 Right Node */}
                <g onClick={() => setSelectedNode('right')} className="cursor-pointer">
                  <rect
                    x="405"
                    y="142"
                    width="200"
                    height="46"
                    rx="10"
                    fill={rootExcessCover ? '#1D4ED8' : '#10204A'}
                    stroke={rootExcessCover ? '#7DD3FC' : 'rgba(255,255,255,0.2)'}
                    strokeWidth="1.8"
                  />
                  <text x="505" y="162" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600">
                    Stock / Reorder &gt; 1.75x?
                  </text>
                  <text x="505" y="178" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                    Variability: {simInput.demandVariability}%
                  </text>
                </g>

                {/* 4 Leaf Nodes */}
                {[
                  {
                    x: 20,
                    title: 'Low Risk',
                    sub: 'Healthy Turnover',
                    active: !rootExcessCover && !highReorderBuffer,
                    color: '#059669',
                  },
                  {
                    x: 180,
                    title: highVariability ? 'Moderate Risk' : 'Low Risk',
                    sub: highVariability ? 'Uncertain Slow-Down' : 'Controlled Buffer',
                    active: !rootExcessCover && highReorderBuffer,
                    color: highVariability ? '#D97706' : '#059669',
                  },
                  {
                    x: 350,
                    title: highVariability ? 'High Risk' : 'Moderate Risk',
                    sub: 'Extended Coverage',
                    active: rootExcessCover && !highReorderBuffer,
                    color: highVariability ? '#DC2626' : '#D97706',
                  },
                  {
                    x: 510,
                    title: 'High Risk',
                    sub: 'Surplus Alert',
                    active: rootExcessCover && highReorderBuffer,
                    color: '#DC2626',
                  },
                ].map((leaf) => (
                  <g
                    key={leaf.x}
                    onClick={() => setSelectedNode('variability')}
                    className="cursor-pointer"
                  >
                    <rect
                      x={leaf.x}
                      y="268"
                      width="150"
                      height="52"
                      rx="10"
                      fill={leaf.active ? leaf.color : '#10204A'}
                      stroke={leaf.active ? '#FFFFFF' : 'rgba(255,255,255,0.16)'}
                      strokeWidth={leaf.active ? 2.2 : 1.2}
                    />
                    <text x={leaf.x + 75} y="290" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
                      {leaf.title}
                    </text>
                    <text x={leaf.x + 75} y="307" textAnchor="middle" fill="#E2E8F0" fontSize="10">
                      {leaf.sub}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            {/* Right Inspector Panel */}
            <div className="lg:col-span-4 rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between">
              <div>
                <div className="text-xs font-semibold text-[#2563EB] mb-2">
                  Node Inspector
                </div>
                <h4 className="text-lg font-bold text-[#0B1736]">{nodeDetail.title}</h4>
                <div className="mt-3 rounded-lg bg-[#F8FAFC] border border-slate-200 p-3 font-mono text-xs text-[#0B1736]">
                  {nodeDetail.rule}
                </div>
                <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                  {nodeDetail.note}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200">
                <div className="text-xs font-semibold text-slate-500 mb-2">
                  Decision Tree Gini Intuition
                </div>
                <p className="text-xs font-mono text-slate-700 leading-relaxed">
                  G(t) = 1 − Σ p_i² · Each split selects the feature threshold minimizing weighted child impurity.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Interactive Mathematical Graph */}
        {activeTab === 'math' && (
          <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <div>
                <h3 className="text-xl font-bold text-[#0B1736]">
                  Mathematical Foundations in Machine Learning
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Interactive geometry linking Functional Analysis norms and Optimization Theory to ML regularization and convergence.
                </p>
              </div>

              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => setMathMode('lp')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    mathMode === 'lp' ? 'bg-white text-[#0B1736] shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Lᵖ Norm Unit Ball
                </button>
                <button
                  type="button"
                  onClick={() => setMathMode('gd')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    mathMode === 'gd' ? 'bg-white text-[#0B1736] shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Gradient Descent
                </button>
              </div>
            </div>

            {mathMode === 'lp' ? (
              <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 flex justify-center bg-[#0B1736] rounded-xl p-6">
                  <svg viewBox="0 0 360 280" className="w-full max-w-sm">
                    <line x1="30" y1="140" x2="330" y2="140" stroke="rgba(255,255,255,0.25)" />
                    <line x1="180" y1="20" x2="180" y2="260" stroke="rgba(255,255,255,0.25)" />
                    <circle
                      cx="180"
                      cy="140"
                      r="95"
                      fill="none"
                      stroke="rgba(148,163,184,0.25)"
                      strokeDasharray="4 4"
                    />
                    <path
                      d={lpPath}
                      fill="rgba(56, 189, 248, 0.22)"
                      stroke="#38BDF8"
                      strokeWidth="2.5"
                    />
                    <text x="180" y="272" textAnchor="middle" fill="#93C5FD" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                      &#123; x ∈ ℝ² : (|x₁|ᵖ + |x₂|ᵖ)^(1/p) ≤ 1 &#125;
                    </text>
                  </svg>
                </div>

                <div className="lg:col-span-6 space-y-5">
                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[#0B1736] mb-2">
                      <label htmlFor="pnorm-slider">Norm Order (p)</label>
                      <span className="font-mono text-[#2563EB] tabular-nums">p = {pNorm.toFixed(1)}</span>
                    </div>
                    <input
                      id="pnorm-slider"
                      type="range"
                      min={0.7}
                      max={6.0}
                      step={0.1}
                      value={pNorm}
                      onChange={(e) => setPNorm(Number(e.target.value))}
                      className="w-full ml-slider"
                    />
                    <div className="flex justify-between text-xs font-mono text-slate-500 mt-1">
                      <span>p=0.7 (Non-convex)</span>
                      <span>p=1.0 (L1 Lasso)</span>
                      <span>p=2.0 (L2 Euclidean)</span>
                      <span>p=6.0 (→ L∞)</span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    In Functional Analysis and ML regularization, the geometry of the{' '}
                    <span className="font-mono text-[#0B1736]">Lᵖ</span> unit ball explains feature sparsity: at{' '}
                    <strong>p = 1.0</strong>, sharp corners along the coordinate axes encourage sparse feature weights (Lasso), while at{' '}
                    <strong>p = 2.0</strong>, the smooth Euclidean disk shrinks weights uniformly (Ridge).
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 bg-[#0B1736] rounded-xl p-6">
                  <svg viewBox="0 0 380 260" className="w-full">
                    <line x1="30" y1="220" x2="350" y2="220" stroke="rgba(255,255,255,0.25)" />
                    <line x1="190" y1="20" x2="190" y2="230" stroke="rgba(255,255,255,0.25)" />
                    {/* Parabola f(x) = 0.45 * x^2 */}
                    <path
                      d={Array.from({ length: 61 }, (_, i) => {
                        const xVal = -3.6 + i * 0.12;
                        const sx = 190 + xVal * 42;
                        const sy = 220 - 0.45 * xVal * xVal * 32;
                        return `${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`;
                      }).join(' ')}
                      fill="none"
                      stroke="#38BDF8"
                      strokeWidth="2.5"
                    />
                    {/* Descent Path */}
                    <path
                      d={gdIterates
                        .map((pt, i) => {
                          const sx = 190 + pt.x * 42;
                          const sy = 220 - pt.fx * 32;
                          return `${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`;
                        })
                        .join(' ')}
                      fill="none"
                      stroke="#F59E0B"
                      strokeWidth="1.8"
                      strokeDasharray="3 3"
                    />
                    {gdIterates.map((pt) => (
                      <circle
                        key={pt.step}
                        cx={190 + pt.x * 42}
                        cy={220 - pt.fx * 32}
                        r={pt.step === 0 ? 5 : 3.5}
                        fill={pt.step === 0 ? '#FFFFFF' : '#F59E0B'}
                      />
                    ))}
                  </svg>
                </div>

                <div className="lg:col-span-6 space-y-5">
                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[#0B1736] mb-2">
                      <label htmlFor="lr-slider">Learning Rate (η)</label>
                      <span className="font-mono text-[#2563EB] tabular-nums">η = {learningRate.toFixed(2)}</span>
                    </div>
                    <input
                      id="lr-slider"
                      type="range"
                      min={0.05}
                      max={2.15}
                      step={0.05}
                      value={learningRate}
                      onChange={(e) => setLearningRate(Number(e.target.value))}
                      className="w-full ml-slider"
                    />
                    <div className="flex justify-between text-xs font-mono text-slate-500 mt-1">
                      <span>0.05 (Slow)</span>
                      <span>1.11 (Optimal 1-step)</span>
                      <span>2.15 (Overshoot)</span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    Starting from <span className="font-mono">x₀ = −3.4</span> on convex objective{' '}
                    <span className="font-mono">f(x) = 0.45x²</span>, step size{' '}
                    <span className="font-mono">η</span> governs convergence stability. After 8 iterations:{' '}
                    <strong className="font-mono text-[#0B1736]">
                      x₈ = {gdIterates[gdIterates.length - 1].x.toFixed(3)}
                    </strong>
                    .
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: Data Analytics Preview & Project Mini-Demos */}
        {activeTab === 'analytics' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* FMCG Category Analytics Table */}
            <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-[#0B1736]">
                FMCG Synthetic Dataset — Category Risk Profile
              </h3>
              <p className="text-xs text-slate-500 mt-1 mb-5">
                Category parameters from the 40-SKU Multan distributor simulation (Ramadan, Eid, and seasonal demand multipliers).
              </p>

              <div className="space-y-3">
                {PORTFOLIO_PROFILE.fmcgCategoryPreview.map((row) => (
                  <div key={row.category} className="space-y-1">
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="font-semibold text-[#0B1736]">{row.category}</span>
                      <span className="font-mono text-slate-600 tabular-nums">
                        {row.riskRate}% risk · {row.shelfLife}d shelf life · {row.seasonality}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#2563EB]"
                        style={{ width: `${row.riskRate * 2}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Project Mini-Demos */}
            <div className="lg:col-span-5 space-y-6">
              {/* Spam Detection ML Demo */}
              <div className="rounded-2xl bg-white border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-base font-bold text-[#0B1736]">
                    Spam Detection Keyword Demo
                  </h4>
                  <span className="text-xs font-mono text-[#2563EB]">Illustrative NLP</span>
                </div>
                <textarea
                  rows={2}
                  value={spamText}
                  onChange={(e) => setSpamText(e.target.value)}
                  aria-label="Test message for spam keyword scoring"
                  className="w-full rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 text-sm text-[#0B1736] focus:outline-none focus:border-[#2563EB]"
                />
                <div className="mt-3 flex items-center justify-between text-xs font-mono tabular-nums">
                  <span className="text-slate-600">
                    Signal tokens: {matchedSpam.length}
                  </span>
                  <span className={spamProb >= 55 ? 'font-bold text-red-700' : 'font-bold text-emerald-700'}>
                    {spamProb >= 55 ? 'Flagged: Spam' : 'Classified: Ham'} ({spamProb}%)
                  </span>
                </div>
              </div>

              {/* Scientific Calculator Expression Demo */}
              <div className="rounded-2xl bg-white border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-base font-bold text-[#0B1736] flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-[#2563EB]" />
                    Scientific Expression Check
                  </h4>
                  <a
                    href="https://ai.studio/apps/48d80db8-f86f-41fb-a79f-c46217a812b8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-[#2563EB] hover:underline"
                  >
                    Open Full App
                  </a>
                </div>
                <input
                  type="text"
                  value={calcExpr}
                  onChange={(e) => setCalcExpr(e.target.value)}
                  aria-label="Mathematical expression input"
                  className="w-full rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-sm font-mono text-[#0B1736] focus:outline-none focus:border-[#2563EB]"
                />
                <div className="mt-2.5 flex items-center justify-between text-xs font-mono tabular-nums">
                  <span className="text-slate-500">Supports sqrt, sin, cos, log, ln, pi</span>
                  <span className="font-bold text-[#0B1736]">= {evaluateSafeMath(calcExpr)}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
