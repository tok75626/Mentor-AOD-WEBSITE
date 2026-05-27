import { useEffect } from 'react';

/**
 * Attaches a global RGB ripple effect to every button, <a>, and
 * element with role="button" when clicked.
 */
export function useRgbClickEffect() {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      // Walk up the DOM to find the nearest clickable element
      const el = target.closest(
        'button, a, [role="button"], input[type="submit"], input[type="button"]'
      ) as HTMLElement | null;

      if (!el) return;

      // Remove previous class if still animating
      el.classList.remove('rgb-click');

      // Force reflow so re-adding the class restarts animation
      void el.offsetWidth;

      el.classList.add('rgb-click');

      // Clean up after animation ends
      const cleanup = () => {
        el.classList.remove('rgb-click');
        el.removeEventListener('animationend', cleanup);
      };
      el.addEventListener('animationend', cleanup);
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);
}
