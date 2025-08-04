'use client';

import React, { useState, useEffect, useRef, TouchEvent } from 'react';

import classNames from 'classnames';

import { FadeSection } from '../Fade';

interface CarouselItem {
  slide: string | React.ReactNode;
  alt?: string;
}

interface ThumbnailItem {
  scaling?: number;
  height?: string | number;
  sizes?: string;
}

interface CarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  items: CarouselItem[];
  controls?: boolean;
  indicator?: 'line' | 'thumbnail';
  aspectRatio?: string;
  sizes?: string;
  revealedByDefault?: boolean;
  thumbnail?: ThumbnailItem;
}

export const Carousel: React.FC<CarouselProps> = ({
  items = [],
  controls = true,
  indicator = 'line',
  aspectRatio = '16 / 9',
  sizes,
  revealedByDefault = false,
  thumbnail = { scaling: 1, height: '80px', sizes: '120px' },
  ...rest
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(revealedByDefault);
  const [initialTransition, setInitialTransition] = useState(revealedByDefault);
  const transitionTimeoutRef = useRef<NodeJS.Timeout>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchEndXRef = useRef<number | null>(null);

  const preloadNextImage = (nextIndex: number) => {
    if (typeof items[nextIndex]?.slide === 'string') {
      const img = new Image();
      img.src = items[nextIndex].slide as string;
    }
  };

  const handleControlClick = (nextIndex: number) => {
    if (nextIndex !== activeIndex && !transitionTimeoutRef.current) {
      preloadNextImage(nextIndex);
      setIsTransitioning(false);
      transitionTimeoutRef.current = setTimeout(() => {
        setActiveIndex(nextIndex);
        setTimeout(() => {
          setIsTransitioning(true);
          transitionTimeoutRef.current = null;
        }, 300);
      }, 800);
    }
  };

  const handlePrevClick = () => {
    if (activeIndex > 0) handleControlClick(activeIndex - 1);
  };

  const handleNextClick = () => {
    if (activeIndex < items.length - 1) handleControlClick(activeIndex + 1);
  };

  useEffect(() => {
    if (!revealedByDefault && !initialTransition) {
      setIsTransitioning(true);
      setInitialTransition(true);
    }
    return () => {
      if (transitionTimeoutRef.current) clearTimeout(transitionTimeoutRef.current);
    };
  }, [revealedByDefault, initialTransition]);

  if (items.length === 0) return null;

  return (
    <div className="flex flex-col gap-3 w-full" {...rest}>
      <FadeSection
        trigger={isTransitioning}
        className="relative overflow-hidden rounded-lg border border-neutral-200"
        style={{ aspectRatio }}
        onTouchStart={(e: TouchEvent) => {
          touchStartXRef.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e: TouchEvent) => {
          const touchEndX = e.changedTouches[0].clientX;
          const diffX = (touchStartXRef.current ?? 0) - touchEndX;
          if (Math.abs(diffX) > 50) {
            diffX > 0 ? handleNextClick() : handlePrevClick();
          }
          touchStartXRef.current = null;
          touchEndXRef.current = null;
        }}
      >
        {typeof items[activeIndex].slide === 'string' ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={items[activeIndex].slide as string} alt={items[activeIndex].alt || ''} className="w-full h-full object-cover" style={{ aspectRatio }} sizes={sizes} />
        ) : (
          <div className="w-full h-full flex items-center justify-center overflow-hidden" style={{ aspectRatio }}>
            {items[activeIndex].slide}
          </div>
        )}

        {controls && (
          <div className="absolute top-0 left-0 w-full h-full flex items-center justify-between px-4">
            <button onClick={handlePrevClick} className="bg-white/70 hover:bg-white text-black p-2 rounded-full" disabled={activeIndex === 0}>
              ◀
            </button>
            <button onClick={handleNextClick} className="bg-white/70 hover:bg-white text-black p-2 rounded-full" disabled={activeIndex === items.length - 1}>
              ▶
            </button>
          </div>
        )}
      </FadeSection>

      {items.length > 1 &&
        (indicator === 'line' ? (
          <div className="flex justify-center gap-2 px-2">
            {items.map((_, index) => (
              <div
                key={index}
                className={classNames('h-1 rounded-full cursor-pointer transition-all', activeIndex === index ? 'bg-neutral-900 w-6' : 'bg-neutral-400 w-2')}
                onClick={() => handleControlClick(index)}
              />
            ))}
          </div>
        ) : (
          <div className="flex gap-2 overflow-x-auto">
            {items.map((item, index) => (
              <div
                key={index}
                onClick={() => handleControlClick(index)}
                className={classNames('shrink-0 rounded border cursor-pointer', activeIndex === index ? 'border-blue-500' : 'border-transparent')}
                style={{ aspectRatio, height: thumbnail.height }}
              >
                {typeof item.slide === 'string' ? (
                  <img src={item.slide} alt={item.alt || ''} className="object-cover w-full h-full rounded" sizes={thumbnail.sizes} />
                ) : (
                  <div className="w-full h-full overflow-hidden" style={{ transform: `scale(${thumbnail.scaling})` }}>
                    {item.slide}
                  </div>
                )}
              </div>
            ))}
          </div>
        ))}
    </div>
  );
};
