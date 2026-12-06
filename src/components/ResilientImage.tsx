import { useState } from 'react';
import { Camera } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
}

export function ResilientImage({ src, alt, title, className = '' }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#141418] border border-white/10 text-center p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Camera className="w-7 h-7 text-[#F2B705]/70 mb-3" strokeWidth={1.5} />
        <p className="font-serif italic text-lg text-[#F5F5F7]/90">
          {title || alt}
        </p>
        <p className="text-xs text-[#A1A1AA] mt-1">Archival visual frame</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
