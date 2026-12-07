import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#4b1200] via-[#6e1f06] to-[#2e0900] text-[#f7cf73] p-6 text-center ${className}`}
      >
        <span className="font-display text-4xl leading-none mb-2" aria-hidden="true">
          ॐ
        </span>
        {fallbackTitle && (
          <span className="font-display text-sm text-[#fff1d6]/90">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
