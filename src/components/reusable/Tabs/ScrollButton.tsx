'use client';

interface ScrollButtonProps {
  direction: 'left' | 'right';
  onClick: () => void;
  visible: boolean;
}

export default function ScrollButton({ direction, onClick, visible }: ScrollButtonProps) {
  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-full w-10 shrink-0 cursor-pointer items-center justify-center text-gray-400 transition-colors hover:text-gray-700 dark:hover:text-gray-200"
      aria-label={`Scroll ${direction}`}
    >
      <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        {direction === 'left' ? <polyline points="15 18 9 12 15 6" /> : <polyline points="9 6 15 12 9 18" />}
      </svg>
    </button>
  );
}
