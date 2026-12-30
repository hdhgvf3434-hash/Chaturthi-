import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
  priority?: boolean;
}

/**
 * Image component with graceful fallback UI so a broken frame is never shown.
 */
export function ResilientImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  fallbackTitle,
  loading = 'lazy',
  priority = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#263D2D] via-[#314E3A] to-[#1B2D20] px-4 text-center text-[#F4EBD8] ${className}`}
        role="img"
        aria-label={alt}
      >
        <UtensilsCrossed className="h-7 w-7 text-[#D6A94E]" strokeWidth={1.5} />
        {fallbackTitle && (
          <span className="font-serif text-sm tracking-wide text-[#F4EBD8]/90">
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
      loading={priority ? 'eager' : loading}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
