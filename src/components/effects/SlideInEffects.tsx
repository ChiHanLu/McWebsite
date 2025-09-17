'use client';

import { useEffect, useRef } from 'react';

interface SlideInEffectsProps {
  children: React.ReactNode;
  effect: 'slideLeft' | 'slideRight' | 'slideUp' | 'slideDown' | 'fadeIn' | 'zoomIn' | 'rotateIn' | 'bounceIn';
  delay?: number;
  className?: string;
}

export default function SlideInEffects({ children, effect, delay = 0, className = '' }: SlideInEffectsProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('animate-in');
            }, delay);
          }
        });
      },
      { threshold: 0.1 }
    );

    const element = elementRef.current;
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [delay]);

  const getEffectClass = () => {
    switch (effect) {
      case 'slideLeft':
        return 'slide-in-left';
      case 'slideRight':
        return 'slide-in-right';
      case 'slideUp':
        return 'slide-in-up';
      case 'slideDown':
        return 'slide-in-down';
      case 'fadeIn':
        return 'fade-in';
      case 'zoomIn':
        return 'zoom-in';
      case 'rotateIn':
        return 'rotate-in';
      case 'bounceIn':
        return 'bounce-in';
      default:
        return 'fade-in';
    }
  };

  return (
    <div
      ref={elementRef}
      className={`${getEffectClass()} ${className}`}
    >
      {children}
    </div>
  );
}