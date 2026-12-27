import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export function EditorialImage({
  src,
  alt,
  aspectClass = 'aspect-[16/9]',
  className = '',
  priority = false,
  fallbackTitle,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#0E2547] ${aspectClass} ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-peak group-hover:scale-[1.03]"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-start justify-end p-6 bg-gradient-to-br from-[#081A33] via-[#06323C] to-[#00B8A9]/40 text-[#F4F8FB]">
          <svg
            width="44"
            height="36"
            viewBox="0 0 36 30"
            fill="none"
            className="mb-4 opacity-70"
            aria-hidden="true"
          >
            <path d="M2 27L15.2 4.5L24.2 19.6L28.6 12.2L34.5 27H2Z" fill="#00B8A9" />
            <path d="M15.2 4.5L20.1 13L15.2 10.6L10.3 13L15.2 4.5Z" fill="#F4F8FB" />
          </svg>
          {fallbackTitle && (
            <span className="text-sm font-medium text-[#F4F8FB]">
              {fallbackTitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
