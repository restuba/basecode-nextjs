'use client';

import React, { useMemo, useCallback } from 'react';

import cn from '@helpers/cn';

import { useSelection, useExpand, useSorter } from './hooks';
import { TableProps } from './interface';
import { TableBody } from './TableBody';
import { TableHeader } from './TableHeader';

// Loading spinner component
const LoadingSpinner: React.FC = () => (
  <div className="absolute inset-0 bg-white/60 dark:bg-gray-900/60 flex items-center justify-center z-20">
    <svg className="animate-spin h-8 w-8 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
    </svg>
  </div>
);

// Empty state component
const EmptyState: React.FC<{ text?: React.ReactNode }> = ({ text }) => (
  <div className="py-12 text-center text-gray-500 dark:text-gray-400">
    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1}
        d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
      />
    </svg>
    <p className="mt-2">{text || 'No data'}</p>
  </div>
);

function TableComponent<T extends object>(props: TableProps<T>) {
  const {
    bordered = false,
    columns = [],
    dataSource = [],
    expandable,
    footer,
    loading = false,
    rowClassName,
    rowSelection,
    rowHoverable = true,
    scroll,
    showHeader = true,
    size = 'middle',
    sticky = false,
    tableLayout,
    rowKey = 'key',
    className,
    onChange,
    onHeaderRow,
    onRow,
    locale,
    pagination
  } = props;

  // Get row key function
  const getRowKey = useCallback(
    (record: T, index: number): React.Key => {
      if (typeof rowKey === 'function') {
        return rowKey(record);
      }
      const key = (record as Record<string, unknown>)[rowKey];
      return key !== undefined ? String(key) : index;
    },
    [rowKey]
  );

  // Hooks
  const { isSelected, isAllSelected, isIndeterminate, toggleRow, toggleAll } = useSelection(dataSource, rowSelection, getRowKey);

  const { isExpanded, toggleExpand } = useExpand(expandable, getRowKey);

  const { sortedData, getSortOrder, toggleSort } = useSorter(columns, dataSource, sorter => {
    onChange?.(pagination || {}, {}, sorter, { currentDataSource: sortedData, action: 'sort' });
  });

  // Pagination
  const paginatedData = useMemo(() => {
    if (pagination === false || !pagination) {
      return sortedData;
    }
    const { current = 1, pageSize = 10 } = pagination;
    const start = (current - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, pagination]);

  // Determine table layout
  const computedTableLayout = useMemo(() => {
    if (tableLayout) return tableLayout;
    if (columns.some(col => col.ellipsis || col.fixed)) return 'fixed';
    return 'auto';
  }, [tableLayout, columns]);

  // Scroll styles
  const scrollStyle = useMemo(() => {
    const style: React.CSSProperties = {};
    if (scroll?.x) {
      style.overflowX = 'auto';
    }
    if (scroll?.y) {
      style.overflowY = 'auto';
      style.maxHeight = scroll.y;
    }
    return style;
  }, [scroll]);

  const tableStyle = useMemo(() => {
    const style: React.CSSProperties = {
      tableLayout: computedTableLayout
    };
    if (scroll?.x && scroll.x !== true) {
      style.minWidth = scroll.x;
    }
    return style;
  }, [computedTableLayout, scroll]);

  const isEmpty = paginatedData.length === 0;

  return (
    <div className={cn('relative', className)}>
      {/* Loading overlay */}
      {loading && <LoadingSpinner />}

      {/* Table wrapper */}
      <div className={cn('overflow-hidden', bordered && 'border border-gray-200 dark:border-gray-700 rounded-lg')} style={scrollStyle}>
        <table className={cn('min-w-full divide-y divide-gray-200 dark:divide-gray-700', bordered && 'border-collapse')} style={tableStyle}>
          {/* Header */}
          {showHeader && (
            <TableHeader
              columns={columns}
              rowSelection={rowSelection}
              expandable={expandable}
              isAllSelected={isAllSelected}
              isIndeterminate={isIndeterminate}
              onSelectAll={toggleAll}
              onHeaderRow={onHeaderRow}
              getSortOrder={getSortOrder}
              onSort={toggleSort}
              bordered={bordered}
              sticky={sticky}
            />
          )}

          {/* Body */}
          {!isEmpty && (
            <TableBody
              columns={columns}
              dataSource={paginatedData}
              rowSelection={rowSelection}
              expandable={expandable}
              rowClassName={rowClassName}
              rowHoverable={rowHoverable}
              onRow={onRow}
              getRowKey={getRowKey}
              isSelected={isSelected}
              toggleRow={toggleRow}
              isExpanded={isExpanded}
              toggleExpand={toggleExpand}
              bordered={bordered}
              size={size}
            />
          )}
        </table>

        {/* Empty state */}
        {isEmpty && !loading && <EmptyState text={locale?.emptyText} />}
      </div>

      {/* Footer */}
      {footer && <div className="px-4 py-3 bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">{footer(paginatedData)}</div>}

      {/* Pagination */}
      {pagination && (
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 dark:border-gray-700">
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Showing {((pagination.current || 1) - 1) * (pagination.pageSize || 10) + 1} to {Math.min((pagination.current || 1) * (pagination.pageSize || 10), pagination.total || sortedData.length)} of{' '}
            {pagination.total || sortedData.length} results
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => pagination.onChange?.((pagination.current || 1) - 1, pagination.pageSize || 10)}
              disabled={(pagination.current || 1) <= 1}
              className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <button
              onClick={() => pagination.onChange?.((pagination.current || 1) + 1, pagination.pageSize || 10)}
              disabled={(pagination.current || 1) * (pagination.pageSize || 10) >= (pagination.total || sortedData.length)}
              className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default TableComponent;
