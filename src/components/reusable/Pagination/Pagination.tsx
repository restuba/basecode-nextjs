'use client';

import cn from '@helpers/cn';

import type { PaginationProps } from './interface';

export default function Pagination({
  current,
  pageSize,
  total,
  pageSizeOptions = [10, 20, 50, 100],
  showSizeChanger = false,
  showQuickJumper = false,
  showTotal,
  onChange,
  className = ''
}: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const rangeStart = total === 0 ? 0 : (current - 1) * pageSize + 1;
  const rangeEnd = Math.min(current * pageSize, total);

  const goTo = (page: number) => {
    const clamped = Math.max(1, Math.min(page, totalPages));
    if (clamped !== current) onChange?.(clamped, pageSize);
  };

  const changeSize = (size: number) => {
    onChange?.(1, size);
  };

  const getPages = (): (number | '...')[] => {
    const pages: (number | '...')[] = [];
    const delta = 2;

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
      return pages;
    }

    pages.push(1);
    const left = Math.max(2, current - delta);
    const right = Math.min(totalPages - 1, current + delta);

    if (left > 2) pages.push('...');
    for (let i = left; i <= right; i++) pages.push(i);
    if (right < totalPages - 1) pages.push('...');
    pages.push(totalPages);

    return pages;
  };

  const btnBase = 'flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border text-sm transition-colors';
  const btnDefault = 'border-gray-300 bg-white text-gray-800 hover:border-primary hover:text-primary dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:hover:border-primary';
  const btnDisabled = 'disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-gray-300 disabled:hover:text-gray-400';

  return (
    <div className={cn('flex flex-wrap items-center justify-between gap-3', className)}>
      {/* Left: total info + size changer */}
      <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
        {showTotal ? (
          showTotal(total, [rangeStart, rangeEnd])
        ) : (
          <span>
            {rangeStart}-{rangeEnd} of {total}
          </span>
        )}

        {showSizeChanger && (
          <select
            value={pageSize}
            onChange={e => changeSize(Number(e.target.value))}
            className="h-8 cursor-pointer rounded-md border border-gray-300 bg-white px-2 text-sm text-gray-800 transition-colors outline-none hover:border-primary focus:border-primary focus:shadow-[0_0_0_2px_rgba(33,150,243,0.1)] dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
          >
            {pageSizeOptions.map(opt => (
              <option key={opt} value={opt}>
                {opt} / page
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Right: page numbers + jumper */}
      <div className="flex items-center gap-1">
        <button type="button" onClick={() => goTo(current - 1)} disabled={current <= 1} className={cn(btnBase, btnDefault, btnDisabled)} aria-label="Previous page">
          ‹
        </button>

        {getPages().map((page, i) =>
          page === '...' ? (
            <span key={`ellipsis-${i}`} className="flex h-8 w-8 items-center justify-center text-sm text-gray-400">
              •••
            </span>
          ) : (
            <button
              key={page}
              type="button"
              onClick={() => goTo(page)}
              className={cn(
                'flex h-8 min-w-8 cursor-pointer items-center justify-center rounded-md border px-1.5 text-sm transition-colors',
                page === current
                  ? 'border-primary text-primary bg-white font-medium dark:bg-gray-800'
                  : 'border-gray-300 bg-white text-gray-800 hover:border-primary hover:text-primary dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:hover:border-primary'
              )}
            >
              {page}
            </button>
          )
        )}

        <button type="button" onClick={() => goTo(current + 1)} disabled={current >= totalPages} className={cn(btnBase, btnDefault, btnDisabled)} aria-label="Next page">
          ›
        </button>

        {showQuickJumper && (
          <div className="ml-2 flex items-center gap-1.5 text-sm text-gray-800 dark:text-gray-100">
            <span>Go to</span>
            <input
              type="number"
              min={1}
              max={totalPages}
              className="h-8 w-12 rounded-md border border-gray-300 bg-white px-2 text-center text-sm transition-colors outline-none hover:border-primary focus:border-primary focus:shadow-[0_0_0_2px_rgba(33,150,243,0.1)] dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
              onKeyDown={e => {
                if (e.key === 'Enter') {
                  const val = parseInt((e.target as HTMLInputElement).value, 10);
                  if (!isNaN(val)) goTo(val);
                }
              }}
              aria-label="Go to page"
            />
          </div>
        )}
      </div>
    </div>
  );
}
