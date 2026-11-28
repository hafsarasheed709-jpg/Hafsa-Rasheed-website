export interface ProjectItem {
  id: string;
  title: string;
  category: 'Machine Learning' | 'AI & Apps' | 'Mathematics & Web';
  typeLabel: string;
  techLine: string;
  description: string;
  highlights: string[];
  primaryUrl: string;
  primaryLabel: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
  featured?: boolean;
  demoType?: 'fmcg' | 'spam' | 'calculator' | 'career';
}

export interface SimulatorInput {
  currentStock: number; // 20 - 300 units
  avgDailySales: number; // 1 - 30 units/day
  demandVariability: number; // 0 - 100 %
  reorderLevel: number; // 10 - 200 units
}

export interface SimulatorOutput {
  coverageDays: number;
  projected7DCoverDays: number;
  stockToReorderRatio: number;
  riskScore: number; // 0 - 100
  riskLevel: 'Low Risk' | 'Moderate Risk' | 'High Risk';
  explanation: string;
  suggestedAction: string;
  contributions: {
    label: string;
    value: number;
    max: number;
    detail: string;
  }[];
  trajectory: {
    day: number;
    expectedStock: number;
    upperBand: number;
    lowerBand: number;
  }[];
  treePath: {
    rootExcessCover: boolean;
    highReorderBuffer: boolean;
    highVariability: boolean;
    leafLabel: string;
  };
}

export function computeFmcgRiskSimulation(input: SimulatorInput): SimulatorOutput {
  const { currentStock, avgDailySales, demandVariability, reorderLevel } = input;
  const safeSales = Math.max(1, avgDailySales);

  // Stock coverage in days
  const coverageDays = currentStock / safeSales;

  // Projected 7-day forward cover (mirroring Projected_Cover_Days_7D logic)
  const projectedRemainingAfter7D = Math.max(0, currentStock - 7 * safeSales);
  const projected7DCoverDays = projectedRemainingAfter7D / safeSales;

  // Ratio of current stock against configured reorder threshold
  const stockToReorderRatio = currentStock / Math.max(10, reorderLevel);

  // Illustrative weighted scoring model (0-100):
  // 1) Coverage Horizon Factor (max 50 pts): spikes as coverage exceeds 21-28+ days
  const coverageComponent = Math.min(
    50,
    Math.max(0, ((coverageDays - 10) / 30) * 50)
  );

  // 2) Over-Threshold Stock Ratio Factor (max 28 pts): high stock relative to reorder point
  const reorderComponent = Math.min(
    28,
    Math.max(0, ((stockToReorderRatio - 0.85) / 2.2) * 28)
  );

  // 3) Demand Variability Factor (max 22 pts): uncertainty raises risk of sudden slow-moving surplus
  // Especially amplified when stock coverage is already elevated
  const variabilityMultiplier = coverageDays > 18 ? 1.0 : 0.6;
  const variabilityComponent = Math.min(
    22,
    (demandVariability / 100) * 22 * variabilityMultiplier
  );

  const rawScore = coverageComponent + reorderComponent + variabilityComponent;
  const riskScore = Math.round(Math.min(100, Math.max(0, rawScore)));

  let riskLevel: 'Low Risk' | 'Moderate Risk' | 'High Risk' = 'Low Risk';
  if (riskScore >= 65) {
    riskLevel = 'High Risk';
  } else if (riskScore >= 35) {
    riskLevel = 'Moderate Risk';
  }

  // Decision-tree style branching trace for visual explorer
  const rootExcessCover = projected7DCoverDays > 21 || coverageDays > 28;
  const highReorderBuffer = stockToReorderRatio > 1.75;
  const highVariability = demandVariability > 45;

  let leafLabel = 'Healthy Turnover Regime';
  if (rootExcessCover && highReorderBuffer) {
    leafLabel = 'Surplus Accumulation Alert';
  } else if (rootExcessCover && !highReorderBuffer) {
    leafLabel = highVariability ? 'Volatile Overstock Watch' : 'Extended Coverage Buffer';
  } else if (!rootExcessCover && highReorderBuffer && highVariability) {
    leafLabel = 'Uncertain Slow-Down Risk';
  } else if (coverageDays < 7) {
    leafLabel = 'Lean / Reorder Soon';
  }

  // Dynamic explanation referencing exact user parameters
  let explanation = '';
  if (riskLevel === 'High Risk') {
    explanation = `At ${avgDailySales} units/day, your current stock of ${currentStock} units provides ${coverageDays.toFixed(1)} days of coverage (${projected7DCoverDays.toFixed(1)} days remaining after a 7-day window) and sits at ${stockToReorderRatio.toFixed(2)}x your ${reorderLevel}-unit reorder level. Combined with ${demandVariability}% demand variability, holding costs and slow-moving excess exposure are elevated.`;
  } else if (riskLevel === 'Moderate Risk') {
    explanation = `Current stock (${currentStock} units) covers ${coverageDays.toFixed(1)} days of demand at ${avgDailySales} units/day—${stockToReorderRatio.toFixed(2)}x your reorder level (${reorderLevel} units). A ${demandVariability}% demand fluctuation creates moderate sensitivity to slower weeks or unadjusted replenishment.`;
  } else {
    explanation = `With ${currentStock} units moving at ${avgDailySales} units/day, inventory covers ${coverageDays.toFixed(1)} days (${stockToReorderRatio.toFixed(2)}x reorder threshold) under ${demandVariability}% demand variability. Stock remains aligned with healthy FMCG turnover velocity.`;
  }

  // Suggested business action
  let suggestedAction = '';
  if (riskLevel === 'High Risk') {
    suggestedAction =
      'Pause open purchase orders immediately, evaluate targeted trade promotions or bundle discounts for slow-moving SKUs, and recalibrate the reorder ceiling closer to lead-time demand.';
  } else if (riskLevel === 'Moderate Risk') {
    suggestedAction =
      'Hold additional discretionary restocking for 7 days, monitor weekly sell-through trend ratio, and tighten safety buffers if demand variability continues rising.';
  } else if (coverageDays < 7) {
    suggestedAction =
      'No excess inventory risk detected—stock is lean. Verify supplier lead time and prepare a disciplined replenishment batch near your reorder point.';
  } else {
    suggestedAction =
      'Maintain current replenishment cadence. Continue tracking 7-day vs. 28-day moving sales velocity to keep working capital efficient.';
  }

  // 14-day stock depletion trajectory with demand variability envelope
  const trajectory = Array.from({ length: 15 }, (_, day) => {
    const expected = Math.max(0, currentStock - safeSales * day);
    const spreadFactor = (demandVariability / 100) * 0.55;
    const upperSales = safeSales * Math.max(0.2, 1 - spreadFactor);
    const lowerSales = safeSales * (1 + spreadFactor);
    return {
      day,
      expectedStock: Number(expected.toFixed(1)),
      upperBand: Number(Math.max(0, currentStock - upperSales * day).toFixed(1)),
      lowerBand: Number(Math.max(0, currentStock - lowerSales * day).toFixed(1)),
    };
  });

  return {
    coverageDays,
    projected7DCoverDays,
    stockToReorderRatio,
    riskScore,
    riskLevel,
    explanation,
    suggestedAction,
    contributions: [
      {
        label: 'Stock Coverage Horizon',
        value: Math.round(coverageComponent),
        max: 50,
        detail: `${coverageDays.toFixed(1)} days cover`,
      },
      {
        label: 'Stock-to-Reorder Ratio',
        value: Math.round(reorderComponent),
        max: 28,
        detail: `${stockToReorderRatio.toFixed(2)}x threshold`,
      },
      {
        label: 'Demand Variability Impact',
        value: Math.round(variabilityComponent),
        max: 22,
        detail: `${demandVariability}% volatility`,
      },
    ],
    trajectory,
    treePath: {
      rootExcessCover,
      highReorderBuffer,
      highVariability,
      leafLabel,
    },
  };
}

export const PORTFOLIO_PROFILE = {
  name: 'Hafsa Rasheed',
  headline: 'Mathematics & Machine Learning Professional | AI & Data Analysis',
  tagline: 'Turning mathematical thinking and data into practical solutions.',
  location: 'Multan, Punjab, Pakistan',
  email: 'hafsarasheed709@gmail.com',
  linkedin: 'https://www.linkedin.com/in/hafsa-rashid-a07909430',
  linkedinDisplay: 'linkedin.com/in/hafsa-rashid-a07909430',
  github: 'https://github.com/hafsarasheed709-jpg',
  about:
    'I am a mathematics professional with a BS Mathematics background from Bahauddin Zakariya University, Multan, having completed 20+ courses, with a strong focus on Machine Learning, Artificial Intelligence, and Data Analysis. I use mathematical thinking to understand data and approach practical industry problems, with banking internship exposure at Bank Alfalah.',
  heroMetrics: [
    { value: '20+', label: 'Mathematics & Technical Courses Completed' },
    { value: '8', label: 'Core FMCG Inventory Model Features' },
    { value: '7 Days', label: 'Forward Risk Prediction Horizon' },
    { value: '2 Classes', label: 'Binary Risk Classification (0 / 1)' },
  ],
  education: {
    degree: 'BS Mathematics',
    institution: 'Bahauddin Zakariya University (BZU), Multan',
    courses: [
      'Optimization Theory',
      'Game Theory',
      'Functional Analysis',
      'Real Analysis',
      'Algebra',
      'Applied Mathematics',
    ],
  },
  internship: {
    role: 'Intern — Bank Alfalah',
    duration: '15 July 2026 – 1 September 2026',
    summary:
      'Professional internship experience in a banking environment, developing exposure to organizational processes, customer dealing, account-opening operations, and structured professional communication.',
    responsibilities: [
      'Contacted customers through phone calls regarding account-opening and banking-related matters.',
      'Assisted customers during the account creation process and guided them regarding required information and procedures.',
      'Communicated professionally with customers and responded to routine queries.',
      'Gained practical exposure to routine banking operations, telephone etiquette, and customer-service workflows.',
      'Learned how banking organizations manage structured customer interactions and account documentation.',
    ],
    skills: [
      'Customer Dealing',
      'Communication Skills',
      'Telephone Etiquette',
      'Customer Service',
      'Account Opening Process',
      'Professional Communication',
      'Banking Operations',
    ],
  },
  academicWork: {
    badge: 'Academic Project / Presentation',
    title: 'Functional Analysis in Action: Exploring Its Applications in Artificial Intelligence and Beyond',
    description:
      'An academic poster and presentation connecting Functional Analysis with Artificial Intelligence and practical applications, exploring how abstract mathematical structures—such as vector spaces, norms, operators, and Hilbert space projections—support modern AI representations and optimization.',
  },
  projects: [
    {
      id: 'fmcg-inventory',
      title: 'FMCG Excess Inventory Risk Prediction',
      category: 'Machine Learning',
      typeLabel: 'Supervised Binary Classification',
      techLine: 'Python · Scikit-learn · Decision Tree · Pandas · Streamlit',
      description:
        'Decision-Tree-based machine learning system predicting 7-day excess inventory risk (Excess_Inventory_Risk_7D) across 40 synthetic FMCG SKUs for a Multan-based distributor.',
      highlights: [
        'Time-based train / validation / test split preventing data leakage',
        '8 core feature groups including sales velocity, demand variability, and seasonality',
        'Includes synthetic dataset, EDA scripts, model evaluation, and Streamlit app',
      ],
      primaryUrl: 'https://github.com/hafsarasheed709-jpg/fmcg-excess-inventory-risk-prediction-',
      primaryLabel: 'View Project',
      secondaryUrl: 'https://github.com/hafsarasheed709-jpg/fmcg-excess-inventory-risk-prediction',
      secondaryLabel: 'GitHub Repository',
      featured: true,
      demoType: 'fmcg',
    },
    {
      id: 'career-compass',
      title: 'Career Compass',
      category: 'AI & Apps',
      typeLabel: 'Career & Skill Gap Platform',
      techLine: 'Python · Streamlit · SQLite · Plotly · ReportLab PDF',
      description:
        'Smart Career & Skill Development Platform helping university students assess 9 core skills, compare 5 career tracks, identify skill gaps, and export PDF/CSV career roadmaps.',
      highlights: [
        'Transparent rule-based matching engine with interactive Plotly radar & gap charts',
        'SQLite persistence for skill assessments and learning roadmap checklists',
        'Automated PDF career report and CSV data exports',
      ],
      primaryUrl: 'https://github.com/hafsarasheed709-jpg/career-compass-ai',
      primaryLabel: 'View on GitHub',
      demoType: 'career',
    },
    {
      id: 'nova-ai',
      title: 'NOVA AI',
      category: 'AI & Apps',
      typeLabel: 'Conversational AI Platform',
      techLine: 'TypeScript · React · Google AI Studio · Gemini API',
      description:
        'An AI-powered platform and interactive conversational assistant built with Google AI Studio to deliver structured, personalized solutions.',
      highlights: [
        'Interactive conversational interface deployed live on Vercel & AI Studio',
        'Clean TypeScript frontend architecture with responsive user workflows',
      ],
      primaryUrl: 'https://ai.studio/apps/9a48f9cf-d4a7-47c6-893d-2bf1b94207cc',
      primaryLabel: 'Open App',
      secondaryUrl: 'https://github.com/hafsarasheed709-jpg/nova-ai-chatbot',
      secondaryLabel: 'GitHub Repo',
    },
    {
      id: 'scientific-calculator',
      title: 'Scientific Calculator',
      category: 'Mathematics & Web',
      typeLabel: 'Interactive Math Utility',
      techLine: 'TypeScript · AI-Assisted Development · Mathematical Functions',
      description:
        'A dedicated scientific calculator web application supporting trigonometric, logarithmic, exponential, and algebraic computations.',
      highlights: [
        'Built for fast everyday mathematical problem solving and numerical checks',
        'Includes an interactive inline expression evaluator inside the Visual Lab',
      ],
      primaryUrl: 'https://ai.studio/apps/48d80db8-f86f-41fb-a79f-c46217a812b8',
      primaryLabel: 'Open App',
      demoType: 'calculator',
    },
    {
      id: 'spam-detection',
      title: 'Spam Detection ML',
      category: 'Machine Learning',
      typeLabel: 'NLP Text Classification',
      techLine: 'Python · Naive Bayes · Scikit-learn · NLP',
      description:
        'Text classification project applying probabilistic Naive Bayes modeling and token feature extraction to classify SMS and email messages as spam or ham.',
      highlights: [
        'Probabilistic Bayes theorem classification pipeline',
        'Interactive keyword probability scorer available in the Visual Lab',
      ],
      primaryUrl: 'https://github.com/hafsarasheed709-jpg/spam-detection-ml',
      primaryLabel: 'View on GitHub',
      demoType: 'spam',
    },
    {
      id: 'house-price',
      title: 'House Price Project',
      category: 'Machine Learning',
      typeLabel: 'Regression & Pricing Analysis',
      techLine: 'Python · Data Analysis · Predictive Modeling',
      description:
        'Python machine learning project focused on analyzing property features and modeling housing price estimation.',
      highlights: [
        'Structured numerical feature preprocessing and regression workflow',
        'Bridges applied mathematical modeling with real estate valuation',
      ],
      primaryUrl: 'https://github.com/hafsarasheed709-jpg/house_price.py',
      primaryLabel: 'View on GitHub',
    },
    {
      id: 'helping-hands',
      title: 'Helping Hands NGO',
      category: 'Mathematics & Web',
      typeLabel: 'Community Web Project',
      techLine: 'HTML · CSS · Web Design',
      description:
        'Website project designed and structured for a non-profit organization to present community initiatives and volunteer outreach clearly.',
      highlights: [
        'Clean multi-section HTML architecture and accessible page hierarchy',
      ],
      primaryUrl: 'https://github.com/hafsarasheed709-jpg/Helping-hands-NGO',
      primaryLabel: 'View on GitHub',
    },
    {
      id: 'ai-study-assistant',
      title: 'AI University Study Assistant',
      category: 'AI & Apps',
      typeLabel: 'RAG & PDF Question Answering',
      techLine: 'Gemini AI · RAG · PDF QA · EdTech',
      description:
        'Retrieval-augmented study assistant built for university coursework, enabling structured PDF question answering and concept review.',
      highlights: [
        'Document-grounded question answering tailored for university learners',
      ],
      primaryUrl: 'https://github.com/hafsarasheed709-jpg/AI-University-Study-Assistant',
      primaryLabel: 'View on GitHub',
    },
  ] as ProjectItem[],
  skills: [
    {
      group: 'Technical',
      items: [
        'Python',
        'Machine Learning',
        'Data Analysis',
        'NumPy',
        'Pandas',
        'Matplotlib',
        'Scikit-learn',
        'Streamlit',
        'Git',
        'GitHub',
        'HTML / CSS',
        'Excel',
      ],
    },
    {
      group: 'Machine Learning',
      items: [
        'Supervised Learning',
        'Binary Classification',
        'Decision Trees',
        'Dataset Analysis',
        'Model Evaluation',
        'Feature Analysis',
        'Risk Prediction',
      ],
    },
    {
      group: 'Mathematics',
      items: [
        'Optimization Theory',
        'Game Theory',
        'Functional Analysis',
        'Real Analysis',
        'Algebra',
        'Applied Mathematics',
      ],
    },
    {
      group: 'AI & Development',
      items: ['Generative AI', 'AI Applications', 'AI-Assisted Development', 'RAG Workflows'],
    },
    {
      group: 'Professional',
      items: [
        'Problem Solving',
        'Analytical Thinking',
        'Mathematical Reasoning',
        'Research',
        'Communication',
        'Presentation',
      ],
    },
  ],
  fmcgCategoryPreview: [
    { category: 'Dairy & Dessert Mix', shelfLife: 120, avgDailyDemand: 30, riskRate: 41, seasonality: 'Ramadan / Eid Surge' },
    { category: 'Biscuits & Snacks', shelfLife: 180, avgDailyDemand: 80, riskRate: 34, seasonality: 'Festive & Promo Driven' },
    { category: 'Juices & Beverages', shelfLife: 270, avgDailyDemand: 65, riskRate: 29, seasonality: 'Summer Peak (+50%)' },
    { category: 'Cooking Oil', shelfLife: 365, avgDailyDemand: 42, riskRate: 26, seasonality: 'Ramadan & Winter Demand' },
    { category: 'Rice & Pulses', shelfLife: 365, avgDailyDemand: 38, riskRate: 24, seasonality: 'Staple / Ramadan Lift' },
    { category: 'Tea', shelfLife: 540, avgDailyDemand: 35, riskRate: 21, seasonality: 'Winter Peak (+35%)' },
    { category: 'Detergent', shelfLife: 720, avgDailyDemand: 40, riskRate: 18, seasonality: 'Steady Baseline' },
    { category: 'Personal Care', shelfLife: 720, avgDailyDemand: 32, riskRate: 16, seasonality: 'Eid Gifting Lift' },
  ],
};
