import { useState } from 'react';
import { ExternalLink, Maximize2, Minimize2, FileSpreadsheet } from 'lucide-react';

const REPORT_ASSET_PATH = './assets/aistudio/Semester_VII_Class_Reports_ML_Tracker_b16a1b70.html';

export function ClassReportsSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="class-reports" className="py-20 bg-[#F8FAFC] border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] tracking-wide mb-2">
              <FileSpreadsheet className="w-4 h-4" />
              <span>BS Mathematics · Semester VII</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1736] text-balance">
              Semester VII Class Reports &amp; ML Topic Tracker
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Interactive cohort progress archive covering 72 BS Mathematics students (Morning &amp; Evening), extracted progress reports including my own submission (<span className="font-mono text-sm text-[#0B1736]">BSE-23-25</span>), and a searchable Machine Learning course topic progress checklist.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:border-[#2563EB] text-[#0B1736] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              {expanded ? (
                <>
                  <Minimize2 className="w-4 h-4 text-[#2563EB]" />
                  Compact Height
                </>
              ) : (
                <>
                  <Maximize2 className="w-4 h-4 text-[#2563EB]" />
                  Expand Viewer
                </>
              )}
            </button>

            <a
              href={REPORT_ASSET_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0B1736] hover:bg-[#162957] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              Open Full Page
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Summary Metadata Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="rounded-xl bg-white border border-slate-200 px-5 py-4">
            <div className="text-xl sm:text-2xl font-bold text-[#0B1736] font-mono tabular-nums">
              72
            </div>
            <div className="text-xs text-slate-600 mt-0.5">Roster Students</div>
          </div>
          <div className="rounded-xl bg-white border border-slate-200 px-5 py-4">
            <div className="text-xl sm:text-2xl font-bold text-[#0B1736] font-mono tabular-nums">
              20
            </div>
            <div className="text-xs text-slate-600 mt-0.5">Archive PDFs Processed</div>
          </div>
          <div className="rounded-xl bg-white border border-slate-200 px-5 py-4">
            <div className="text-xl sm:text-2xl font-bold text-[#0B1736] font-mono tabular-nums">
              5 Groups
            </div>
            <div className="text-xs text-slate-600 mt-0.5">ML Course Topic Checklist</div>
          </div>
          <div className="rounded-xl bg-white border border-slate-200 px-5 py-4">
            <div className="text-xl sm:text-2xl font-bold text-[#2563EB] font-mono tabular-nums">
              BSE-23-25
            </div>
            <div className="text-xs text-slate-600 mt-0.5">Hafsa Rasheed Report Included</div>
          </div>
        </div>

        {/* Embedded Interactive HTML Frame */}
        <div className="rounded-2xl overflow-hidden border border-slate-300 bg-[#091220] shadow-sm">
          <iframe
            src={REPORT_ASSET_PATH}
            title="Semester VII Class Progress Reports and ML Topic Tracker"
            className={`w-full border-0 transition-[height] duration-200 ease-out ${
              expanded ? 'h-[88vh] min-h-[780px]' : 'h-[680px]'
            }`}
          />
        </div>
      </div>
    </section>
  );
}
