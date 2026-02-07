'use client';

import React from 'react';

import cn from '@helpers/cn';

import { ColumnType, RowSelectionConfig, ExpandableConfig } from './interface';

interface TableBodyProps<T> {
  columns: ColumnType<T>[];
  dataSource: T[];
  rowSelection?: RowSelectionConfig<T>;
  expandable?: ExpandableConfig<T>;
  rowClassName?: (record: T, index: number) => string;
  rowHoverable?: boolean;
  onRow?: (record: T, index?: number) => React.HTMLAttributes<HTMLTableRowElement>;
  getRowKey: (record: T, index: number) => React.Key;
  isSelected: (key: React.Key) => boolean;
  toggleRow: (record: T, index: number) => void;
  isExpanded: (key: React.Key) => boolean;
  toggleExpand: (record: T, index: number) => void;
  bordered?: boolean;
  size?: 'large' | 'middle' | 'small';
}

const ExpandIcon: React.FC<{
  expanded: boolean;
  onClick: (e: React.MouseEvent) => void;
}> = ({ expanded, onClick }) => (
  <button onClick={onClick} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors">
    <svg className={cn('w-4 h-4 text-gray-500 transition-transform', expanded && 'rotate-90')} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  </button>
);

function getValueByDataIndex<T>(record: T, dataIndex?: string | string[]): unknown {
  if (!dataIndex) return undefined;
  if (Array.isArray(dataIndex)) {
    return dataIndex.reduce((obj: unknown, key) => {
      if (obj && typeof obj === 'object') {
        return (obj as Record<string, unknown>)[key];
      }
      return undefined;
    }, record);
  }
  return (record as Record<string, unknown>)[dataIndex];
}

export function TableBody<T>({
  columns,
  dataSource,
  rowSelection,
  expandable,
  rowClassName,
  rowHoverable = true,
  onRow,
  getRowKey,
  isSelected,
  toggleRow,
  isExpanded,
  toggleExpand,
  bordered,
  size = 'middle'
}: TableBodyProps<T>) {
  const paddingClass = {
    large: 'px-4 py-4',
    middle: 'px-4 py-3',
    small: 'px-3 py-2'
  }[size];

  const totalColumns = columns.length + (rowSelection ? 1 : 0) + (expandable?.showExpandColumn !== false && expandable?.expandedRowRender ? 1 : 0);

  return (
    <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
      {dataSource.map((record, index) => {
        const key = getRowKey(record, index);
        const selected = isSelected(key);
        const expanded = isExpanded(key);
        const rowProps = onRow?.(record, index) || {};
        const customClassName = rowClassName?.(record, index) || '';
        const checkboxProps = rowSelection?.getCheckboxProps?.(record);
        const isExpandable = expandable?.rowExpandable?.(record) ?? true;

        return (
          <React.Fragment key={key}>
            {/* Main row */}
            <tr {...rowProps} className={cn(rowHoverable && 'hover:bg-gray-50 dark:hover:bg-gray-800', selected && 'bg-blue-50 dark:bg-blue-900/20', customClassName, rowProps.className)}>
              {/* Expand cell */}
              {expandable?.showExpandColumn !== false && expandable?.expandedRowRender && (
                <td className={cn(paddingClass, bordered && 'border border-gray-200 dark:border-gray-700')}>
                  {isExpandable &&
                    (expandable.expandIcon ? (
                      expandable.expandIcon({
                        expanded,
                        onExpand: (r, e) => {
                          e.stopPropagation();
                          toggleExpand(r, index);
                        },
                        record
                      })
                    ) : (
                      <ExpandIcon
                        expanded={expanded}
                        onClick={e => {
                          e.stopPropagation();
                          toggleExpand(record, index);
                        }}
                      />
                    ))}
                </td>
              )}

              {/* Selection cell */}
              {rowSelection && (
                <td className={cn(paddingClass, bordered && 'border border-gray-200 dark:border-gray-700')}>
                  <input
                    type={rowSelection.type === 'radio' ? 'radio' : 'checkbox'}
                    checked={selected}
                    disabled={checkboxProps?.disabled}
                    name={checkboxProps?.name}
                    onChange={() => toggleRow(record, index)}
                    className={cn('w-4 h-4 border-gray-300 text-blue-600 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700', rowSelection.type === 'radio' ? 'rounded-full' : 'rounded')}
                  />
                </td>
              )}

              {/* Data cells */}
              {columns.map((column, colIndex) => {
                const colKey = column.key || String(column.dataIndex) || colIndex;
                const value = getValueByDataIndex(record, column.dataIndex);
                const cellProps = column.onCell?.(record, index) || {};

                let content: React.ReactNode = value as React.ReactNode;
                if (column.render) {
                  content = column.render(value, record, index);
                }

                const shouldEllipsis = column.ellipsis;
                const showTitle = typeof column.ellipsis === 'object' ? column.ellipsis.showTitle !== false : true;

                return (
                  <td
                    key={colKey}
                    {...cellProps}
                    className={cn(
                      paddingClass,
                      'text-sm text-gray-900 dark:text-gray-100',
                      column.align === 'center' && 'text-center',
                      column.align === 'right' && 'text-right',
                      bordered && 'border border-gray-200 dark:border-gray-700',
                      shouldEllipsis && 'truncate max-w-0',
                      column.className,
                      cellProps.className
                    )}
                    style={{
                      width: column.width,
                      minWidth: column.minWidth,
                      ...cellProps.style
                    }}
                    title={shouldEllipsis && showTitle && typeof content === 'string' ? content : undefined}
                  >
                    {content}
                  </td>
                );
              })}
            </tr>

            {/* Expanded row */}
            {expandable?.expandedRowRender && expanded && isExpandable && (
              <tr className="bg-gray-50 dark:bg-gray-800/50">
                <td colSpan={totalColumns} className={cn(paddingClass, bordered && 'border border-gray-200 dark:border-gray-700')}>
                  {expandable.expandedRowRender(record, index, 0, expanded)}
                </td>
              </tr>
            )}
          </React.Fragment>
        );
      })}
    </tbody>
  );
}
