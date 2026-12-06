import { useEffect } from 'react';
import { X } from 'lucide-react';
import { DesignProject } from '../types/portfolio';
import { ResilientImage } from './ResilientImage';

interface ProjectDrawerModalProps {
  project: DesignProject | null;
  onClose: () => void;
}

export function ProjectDrawerModal({ project, onClose }: ProjectDrawerModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 backdrop-blur-sm p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`Design case study: ${project.title}`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0D0D10] border border-white/12 rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="sticky top-4 float-right mr-4 mt-4 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/80 border border-white/15 text-[#F5F5F7] hover:bg-[#F2B705] hover:text-[#080809] hover:border-[#F2B705] transition-colors duration-150 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 md:p-10 space-y-8">
          <div className="pr-12">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA]">
              <span className="font-mono tabular-nums text-[#F2B705]">{project.index}</span>
              <span aria-hidden="true">·</span>
              <span>{project.discipline}</span>
              <span aria-hidden="true">·</span>
              <span>{project.client}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.year}</span>
            </div>
            <h2 className="font-serif italic text-3xl md:text-4xl text-[#F5F5F7] mt-3 leading-tight text-balance">
              {project.title}
            </h2>
            <p className="text-sm text-[#A1A1AA] mt-2">{project.role}</p>
          </div>

          <div className="overflow-hidden rounded-xl border border-white/10 bg-[#080809] aspect-[16/10]">
            <ResilientImage
              src={project.imageUrl}
              alt={project.title}
              title={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
            <div>
              <h3 className="text-xs font-medium text-[#A1A1AA] mb-2">The Challenge</h3>
              <p className="text-sm leading-relaxed text-[#D4D4D8]">{project.challenge}</p>
            </div>
            <div>
              <h3 className="text-xs font-medium text-[#A1A1AA] mb-2">Design Approach</h3>
              <p className="text-sm leading-relaxed text-[#D4D4D8]">{project.solution}</p>
            </div>
            <div>
              <h3 className="text-xs font-medium text-[#A1A1AA] mb-2">Measured Outcome</h3>
              <p className="text-sm leading-relaxed text-[#F5F5F7]">{project.outcome}</p>
            </div>
          </div>

          <div className="h-px bg-white/10" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xs font-medium text-[#A1A1AA] mb-3">Deliverables</h3>
              <p className="text-sm text-[#D4D4D8] leading-relaxed">
                {project.deliverables.join(' · ')}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-medium text-[#A1A1AA] mb-3">System Palette</h3>
              <div className="flex flex-wrap items-center gap-5">
                {project.palette.map((swatch) => (
                  <div key={swatch.hex} className="flex items-center gap-2.5">
                    <span
                      className="w-5 h-5 rounded-full border border-white/20 shrink-0"
                      style={{ backgroundColor: swatch.hex }}
                      aria-hidden="true"
                    />
                    <div className="text-xs">
                      <div className="text-[#F5F5F7]">{swatch.name}</div>
                      <div className="font-mono tabular-nums text-[#71717A]">{swatch.hex}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
