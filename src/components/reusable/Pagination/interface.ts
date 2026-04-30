import type { ReactNode } from 'react';

export interface PaginationProps {
  /** Current page (1-based) */
  current: number;
  /** Items per page */
  pageSize: number;
  /** Total items */
  total: number;
  /** Page size options */
  pageSizeOptions?: number[];
  /** Show size changer */
  showSizeChanger?: boolean;
  /** Show quick jumper */
  showQuickJumper?: boolean;
  /** Show total info */
  showTotal?: (total: number, range: [number, number]) => ReactNode;
  /** Page change handler */
  onChange?: (page: number, pageSize: number) => void;
  /** Additional className */
  className?: string;
}
