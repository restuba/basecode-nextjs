import React from 'react';

export type TableSize = 'large' | 'middle' | 'small';
export type TableLayout = 'auto' | 'fixed';
export type FixedType = boolean | 'start' | 'end';
export type AlignType = 'left' | 'right' | 'center';
export type SortOrder = 'ascend' | 'descend' | null;

export interface SorterResult<T> {
  column?: ColumnType<T>;
  order?: SortOrder;
  field?: string | string[];
}

export interface TablePaginationConfig {
  current?: number;
  pageSize?: number;
  total?: number;
  onChange?: (page: number, pageSize: number) => void;
}

export interface FilterValue {
  [key: string]: (string | number | boolean)[] | null;
}

export interface TableCurrentDataSource<T> {
  currentDataSource: T[];
  action: 'paginate' | 'sort' | 'filter';
}

export interface ColumnType<T> {
  /** Column alignment */
  align?: AlignType;
  /** Column className */
  className?: string;
  /** Unique key for this column */
  dataIndex?: string | string[];
  /** Unique key, uses dataIndex if not provided */
  key?: string;
  /** Ellipsis cell content */
  ellipsis?: boolean | { showTitle?: boolean };
  /** Fixed column */
  fixed?: FixedType;
  /** Cell renderer */
  render?: (value: unknown, record: T, index: number) => React.ReactNode;
  /** Column title */
  title?: React.ReactNode | ((props: { sortColumns?: SorterResult<T>[]; filters?: FilterValue }) => React.ReactNode);
  /** Column width */
  width?: string | number;
  /** Min width (only works with tableLayout="auto") */
  minWidth?: number;
  /** Props on per cell */
  onCell?: (record: T, rowIndex?: number) => React.HTMLAttributes<HTMLTableCellElement>;
  /** Props on per header cell */
  onHeaderCell?: (column: ColumnType<T>) => React.HTMLAttributes<HTMLTableCellElement>;
  /** Enable sorting */
  sorter?: boolean | ((a: T, b: T) => number);
  /** Default sort order */
  defaultSortOrder?: SortOrder;
  /** Sort directions */
  sortDirections?: SortOrder[];
}

export interface ExpandableConfig<T> {
  /** Expanded row keys */
  expandedRowKeys?: React.Key[];
  /** Default expanded row keys */
  defaultExpandedRowKeys?: React.Key[];
  /** Expand row renderer */
  expandedRowRender?: (record: T, index: number, indent: number, expanded: boolean) => React.ReactNode;
  /** Custom expand icon */
  expandIcon?: (props: { expanded: boolean; onExpand: (record: T, e: React.MouseEvent) => void; record: T }) => React.ReactNode;
  /** Row expandable condition */
  rowExpandable?: (record: T) => boolean;
  /** Callback when expand state changes */
  onExpand?: (expanded: boolean, record: T) => void;
  /** Callback when expanded rows change */
  onExpandedRowsChange?: (expandedKeys: React.Key[]) => void;
  /** Column width for expand icon */
  columnWidth?: string | number;
  /** Fixed expand column */
  fixed?: FixedType;
  /** Show expand column */
  showExpandColumn?: boolean;
}

export interface RowSelectionConfig<T> {
  /** Selected row keys */
  selectedRowKeys?: React.Key[];
  /** Default selected row keys */
  defaultSelectedRowKeys?: React.Key[];
  /** Selection type */
  type?: 'checkbox' | 'radio';
  /** Callback when selection changes */
  onChange?: (selectedRowKeys: React.Key[], selectedRows: T[]) => void;
  /** Callback when select/deselect one row */
  onSelect?: (record: T, selected: boolean, selectedRows: T[]) => void;
  /** Callback when select/deselect all rows */
  onSelectAll?: (selected: boolean, selectedRows: T[], changeRows: T[]) => void;
  /** Row selectable condition */
  getCheckboxProps?: (record: T) => { disabled?: boolean; name?: string };
  /** Fixed selection column */
  fixed?: FixedType;
  /** Column width */
  columnWidth?: string | number;
  /** Column title */
  columnTitle?: React.ReactNode;
  /** Hide select all checkbox */
  hideSelectAll?: boolean;
}

export interface ScrollConfig {
  /** Scroll width */
  x?: string | number | true;
  /** Scroll height */
  y?: string | number;
  /** Enable virtual scroll (for large data) */
  scrollToFirstRowOnChange?: boolean;
}

export interface StickyConfig {
  /** Offset from top */
  offsetHeader?: number;
  /** Offset from bottom for scroll bar */
  offsetScroll?: number;
  /** Get scroll container */
  getContainer?: () => HTMLElement;
}

export interface TableProps<T> {
  /** Show all table borders */
  bordered?: boolean;
  /** Columns configuration */
  columns?: ColumnType<T>[];
  /** Data source */
  dataSource?: T[];
  /** Expandable configuration */
  expandable?: ExpandableConfig<T>;
  /** Table footer */
  footer?: (currentPageData: T[]) => React.ReactNode;
  /** Loading state */
  loading?: boolean;
  /** Row className */
  rowClassName?: (record: T, index: number) => string;
  /** Row selection configuration */
  rowSelection?: RowSelectionConfig<T>;
  /** Enable row hover */
  rowHoverable?: boolean;
  /** Scroll configuration */
  scroll?: ScrollConfig;
  /** Show table header */
  showHeader?: boolean;
  /** Table size */
  size?: TableSize;
  /** Sticky header */
  sticky?: boolean | StickyConfig;
  /** Table layout */
  tableLayout?: TableLayout;
  /** Row key */
  rowKey?: string | ((record: T) => React.Key);
  /** Additional className */
  className?: string;
  /** Pagination, filters, sorter change callback */
  onChange?: (pagination: TablePaginationConfig, filters: FilterValue, sorter: SorterResult<T> | SorterResult<T>[], extra: TableCurrentDataSource<T>) => void;
  /** Props on per header row */
  onHeaderRow?: (columns: ColumnType<T>[], index?: number) => React.HTMLAttributes<HTMLTableRowElement>;
  /** Props on per row */
  onRow?: (record: T, index?: number) => React.HTMLAttributes<HTMLTableRowElement>;
  /** Locale for empty text */
  locale?: { emptyText?: React.ReactNode };
  /** Pagination config */
  pagination?: false | TablePaginationConfig;
}
