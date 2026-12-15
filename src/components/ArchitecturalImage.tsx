import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ArchitecturalImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ArchitecturalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#E9E9E4] text-[#52545C] p-6 border border-[#E2E2DE] ${className}`}
      >
        <Building2 className="w-8 h-8 mb-3 stroke-[1.5] text-[#141518]" aria-hidden="true" />
        <span className="font-display text-sm font-medium text-[#141518] text-center">
          {fallbackTitle || alt}
        </span>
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
