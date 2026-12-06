import { useEffect } from 'react';
import { Bookmark, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PhotoMoment } from '../types/portfolio';
import { ResilientImage } from './ResilientImage';

interface LightboxModalProps {
  moment: PhotoMoment | null;
  moments: PhotoMoment[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onSelectMoment: (moment: PhotoMoment) => void;
  onClose: () => void;
}

export function LightboxModal({
  moment,
  moments,
  savedIds,
  onToggleSave,
  onSelectMoment,
  onClose,
}: LightboxModalProps) {
  useEffect(() => {
    if (!moment) return;
    const currentIndex = moments.findIndex((m) => m.id === moment.id);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && currentIndex < moments.length - 1) {
        onSelectMoment(moments[currentIndex + 1]);
      } else if (event.key === 'ArrowLeft' && currentIndex > 0) {
        onSelectMoment(moments[currentIndex - 1]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [moment, moments, onSelectMoment, onClose]);

  if (!moment) return null;

  const currentIndex = moments.findIndex((m) => m.id === moment.id);
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex >= 0 && currentIndex < moments.length - 1;
  const isSaved = savedIds.includes(moment.id);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 backdrop-blur-sm p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`Photography moment: ${moment.title}`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl bg-[#0D0D10] border border-white/12 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top-right Close */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute top-4 right-4 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/75 border border-white/15 text-[#F5F5F7] hover:bg-[#F2B705] hover:text-[#080809] hover:border-[#F2B705] transition-colors duration-150 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image Stage */}
        <div className="lg:col-span-8 relative bg-[#060607] flex items-center justify-center min-h-[320px] lg:min-h-[600px] max-h-[60vh] lg:max-h-[92vh]">
          <ResilientImage
            src={moment.imageUrl}
            alt={moment.title}
            title={moment.title}
            className="w-full h-full max-h-[60vh] lg:max-h-[90vh] object-contain"
          />

          {/* Prev / Next Controls */}
          {hasPrev && (
            <button
              type="button"
              onClick={() => onSelectMoment(moments[currentIndex - 1])}
              aria-label="Previous photograph"
              className="absolute left-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/70 border border-white/15 text-[#F5F5F7] hover:bg-[#F2B705] hover:text-[#080809] transition-colors duration-150 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
          {hasNext && (
            <button
              type="button"
              onClick={() => onSelectMoment(moments[currentIndex + 1])}
              aria-label="Next photograph"
              className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/70 border border-white/15 text-[#F5F5F7] hover:bg-[#F2B705] hover:text-[#080809] transition-colors duration-150 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Metadata & Story Panel */}
        <div className="lg:col-span-4 p-6 md:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/10 overflow-y-auto">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#A1A1AA] pr-10">
              <span>{moment.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{moment.date}</span>
            </div>

            <h2 className="font-serif italic text-3xl text-[#F5F5F7] mt-3 leading-tight">
              {moment.title}
            </h2>
            <p className="text-sm text-[#A1A1AA] mt-1">{moment.location}</p>

            <div className="h-px bg-white/10 my-6" />

            <p className="text-[15px] leading-relaxed text-[#D4D4D8]">
              {moment.story}
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 space-y-5">
            <div>
              <p className="text-xs text-[#A1A1AA] mb-3">Camera &amp; Exposure</p>
              <dl className="grid grid-cols-2 gap-y-2.5 gap-x-4 font-mono tabular-nums text-xs">
                <div>
                  <dt className="text-[#71717A]">Body</dt>
                  <dd className="text-[#F5F5F7] mt-0.5">{moment.exif.camera}</dd>
                </div>
                <div>
                  <dt className="text-[#71717A]">Optics</dt>
                  <dd className="text-[#F5F5F7] mt-0.5">{moment.exif.lens}</dd>
                </div>
                <div>
                  <dt className="text-[#71717A]">Aperture / Shutter</dt>
                  <dd className="text-[#F5F5F7] mt-0.5">
                    {moment.exif.aperture} · {moment.exif.shutter}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#71717A]">Sensitivity</dt>
                  <dd className="text-[#F5F5F7] mt-0.5">ISO {moment.exif.iso}</dd>
                </div>
              </dl>
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <span className="font-mono tabular-nums text-xs text-[#71717A]">
                Frame {String(currentIndex + 1).padStart(2, '0')} of{' '}
                {String(moments.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => onToggleSave(moment.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isSaved
                    ? 'bg-[#F2B705] text-[#080809]'
                    : 'bg-white/5 text-[#F5F5F7] border border-white/15 hover:border-[#F2B705]'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
                <span>{isSaved ? 'Saved to Favorites' : 'Save Moment'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
