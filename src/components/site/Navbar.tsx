import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogoMark } from '../BrandLogo';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<{ onOpenDeck?: () => void }> = ({ onOpenDeck }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      const scrollPos = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(NAV_LINKS[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`no-print sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] shadow-[0_4px_20px_-14px_rgba(16,29,56,0.2)]'
          : 'bg-white border-b border-[#EBF0F6]'
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex items-center gap-2.5 shrink-0 whitespace-nowrap"
        >
          <BrandLogoMark size={32} variant="color" />
          <span className="font-heading text-[14.5px] sm:text-[15.5px] font-bold tracking-[0.03em] text-[#101D38]">
            SATISH DIGITAL SERVICES
          </span>
        </a>

        {/* Zone 2: Desktop Single-Line Nav Links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className={`text-[13.5px] font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  isActive
                    ? 'text-[#101D38] border-[#2563EB] font-semibold'
                    : 'text-[#556275] border-transparent hover:text-[#101D38]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          {onOpenDeck && (
            <button
              onClick={onOpenDeck}
              className="hidden sm:inline-flex items-center px-4 py-2 text-[12.5px] font-semibold text-white bg-[#101D38] hover:bg-[#1E335C] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              18-Page Deck
            </button>
          )}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="lg:hidden w-10 h-10 rounded-lg border border-[#DDE4EE] flex items-center justify-center text-[#101D38] hover:bg-[#F3F6FA] cursor-pointer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-[#E2E8F0] px-5 py-4 space-y-1 shadow-lg">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className={`block px-3 py-2.5 rounded-lg text-[14px] font-medium transition-colors ${
                  isActive
                    ? 'bg-[#F3F6FA] text-[#2563EB] font-semibold'
                    : 'text-[#202938] hover:bg-[#F3F6FA]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          {onOpenDeck && (
            <button
              onClick={() => {
                setMenuOpen(false);
                onOpenDeck();
              }}
              className="w-full mt-2 py-3 rounded-lg bg-[#101D38] text-white text-[13.5px] font-semibold cursor-pointer"
            >
              Open 18-Page PDF / PPTX Deck
            </button>
          )}
        </div>
      )}
    </header>
  );
};
