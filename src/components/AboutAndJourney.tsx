import { motion } from 'motion/react';
import { GraduationCap, Briefcase, ArrowRight } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

export function AboutAndJourney() {
  const thinkingSteps = [
    {
      num: '01',
      title: 'Understand the Problem',
      text: 'Start with the underlying business or mathematical question and define what a reliable, actionable answer looks like.',
    },
    {
      num: '02',
      title: 'Analyze the Data',
      text: 'Explore feature distributions, temporal constraints, and dataset limitations before selecting a modeling family.',
    },
    {
      num: '03',
      title: 'Build a Practical Solution',
      text: 'Turn mathematical analysis into transparent tools and predictive workflows that teams can actually use to decide.',
    },
  ];

  const cycleSteps = [
    {
      phase: 'Learning',
      detail: 'Understand the mathematical foundations and assumptions behind each algorithm.',
    },
    {
      phase: 'Applying',
      detail: 'Test hypotheses on structured datasets, evaluate leakage, and measure trade-offs.',
    },
    {
      phase: 'Building',
      detail: 'Package models into interactive applications and reproducible repositories.',
    },
  ];

  return (
    <>
      {/* About Me & Philosophy */}
      <section id="about" className="py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-[#2563EB] tracking-wide mb-2">
                About Me
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1736] text-balance">
                Mathematics, with a practical purpose
              </h2>
              <p className="mt-5 text-base text-slate-600 leading-relaxed max-w-[65ch]">
                {PORTFOLIO_PROFILE.about}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3 text-sm font-medium text-[#0B1736]">
                <span>Mathematics</span>
                <span aria-hidden="true" className="text-[#2563EB]">+</span>
                <span>Data Analysis</span>
                <span aria-hidden="true" className="text-[#2563EB]">+</span>
                <span>Machine Learning</span>
                <span aria-hidden="true" className="text-[#2563EB]">+</span>
                <span>Business Decisions</span>
              </div>
            </div>

            {/* Learning -> Applying -> Building */}
            <div className="lg:col-span-6 rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 sm:p-8">
              <h3 className="text-lg font-bold text-[#0B1736]">
                Learning → Applying → Building
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Connecting abstract theory with reproducible engineering.
              </p>

              <div className="mt-6 space-y-4">
                {cycleSteps.map((step, index) => (
                  <div
                    key={step.phase}
                    className="flex items-start gap-4 pb-4 last:pb-0 border-b last:border-b-0 border-slate-200/80"
                  >
                    <span className="font-mono text-xs font-semibold text-[#2563EB] pt-1 tabular-nums">
                      0{index + 1}
                    </span>
                    <div>
                      <div className="font-semibold text-[#0B1736]">{step.phase}</div>
                      <p className="text-sm text-slate-600 mt-0.5 leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* How I Think 3-Column Strip */}
          <div className="mt-16 pt-14 border-t border-slate-200/80">
            <div className="max-w-2xl mb-8">
              <p className="text-sm font-semibold text-[#2563EB] tracking-wide mb-2">
                Methodology
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1736]">
                How I Think
              </h3>
              <p className="mt-2 text-slate-600">
                I focus on solving real problems, not only on learning algorithms.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {thinkingSteps.map((item) => (
                <motion.div
                  key={item.num}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-2xl bg-[#0B1736] text-white p-6 sm:p-7 border border-[#1E3A8A]/40"
                >
                  <div className="font-mono text-sm font-semibold text-[#7DD3FC] tabular-nums">
                    {item.num}
                  </div>
                  <h4 className="mt-3 text-lg font-bold text-white">{item.title}</h4>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education & Bank Alfalah Internship */}
      <section id="experience" className="py-20 bg-[#F8FAFC] border-b border-slate-200/80 math-grid-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-[#2563EB] tracking-wide mb-2">
              Academic &amp; Professional Journey
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1736] text-balance">
              Education &amp; Banking Internship
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Education Column */}
            <div
              id="education"
              className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#2563EB]">
                  <GraduationCap className="w-4 h-4" />
                  <span>Degree Program</span>
                </div>

                <h3 className="mt-4 text-2xl font-bold text-[#0B1736]">
                  {PORTFOLIO_PROFILE.education.degree}
                </h3>
                <p className="mt-1 text-base font-medium text-slate-700">
                  {PORTFOLIO_PROFILE.education.institution}
                </p>

                <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                  Completed 20+ undergraduate mathematics courses building rigorous analytical foundations for optimization, statistical reasoning, and machine learning.
                </p>

                <div className="mt-7 pt-6 border-t border-slate-200/80">
                  <div className="text-xs font-semibold text-slate-500 mb-3">
                    Core Mathematical Coursework
                  </div>
                  <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm font-medium text-[#0B1736]">
                    {PORTFOLIO_PROFILE.education.courses.map((course) => (
                      <div key={course} className="flex items-center gap-2">
                        <ArrowRight className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                        <span>{course}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-slate-100 text-xs text-slate-500 font-mono">
                Multan, Punjab, Pakistan · 20+ Courses Completed
              </div>
            </div>

            {/* Bank Alfalah Internship Column */}
            <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-7 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#2563EB]">
                  <Briefcase className="w-4 h-4" />
                  <span>Professional Exposure</span>
                </div>
                <span className="text-xs font-mono text-slate-600 tabular-nums">
                  {PORTFOLIO_PROFILE.internship.duration}
                </span>
              </div>

              <h3 className="mt-4 text-2xl font-bold text-[#0B1736]">
                {PORTFOLIO_PROFILE.internship.role}
              </h3>

              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {PORTFOLIO_PROFILE.internship.summary}
              </p>

              <div className="mt-6 pt-6 border-t border-slate-200/80">
                <div className="text-xs font-semibold text-slate-500 mb-3">
                  Key Responsibilities &amp; Learning
                </div>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  {PORTFOLIO_PROFILE.internship.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0"
                      />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200/80">
                <div className="text-xs font-semibold text-slate-500 mb-2">
                  Skills Developed
                </div>
                <p className="text-sm text-[#0B1736] font-medium leading-relaxed">
                  {PORTFOLIO_PROFILE.internship.skills.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
