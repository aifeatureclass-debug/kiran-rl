export type MomentCategory = 'portrait' | 'street' | 'landscape' | 'architecture';

export interface ExifData {
  camera: string;
  lens: string;
  focalLength: string;
  aperture: string;
  shutter: string;
  iso: string;
}

export interface PhotoMoment {
  id: string;
  title: string;
  subtitle: string;
  category: MomentCategory;
  categoryLabel: string;
  date: string;
  location: string;
  imageUrl: string;
  aspectClass?: string;
  isFeatured?: boolean;
  story: string;
  exif: ExifData;
}

export interface DesignProject {
  id: string;
  index: string;
  title: string;
  discipline: string;
  year: string;
  client: string;
  role: string;
  summary: string;
  challenge: string;
  solution: string;
  outcome: string;
  deliverables: string[];
  palette: Array<{ name: string; hex: string }>;
  imageUrl: string;
  featuredMomentId?: string;
}
