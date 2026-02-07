'use client';

import React from 'react';

import cn from '@helpers/cn';

import { ColumnType, RowSelectionConfig, ExpandableConfig, SortOrder } from './interface';

interface TableHeaderProps<T> {
  columns: ColumnType<T>[];
  rowSelection?: RowSelectionConfig<T>;
  expandable?: ExpandableConfig<T>;
  isAllSelected: boolean;
  isIndeterminate: boolean;
  onSelectAll: () => void;
  onHeaderRow?: (columns: ColumnType<T>[], index?: number) => React.HTMLAttributes<HTMLTableRowElement>;
  getSortOrder: (column: ColumnType<T>) => SortOrder;
  onSort: (column: ColumnType<T>) => void;
  bordered?: boolean;
  sticky?: boolean | { offsetHeader?: number };
}

const SortIcon: React.FC<{ order: SortOrder }> = ({ order }) => (
  <span className="inline-flex flex-col ml-1 -space-y-1">
    <svg className={cn('w-3 h-3 transition-colors', order === 'ascend' ? 'text-blue-500' : 'text-gray-400')} viewBox="0 0 24 24" fill="currentColor">
      <path d="M7 14l5-5 5 5H7z" />
    </svg>
    <svg className={cn('w-3 h-3 transition-colors', order === 'descend' ? 'text-blue-500' : 'text-gray-400')} viewBox="0 0 24 24" fill="currentColor">
      <path d="M7 10l5 5 5-5H7z" />
    </svg>
  </span>
);

export function TableHeader<T>({ columns, rowSelection, expandable, isAllSelected, isIndeterminate, onSelectAll, onHeaderRow, getSortOrder, onSort, bordered, sticky }: TableHeaderProps<T>) {
  const headerRowProps = onHeaderRow?.(columns, 0) || {};
  const stickyOffset = typeof sticky === 'object' ? sticky.offsetHeader : 0;

  return (
    <thead className={cn('bg-gray-50 dark:bg-gray-800', sticky && 'sticky z-10')} style={sticky ? { top: stickyOffset || 0 } : undefined}>
      <tr {...headerRowProps}>
        {/* Expand column */}
        {expandable?.showExpandColumn !== false && expandable?.expandedRowRender && (
          <th
            className={cn('px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider', bordered && 'border border-gray-200 dark:border-gray-700')}
            style={{ width: expandable.columnWidth || 50 }}
          />
        )}

        {/* Selection column */}
        {rowSelection && (
          <th
            className={cn('px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider', bordered && 'border border-gray-200 dark:border-gray-700')}
            style={{ width: rowSelection.columnWidth || 50 }}
          >
            {rowSelection.columnTitle ||
              (rowSelection.type !== 'radio' && !rowSelection.hideSelectAll && (
                <input
                  type="checkbox"
                  checked={isAllSelected}
                  ref={el => {
                    if (el) el.indeterminate = isIndeterminate;
                  }}
                  onChange={onSelectAll}
                  className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700"
                />
              ))}
          </th>
        )}

        {/* Data columns */}
        {columns.map((column, index) => {
          const key = column.key || String(column.dataIndex) || index;
          const headerCellProps = column.onHeaderCell?.(column) || {};
          const sortOrder = getSortOrder(column);
          const isSortable = !!column.sorter;

          const title = typeof column.title === 'function' ? column.title({ sortColumns: [], filters: {} }) : column.title;

          return (
            <th
              key={key}
              {...headerCellProps}
              className={cn(
                'px-4 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider',
                column.align === 'center' && 'text-center',
                column.align === 'right' && 'text-right',
                !column.align && 'text-left',
                bordered && 'border border-gray-200 dark:border-gray-700',
                isSortable && 'cursor-pointer select-none hover:bg-gray-100 dark:hover:bg-gray-700',
                column.className,
                headerCellProps.className
              )}
              style={{
                width: column.width,
                minWidth: column.minWidth,
                ...headerCellProps.style
              }}
              onClick={isSortable ? () => onSort(column) : undefined}
            >
              <span className="inline-flex items-center">
                {title}
                {isSortable && <SortIcon order={sortOrder} />}
              </span>
            </th>
          );
        })}
      </tr>
    </thead>
  );
}
