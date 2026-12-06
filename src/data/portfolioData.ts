import { DesignProject, PhotoMoment } from '../types/portfolio';

export const HERO_PORTRAIT_URL =
  '/assets/aistudio/1741939145507.jpgFri_Mar_14_13_44_05_GMT_05_45_2025_404aad32.jpg';

export const INITIAL_PHOTO_MOMENTS: PhotoMoment[] = [
  {
    id: 'moment-golden-hour-gulal',
    title: 'Golden Hour Gulal',
    subtitle: 'March Sunlight & Celebration',
    category: 'portrait',
    categoryLabel: 'Portrait & Color',
    date: 'March 14, 2025',
    location: 'Tarai Plains · Late Afternoon',
    imageUrl: HERO_PORTRAIT_URL,
    isFeatured: true,
    story:
      'Captured right as the late-afternoon sun warmed the mango blossoms behind the courtyard. Vermilion and marigold gulal caught the golden rim light against sage cotton, freezing a quiet, unhurried pause in the middle of spring festivities.',
    exif: {
      camera: 'Prime Field Body',
      lens: '35mm f/1.4',
      focalLength: '35mm',
      aperture: 'f/2.0',
      shutter: '1/500s',
      iso: '100',
    },
  },
  {
    id: 'moment-monsoon-lanterns',
    title: 'Lanterns After Rain',
    subtitle: 'Wet Cobblestones & Dusk Mist',
    category: 'street',
    categoryLabel: 'Street Documentary',
    date: 'August 22, 2025',
    location: 'Patan Old Quarter · Dusk',
    imageUrl: '/src/assets/images/photo_monsoon_street_1796544743569.jpg',
    story:
      'Five minutes after a heavy August downpour cleared the narrow bazaar lane, warm tungsten lanterns mirrored along every stone groove. A lone silhouette entered the corridor under a black umbrella, giving scale to the quiet masonry.',
    exif: {
      camera: 'Monograph Rangefinder',
      lens: '35mm Summilux',
      focalLength: '35mm',
      aperture: 'f/1.8',
      shutter: '1/125s',
      iso: '800',
    },
  },
  {
    id: 'moment-terraced-mist',
    title: 'First Light Over Terraces',
    subtitle: 'Highland Morning Mist',
    category: 'landscape',
    categoryLabel: 'Landscape Study',
    date: 'November 04, 2025',
    location: 'Annapurna Foothills · 06:18 AM',
    imageUrl: '/src/assets/images/photo_mountain_ridge_1796544744867.jpg',
    story:
      'Climbing above the valley floor before dawn revealed layers of low cloud nestled between emerald rice terraces. Within ten minutes the first warm ridge light turned the mist silver and revealed the high peaks beyond.',
    exif: {
      camera: 'Full-Frame Field',
      lens: '50mm Planar',
      focalLength: '50mm',
      aperture: 'f/8.0',
      shutter: '1/250s',
      iso: '160',
    },
  },
  {
    id: 'moment-timber-arches',
    title: 'Geometry in Travertine',
    subtitle: 'Afternoon Courtyard Shadows',
    category: 'architecture',
    categoryLabel: 'Architecture',
    date: 'January 19, 2026',
    location: 'Lalita Courtyard · 15:40 PM',
    imageUrl: '/src/assets/images/photo_architectural_shadow_1796544745414.jpg',
    story:
      'A study in raw board-formed concrete and slatted cedar overhead. Waiting until the sun dropped to thirty degrees turned the colonnade into a rhythmic metronome of light and shadow across hand-laid stone.',
    exif: {
      camera: 'Medium Format Digital',
      lens: '45mm f/2.8',
      focalLength: '45mm',
      aperture: 'f/5.6',
      shutter: '1/320s',
      iso: '100',
    },
  },
];

export const DESIGN_PROJECTS: DesignProject[] = [
  {
    id: 'project-meridian-monograph',
    index: '01',
    title: 'Meridian Editorial System',
    discipline: 'Print & Digital Typography',
    year: '2026',
    client: 'Meridian Visual Press',
    role: 'Lead Art Director & Systems Designer',
    summary:
      'A unified Swiss-inspired grid architecture bridging hardcover photographic monographs with an interactive web reading edition.',
    challenge:
      'Photography monographs often lose their tactile pacing when translated to the browser, turning long-form visual essays into cluttered scrolling feeds.',
    solution:
      'Built a strict 12-column modular baseline grid paired with optical serif display headers, generous margin rest areas, and synchronized EXIF footnotes that mirror physical print colophons.',
    outcome:
      'Adopted across 6 annual print-and-digital editions with an average reading session duration of 7m 40s.',
    deliverables: [
      'Modular Grid System',
      'Print Book Art Direction',
      'Responsive Web Monograph',
      'Custom Type Scale',
    ],
    palette: [
      { name: 'Darkroom Canvas', hex: '#080809' },
      { name: 'Archival Slate', hex: '#141417' },
      { name: 'Warm Paper', hex: '#EDEAE2' },
      { name: 'Signal Vermilion', hex: '#D9381E' },
    ],
    imageUrl: '/src/assets/images/design_editorial_monograph_1796544745457.jpg',
  },
  {
    id: 'project-archiv-spatial-console',
    index: '02',
    title: 'Archiv — Visual Library Interface',
    discipline: 'Product Design & UI Engineering',
    year: '2025',
    client: 'Independent Studio Tooling',
    role: 'Product Designer & Frontend Architect',
    summary:
      'A darkroom-calibrated digital archive workspace crafted for photographers to curate series, inspect lens metadata, and publish client proofs.',
    challenge:
      'Conventional asset managers overwhelm photographers with chrome, bright sidebars, and noisy badges that distort color judgment during image curation.',
    solution:
      'Designed an ultra-quiet neutral #080809 viewing stage where all secondary UI recedes to 30% structural hairlines and active selection indicators sit strictly inside a single marigold focus accent.',
    outcome:
      'Reduced proof review turnaround by 42% across 14 editorial commissions while maintaining zero color-cast distraction.',
    deliverables: [
      'Design Tokens & Darkroom UI',
      'Keyboard Lightbox Navigation',
      'EXIF Metadata Inspector',
      'Production React Codebase',
    ],
    palette: [
      { name: 'Obsidian Stage', hex: '#080809' },
      { name: 'Graphite Frame', hex: '#1C1C21' },
      { name: 'Titanium Ink', hex: '#F5F5F7' },
      { name: 'Marigold Focus', hex: '#F2B705' },
    ],
    imageUrl: '/src/assets/images/design_spatial_interface_1796544746222.jpg',
  },
  {
    id: 'project-courtyard-wayfinding',
    index: '03',
    title: 'Courtyard Exhibition Identity',
    discipline: 'Spatial Identity & Visual Direction',
    year: '2025',
    client: 'Lalita Pavilion Gallery',
    role: 'Visual Identity & Exhibition Designer',
    summary:
      'Architectural wayfinding, catalog typography, and photographic documentation celebrating tactile stone, timber, and natural daylight.',
    challenge:
      'The pavilion relies entirely on shifting natural light across concrete and travertine; signage needed to feel carved into the structure rather than bolted onto it.',
    solution:
      'Paired sharp geometric sans numerals with quiet editorial serif titles set directly into anodized bronze plaques and companion digital guides.',
    outcome:
      'Featured in South Asia Spatial Review and attended by 18,500+ visitors during its 12-week opening run.',
    deliverables: [
      'Exhibition Identity',
      'Architectural Signage',
      'Catalog Photography',
      'Digital Companion Guide',
    ],
    palette: [
      { name: 'Basalt Shadow', hex: '#111113' },
      { name: 'Travertine Stone', hex: '#C8B9A6' },
      { name: 'Bronze Hairline', hex: '#8F7A5E' },
      { name: 'Daylight Ivory', hex: '#F7F5F0' },
    ],
    imageUrl: '/src/assets/images/photo_architectural_shadow_1796544745414.jpg',
  },
];

export const ARCHIVE_METRICS = [
  { value: '48', label: 'Captured Moments', context: '2022–2026 Field Archive' },
  { value: '14', label: 'Design Systems', context: 'Editorial, Web & Identity' },
  { value: '35mm', label: 'Primary Focal Length', context: 'Natural Light Prime' },
  { value: '04', label: 'Gallery Features', context: 'Regional Visual Press' },
];
