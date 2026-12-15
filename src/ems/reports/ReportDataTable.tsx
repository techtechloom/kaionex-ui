import { useMemo, type ReactNode } from "react";
import {
  DataTable,
  type DataTableColumn,
} from "../../components/DataTable";

export interface ReportColumn<T> {
  key: string;
  label: ReactNode;
  sortable?: boolean;
  sortValue?: (row: T) => string | number;
  searchValue?: (row: T) => string;
  render?: (row: T) => ReactNode;
}

export interface ReportDataTableProps<T extends object> {
  columns: ReportColumn<T>[];
  rows: T[];
  rowKey?: (row: T, index: number) => string;
  searchPlaceholder?: string;
  pageSize?: number;
  emptyMessage?: string;
  toolbar?: ReactNode;
  className?: string;
  loading?: boolean;
}

/** EMS report table — thin wrapper around Ion `DataTable`. */
export function ReportDataTable<T extends object>({
  columns,
  rows,
  rowKey,
  searchPlaceholder = "Search…",
  pageSize = 25,
  emptyMessage = "No rows for this period.",
  toolbar,
  className,
  loading,
}: ReportDataTableProps<T>) {
  const dataColumns = useMemo((): DataTableColumn<T>[] => {
    return columns.map((col) => ({
      id: col.key,
      header: col.label,
      sortable: col.sortable !== false,
      sortValue: col.sortValue,
      cell: (row) =>
        col.render
          ? col.render(row)
          : String((row as Record<string, unknown>)[col.key] ?? ""),
    }));
  }, [columns]);

  return (
    <div className={className}>
      <DataTable<T>
        columns={dataColumns}
        data={rows}
        searchable
        searchPlaceholder={searchPlaceholder}
        pageSize={pageSize}
        emptyMessage={emptyMessage}
        loading={loading}
        getRowId={rowKey}
        searchFilter={(row, q) => {
          const needle = q.trim().toLowerCase();
          if (!needle) return true;
          return columns.some((col) => {
            const v = col.searchValue
              ? col.searchValue(row)
              : String((row as Record<string, unknown>)[col.key] ?? "");
            return v.toLowerCase().includes(needle);
          });
        }}
        caption={toolbar ? undefined : undefined}
      />
      {toolbar ? (
        <div className="mt-2 flex justify-end">{toolbar}</div>
      ) : null}
    </div>
  );
}