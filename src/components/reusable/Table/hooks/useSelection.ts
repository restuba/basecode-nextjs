import { useState, useCallback, useMemo } from 'react';

import { RowSelectionConfig } from '../interface';

export function useSelection<T>(dataSource: T[], rowSelection: RowSelectionConfig<T> | undefined, getRowKey: (record: T, index: number) => React.Key) {
  const [internalSelectedKeys, setInternalSelectedKeys] = useState<React.Key[]>(rowSelection?.defaultSelectedRowKeys || []);

  const selectedRowKeys = rowSelection?.selectedRowKeys ?? internalSelectedKeys;

  const isSelected = useCallback((key: React.Key) => selectedRowKeys.includes(key), [selectedRowKeys]);

  const isAllSelected = useMemo(() => {
    if (dataSource.length === 0) return false;
    return dataSource.every((record, index) => {
      const key = getRowKey(record, index);
      const checkboxProps = rowSelection?.getCheckboxProps?.(record);
      if (checkboxProps?.disabled) return true;
      return selectedRowKeys.includes(key);
    });
  }, [dataSource, selectedRowKeys, getRowKey, rowSelection]);

  const isIndeterminate = useMemo(() => {
    if (dataSource.length === 0) return false;
    const selectableKeys = dataSource.filter(record => !rowSelection?.getCheckboxProps?.(record)?.disabled).map((record, index) => getRowKey(record, index));
    const selectedCount = selectableKeys.filter(key => selectedRowKeys.includes(key)).length;
    return selectedCount > 0 && selectedCount < selectableKeys.length;
  }, [dataSource, selectedRowKeys, getRowKey, rowSelection]);

  const toggleRow = useCallback(
    (record: T, index: number) => {
      const key = getRowKey(record, index);
      const isRadio = rowSelection?.type === 'radio';

      let newSelectedKeys: React.Key[];
      let newSelectedRows: T[];

      if (isRadio) {
        newSelectedKeys = [key];
        newSelectedRows = [record];
      } else {
        if (selectedRowKeys.includes(key)) {
          newSelectedKeys = selectedRowKeys.filter(k => k !== key);
        } else {
          newSelectedKeys = [...selectedRowKeys, key];
        }
        newSelectedRows = dataSource.filter((r, i) => newSelectedKeys.includes(getRowKey(r, i)));
      }

      if (!rowSelection?.selectedRowKeys) {
        setInternalSelectedKeys(newSelectedKeys);
      }

      rowSelection?.onChange?.(newSelectedKeys, newSelectedRows);
      rowSelection?.onSelect?.(record, !selectedRowKeys.includes(key), newSelectedRows);
    },
    [dataSource, selectedRowKeys, getRowKey, rowSelection]
  );

  const toggleAll = useCallback(() => {
    const selectableRecords = dataSource.filter(record => !rowSelection?.getCheckboxProps?.(record)?.disabled);
    const selectableKeys = selectableRecords.map(record => getRowKey(record, dataSource.indexOf(record)));

    let newSelectedKeys: React.Key[];
    let newSelectedRows: T[];

    if (isAllSelected) {
      newSelectedKeys = selectedRowKeys.filter(key => !selectableKeys.includes(key));
      newSelectedRows = [];
    } else {
      const existingNonSelectableKeys = selectedRowKeys.filter(key => !selectableKeys.includes(key));
      newSelectedKeys = [...existingNonSelectableKeys, ...selectableKeys];
      newSelectedRows = selectableRecords;
    }

    if (!rowSelection?.selectedRowKeys) {
      setInternalSelectedKeys(newSelectedKeys);
    }

    rowSelection?.onChange?.(newSelectedKeys, newSelectedRows);
    rowSelection?.onSelectAll?.(!isAllSelected, newSelectedRows, selectableRecords);
  }, [dataSource, selectedRowKeys, isAllSelected, getRowKey, rowSelection]);

  return {
    selectedRowKeys,
    isSelected,
    isAllSelected,
    isIndeterminate,
    toggleRow,
    toggleAll
  };
}
