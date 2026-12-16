/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PortfolioSection } from './components/PortfolioSection';
import { ProjectModal } from './components/ProjectModal';
import { ServicesAndStudio } from './components/ServicesAndStudio';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { PROJECTS, ProjectCategory, ProjectItem } from './data/studioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [inquiryCategory, setInquiryCategory] = useState<ProjectCategory | null>(null);
  const [inquiryReference, setInquiryReference] = useState<string | null>(null);

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'topo') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRequestSimilar = (category: ProjectCategory, projectTitle: string) => {
    setSelectedProject(null);
    setInquiryCategory(category);
    setInquiryReference(projectTitle);
    setTimeout(() => {
      scrollToSection('contato');
    }, 80);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F5] text-[#111315]">
      <Header onNavigate={scrollToSection} />

      <main className="flex-1">
        <Hero
          onExplorePortfolio={() => scrollToSection('projetos')}
          onRequestStudy={() => scrollToSection('contato')}
        />

        <PortfolioSection onSelectProject={setSelectedProject} />

        <ServicesAndStudio />

        <ContactSection
          preselectedCategory={inquiryCategory}
          preselectedReference={inquiryReference}
        />
      </main>

      <Footer onNavigate={scrollToSection} />

      <ProjectModal
        project={selectedProject}
        allProjects={PROJECTS}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
        onRequestSimilar={handleRequestSimilar}
      />
    </div>
  );
}
