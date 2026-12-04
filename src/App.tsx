import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WorkShowcase } from './components/WorkShowcase';
import { ServicesSection } from './components/ServicesSection';
import { ContactFooter } from './components/ContactFooter';
import { CaseStudyModal } from './components/CaseStudyModal';
import { DemoPreviewModal } from './components/DemoPreviewModal';
import type { ProjectItem, ServiceId } from './data/portfolioData';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceId>('web-design');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-[#f8fafc] flex flex-col">
      <Navbar onOpenDemo={() => setDemoModalOpen(true)} />

      <main className="flex-1">
        <HeroSection onOpenDemo={() => setDemoModalOpen(true)} />

        <WorkShowcase onSelectProject={(project) => setActiveProject(project)} />

        <ServicesSection
          selectedService={selectedService}
          onSelectService={setSelectedService}
        />

        <ContactFooter
          selectedService={selectedService}
          onSelectService={setSelectedService}
        />
      </main>

      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onInquire={scrollToContact}
      />

      <DemoPreviewModal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        onStartProject={scrollToContact}
      />
    </div>
  );
}
