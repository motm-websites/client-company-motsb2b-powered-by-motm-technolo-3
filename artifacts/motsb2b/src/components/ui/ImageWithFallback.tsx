import React, { useState } from 'react';
import { ImageFallback } from '@/data/images';

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackClassName?: string;
}

export function ImageWithFallback({ fallbackClassName, className, alt, ...props }: ImageWithFallbackProps) {
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (error || !props.src) {
    return <ImageFallback className={fallbackClassName || className} />;
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 bg-[var(--color-surface)] animate-pulse" />
      )}
      <img
        {...props}
        alt={alt || "Image"}
        className={`w-full h-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        onLoad={(e) => {
          setLoaded(true);
          if (props.onLoad) props.onLoad(e);
        }}
        onError={(e) => {
          setError(true);
          if (props.onError) props.onError(e);
        }}
      />
    </div>
  );
}
