import React, { useEffect, useState } from 'react';
import { Home, X, ArrowUpRight, ChevronRight, MessageCircle, Phone } from 'lucide-react';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenConcierge: (intent?: string, bhk?: string) => void;
}

interface MenuColumn {
  id: string;
  title: string;
  image: string;
  directHref?: string;
  links?: { label: string; href: string }[];
}

const MENU_COLUMNS: MenuColumn[] = [
  {
    id: 'about',
    title: 'ABOUT US',
    image: '/images/clubhouse-lounge.jpg',
    links: [
      { label: 'About Nyati Group', href: '/#pillars' },
      { label: 'Residential Townships', href: '/projects/' },
      { label: 'Luxury Collection', href: '/projects/nyati-evania-sadashiv-peth/' },
      { label: 'Commercial Spaces', href: '/projects/nyati-enthral-kharadi/' },
      { label: 'Core Ethos', href: '/#enquire-now' },
    ],
  },
  {
    id: 'projects',
    title: 'PROJECTS',
    image: '/images/hero-architecture.jpg',
    links: [
      { label: 'Nyati Codename EQI (Tathawade)', href: '/projects/nyati-codename-eqi-tathawade/' },
      { label: 'All Projects Directory', href: '/projects/' },
      { label: 'Nyati Emerald (Baner)', href: '/projects/nyati-emerald-baner/' },
      { label: 'Nyati Equinox (Bavdhan)', href: '/projects/nyati-equinox-bavdhan/' },
      { label: 'Commercial & IT Parks', href: '/projects/nyati-enthral-kharadi/' },
    ],
  },
  {
    id: 'luxury',
    title: 'LUXURY PROJECTS',
    image: '/images/luxury-interior.jpg',
    links: [
      { label: 'Nyati Evania (Sadashiv Peth)', href: '/projects/nyati-evania-sadashiv-peth/' },
      { label: 'Nyati Evoque (Kalyani Nagar)', href: '/projects/nyati-evoque-kalyani-nagar/' },
      { label: 'Nyati Emblem (Sahakar Nagar)', href: '/projects/nyati-emblem-sahakar-nagar/' },
      { label: 'Nyati Elenor (Lulla Nagar)', href: '/projects/nyati-elenor-lulla-nagar/' },
    ],
  },
  {
    id: 'media',
    title: 'GUIDES & FAQS',
    image: '/images/podium-amenities.jpg',
    links: [
      { label: 'Pune Real Estate Blogs', href: '/guides/' },
      { label: 'Tathawade vs Baner 2026', href: '/guides/tathawade-vs-hinjawadi-baner-investment-2026/' },
      { label: 'Nyati County Undri Guide', href: '/guides/nyati-county-undri-township-guide/' },
      { label: 'MahaRERA Checklist', href: '/guides/maharera-checklist-pune-homebuyers/' },
      { label: 'Complete FAQ Directory', href: '/faqs/' },
    ],
  },
  {
    id: 'contact',
    title: 'CONTACT US',
    image: '/images/hero-architecture.jpg',
    directHref: '/#enquire-now',
  },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPath,
  onNavigate,
  onOpenConcierge,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCol, setActiveCol] = useState<string>('projects');

  const isHomeHero = currentPath === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [currentPath]);

  const solidHeader = scrolled || !isHomeHero;

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    setMenuOpen(false);
    if (path.startsWith('/#')) {
      const hash = path.slice(1);
      if (currentPath === '/') {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      onNavigate('/');
      setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 140);
      return;
    }
    onNavigate(path);
  };

  return (
    <>
      {/* Minimalist nyatigroup.com Fixed Header: Logo left, 3-line Hamburger right */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          solidHeader
            ? 'bg-white border-b border-[#eeeeee] py-3.5 shadow-sm'
            : 'bg-gradient-to-b from-black/60 to-transparent py-5'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-10 flex items-center justify-between">
          {/* Nyati Group Original Logo */}
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className="flex items-center group"
            aria-label="Nyati Group Home"
          >
            <img
              src={solidHeader ? '/images/logo/logo.png' : '/images/logo/white_logo.png'}
              alt="Nyati Group"
              className="h-9 sm:h-11 w-auto object-contain transition-opacity duration-300"
            />
          </a>

          {/* Right Controls: Creative Quick Links + Signature 3-line Hamburger */}
          <div className="flex items-center gap-6">
            <nav className="hidden lg:flex items-center gap-6" aria-label="Primary quick links">
              {[
                { label: 'Tathawade EQI', href: '/projects/nyati-codename-eqi-tathawade/' },
                { label: 'All 31 Projects', href: '/projects/' },
                { label: 'Guides & Blogs', href: '/guides/' },
                { label: 'FAQs', href: '/faqs/' },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLink(e, item.href)}
                  className={`text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                    solidHeader
                      ? 'text-[#004b85] hover:text-[#bd9c77]'
                      : 'text-white/90 hover:text-[#bd9c77]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href="https://wa.me/917264000081?text=Hi%2C%20I%20would%20like%20details%20about%20Nyati%20Group%20Pune%20projects."
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] font-semibold px-3.5 py-2 bg-[#25D366] hover:bg-[#1ebe5d] text-[#071b33] transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => onOpenConcierge('Enquire Now — Nyati Group Pune')}
              className={`hidden md:inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] font-semibold px-3.5 py-2 border transition-colors cursor-pointer ${
                solidHeader
                  ? 'border-[#bd9c77] text-[#004b85] hover:bg-[#004b85] hover:text-white hover:border-[#004b85]'
                  : 'border-[#bd9c77] bg-[#bd9c77] text-[#071b33] hover:bg-white hover:border-white'
              }`}
            >
              <span>Enquire Now</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="min-w-[44px] min-h-[44px] p-2.5 flex flex-col items-center justify-center gap-[6px] cursor-pointer group"
            >
              <span
                className={`block w-7 h-[2px] transition-all group-hover:w-8 ${
                  solidHeader ? 'bg-[#004b85]' : 'bg-white'
                }`}
              />
              <span
                className={`block w-7 h-[2px] transition-all ${
                  solidHeader ? 'bg-[#004b85]' : 'bg-white'
                }`}
              />
              <span
                className={`block w-5 h-[2px] ml-auto transition-all group-hover:w-7 ${
                  solidHeader ? 'bg-[#004b85]' : 'bg-white'
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen 5-Column Vertical Split-Panel Menu Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-[100] bg-[#131313] text-white flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Nyati Group Navigation Menu"
        >
          {/* Top Bar inside Overlay: #bd9c77 Home & Close square buttons */}
          <div className="absolute top-5 left-5 right-5 z-20 flex items-center justify-between pointer-events-none">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              aria-label="Go to Home"
              className="pointer-events-auto w-11 h-11 bg-[#bd9c77] hover:bg-[#d89875] text-[#131313] flex items-center justify-center transition-colors"
            >
              <Home className="w-5 h-5" />
            </a>
            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="pointer-events-auto w-11 h-11 bg-[#bd9c77] hover:bg-[#d89875] text-[#131313] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 5 Vertical Photo Columns */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-5 h-full overflow-y-auto lg:overflow-hidden">
            {MENU_COLUMNS.map((col) => {
              const isExpanded = activeCol === col.id;
              return (
                <div
                  key={col.id}
                  onMouseEnter={() => setActiveCol(col.id)}
                  onClick={() => {
                    if (col.directHref) {
                      setMenuOpen(false);
                      onOpenConcierge('Enquire Now — Nyati Group');
                    } else {
                      setActiveCol(col.id);
                    }
                  }}
                  className={`relative border-b lg:border-b-0 lg:border-r border-white/15 flex flex-col justify-end p-7 sm:p-8 transition-all duration-500 cursor-pointer overflow-hidden ${
                    isExpanded ? 'bg-black/40' : 'bg-black/75'
                  }`}
                >
                  <img
                    src={col.image}
                    alt={col.title}
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 -z-10 ${
                      isExpanded ? 'scale-105 opacity-45' : 'opacity-20 grayscale'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/60 -z-10" />

                  <div className="relative z-10">
                    <span className="block text-xs tracking-[0.22em] text-[#bd9c77] font-semibold mb-2">
                      {col.title}
                    </span>

                    {col.links && (
                      <ul
                        className={`space-y-2.5 mt-4 transition-all duration-300 ${
                          isExpanded ? 'opacity-100 max-h-96' : 'opacity-65 lg:opacity-40 max-h-96'
                        }`}
                      >
                        {col.links.map((item) => (
                          <li key={item.label}>
                            <a
                              href={item.href}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleLink(e, item.href);
                              }}
                              className="inline-flex items-center gap-1.5 text-sm text-white/90 hover:text-[#d89875] transition-colors"
                            >
                              <ChevronRight className="w-3.5 h-3.5 text-[#bd9c77]" />
                              <span>{item.label}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}

                    {col.directHref && (
                      <div className="mt-4 space-y-2.5">
                        <a
                          href="https://wa.me/917264000081?text=Hi%2C%20I%20would%20like%20details%20about%20Nyati%20Group%20Pune%20projects."
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-[#071b33] text-xs font-bold uppercase tracking-[0.14em] transition-colors"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>WhatsApp Enquiry</span>
                        </a>
                        <a
                          href="tel:+917264000081"
                          onClick={(e) => e.stopPropagation()}
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-white/30 hover:border-[#bd9c77] text-white text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#bd9c77]" />
                          <span>+91 726 400 0081</span>
                        </a>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setMenuOpen(false);
                            onOpenConcierge('Enquire Now — Nyati Group');
                          }}
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#bd9c77] hover:bg-[#d89875] text-[#131313] text-xs font-bold uppercase tracking-[0.14em] cursor-pointer transition-colors"
                        >
                          <span>Enquire Online</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
};
