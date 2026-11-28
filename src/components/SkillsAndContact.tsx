import { useState } from 'react';
import { Mail, Linkedin, Github, Copy, Check, ArrowRight, ExternalLink, MapPin } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

export function SkillsAndContact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  return (
    <>
      {/* Skills & Learning Areas */}
      <section id="skills" className="py-20 bg-[#F8FAFC] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-[#2563EB] tracking-wide mb-2">
              Capabilities
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1736]">
              Mathematics &amp; Technical Skills
            </h2>
            <p className="mt-2 text-base text-slate-600">
              A practical skill set built through BS Mathematics coursework, banking operations exposure, and machine learning projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PORTFOLIO_PROFILE.skills.map((group) => (
              <div
                key={group.group}
                className="rounded-2xl bg-white border border-slate-200 p-6"
              >
                <h3 className="text-base font-bold text-[#0B1736] pb-3 border-b border-slate-100">
                  {group.group}
                </h3>
                <ul className="mt-4 grid grid-cols-2 gap-y-2 gap-x-3 text-sm text-slate-700">
                  {group.items.map((item) => (
                    <li key={item} className="leading-snug">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Goals + GitHub & LinkedIn */}
      <section className="py-20 bg-[#0B1736] text-white navy-grid-bg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto pb-14 border-b border-white/10">
            <p className="text-sm font-semibold text-[#7DD3FC] tracking-wide mb-2">
              Career Goals
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Where I&apos;m Heading
            </h2>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              I want to become an industry-oriented Machine Learning professional who can solve real business problems using data, mathematics, and machine learning.
            </p>

            <div className="mt-7 inline-flex flex-wrap items-center justify-center gap-3 text-sm font-medium">
              <span className="px-4 py-2 rounded-lg bg-white/10 border border-white/15 text-white">
                Mathematics Foundation
              </span>
              <ArrowRight className="w-4 h-4 text-[#7DD3FC]" />
              <span className="px-4 py-2 rounded-lg bg-[#2563EB] text-white font-semibold">
                Industry-Oriented ML Professional
              </span>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-white/[0.04] border border-white/12 p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-[#7DD3FC]">
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </div>
                <h3 className="mt-3 text-xl font-bold text-white">
                  Code &amp; Project Repositories
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  Explore my machine learning repositories, including{' '}
                  <strong className="text-white">FMCG Excess Inventory Risk Prediction</strong>,{' '}
                  <strong className="text-white">Career Compass</strong>,{' '}
                  <strong className="text-white">Spam Detection ML</strong>, and{' '}
                  <strong className="text-white">NOVA AI Chatbot</strong>.
                </p>
              </div>
              <div className="mt-6">
                <a
                  href={PORTFOLIO_PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white text-[#0B1736] hover:bg-slate-100 text-sm font-semibold transition-colors"
                >
                  View My GitHub
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="rounded-2xl bg-white/[0.04] border border-white/12 p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-[#7DD3FC]">
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </div>
                <h3 className="mt-3 text-xl font-bold text-white">
                  Learning &amp; Building in Public
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  I share my mathematics coursework, Bank Alfalah internship milestones, and machine learning projects on LinkedIn as I continue learning and building.
                </p>
              </div>
              <div className="mt-6">
                <a
                  href={PORTFOLIO_PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2563EB] text-white hover:bg-[#1D4ED8] text-sm font-semibold transition-colors"
                >
                  Connect on LinkedIn
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-sm font-semibold text-[#2563EB] tracking-wide mb-2">
              Contact
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1736]">
              Let&apos;s Connect
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Open to learning opportunities, internships, and conversations about mathematics, data, and machine learning.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Email Card */}
            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                  <Mail className="w-4 h-4 text-[#2563EB]" />
                  <span>Email</span>
                </div>
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.email}`}
                  className="mt-3 block text-base font-semibold text-[#0B1736] hover:text-[#2563EB] break-all transition-colors"
                >
                  {PORTFOLIO_PROFILE.email}
                </a>
              </div>

              <button
                type="button"
                onClick={copyEmail}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#2563EB] hover:text-[#1D4ED8] self-start"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied to clipboard' : 'Copy email address'}
              </button>
            </div>

            {/* LinkedIn Card */}
            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                  <Linkedin className="w-4 h-4 text-[#2563EB]" />
                  <span>LinkedIn</span>
                </div>
                <a
                  href={PORTFOLIO_PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 block text-base font-semibold text-[#0B1736] hover:text-[#2563EB] break-all transition-colors"
                >
                  {PORTFOLIO_PROFILE.linkedinDisplay}
                </a>
              </div>
              <span className="mt-4 text-xs text-slate-500">Professional Network</span>
            </div>

            {/* GitHub Card */}
            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                  <Github className="w-4 h-4 text-[#2563EB]" />
                  <span>GitHub</span>
                </div>
                <a
                  href={PORTFOLIO_PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 block text-base font-semibold text-[#0B1736] hover:text-[#2563EB] break-all transition-colors"
                >
                  github.com/hafsarasheed709-jpg
                </a>
              </div>
              <span className="mt-4 text-xs text-slate-500">Code &amp; ML Repositories</span>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2 text-sm text-slate-600">
            <MapPin className="w-4 h-4 text-[#2563EB]" />
            <span>{PORTFOLIO_PROFILE.location}</span>
          </div>
        </div>
      </section>

      <footer className="bg-[#0B1736] text-slate-300 border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <span>
            © {new Date().getFullYear()} Hafsa Rasheed · BS Mathematics, BZU Multan
          </span>
          <div className="flex items-center gap-5">
            <a href="#hero" className="hover:text-white transition-colors">
              Top
            </a>
            <a href="#simulator" className="hover:text-white transition-colors">
              ML Simulator
            </a>
            <a href="#projects" className="hover:text-white transition-colors">
              Projects
            </a>
            <a
              href={PORTFOLIO_PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
