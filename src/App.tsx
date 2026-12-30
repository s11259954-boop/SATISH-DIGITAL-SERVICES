import React, { useEffect, useState } from 'react';
import { ContactInfo, DEFAULT_CONTACT } from './data/portfolioData';
import { Navbar } from './components/site/Navbar';
import { HeroSection } from './components/site/HeroSection';
import {
  AboutSection,
  ServicesSection,
  SkillsSection,
} from './components/site/ServicesAndSkills';
import {
  ProjectsSection,
  PortfolioGallerySection,
} from './components/site/ProjectsAndGallery';
import {
  CaseStudiesSection,
  WorkProcessSection,
  ContactSection,
  Footer,
} from './components/site/CaseStudiesProcessContact';
import { DeckViewerModal } from './components/site/DeckViewerModal';

const STORAGE_KEY = 'satish_digital_portfolio_contact_v1';

export default function App() {
  const [deckOpen, setDeckOpen] = useState(false);

  const [contact, setContact] = useState<ContactInfo>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return { ...DEFAULT_CONTACT, ...JSON.parse(saved) };
    } catch {
      // ignore storage errors
    }
    return DEFAULT_CONTACT;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(contact));
    } catch {
      // ignore storage errors
    }
  }, [contact]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#202938] overflow-x-clip">
      <Navbar onOpenDeck={() => setDeckOpen(true)} />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <SkillsSection />
        <ProjectsSection />
        <PortfolioGallerySection />
        <CaseStudiesSection />
        <WorkProcessSection />
        <ContactSection contact={contact} onUpdateContact={setContact} />
      </main>

      <Footer contact={contact} onOpenDeck={() => setDeckOpen(true)} />

      {deckOpen && (
        <DeckViewerModal
          contact={contact}
          onClose={() => setDeckOpen(false)}
        />
      )}
    </div>
  );
}
