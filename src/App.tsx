/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PracticeAndProofSection } from './components/PracticeAndProofSection';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { StudioAndPublicationsSection } from './components/StudioAndPublicationsSection';
import { ProjectItem } from './data/studioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F5] text-[#111916]">
      <Header />

      <main className="flex-1">
        <HeroSection />
        <ProjectsShowcase onSelectProject={setSelectedProject} />
        <PracticeAndProofSection />
        <StudioAndPublicationsSection />
        <ContactSection />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}
