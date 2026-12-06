import { FormEvent, useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Bookmark, Maximize2, Plus } from 'lucide-react';
import {
  ARCHIVE_METRICS,
  DESIGN_PROJECTS,
  HERO_PORTRAIT_URL,
  INITIAL_PHOTO_MOMENTS,
} from './data/portfolioData';
import { DesignProject, MomentCategory, PhotoMoment } from './types/portfolio';
import { ResilientImage } from './components/ResilientImage';
import { LightboxModal } from './components/LightboxModal';
import { ProjectDrawerModal } from './components/ProjectDrawerModal';
import { AddMomentModal } from './components/AddMomentModal';

type FilterValue = 'all' | MomentCategory | 'saved';

const STORAGE_MOMENTS_KEY = 'frame_form_custom_moments_v1';
const STORAGE_SAVED_KEY = 'frame_form_saved_ids_v1';

const FILTER_OPTIONS: Array<{ value: FilterValue; label: string }> = [
  { value: 'all', label: 'All Moments' },
  { value: 'portrait', label: 'Portraits' },
  { value: 'street', label: 'Street' },
  { value: 'landscape', label: 'Landscape' },
  { value: 'architecture', label: 'Architecture' },
  { value: 'saved', label: 'Saved' },
];

export default function App() {
  const [customMoments, setCustomMoments] = useState<PhotoMoment[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_MOMENTS_KEY);
      return raw ? (JSON.parse(raw) as PhotoMoment[]) : [];
    } catch {
      return [];
    }
  });

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_SAVED_KEY);
      return raw ? (JSON.parse(raw) as string[]) : ['moment-golden-hour-gulal'];
    } catch {
      return ['moment-golden-hour-gulal'];
    }
  });

  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const [selectedMoment, setSelectedMoment] = useState<PhotoMoment | null>(null);
  const [selectedProject, setSelectedProject] = useState<DesignProject | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('Editorial Photography');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_MOMENTS_KEY, JSON.stringify(customMoments));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [customMoments]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [savedIds]);

  const allMoments = useMemo(
    () => [...customMoments, ...INITIAL_PHOTO_MOMENTS],
    [customMoments]
  );

  const filteredMoments = useMemo(() => {
    if (activeFilter === 'all') return allMoments;
    if (activeFilter === 'saved') {
      return allMoments.filter((m) => savedIds.includes(m.id));
    }
    return allMoments.filter((m) => m.category === activeFilter);
  }, [allMoments, activeFilter, savedIds]);

  const featuredMoment = allMoments.find(
    (m) => m.id === 'moment-golden-hour-gulal'
  ) || allMoments[0];

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddMoment = (newMoment: PhotoMoment) => {
    setCustomMoments((prev) => [newMoment, ...prev]);
    setActiveFilter('all');
  };

  const handleInquirySubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!inquiryName.trim() || !inquiryEmail.trim()) return;
    setInquirySubmitted(true);
    setInquiryName('');
    setInquiryEmail('');
    setInquiryMessage('');
  };

  return (
    <div className="min-h-screen bg-[#080809] text-[#F5F5F7]">
      {/* Top Bar Contract: Exactly 3 Zones */}
      <header className="sticky top-0 z-40 bg-[#080809]/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#top"
            className="font-serif italic text-2xl tracking-tight text-[#F5F5F7] whitespace-nowrap shrink-0"
          >
            Frame &amp; Form
          </a>

          {/* Zone 2: 4 Single-line Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A1A1AA]"
          >
            <a
              href="#moments"
              className="hover:text-[#F5F5F7] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Moments
            </a>
            <a
              href="#projects"
              className="hover:text-[#F5F5F7] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Design Projects
            </a>
            <a
              href="#field-notes"
              className="hover:text-[#F5F5F7] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Field Notes
            </a>
            <a
              href="#contact"
              className="hover:text-[#F5F5F7] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              About
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center px-4 py-2 rounded-lg bg-[#F2B705] text-[#080809] text-xs font-semibold hover:bg-[#eab308] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Commission Work
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero Section: Balanced 2-Column Split */}
        <section className="max-w-7xl mx-auto px-6 lg:px-10 pt-12 pb-16 lg:pt-20 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left Column: Editorial Typography & Primary Action */}
            <div className="lg:col-span-7 flex flex-col justify-between py-2">
              <div>
                <p className="text-xs font-medium text-[#A1A1AA]">
                  Personal Monograph · Photography &amp; Digital Design
                </p>

                <h1
                  className="mt-5 font-semibold tracking-tight text-[#F5F5F7] text-balance leading-[1.06]"
                  style={{ fontSize: 'clamp(2.4rem, 4.4vw, 4.15rem)' }}
                >
                  Moments remembered in light, shaped with{' '}
                  <span className="font-serif italic font-medium text-[#F2B705]">
                    intentional
                  </span>{' '}
                  design.
                </h1>

                <p className="mt-6 text-base text-[#B4B4BC] leading-relaxed max-w-[54ch]">
                  A living visual archive pairing spontaneous portraits and quiet
                  street frames with Swiss-grid editorial systems and darkroom-first
                  digital products.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-5">
                  <a
                    href="#moments"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#F2B705] text-[#080809] text-sm font-semibold hover:bg-[#eab308] transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>Explore Moments</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F5F7] border-b border-white/25 pb-1 hover:border-[#F2B705] hover:text-[#F2B705] transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>View Design Projects</span>
                  </a>
                </div>
              </div>

              {/* Quiet Editorial Note anchored cleanly at bottom of left column */}
              <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#A1A1AA]">
                <span>Featured Frame · Golden Hour Gulal, March 2025</span>
                <span className="font-mono tabular-nums text-[#71717A]">
                  35mm · f/2.0 · 1/500s · ISO 100
                </span>
              </div>
            </div>

            {/* Right Column: Attached User Portrait Moment at Matching Height */}
            <div className="lg:col-span-5 flex">
              <button
                type="button"
                onClick={() => featuredMoment && setSelectedMoment(featuredMoment)}
                className="group relative w-full min-h-[420px] lg:min-h-[540px] rounded-2xl overflow-hidden border border-white/12 bg-[#121215] text-left cursor-pointer focus-visible:outline-2"
                aria-label="Open featured photograph Golden Hour Gulal in lightbox"
              >
                <ResilientImage
                  src={HERO_PORTRAIT_URL}
                  alt="Outdoor golden hour portrait with yellow and red festival gulal powder against sunlit greenery"
                  title="Golden Hour Gulal"
                  className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#D4D4D8]">
                      Portrait &amp; Color · March 14, 2025
                    </p>
                    <p className="font-serif italic text-2xl text-[#F5F5F7] mt-1">
                      Golden Hour Gulal
                    </p>
                  </div>
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/70 border border-white/20 text-[#F5F5F7] group-hover:bg-[#F2B705] group-hover:text-[#080809] group-hover:border-[#F2B705] transition-colors duration-150 shrink-0">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </div>
              </button>
            </div>
          </div>

          {/* Full-Width 4-Column Archive Metrics Strip below Hero Split */}
          <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-8">
            {ARCHIVE_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <div className="font-mono tabular-nums text-2xl md:text-3xl font-medium text-[#F5F5F7]">
                  {metric.value}
                </div>
                <div className="text-sm font-medium text-[#D4D4D8]">
                  {metric.label}
                </div>
                <div className="text-xs text-[#71717A]">{metric.context}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Subtle Editorial Marquee Divider */}
        <div
          className="border-y border-white/10 bg-[#0C0C0E] py-3.5 overflow-hidden select-none"
          aria-hidden="true"
        >
          <div className="animate-marquee text-xs tracking-wide text-[#71717A]">
            <span className="px-6">
              remembered light · editorial portraits · spatial interfaces · tactile typography · field notes · natural grain
            </span>
            <span className="px-6">
              remembered light · editorial portraits · spatial interfaces · tactile typography · field notes · natural grain
            </span>
            <span className="px-6">
              remembered light · editorial portraits · spatial interfaces · tactile typography · field notes · natural grain
            </span>
          </div>
        </div>

        {/* Section 1: Remembered Photography Moments (Bento Grid + Filter + Upload) */}
        <section id="moments" className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-medium text-[#A1A1AA]">
                01. Photography Archive
              </p>
              <h2 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight text-[#F5F5F7] text-balance">
                Remembered Moments
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Interactive Filter Controls */}
              <div
                className="flex flex-wrap items-center gap-1 p-1 bg-[#121215] border border-white/10 rounded-lg"
                role="group"
                aria-label="Filter photography moments"
              >
                {FILTER_OPTIONS.map((option) => {
                  const isActive = activeFilter === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setActiveFilter(option.value)}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#F2B705] text-[#080809]'
                          : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                      }`}
                    >
                      {option.label}
                      {option.value === 'saved' && (
                        <span className="ml-1.5 font-mono tabular-nums">
                          ({savedIds.length})
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setIsAddModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-white/15 bg-[#121215] text-xs font-medium text-[#F5F5F7] hover:border-[#F2B705] hover:text-[#F2B705] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Moment</span>
              </button>
            </div>
          </div>

          {filteredMoments.length === 0 ? (
            <div className="mt-12 rounded-2xl border border-white/10 bg-[#0D0D10] p-12 text-center">
              <p className="font-serif italic text-2xl text-[#F5F5F7]">
                No moments in this selection yet
              </p>
              <p className="text-sm text-[#A1A1AA] mt-2">
                Save a frame from the lightbox or add a new photograph to this collection.
              </p>
              <button
                type="button"
                onClick={() => setActiveFilter('all')}
                className="mt-5 px-4 py-2 rounded-lg bg-[#F2B705] text-[#080809] text-xs font-semibold cursor-pointer"
              >
                Show All Moments
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
              {filteredMoments.map((moment, idx) => {
                const isLeadBento = activeFilter === 'all' && idx === 0;
                const isSaved = savedIds.includes(moment.id);

                return (
                  <article
                    key={moment.id}
                    className={`group relative rounded-2xl overflow-hidden border border-white/10 bg-[#121215] ${
                      isLeadBento ? 'md:col-span-2 md:row-span-2' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedMoment(moment)}
                      className="w-full h-full text-left cursor-pointer block relative"
                      aria-label={`Inspect photograph ${moment.title}`}
                    >
                      <ResilientImage
                        src={moment.imageUrl}
                        alt={moment.title}
                        title={moment.title}
                        className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                          moment.category === 'portrait' ? 'object-top' : 'object-center'
                        }`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/30 to-transparent" />

                      <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-xs text-[#D4D4D8]">
                            <span>{moment.categoryLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span>{moment.date}</span>
                          </div>
                          <h3
                            className={`font-serif italic text-[#F5F5F7] mt-1 truncate ${
                              isLeadBento ? 'text-3xl' : 'text-2xl'
                            }`}
                          >
                            {moment.title}
                          </h3>
                          <p className="text-xs text-[#A1A1AA] mt-0.5 truncate">
                            {moment.location}
                          </p>
                        </div>

                        <span className="font-mono tabular-nums text-xs text-[#D4D4D8] shrink-0">
                          {moment.exif.focalLength} · {moment.exif.aperture}
                        </span>
                      </div>
                    </button>

                    {/* Subtle Save Action */}
                    <button
                      type="button"
                      onClick={() => handleToggleSave(moment.id)}
                      aria-label={
                        isSaved
                          ? `Remove ${moment.title} from saved moments`
                          : `Save ${moment.title}`
                      }
                      className={`absolute top-4 right-4 z-10 inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors duration-150 cursor-pointer ${
                        isSaved
                          ? 'bg-[#F2B705] border-[#F2B705] text-[#080809]'
                          : 'bg-black/65 border-white/15 text-[#F5F5F7] hover:border-[#F2B705]'
                      }`}
                    >
                      <Bookmark
                        className="w-4 h-4"
                        fill={isSaved ? 'currentColor' : 'none'}
                      />
                    </button>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Section 2: Best Design Projects */}
        <section
          id="projects"
          className="border-t border-white/10 bg-[#0B0B0D] py-20"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p className="text-xs font-medium text-[#A1A1AA]">
                  02. Selected Design Craft
                </p>
                <h2 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight text-[#F5F5F7] text-balance">
                  Best Design Projects
                </h2>
              </div>
              <p className="text-sm text-[#A1A1AA] max-w-md">
                Digital systems, editorial monographs, and spatial identities engineered
                around clarity and quiet typographic precision.
              </p>
            </div>

            <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
              {DESIGN_PROJECTS.map((project) => (
                <article
                  key={project.id}
                  className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  <div className="lg:col-span-5">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="group w-full overflow-hidden rounded-2xl border border-white/10 bg-[#121215] aspect-[16/10] block cursor-pointer"
                      aria-label={`Open case study for ${project.title}`}
                    >
                      <ResilientImage
                        src={project.imageUrl}
                        alt={project.title}
                        title={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </button>
                  </div>

                  <div className="lg:col-span-7 lg:pl-6 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA]">
                        <span className="font-mono tabular-nums text-[#F2B705]">
                          {project.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.discipline}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{project.year}</span>
                      </div>

                      <h3 className="font-serif italic text-3xl text-[#F5F5F7] mt-3">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-[15px] text-[#B4B4BC] leading-relaxed max-w-2xl">
                        {project.summary}
                      </p>

                      <p className="mt-4 text-xs text-[#71717A]">
                        {project.deliverables.join(' · ')}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-4 pt-4 border-t border-white/10">
                      <span className="text-xs text-[#A1A1AA]">
                        Client: <span className="text-[#D4D4D8]">{project.client}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-white/15 text-xs font-medium text-[#F5F5F7] hover:bg-[#F2B705] hover:text-[#080809] hover:border-[#F2B705] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Read Case Study</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Field Notes Ledger */}
        <section id="field-notes" className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#A1A1AA]">
                03. Chronological Index
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                Field Notes &amp; Exposure Log
              </h2>
            </div>
            <p className="text-xs text-[#71717A] font-mono tabular-nums">
              {String(allMoments.length).padStart(2, '0')} Recorded Frames
            </p>
          </div>

          <div className="mt-8 overflow-x-auto border-t border-white/10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-xs text-[#71717A]">
                  <th className="py-3.5 pr-4 font-medium">No.</th>
                  <th className="py-3.5 pr-4 font-medium">Frame</th>
                  <th className="py-3.5 pr-4 font-medium">Location</th>
                  <th className="py-3.5 pr-4 font-medium">Date</th>
                  <th className="py-3.5 pr-4 font-medium">Exposure</th>
                  <th className="py-3.5 text-right font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm">
                {allMoments.map((moment, idx) => (
                  <tr
                    key={moment.id}
                    className="hover:bg-white/[0.02] transition-colors duration-150"
                  >
                    <td className="py-4 pr-4 font-mono tabular-nums text-xs text-[#F2B705]">
                      {String(idx + 1).padStart(2, '0')}
                    </td>
                    <td className="py-4 pr-4 font-serif italic text-lg text-[#F5F5F7]">
                      {moment.title}
                    </td>
                    <td className="py-4 pr-4 text-xs text-[#A1A1AA]">
                      {moment.location}
                    </td>
                    <td className="py-4 pr-4 text-xs text-[#A1A1AA] whitespace-nowrap">
                      {moment.date}
                    </td>
                    <td className="py-4 pr-4 font-mono tabular-nums text-xs text-[#71717A] whitespace-nowrap">
                      {moment.exif.focalLength} · {moment.exif.aperture} · {moment.exif.shutter} · ISO{' '}
                      {moment.exif.iso}
                    </td>
                    <td className="py-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedMoment(moment)}
                        className="text-xs font-medium text-[#F5F5F7] hover:text-[#F2B705] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Inspect Frame
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 4: About & Commission Inquiry */}
        <section
          id="contact"
          className="border-t border-white/10 bg-[#0B0B0D] py-20"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-medium text-[#A1A1AA]">
                04. Practice &amp; Commissions
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-[#F5F5F7] text-balance">
                Every design decision begins with observing real light.
              </h2>
              <p className="text-[15px] text-[#B4B4BC] leading-relaxed">
                Whether documenting sunlit human celebrations on a 35mm prime or
                architecting a typographic product system, the goal stays constant:
                remove visual noise until only memory and structure remain.
              </p>
              <div className="pt-4 border-t border-white/10 space-y-2 text-xs text-[#A1A1AA]">
                <p>Based in South Asia · Available worldwide for editorial &amp; product commissions</p>
                <p className="font-mono text-[#D4D4D8]">studio@frameandform.archive</p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-white/10 bg-[#080809] p-6 md:p-8">
                {inquirySubmitted ? (
                  <div className="py-10 text-center space-y-3">
                    <p className="font-serif italic text-3xl text-[#F2B705]">
                      Note Received
                    </p>
                    <p className="text-sm text-[#D4D4D8] max-w-md mx-auto">
                      Thank you for reaching out. Your project brief has been recorded and
                      we will follow up shortly with availability and visual references.
                    </p>
                    <button
                      type="button"
                      onClick={() => setInquirySubmitted(false)}
                      className="mt-4 px-4 py-2 rounded-lg border border-white/15 text-xs font-medium text-[#F5F5F7] hover:border-[#F2B705] cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={inquiryName}
                          onChange={(e) => setInquiryName(e.target.value)}
                          placeholder="Aarav Sharma"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#111114] border border-white/15 text-sm text-[#F5F5F7] placeholder:text-[#52525B]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={inquiryEmail}
                          onChange={(e) => setInquiryEmail(e.target.value)}
                          placeholder="you@domain.com"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#111114] border border-white/15 text-sm text-[#F5F5F7] placeholder:text-[#52525B]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-type"
                        className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                      >
                        Commission Focus
                      </label>
                      <select
                        id="contact-type"
                        value={inquiryType}
                        onChange={(e) => setInquiryType(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#111114] border border-white/15 text-sm text-[#F5F5F7]"
                      >
                        <option value="Editorial Photography">Editorial Photography</option>
                        <option value="Design System & Web Product">
                          Design System &amp; Web Product
                        </option>
                        <option value="Print Monograph & Art Direction">
                          Print Monograph &amp; Art Direction
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                      >
                        Project Details
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={inquiryMessage}
                        onChange={(e) => setInquiryMessage(e.target.value)}
                        placeholder="Share dates, scope, or the visual story you want to craft..."
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#111114] border border-white/15 text-sm text-[#F5F5F7] placeholder:text-[#52525B] resize-none"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-4 pt-1">
                      <span className="text-xs text-[#71717A]">
                        Typical response within 24 hours
                      </span>
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-lg bg-[#F2B705] text-[#080809] text-xs font-semibold hover:bg-[#eab308] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Send Inquiry
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#71717A]">
          <p>© 2026 Frame &amp; Form Visual Archive. All photographs and systems preserved.</p>
          <div className="flex items-center gap-6">
            <a href="#moments" className="hover:text-[#F5F5F7] transition-colors">
              Moments
            </a>
            <a href="#projects" className="hover:text-[#F5F5F7] transition-colors">
              Design Projects
            </a>
            <a href="#top" className="hover:text-[#F5F5F7] transition-colors">
              Back to Top
            </a>
          </div>
        </div>
      </footer>

      {/* Interactive Modals */}
      <LightboxModal
        moment={selectedMoment}
        moments={allMoments}
        savedIds={savedIds}
        onToggleSave={handleToggleSave}
        onSelectMoment={setSelectedMoment}
        onClose={() => setSelectedMoment(null)}
      />

      <ProjectDrawerModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <AddMomentModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddMoment={handleAddMoment}
      />
    </div>
  );
}
