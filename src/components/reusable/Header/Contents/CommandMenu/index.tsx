import React from 'react';

const CommandMenu = () => {
  return (
    <button className="relative flex h-8 w-full items-center justify-between border border-border px-4 text-sm text-gray-400 md:w-40 lg:w-64">
      <span className="hidden lg:inline-flex">Search documentation...</span>
      <span className="inline-flex lg:hidden">Search...</span>
      <kbd className="pointer-events-none absolute right-4 top-1/2 hidden h-5 -translate-y-1/2 items-center gap-1 border border-border bg-muted px-1.5 text-xs sm:flex">
        <span className="text-lg">⌘</span>K
      </kbd>
    </button>
  );
};

export default CommandMenu;
