import { useState, useCallback, useMemo } from 'react';

import { ColumnType, SortOrder, SorterResult } from '../interface';

export function useSorter<T>(columns: ColumnType<T>[], dataSource: T[], onChange?: (sorter: SorterResult<T>) => void) {
  const [sortState, setSortState] = useState<{
    columnKey?: string;
    order: SortOrder;
  }>(() => {
    const defaultSortColumn = columns.find(col => col.defaultSortOrder);
    if (defaultSortColumn) {
      return {
        columnKey: String(defaultSortColumn.key || defaultSortColumn.dataIndex),
        order: defaultSortColumn.defaultSortOrder || null
      };
    }
    return { order: null };
  });

  const getNextSortOrder = useCallback((column: ColumnType<T>, currentOrder: SortOrder): SortOrder => {
    const directions = column.sortDirections || ['ascend', 'descend', null];
    const currentIndex = directions.indexOf(currentOrder);
    const nextIndex = (currentIndex + 1) % directions.length;
    return directions[nextIndex] ?? null;
  }, []);

  const toggleSort = useCallback(
    (column: ColumnType<T>) => {
      const columnKey = String(column.key || column.dataIndex);
      const isSameColumn = sortState.columnKey === columnKey;
      const currentOrder = isSameColumn ? sortState.order : null;
      const nextOrder = getNextSortOrder(column, currentOrder);

      const newState = {
        columnKey: nextOrder ? columnKey : undefined,
        order: nextOrder
      };

      setSortState(newState);

      onChange?.({
        column: nextOrder ? column : undefined,
        order: nextOrder,
        field: column.dataIndex
      });
    },
    [sortState, getNextSortOrder, onChange]
  );

  const sortedData = useMemo(() => {
    if (!sortState.order || !sortState.columnKey) {
      return dataSource;
    }

    const column = columns.find(col => String(col.key || col.dataIndex) === sortState.columnKey);

    if (!column || !column.sorter) {
      return dataSource;
    }

    const sorterFn =
      typeof column.sorter === 'function'
        ? column.sorter
        : (a: T, b: T) => {
            const dataIndex = column.dataIndex;
            if (!dataIndex) return 0;
            const aValue = getValueByDataIndex(a, dataIndex);
            const bValue = getValueByDataIndex(b, dataIndex);
            if (aValue < bValue) return -1;
            if (aValue > bValue) return 1;
            return 0;
          };

    const sorted = [...dataSource].sort(sorterFn);
    return sortState.order === 'descend' ? sorted.reverse() : sorted;
  }, [dataSource, columns, sortState]);

  const getSortOrder = useCallback(
    (column: ColumnType<T>): SortOrder => {
      const columnKey = String(column.key || column.dataIndex);
      if (sortState.columnKey === columnKey) {
        return sortState.order;
      }
      return null;
    },
    [sortState]
  );

  return {
    sortedData,
    sortState,
    toggleSort,
    getSortOrder
  };
}

function getValueByDataIndex<T>(record: T, dataIndex: string | string[]): unknown {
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
