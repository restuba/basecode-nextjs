'use client';

import React, { useEffect, useRef, useState, forwardRef, CSSProperties } from 'react';

interface FadeSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  speed?: 'slow' | 'medium' | 'fast';
  delay?: number;
  revealedByDefault?: boolean;
  translateY?: number;
  trigger?: boolean;
}

const FadeSection = forwardRef<HTMLDivElement, FadeSectionProps>(
  ({ children, speed = 'medium', delay = 0, revealedByDefault = false, translateY = 2, trigger, className = '', style, ...rest }, ref) => {
    const [isRevealed, setIsRevealed] = useState(revealedByDefault);
    const [maskRemoved, setMaskRemoved] = useState(false);
    const transitionTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    const getDurationMs = () => {
      switch (speed) {
        case 'fast':
          return 1000;
        case 'medium':
          return 2000;
        case 'slow':
          return 3000;
        default:
          return 2000;
      }
    };

    const transitionDuration = `${getDurationMs()}ms`;

    useEffect(() => {
      const timer = setTimeout(() => {
        setIsRevealed(true);
        transitionTimeoutRef.current = setTimeout(() => {
          setMaskRemoved(true);
        }, getDurationMs());
      }, delay * 1000);

      return () => {
        clearTimeout(timer);
        if (transitionTimeoutRef.current) {
          clearTimeout(transitionTimeoutRef.current);
        }
      };
    }, [delay]);

    useEffect(() => {
      if (trigger !== undefined) {
        setIsRevealed(trigger);
        setMaskRemoved(false);

        if (trigger) {
          if (transitionTimeoutRef.current) {
            clearTimeout(transitionTimeoutRef.current);
          }
          transitionTimeoutRef.current = setTimeout(() => {
            setMaskRemoved(true);
          }, getDurationMs());
        }
      }
    }, [trigger]);

    const translateYValue = `${translateY}rem`;

    const baseStyle: CSSProperties = {
      transitionDuration,
      transform: isRevealed ? 'translateY(0)' : `translateY(${translateYValue})`,
      ...style
    };

    return (
      <div
        ref={ref}
        style={baseStyle}
        className={`transition-all ease-in-out w-full ${maskRemoved ? 'opacity-100 blur-0' : isRevealed ? 'mask-reveal opacity-100 blur-0' : 'mask-hidden opacity-0 blur-md'} ${className}`}
        {...rest}
      >
        {children}
      </div>
    );
  }
);

FadeSection.displayName = 'FadeSection';
export { FadeSection };
