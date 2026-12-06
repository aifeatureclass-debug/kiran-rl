import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { Upload, X } from 'lucide-react';
import { MomentCategory, PhotoMoment } from '../types/portfolio';

interface AddMomentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddMoment: (moment: PhotoMoment) => void;
}

const CATEGORY_LABELS: Record<MomentCategory, string> = {
  portrait: 'Portrait & Color',
  street: 'Street Documentary',
  landscape: 'Landscape Study',
  architecture: 'Architecture',
};

export function AddMomentModal({ isOpen, onClose, onAddMoment }: AddMomentModalProps) {
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('March 2026');
  const [category, setCategory] = useState<MomentCategory>('portrait');
  const [story, setStory] = useState('');
  const [focalLength, setFocalLength] = useState('35mm');
  const [aperture, setAperture] = useState('f/2.0');
  const [shutter, setShutter] = useState('1/250s');
  const [iso, setIso] = useState('200');
  const [previewUrl, setPreviewUrl] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }
    setError('');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPreviewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim()) {
      setError('Please add a title for this moment.');
      return;
    }
    if (!previewUrl) {
      setError('Please upload a photograph from your device.');
      return;
    }

    const newMoment: PhotoMoment = {
      id: `moment-${Date.now()}`,
      title: title.trim(),
      subtitle: location.trim() || 'Personal Field Archive',
      category,
      categoryLabel: CATEGORY_LABELS[category],
      date: date.trim() || '2026',
      location: location.trim() || 'Field Archive',
      imageUrl: previewUrl,
      story:
        story.trim() ||
        'Added directly to the personal memory archive to preserve the atmosphere and light of this moment.',
      exif: {
        camera: 'Personal Archive',
        lens: `${focalLength.trim() || '35mm'} Prime`,
        focalLength: focalLength.trim() || '35mm',
        aperture: aperture.trim() || 'f/2.0',
        shutter: shutter.trim() || '1/250s',
        iso: iso.trim() || '200',
      },
    };

    onAddMoment(newMoment);
    setTitle('');
    setLocation('');
    setStory('');
    setPreviewUrl('');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Add photography moment"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#0D0D10] border border-white/12 rounded-2xl p-6 md:p-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-serif italic text-3xl text-[#F5F5F7]">
              Add Remembered Moment
            </h2>
            <p className="text-sm text-[#A1A1AA] mt-1">
              Store a photograph and its story in your local portfolio archive.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 text-[#F5F5F7] hover:bg-[#F2B705] hover:text-[#080809] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label className="block text-xs font-medium text-[#D4D4D8] mb-2">
              Photograph File
            </label>
            <label className="flex flex-col items-center justify-center border border-dashed border-white/20 rounded-xl p-5 bg-[#080809] hover:border-[#F2B705]/70 transition-colors cursor-pointer">
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt="Selected preview"
                  className="max-h-48 rounded-lg object-contain"
                />
              ) : (
                <>
                  <Upload className="w-6 h-6 text-[#F2B705] mb-2" />
                  <span className="text-sm text-[#F5F5F7]">
                    Choose an image from your device
                  </span>
                  <span className="text-xs text-[#71717A] mt-1">
                    JPG, PNG, or WebP
                  </span>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="moment-title" className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
                Moment Title
              </label>
              <input
                id="moment-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Evening Courtyard Light"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#080809] border border-white/15 text-sm text-[#F5F5F7] placeholder:text-[#52525B]"
              />
            </div>

            <div>
              <label htmlFor="moment-category" className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
                Category
              </label>
              <select
                id="moment-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as MomentCategory)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#080809] border border-white/15 text-sm text-[#F5F5F7]"
              >
                <option value="portrait">Portrait &amp; Color</option>
                <option value="street">Street Documentary</option>
                <option value="landscape">Landscape Study</option>
                <option value="architecture">Architecture</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="moment-location" className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
                Location
              </label>
              <input
                id="moment-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Kathmandu · Golden Hour"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#080809] border border-white/15 text-sm text-[#F5F5F7] placeholder:text-[#52525B]"
              />
            </div>

            <div>
              <label htmlFor="moment-date" className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
                Date
              </label>
              <input
                id="moment-date"
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="March 14, 2025"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#080809] border border-white/15 text-sm text-[#F5F5F7] placeholder:text-[#52525B]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="moment-story" className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
              Memory Note
            </label>
            <textarea
              id="moment-story"
              rows={3}
              value={story}
              onChange={(e) => setStory(e.target.value)}
              placeholder="Write what made this light or moment unforgettable..."
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#080809] border border-white/15 text-sm text-[#F5F5F7] placeholder:text-[#52525B] resize-none"
            />
          </div>

          <div className="grid grid-cols-4 gap-3">
            <div>
              <label htmlFor="exif-focal" className="block text-[11px] text-[#A1A1AA] mb-1">
                Focal
              </label>
              <input
                id="exif-focal"
                type="text"
                value={focalLength}
                onChange={(e) => setFocalLength(e.target.value)}
                className="w-full px-2.5 py-2 rounded-lg bg-[#080809] border border-white/15 font-mono text-xs text-[#F5F5F7]"
              />
            </div>
            <div>
              <label htmlFor="exif-aperture" className="block text-[11px] text-[#A1A1AA] mb-1">
                Aperture
              </label>
              <input
                id="exif-aperture"
                type="text"
                value={aperture}
                onChange={(e) => setAperture(e.target.value)}
                className="w-full px-2.5 py-2 rounded-lg bg-[#080809] border border-white/15 font-mono text-xs text-[#F5F5F7]"
              />
            </div>
            <div>
              <label htmlFor="exif-shutter" className="block text-[11px] text-[#A1A1AA] mb-1">
                Shutter
              </label>
              <input
                id="exif-shutter"
                type="text"
                value={shutter}
                onChange={(e) => setShutter(e.target.value)}
                className="w-full px-2.5 py-2 rounded-lg bg-[#080809] border border-white/15 font-mono text-xs text-[#F5F5F7]"
              />
            </div>
            <div>
              <label htmlFor="exif-iso" className="block text-[11px] text-[#A1A1AA] mb-1">
                ISO
              </label>
              <input
                id="exif-iso"
                type="text"
                value={iso}
                onChange={(e) => setIso(e.target.value)}
                className="w-full px-2.5 py-2 rounded-lg bg-[#080809] border border-white/15 font-mono text-xs text-[#F5F5F7]"
              />
            </div>
          </div>

          {error && (
            <p className="text-xs text-[#FCA5A5]" role="alert">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs font-medium text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg text-xs font-semibold bg-[#F2B705] text-[#080809] hover:bg-[#eab308] transition-colors cursor-pointer"
            >
              Save to Archive
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
