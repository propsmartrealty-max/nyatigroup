import React, { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  MapPin,
  Quote,
} from 'lucide-react';

interface SectionNavProps {
  onNavigate: (path: string) => void;
}

/* 1. HERO BANNER (.hero-sec) */
export const OgHeroSection: React.FC<SectionNavProps> = ({ onNavigate }) => {
  return (
    <section className="relative h-screen min-h-[620px] max-h-[960px] w-full overflow-hidden bg-[#131313]">
      <img
        src="/images/hero-architecture.jpg"
        alt="Nyati Group — Nyati Codename EQI Tathawade Pune"
        className="w-full h-full object-cover animate-slow-zoom"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/35" />

      {/* Subtle Bottom-Left Flagship Launch Callout + Bottom-Right Media Disclaimer */}
      <div className="absolute bottom-8 sm:bottom-12 inset-x-0 px-5 sm:px-10 max-w-[1400px] mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="block text-[11px] uppercase tracking-[0.24em] text-[#bd9c77] font-semibold mb-1.5">
            Flagship New Launch · West Pune
          </span>
          <h1 className="text-2xl sm:text-4xl font-semibold text-white uppercase tracking-[0.04em] mb-3">
            Nyati Codename EQI — Tathawade
          </h1>
          <a
            href="/projects/nyati-codename-eqi-tathawade/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/projects/nyati-codename-eqi-tathawade/');
            }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#004b85] hover:bg-[#bd9c77] text-white hover:text-[#131313] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
          >
            <span>Explore Tathawade Launch</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <span className="text-[11px] text-white/75 tracking-wider">Artist Impression*</span>
      </div>
    </section>
  );
};

/* 2. WHO WE ARE (.leftRight-imgText-sec.left-img) */
export const WhoWeAreSection: React.FC<SectionNavProps> = ({ onNavigate }) => {
  return (
    <section id="who-we-are" className="py-16 sm:py-24 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
        <div className="grid lg:grid-cols-12 items-center">
          {/* Left Edge-Bleeding Photo */}
          <div className="lg:col-span-6 relative z-10">
            <div className="relative overflow-hidden shadow-lg">
              <img
                src="/images/clubhouse-lounge.jpg"
                alt="Nyati Group architecture and interiors"
                className="w-full h-[360px] sm:h-[460px] object-cover"
              />
              <span className="absolute bottom-3 right-4 text-[11px] text-white/85 bg-black/45 px-2.5 py-0.5">
                Actual Photo*
              </span>
            </div>
          </div>

          {/* Right Offset #f3f4f7 Content Block */}
          <div className="lg:col-span-6 bg-[#f3f4f7] p-8 sm:p-14 lg:pl-20 lg:-ml-10 pt-10 lg:py-16">
            <h2 className="sec--main-title text-3xl sm:text-[2.6rem] text-[#004b85] mb-5">
              WHO WE ARE
            </h2>
            <p className="text-[#2c2c2c] text-sm sm:text-[15px] leading-[1.75] mb-4">
              Established in 1997, Nyati Group is one of India’s most trusted real estate, EPC
              infrastructure, hospitality, and healthcare conglomerates headquartered in Pune.
            </p>
            <p className="text-[#585858] text-sm sm:text-[15px] leading-[1.75] mb-9">
              Guided by unwavering engineering precision and customer-first transparency, we have
              delivered 70+ landmark developments spanning 40+ million sq. ft. for over 15,000 happy
              families—culminating in our newest West Pune landmark, Nyati Codename EQI in
              Tathawade.
            </p>
            <div className="pl-10">
              <a
                href="/projects/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/projects/');
                }}
                className="standard-btn"
              >
                MORE ABOUT US
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* 3. FEATURED PROJECTS — 4-Column Accordion Hover Strip (.featured-projects-sec) */
const FEATURED_SLUGS = [
  'nyati-codename-eqi-tathawade',
  'nyati-emerald-baner',
  'nyati-esteban-undri',
  'nyati-equinox-bavdhan',
];

export const FeaturedProjectsStrip: React.FC<SectionNavProps> = ({ onNavigate }) => {
  const featured = FEATURED_SLUGS.map((s) => PROJECTS.find((p) => p.slug === s)!).filter(Boolean);

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="sec--main-title text-3xl sm:text-[2.6rem] text-[#004b85]">
            FEATURED PROJECTS
          </h2>
          {/* Top-Relevance Pune Micro-Market Quick Links */}
          <div className="flex flex-wrap gap-2 mt-4">
            {[
              { label: 'Tathawade · Codename EQI', href: '/projects/nyati-codename-eqi-tathawade/' },
              { label: 'Baner · Emerald', href: '/projects/nyati-emerald-baner/' },
              { label: 'Bavdhan · Equinox', href: '/projects/nyati-equinox-bavdhan/' },
              { label: 'Dhanori · Era', href: '/projects/nyati-era-dhanori/' },
              { label: 'Undri · Esteban & Exuberance', href: '/projects/nyati-esteban-undri/' },
              { label: 'Kalyani Nagar · Evoque', href: '/projects/nyati-evoque-kalyani-nagar/' },
              { label: 'Kharadi · Enthral', href: '/projects/nyati-enthral-kharadi/' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.href);
                }}
                className="px-3 py-1 bg-[#f3f4f7] hover:bg-[#004b85] text-[#004b85] hover:text-white text-[11px] font-semibold uppercase tracking-wider border border-[#bd9c77]/40 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
        <a
          href="/projects/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/projects/');
          }}
          className="text-xs font-bold uppercase tracking-[0.14em] text-[#886744] hover:text-[#004b85] border-b border-[#886744] pb-1 transition-colors self-start sm:self-auto shrink-0"
        >
          VIEW ALL PROJECTS
        </a>
      </div>

      {/* Flush 4-column Accordion Hover Strip (No status pill badges, matching nyatigroup.com) */}
      <div className="flex flex-col lg:flex-row w-full h-auto lg:h-[520px] overflow-hidden">
        {featured.map((project) => {
          const href = `/projects/${project.slug}/`;
          return (
            <a
              key={project.slug}
              href={href}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(href);
              }}
              className="group relative flex-1 lg:hover:flex-[1.9] transition-all duration-700 ease-out h-[320px] lg:h-full overflow-hidden border-b lg:border-b-0 lg:border-r border-white/25 last:border-r-0"
            >
              <img
                src={project.heroImage}
                alt={`${project.name} ${project.locality}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/45" />

              {/* Top-left Location Pin + Locality */}
              <div className="absolute top-6 left-6 flex items-center gap-1.5 text-white text-xs font-semibold uppercase tracking-[0.14em]">
                <MapPin className="w-3.5 h-3.5 text-[#bd9c77]" />
                <span>{project.locality}</span>
              </div>

              {/* Bottom-left Title + Configuration */}
              <div className="absolute bottom-7 left-6 right-6 text-white">
                <h3 className="text-xl sm:text-2xl font-semibold uppercase tracking-[0.04em] mb-1 group-hover:text-[#bd9c77] transition-colors">
                  {project.name}
                </h3>
                <p className="text-xs sm:text-sm text-white/85">{project.configurations}</p>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
};

/* 4. LUXURY PROJECTS (.home-luxury-projects-sec) */
const LUXURY_SLUGS = [
  'nyati-evania-sadashiv-peth',
  'nyati-evoque-kalyani-nagar',
  'nyati-emblem-sahakar-nagar',
  'nyati-elenor-lulla-nagar',
];

export const LuxuryProjectsSection: React.FC<SectionNavProps> = ({ onNavigate }) => {
  const luxuryList = LUXURY_SLUGS.map((s) => PROJECTS.find((p) => p.slug === s)!).filter(Boolean);
  const [startIdx, setStartIdx] = useState(0);

  const visible = [
    luxuryList[startIdx % luxuryList.length],
    luxuryList[(startIdx + 1) % luxuryList.length],
    luxuryList[(startIdx + 2) % luxuryList.length],
  ];

  return (
    <section className="py-20 sm:py-28 bg-[#131313] text-white relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Luxury Intro */}
          <div className="lg:col-span-4 space-y-6">
            <h2 className="font-serif text-4xl sm:text-[3.25rem] leading-[1.08] tracking-[0.02em] text-[#d89875] uppercase">
              LUXURY <br />
              PROJECTS
            </h2>
            <p className="text-sm sm:text-[15px] text-[#f0e8e0]/85 leading-[1.7]">
              Rare low-density residences in Pune’s most coveted neighborhoods—crafted with bespoke
              materiality, private elevator lobbies, and signature club privileges.
            </p>
            <div className="pt-2">
              <a
                href="/projects/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/projects/');
                }}
                className="luxury-btn"
              >
                EXPLORE NOW
              </a>
            </div>
          </div>

          {/* Right Multi-Card Carousel */}
          <div className="lg:col-span-8">
            <div className="grid sm:grid-cols-3 gap-5">
              {visible.map((item) => {
                const href = `/projects/${item.slug}/`;
                return (
                  <a
                    key={item.slug}
                    href={href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(href);
                    }}
                    className="group relative h-[380px] overflow-hidden border border-[#d89875]/25 block"
                  >
                    <img
                      src={item.heroImage}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                    <div className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.18em] text-[#d89875] font-semibold">
                      {item.locality}
                    </div>
                    <div className="absolute bottom-5 left-5 right-5">
                      <h3 className="font-serif text-xl text-white group-hover:text-[#d89875] transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-xs text-[#f0e8e0]/80 mt-1">{item.configurations}</p>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Prev / Next Square Controls */}
            <div className="flex items-center justify-end gap-2 mt-6">
              <button
                type="button"
                onClick={() => setStartIdx((i) => (i - 1 + luxuryList.length) % luxuryList.length)}
                aria-label="Previous luxury project"
                className="w-11 h-11 border border-[#d89875] text-[#d89875] hover:bg-[#d89875] hover:text-[#131313] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setStartIdx((i) => (i + 1) % luxuryList.length)}
                aria-label="Next luxury project"
                className="w-11 h-11 bg-[#bd9c77] text-[#131313] hover:bg-[#d89875] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* 5. GROUP BUSINESSES (.group-business-sec) */
const BUSINESSES = [
  {
    name: 'Real Estate',
    description:
      'Shaping Pune’s residential and commercial skyline since 1997 with integrated townships, luxury high-rises, and Grade-A IT hubs.',
    stats: [
      { value: '70+', label: 'Projects Delivered' },
      { value: '40+ M', label: 'Sq. Ft. Developed' },
      { value: '15,000+', label: 'Happy Families' },
    ],
    image: '/images/hero-architecture.jpg',
    href: '/projects/',
  },
  {
    name: 'Nyati EPC',
    description:
      'Pan-India Engineering, Procurement & Contracting powerhouse executing airports, universities, industrial plants, and commercial towers.',
    stats: [
      { value: 'Udaipur', label: 'Airport Terminal' },
      { value: 'Symbiosis', label: 'University Campuses' },
      { value: 'Phoenix', label: 'Market City Lucknow' },
    ],
    image: '/images/clubhouse-lounge.jpg',
    href: '/projects/nyati-unitree-yerwada/',
  },
  {
    name: 'Hospitality & Wellbeing',
    description:
      'Creators of The Corinthians Resort & Club in South Pune alongside holistic wellness and healthcare environments.',
    stats: [
      { value: '25+ Acres', label: 'Resort Estate' },
      { value: '5-Star', label: 'Conventions & Spa' },
      { value: 'Since 2005', label: 'Landmark Club' },
    ],
    image: '/images/podium-amenities.jpg',
    href: '/projects/corinthians-resort-club-pune/',
  },
];

export const GroupBusinessesSection: React.FC<SectionNavProps> = ({ onNavigate }) => {
  const [idx, setIdx] = useState(0);
  const current = BUSINESSES[idx];

  return (
    <section id="group-businesses" className="py-20 sm:py-28 bg-white">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
        <h2 className="sec--main-title text-3xl sm:text-[2.6rem] text-[#004b85] mb-10">
          GROUP BUSINESSES
        </h2>

        <div className="grid lg:grid-cols-12 items-stretch bg-[#f3f4f7]">
          {/* Left #f3f4f7 Panel */}
          <div className="lg:col-span-6 p-8 sm:p-14 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#bd9c77] block mb-2">
                0{idx + 1} / 0{BUSINESSES.length}
              </span>
              <h3 className="text-2xl sm:text-3xl font-semibold text-[#004b85] uppercase tracking-wide mb-4">
                {current.name}
              </h3>
              <p className="text-sm sm:text-[15px] text-[#3f3f3f] leading-[1.7] mb-8">
                {current.description}
              </p>

              <div className="grid grid-cols-3 gap-4 border-y border-[#bd9c77]/40 py-5 mb-8">
                {current.stats.map((st) => (
                  <div key={st.label}>
                    <span className="block text-xl sm:text-2xl font-bold text-[#004b85]">
                      {st.value}
                    </span>
                    <span className="block text-[11px] text-[#585858] mt-0.5">{st.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pl-10">
              <a
                href={current.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(current.href);
                }}
                className="standard-btn"
              >
                READ MORE
              </a>
            </div>
          </div>

          {/* Right Image + Bottom-Right Controls */}
          <div className="lg:col-span-6 relative min-h-[340px]">
            <img
              src={current.image}
              alt={current.name}
              className="w-full h-full object-cover min-h-[340px] lg:max-h-[480px]"
            />
            <div className="absolute bottom-5 right-5 flex gap-2">
              <button
                type="button"
                onClick={() => setIdx((i) => (i - 1 + BUSINESSES.length) % BUSINESSES.length)}
                aria-label="Previous business vertical"
                className="w-11 h-11 bg-white/95 text-[#004b85] hover:bg-[#004b85] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIdx((i) => (i + 1) % BUSINESSES.length)}
                aria-label="Next business vertical"
                className="w-11 h-11 bg-[#bd9c77] text-[#131313] hover:bg-[#004b85] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* 6. CHAIRMAN'S QUOTE (.owner-quote-sec) */
export const ChairmanQuoteSection: React.FC = () => {
  return (
    <section id="chairman-quote" className="chairman-gradient py-16 sm:py-24 px-5 sm:px-10">
      <div className="max-w-5xl mx-auto border border-[#bd9c77]/70 p-8 sm:p-14 text-center text-white">
        <Quote className="w-10 h-10 text-white/90 mx-auto mb-6" />
        <blockquote className="text-xl sm:text-3xl lg:text-[2.35rem] font-normal leading-[1.35] mb-8">
          “True landmarks are not measured in concrete alone, but in the enduring trust of the
          families and communities who call them home for generations.”
        </blockquote>
        <div className="text-xs sm:text-sm uppercase tracking-[0.18em] text-[#bd9c77] font-semibold">
          Dr. Nitin Nyati
        </div>
        <div className="text-xs text-white/80 mt-1">
          Chairman &amp; Managing Director, Nyati Group
        </div>
      </div>
    </section>
  );
};

/* 7. OUR CORE VALUES (.core-value-sec) */
const CORE_VALUES = [
  'High Quality Construction',
  'In Sync with Nature',
  'Professional Service',
  'Well Established Community',
  'Absolute Transparency',
];

export const CoreValuesSection: React.FC = () => {
  return (
    <section id="core-values" className="relative py-20 sm:py-28 overflow-hidden">
      <img
        src="/images/podium-amenities.jpg"
        alt="Nyati Group landscaped community backdrop"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/35" />

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-10">
        <div className="bg-white/85 backdrop-blur-md p-8 sm:p-12 grid md:grid-cols-12 gap-8 items-center shadow-2xl">
          {/* Left #bd9c77-bordered Box */}
          <div className="md:col-span-5 border border-[#bd9c77] p-8 flex items-center justify-center text-center min-h-[200px]">
            <h2 className="sec--main-title text-2xl sm:text-[2.1rem] text-[#004b85]">
              OUR CORE <br />
              VALUES
            </h2>
          </div>

          {/* Right 5 Checkmark Values separated by #bd9c77 hairlines */}
          <ul className="md:col-span-7 divide-y divide-[#bd9c77]/50">
            {CORE_VALUES.map((val) => (
              <li
                key={val}
                className="py-3.5 first:pt-0 last:pb-0 flex items-center gap-3.5 text-sm sm:text-base font-medium text-[#242424]"
              >
                <span className="w-6 h-6 rounded-full border border-[#bd9c77] flex items-center justify-center text-[#004b85] shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </span>
                <span>{val}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

/* 8. ENQUIRE NOW FORM (.enquiry-sec) */
export const EnquireNowSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="enquire-now" className="py-20 sm:py-24 bg-white">
      <div className="max-w-[800px] mx-auto px-5 sm:px-8">
        <h2 className="sec--main-title text-3xl sm:text-[2.5rem] text-[#004b85] text-center mb-3">
          ENQUIRE NOW
        </h2>
        <p className="text-center text-sm text-[#585858] mb-10">
          Connect with our relationship desk for Nyati Codename EQI (Tathawade) &amp; our Pune
          portfolio.
        </p>

        {!submitted ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="Full name*"
                className="w-full px-4 py-3.5 bg-[#f3f4f7] text-sm text-[#242424] placeholder:text-[#585858] outline-none focus:ring-1 focus:ring-[#004b85]"
              />
              <div className="flex bg-[#f3f4f7]">
                <span className="px-3.5 py-3.5 text-sm font-medium text-[#004b85] border-r border-black/10">
                  +91
                </span>
                <input
                  type="tel"
                  required
                  placeholder="Phone number*"
                  className="w-full px-4 py-3.5 bg-transparent text-sm text-[#242424] placeholder:text-[#585858] outline-none"
                />
              </div>
            </div>

            <input
              type="email"
              required
              placeholder="Email address*"
              className="w-full px-4 py-3.5 bg-[#f3f4f7] text-sm text-[#242424] placeholder:text-[#585858] outline-none focus:ring-1 focus:ring-[#004b85]"
            />

            <textarea
              rows={3}
              placeholder="Project of interest (e.g., Nyati Codename EQI Tathawade, 3 BHK)..."
              className="w-full px-4 py-3.5 bg-[#f3f4f7] text-sm text-[#242424] placeholder:text-[#585858] outline-none focus:ring-1 focus:ring-[#004b85]"
            />

            <p className="text-[11px] text-[#585858] leading-relaxed text-center">
              By submitting, you authorize Nyati Group &amp; its representatives to contact you via
              call, SMS, WhatsApp, or email overriding DNC/NDNC preferences.
            </p>

            <div className="pt-4 flex justify-center pl-10">
              <button type="submit" className="standard-btn">
                SUBMIT
              </button>
            </div>
          </form>
        ) : (
          <div className="bg-[#f3f4f7] border border-[#bd9c77] p-8 text-center">
            <h3 className="text-xl font-semibold text-[#004b85] uppercase mb-2">
              Enquiry Received
            </h3>
            <p className="text-sm text-[#3f3f3f]">
              Thank you. Our Nyati Group relationship team will reach out shortly.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
