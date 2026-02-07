import { useState, useCallback } from 'react';

import { ExpandableConfig } from '../interface';

export function useExpand<T>(expandable: ExpandableConfig<T> | undefined, getRowKey: (record: T, index: number) => React.Key) {
  const [internalExpandedKeys, setInternalExpandedKeys] = useState<React.Key[]>(expandable?.defaultExpandedRowKeys || []);

  const expandedRowKeys = expandable?.expandedRowKeys ?? internalExpandedKeys;

  const isExpanded = useCallback((key: React.Key) => expandedRowKeys.includes(key), [expandedRowKeys]);

  const toggleExpand = useCallback(
    (record: T, index: number) => {
      const key = getRowKey(record, index);
      const expanded = !expandedRowKeys.includes(key);

      let newExpandedKeys: React.Key[];
      if (expanded) {
        newExpandedKeys = [...expandedRowKeys, key];
      } else {
        newExpandedKeys = expandedRowKeys.filter(k => k !== key);
      }

      if (!expandable?.expandedRowKeys) {
        setInternalExpandedKeys(newExpandedKeys);
      }

      expandable?.onExpand?.(expanded, record);
      expandable?.onExpandedRowsChange?.(newExpandedKeys);
    },
    [expandedRowKeys, expandable, getRowKey]
  );

  return {
    expandedRowKeys,
    isExpanded,
    toggleExpand
  };
}
