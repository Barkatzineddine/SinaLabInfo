import { useState } from 'react';
import placeholder from '../assets/publication-placeholder.webp';

// Publication image with a local fallback when the URL is missing or broken
// (for example when the back office is offline). Decorative: the title carries the meaning.
// width/height give the browser the 16:10 ratio before the image arrives (no layout shift).
export default function PublicationImage({ src, className, eager = false }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const usable = src && src !== failedSrc;

  return (
    <img
      className={className}
      src={usable ? src : placeholder}
      alt=""
      width="800"
      height="500"
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailedSrc(src)}
    />
  );
}
