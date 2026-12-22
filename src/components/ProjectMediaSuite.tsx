import React, { useState } from 'react';
import { type ProjectEntity } from '../data/portfolioData';
import {
  ArrowUpRight,
  Compass,
  Download,
  FileText,
  Images,
  Layers,
  LayoutGrid,
  Maximize2,
  X,
} from 'lucide-react';

interface ProjectMediaSuiteProps {
  project: ProjectEntity;
  isLuxuryEdition: boolean;
  onOpenConcierge?: (intent?: string, bhk?: string) => void;
}

export const ProjectMediaSuite: React.FC<ProjectMediaSuiteProps> = ({
  project,
  isLuxuryEdition,
  onOpenConcierge,
}) => {
  const hasMaster = Boolean(project.masterLayoutImage);
  const hasGallery = project.galleryImages.length > 0;
  const hasPlans = Boolean((project.floorPlans && project.floorPlans.length > 0) || project.floorPlanPdf);

  const defaultTab = hasPlans ? 'plans' : hasMaster ? 'master' : 'gallery';
  const [tab, setTab] = useState<'master' | 'gallery' | 'plans'>(defaultTab);
  const [planIdx, setPlanIdx] = useState(0);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  if (!hasMaster && !hasGallery && !hasPlans) return null;

  const activePlan = project.floorPlans?.[planIdx];

  return (
    <section
      id="media-suite"
      className={`py-16 sm:py-20 border-t ${
        isLuxuryEdition
          ? 'bg-[#181818] border-white/10 text-white'
          : 'bg-[#f3f4f7] border-black/5 text-[#242424]'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
        {/* Header + Tab Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#bd9c77] mb-2">
              Official Architectural Assets
            </span>
            <h2
              className={`text-2xl sm:text-3xl font-semibold uppercase ${
                isLuxuryEdition ? 'font-serif text-[#d89875]' : 'text-[#004b85]'
              }`}
            >
              Unit Plans, Master Layout &amp; Gallery
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {hasPlans && (
              <button
                type="button"
                onClick={() => setTab('plans')}
                className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                  tab === 'plans'
                    ? isLuxuryEdition
                      ? 'bg-[#d89875] text-[#131313] border-[#d89875]'
                      : 'bg-[#004b85] text-white border-[#004b85]'
                    : isLuxuryEdition
                    ? 'bg-[#131313] text-white border-white/20 hover:border-[#d89875]'
                    : 'bg-white text-[#242424] border-[#bd9c77]/40 hover:border-[#004b85]'
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>Unit &amp; Floor Plans</span>
              </button>
            )}
            {hasMaster && (
              <button
                type="button"
                onClick={() => setTab('master')}
                className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                  tab === 'master'
                    ? isLuxuryEdition
                      ? 'bg-[#d89875] text-[#131313] border-[#d89875]'
                      : 'bg-[#004b85] text-white border-[#004b85]'
                    : isLuxuryEdition
                    ? 'bg-[#131313] text-white border-white/20 hover:border-[#d89875]'
                    : 'bg-white text-[#242424] border-[#bd9c77]/40 hover:border-[#004b85]'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
                <span>Master Layout</span>
              </button>
            )}
            {hasGallery && (
              <button
                type="button"
                onClick={() => setTab('gallery')}
                className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                  tab === 'gallery'
                    ? isLuxuryEdition
                      ? 'bg-[#d89875] text-[#131313] border-[#d89875]'
                      : 'bg-[#004b85] text-white border-[#004b85]'
                    : isLuxuryEdition
                    ? 'bg-[#131313] text-white border-white/20 hover:border-[#d89875]'
                    : 'bg-white text-[#242424] border-[#bd9c77]/40 hover:border-[#004b85]'
                }`}
              >
                <Images className="w-4 h-4" />
                <span>Gallery ({project.galleryImages.length})</span>
              </button>
            )}
          </div>
        </div>

        {/* Tab 1: Master Layout */}
        {tab === 'master' && project.masterLayoutImage && (
          <div className="bg-white p-3 sm:p-5 border border-[#bd9c77]/40 shadow-md">
            <div className="relative overflow-hidden group">
              <img
                src={project.masterLayoutImage}
                alt={`${project.name} Official Master Layout`}
                className="w-full max-h-[640px] object-contain mx-auto bg-[#f3f4f7]"
              />
              <button
                type="button"
                onClick={() => setLightboxImg(project.masterLayoutImage!)}
                className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-4 py-2 bg-[#004b85] text-white text-xs font-semibold uppercase tracking-wider cursor-pointer hover:bg-[#bd9c77] hover:text-[#131313] transition-colors"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Zoom Master Plan</span>
              </button>
            </div>
          </div>
        )}

        {/* Tab 2: Photo Gallery */}
        {tab === 'gallery' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {project.galleryImages.map((imgUrl, idx) => (
              <button
                type="button"
                key={imgUrl}
                onClick={() => setLightboxImg(imgUrl)}
                className="group relative h-64 overflow-hidden border border-[#bd9c77]/30 cursor-pointer text-left"
              >
                <img
                  src={imgUrl}
                  alt={`${project.name} gallery view ${idx + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors flex items-end p-4">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity text-xs font-semibold uppercase tracking-wider text-white bg-[#004b85] px-3 py-1">
                    View Fullscreen
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Tab 3: Complete Unit Plans, Configuration Matrix, Interactive Blueprint & PDF */}
        {tab === 'plans' && (
          <div className="space-y-8">
            {/* Configuration Comparison Matrix */}
            {project.floorPlans && project.floorPlans.length > 0 && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {project.floorPlans.map((fp, idx) => {
                  const isSelected = idx === planIdx;
                  return (
                    <button
                      type="button"
                      key={fp.label}
                      onClick={() => setPlanIdx(idx)}
                      className={`p-5 text-left border-t-2 transition-all cursor-pointer ${
                        isSelected
                          ? isLuxuryEdition
                            ? 'bg-[#131313] border-[#d89875] ring-1 ring-[#d89875]/60'
                            : 'bg-[#004b85] text-white border-[#bd9c77] shadow-md'
                          : isLuxuryEdition
                          ? 'bg-[#131313]/70 border-white/15 hover:border-[#d89875]/60'
                          : 'bg-white border-[#bd9c77]/40 hover:border-[#004b85]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span
                          className={`text-xl font-bold uppercase ${
                            isSelected
                              ? isLuxuryEdition
                                ? 'text-[#d89875]'
                                : 'text-white'
                              : isLuxuryEdition
                              ? 'text-white'
                              : 'text-[#004b85]'
                          }`}
                        >
                          {fp.label}
                        </span>
                        <span
                          className={`text-[10px] font-mono uppercase px-2 py-0.5 ${
                            isSelected
                              ? 'bg-[#bd9c77] text-[#131313] font-bold'
                              : 'bg-[#f3f4f7] text-[#585858]'
                          }`}
                        >
                          {fp.tier}
                        </span>
                      </div>
                      <div
                        className={`text-xs space-y-1 ${
                          isSelected
                            ? isLuxuryEdition
                              ? 'text-white/85'
                              : 'text-white/90'
                            : isLuxuryEdition
                            ? 'text-white/70'
                            : 'text-[#585858]'
                        }`}
                      >
                        <div>
                          Carpet: <strong>{fp.carpetArea}</strong> · Deck: <strong>{fp.balconyArea}</strong>
                        </div>
                        <div>Facing: {fp.facing}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Selected Unit Plan Details + Interactive SVG Architectural Blueprint */}
            {activePlan && (
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 bg-white p-7 border-t-2 border-[#bd9c77] text-[#242424] space-y-5 shadow-sm">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#bd9c77]">
                      {activePlan.tier}
                    </span>
                    <h3 className="text-2xl font-semibold text-[#004b85] uppercase mt-1">
                      {activePlan.label} Unit Plan
                    </h3>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="p-3 bg-[#f3f4f7]">
                      <span className="block text-[10px] uppercase text-[#585858]">Carpet</span>
                      <span className="text-sm sm:text-base font-bold text-[#004b85]">
                        {activePlan.carpetArea}
                      </span>
                    </div>
                    <div className="p-3 bg-[#f3f4f7]">
                      <span className="block text-[10px] uppercase text-[#585858]">Deck</span>
                      <span className="text-sm sm:text-base font-bold text-[#004b85]">
                        {activePlan.balconyArea}
                      </span>
                    </div>
                    <div className="p-3 bg-[#f3f4f7]">
                      <span className="block text-[10px] uppercase text-[#585858]">Usable</span>
                      <span className="text-sm sm:text-base font-bold text-[#886744]">
                        {activePlan.totalUsable ?? activePlan.carpetArea}
                      </span>
                    </div>
                  </div>

                  <div className="text-sm text-[#3f3f3f]">
                    <strong>Orientation:</strong> {activePlan.facing}
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 font-mono text-xs pt-2 border-t border-black/10">
                    <div>
                      <span className="text-[#585858] block text-[10px]">LIVING &amp; DINING</span>
                      <strong className="text-[#004b85]">{activePlan.rooms.living}</strong>
                    </div>
                    <div>
                      <span className="text-[#585858] block text-[10px]">MASTER SUITE</span>
                      <strong className="text-[#004b85]">{activePlan.rooms.master}</strong>
                    </div>
                    <div>
                      <span className="text-[#585858] block text-[10px]">KITCHEN</span>
                      <strong className="text-[#004b85]">{activePlan.rooms.kitchen}</strong>
                    </div>
                    <div>
                      <span className="text-[#585858] block text-[10px]">PRIVATE DECK</span>
                      <strong className="text-[#004b85]">{activePlan.rooms.deck}</strong>
                    </div>
                  </div>

                  {onOpenConcierge && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenConcierge(
                          `${project.name} — ${activePlan.label} Unit Plan & Cost Sheet`,
                          activePlan.label,
                        )
                      }
                      className="w-full inline-flex items-center justify-center gap-2 py-3 bg-[#004b85] hover:bg-[#bd9c77] text-white hover:text-[#131313] text-xs font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer"
                    >
                      <span>Request {activePlan.label} Cost Sheet</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Interactive SVG Architectural Unit Blueprint */}
                <div className="lg:col-span-7 bg-[#004b85] text-white p-5 sm:p-7 shadow-md">
                  <div className="flex items-center justify-between border-b border-white/20 pb-3 mb-4">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#bd9c77]">
                        Schematic Unit Blueprint
                      </span>
                      <h4 className="text-lg font-semibold uppercase">
                        {project.name} · {activePlan.label} ({activePlan.carpetArea})
                      </h4>
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs">
                      <Compass className="w-4 h-4 text-[#bd9c77]" /> NORTH ↑
                    </span>
                  </div>

                  <svg
                    viewBox="0 0 520 340"
                    className="w-full h-auto"
                    role="img"
                    aria-label={`${project.name} ${activePlan.label} architectural unit plan`}
                  >
                    <defs>
                      <pattern id="unitBpGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path
                          d="M 20 0 L 0 0 0 20"
                          fill="none"
                          stroke="rgba(255,255,255,0.12)"
                          strokeWidth="0.6"
                        />
                      </pattern>
                    </defs>
                    <rect width="520" height="340" fill="url(#unitBpGrid)" />
                    <rect
                      x="24"
                      y="24"
                      width="472"
                      height="292"
                      fill="rgba(0,40,102,0.55)"
                      stroke="#bd9c77"
                      strokeWidth="2"
                    />
                    <rect
                      x="32"
                      y="32"
                      width="210"
                      height="175"
                      fill="rgba(255,255,255,0.06)"
                      stroke="#ffffff"
                      strokeOpacity="0.55"
                    />
                    <text x="137" y="108" textAnchor="middle" fill="#ffffff" fontSize="11" fontFamily="Montserrat">
                      LIVING &amp; DINING
                    </text>
                    <text x="137" y="126" textAnchor="middle" fill="#bd9c77" fontSize="10" fontFamily="JetBrains Mono">
                      {activePlan.rooms.living}
                    </text>

                    <rect
                      x="32"
                      y="213"
                      width="210"
                      height="95"
                      fill="rgba(189,156,119,0.18)"
                      stroke="#bd9c77"
                      strokeDasharray="4 3"
                    />
                    <text x="137" y="256" textAnchor="middle" fill="#ffffff" fontSize="11" fontFamily="Montserrat">
                      PRIVATE DECK
                    </text>
                    <text x="137" y="274" textAnchor="middle" fill="#bd9c77" fontSize="10" fontFamily="JetBrains Mono">
                      {activePlan.rooms.deck}
                    </text>

                    <rect
                      x="248"
                      y="32"
                      width="115"
                      height="110"
                      fill="rgba(255,255,255,0.04)"
                      stroke="#ffffff"
                      strokeOpacity="0.45"
                    />
                    <text x="305" y="82" textAnchor="middle" fill="#ffffff" fontSize="10" fontFamily="Montserrat">
                      KITCHEN &amp; DRY
                    </text>
                    <text x="305" y="98" textAnchor="middle" fill="#e5e7eb" fontSize="9.5" fontFamily="JetBrains Mono">
                      {activePlan.rooms.kitchen}
                    </text>

                    <rect
                      x="369"
                      y="32"
                      width="119"
                      height="140"
                      fill="rgba(255,255,255,0.06)"
                      stroke="#bd9c77"
                    />
                    <text x="428" y="96" textAnchor="middle" fill="#ffffff" fontSize="10" fontFamily="Montserrat">
                      MASTER SUITE
                    </text>
                    <text x="428" y="112" textAnchor="middle" fill="#bd9c77" fontSize="9.5" fontFamily="JetBrains Mono">
                      {activePlan.rooms.master}
                    </text>

                    <rect
                      x="248"
                      y="148"
                      width="115"
                      height="160"
                      fill="rgba(255,255,255,0.04)"
                      stroke="#ffffff"
                      strokeOpacity="0.45"
                    />
                    <text x="305" y="222" textAnchor="middle" fill="#ffffff" fontSize="10" fontFamily="Montserrat">
                      BEDROOM 02
                    </text>
                    <text x="305" y="238" textAnchor="middle" fill="#e5e7eb" fontSize="9.5" fontFamily="JetBrains Mono">
                      {activePlan.rooms.bed2}
                    </text>

                    <rect
                      x="369"
                      y="178"
                      width="119"
                      height="130"
                      fill="rgba(255,255,255,0.04)"
                      stroke="#ffffff"
                      strokeOpacity="0.45"
                    />
                    <text x="428" y="232" textAnchor="middle" fill="#ffffff" fontSize="10" fontFamily="Montserrat">
                      {activePlan.rooms.bed4
                        ? 'BED 03 & BED 04 WING'
                        : activePlan.rooms.bed3
                        ? 'BEDROOM 03'
                        : 'FOYER & BATH'}
                    </text>
                    <text x="428" y="249" textAnchor="middle" fill="#e5e7eb" fontSize="9.5" fontFamily="JetBrains Mono">
                      {activePlan.rooms.bed3 ?? 'EN-SUITE'}
                    </text>
                  </svg>
                </div>
              </div>
            )}

            {/* Official 2026 Floor Plan PDF Viewer */}
            {project.floorPlanPdf && (
              <div className="bg-white border border-[#bd9c77]/40 shadow-md p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-4 border-b border-black/10">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-[#004b85]" />
                    <div>
                      <h3 className="text-base font-semibold text-[#004b85] uppercase">
                        Official 2026 Floor Plans — {project.name}
                      </h3>
                      <p className="text-xs text-[#585858]">
                        Complete tower-wise &amp; unit-wise architectural drawings from Nyati Group
                      </p>
                    </div>
                  </div>
                  <a
                    href={project.floorPlanPdf}
                    download
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#004b85] hover:bg-[#bd9c77] text-white hover:text-[#131313] text-xs font-semibold uppercase tracking-[0.14em] transition-colors shrink-0"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Floor Plans PDF</span>
                  </a>
                </div>
                <iframe
                  src={`${project.floorPlanPdf}#view=FitH`}
                  title={`${project.name} Official Floor Plans PDF`}
                  className="w-full h-[560px] bg-[#f3f4f7] border border-black/10"
                />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-[120] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxImg(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxImg(null)}
            aria-label="Close image preview"
            className="absolute top-5 right-5 w-11 h-11 bg-[#bd9c77] text-[#131313] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightboxImg}
            alt="Expanded architectural view"
            className="max-w-full max-h-[88vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};
