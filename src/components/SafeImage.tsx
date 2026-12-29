import { useState } from 'react';
import { Scale } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#F3F0EA] text-[#1B3022] border border-[#E5E0D8] p-6 text-center ${className}`}
      >
        <Scale className="w-7 h-7 stroke-[1.25] text-[#9A6B4C] mb-3" aria-hidden="true" />
        <p className="font-display text-lg text-[#1C1C1C]">
          {fallbackTitle ?? 'مجموعة رحيم الدين'}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
