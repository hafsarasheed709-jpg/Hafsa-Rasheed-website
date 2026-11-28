import { useState, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutAndJourney } from './components/AboutAndJourney';
import { FmcgSimulator } from './components/FmcgSimulator';
import { VisualLab } from './components/VisualLab';
import { ProjectsSection } from './components/ProjectsSection';
import { ClassReportsSection } from './components/ClassReportsSection';
import { SkillsAndContact } from './components/SkillsAndContact';
import {
  computeFmcgRiskSimulation,
  type SimulatorInput,
} from './data/portfolioData';

export default function App() {
  const [simInput, setSimInput] = useState<SimulatorInput>({
    currentStock: 195,
    avgDailySales: 8,
    demandVariability: 42,
    reorderLevel: 80,
  });

  const simOutput = useMemo(
    () => computeFmcgRiskSimulation(simInput),
    [simInput]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0B1736]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutAndJourney />
        <FmcgSimulator
          input={simInput}
          output={simOutput}
          onChange={setSimInput}
        />
        <VisualLab simInput={simInput} simOutput={simOutput} />
        <ProjectsSection />
        <ClassReportsSection />
        <SkillsAndContact />
      </main>
    </div>
  );
}
