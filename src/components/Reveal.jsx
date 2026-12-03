import { useEffect, useRef } from 'react';

/**
 * Light "fade up" when a block scrolls into view (replaces the old AOS library).
 *
 * Content is never hidden by default: the hidden state is only applied by JavaScript,
 * to blocks that are still below the viewport, once an IntersectionObserver is watching
 * them. Blocks already visible (or scrolled past, e.g. after a #hash jump) stay as they are.
 * Nothing moves when the visitor prefers reduced motion.
 */
export default function Reveal({ as: Tag = 'div', className = '', children, ...props }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    // Only animate what the visitor has not seen yet.
    if (element.getBoundingClientRect().top < window.innerHeight) return undefined;

    element.classList.add('reveal--pending');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Visible, or already above the viewport (fast scroll, anchor jump).
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            entry.target.classList.remove('reveal--pending');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      element.classList.remove('reveal--pending');
    };
  }, []);

  return (
    <Tag ref={ref} className={`reveal ${className}`.trim()} {...props}>
      {children}
    </Tag>
  );
}
