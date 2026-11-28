import { useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, ArrowUpRight, Play, X, BookOpen } from 'lucide-react';
import { PORTFOLIO_PROFILE, type ProjectItem } from '../data/portfolioData';
import functionalAnalysisImg from '../assets/images/academic_functional_analysis_1795891455377.jpg';

type ProjectFilter = 'All' | 'Machine Learning' | 'AI & Apps' | 'Mathematics & Web';

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectFilter>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [posterError, setPosterError] = useState(false);

  const fmcgFeatures = [
    'Current Stock',
    'Sales Velocity',
    'Demand Variability',
    'Previous Replenishment',
    'Reorder Level',
    'Lead Time',
    'Promotion Status',
    'Seasonality',
  ];

  const filteredProjects =
    filter === 'All'
      ? PORTFOLIO_PROFILE.projects
      : PORTFOLIO_PROFILE.projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6">
        {/* Featured Project Spotlight */}
        <div className="mb-16">
          <p className="text-sm font-semibold text-[#2563EB] tracking-wide mb-2">
            Machine Learning Projects
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1736] text-balance">
            Featured Project
          </h2>

          <div className="mt-8 rounded-2xl bg-[#0B1736] text-white p-7 sm:p-10 border border-[#1E3A8A]/40">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#7DD3FC]">
              <span>Supervised Learning</span>
              <span aria-hidden="true">·</span>
              <span>Binary Classification</span>
              <span aria-hidden="true">·</span>
              <span>Decision Tree Classifier</span>
              <span aria-hidden="true">·</span>
              <span>Synthetic Demonstration Dataset</span>
            </div>

            <div className="mt-4 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  FMCG Excess Inventory Risk Prediction
                </h3>
                <p className="mt-2 text-base text-slate-300 max-w-2xl">
                  Decision-Tree-Based Excess Inventory Risk Prediction for FMCG Inventory Management
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href="#simulator"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Try Interactive Simulator
                </a>
                <a
                  href="https://github.com/hafsarasheed709-jpg/fmcg-excess-inventory-risk-prediction-"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-white/25 hover:border-white/50 text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap"
                >
                  View Project
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://github.com/hafsarasheed709-jpg/fmcg-excess-inventory-risk-prediction"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-white/25 hover:border-white/50 text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap"
                >
                  GitHub Repository
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* 6-part structured breakdown */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-8 border-t border-white/10">
              <div>
                <h4 className="text-xs font-semibold text-[#93C5FD] uppercase tracking-wider">
                  Problem
                </h4>
                <p className="mt-1.5 text-sm text-slate-200 leading-relaxed">
                  Excess inventory increases holding costs and ties up working capital across fast-moving retail SKUs.
                </p>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-[#93C5FD] uppercase tracking-wider">
                  Approach
                </h4>
                <p className="mt-1.5 text-sm text-slate-200 leading-relaxed">
                  Supervised binary classification using a Decision Tree compared against Logistic Regression, Random Forest, and Gradient Boosting.
                </p>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-[#93C5FD] uppercase tracking-wider">
                  Input Features
                </h4>
                <p className="mt-1.5 text-sm text-slate-200 leading-relaxed">
                  Inventory, sales velocity, demand variability, replenishment history, reorder level, lead time, promotion, and seasonality features.
                </p>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-[#93C5FD] uppercase tracking-wider">
                  Output Target
                </h4>
                <p className="mt-1.5 text-sm text-slate-200 leading-relaxed">
                  7-day excess inventory risk prediction. Target:{' '}
                  <code className="font-mono text-xs text-[#7DD3FC]">Excess_Inventory_Risk_7D</code> (1 = risk, 0 = no risk).
                </p>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-[#93C5FD] uppercase tracking-wider">
                  Business Value
                </h4>
                <p className="mt-1.5 text-sm text-slate-200 leading-relaxed">
                  Helps inventory teams identify potentially overstocked products earlier and support disciplined replenishment decisions.
                </p>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-[#93C5FD] uppercase tracking-wider">
                  Repository Deliverables
                </h4>
                <p className="mt-1.5 text-sm text-slate-200 leading-relaxed">
                  Synthetic dataset generator, EDA pipeline, ML training script, risk prediction model, Streamlit dashboard, and documentation.
                </p>
              </div>
            </div>

            <div className="mt-7 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs text-slate-300 font-mono">
                Core Features: {fmcgFeatures.join(' · ')}
              </div>
            </div>

            <p className="mt-4 text-xs text-slate-400">
              Note: This project uses a synthetic demonstration dataset. Real business data would be required for real-world deployment and validation.
            </p>
          </div>
        </div>

        {/* All Projects & Apps Filterable Grid */}
        <div id="apps" className="pt-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-sm font-semibold text-[#2563EB] tracking-wide mb-2">
                Projects, AI Platforms &amp; Repositories
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1736]">
                Selected Projects &amp; Apps
              </h2>
              <p className="mt-2 text-base text-slate-600">
                Machine learning models, AI applications, and mathematical web utilities with live links.
              </p>
            </div>

            {/* Interactive Category Filter Buttons */}
            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl shrink-0">
              {(['All', 'Machine Learning', 'AI & Apps', 'Mathematics & Web'] as const).map(
                (tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      filter === tab
                        ? 'bg-white text-[#0B1736] shadow-xs'
                        : 'text-slate-600 hover:text-[#0B1736]'
                    }`}
                  >
                    {tab}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 flex flex-col justify-between hover:border-[#2563EB]/40 transition-colors"
              >
                <div>
                  <div className="text-xs font-medium text-slate-500">
                    <span>{project.category}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span>{project.typeLabel}</span>
                  </div>

                  <h3 className="mt-2.5 text-xl font-bold text-[#0B1736]">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {project.description}
                  </p>

                  <p className="mt-4 text-xs font-mono text-slate-500">
                    {project.techLine}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <a
                      href={project.primaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors whitespace-nowrap"
                    >
                      {project.primaryLabel}
                      <ArrowUpRight className="w-4 h-4" />
                    </a>

                    {project.secondaryUrl && (
                      <a
                        href={project.secondaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-[#0B1736] transition-colors whitespace-nowrap"
                      >
                        {project.secondaryLabel}
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-xs font-medium text-slate-600 hover:text-[#0B1736] underline underline-offset-4 whitespace-nowrap"
                  >
                    Overview
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Academic Work: Poster & Presentation */}
        <div id="academic" className="mt-20 pt-16 border-t border-slate-200/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] mb-2">
                <BookOpen className="w-4 h-4" />
                <span>Academic Work · Poster &amp; Presentation</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1736] text-balance">
                {PORTFOLIO_PROFILE.academicWork.title}
              </h2>

              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                {PORTFOLIO_PROFILE.academicWork.description}
              </p>

              <div className="mt-6 pt-5 border-t border-slate-200/80 text-xs font-mono text-slate-600">
                Department of Mathematics · Bahauddin Zakariya University (BZU), Multan
              </div>
            </div>

            <div className="lg:col-span-6 rounded-2xl overflow-hidden bg-[#0B1736] border border-slate-200 min-h-[260px]">
              {!posterError ? (
                <img
                  src={functionalAnalysisImg}
                  alt="Hilbert space orthogonal projection and neural decision partition visual representing Functional Analysis in Action"
                  referrerPolicy="no-referrer"
                  onError={() => setPosterError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full p-8 flex flex-col justify-center items-center text-center text-white">
                  <span className="font-mono text-sm text-[#7DD3FC]">
                    P_M : H → M ⊂ H
                  </span>
                  <p className="mt-2 text-sm text-slate-300 max-w-sm">
                    Functional Analysis in Action: Hilbert space projections and linear operators supporting AI models.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Project Overview Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1736]/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 max-w-xl w-full p-6 sm:p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-medium text-[#2563EB]">
                  {selectedProject.category} · {selectedProject.typeLabel}
                </div>
                <h3 id="modal-project-title" className="mt-1 text-2xl font-bold text-[#0B1736]">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="p-2 rounded-lg text-slate-500 hover:text-[#0B1736] hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              {selectedProject.description}
            </p>

            <div className="mt-5 pt-5 border-t border-slate-200">
              <div className="text-xs font-semibold text-slate-500 mb-2.5">
                Key Highlights
              </div>
              <ul className="space-y-2 text-sm text-slate-700">
                {selectedProject.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-mono text-slate-500">{selectedProject.techLine}</span>
              <div className="flex items-center gap-3">
                {selectedProject.secondaryUrl && (
                  <a
                    href={selectedProject.secondaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 text-xs font-semibold rounded-lg border border-slate-200 text-[#0B1736] hover:bg-slate-50"
                  >
                    {selectedProject.secondaryLabel}
                  </a>
                )}
                <a
                  href={selectedProject.primaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
                >
                  {selectedProject.primaryLabel}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
