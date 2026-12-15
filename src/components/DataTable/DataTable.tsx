import { useMemo, useState, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "../../utils/cn";
import { TextInput } from "../FormInputs";
import { Button } from "../Button";

export interface DataTableColumn<T> {
  id: string;
  header: ReactNode;
  cell: (row: T, index: number) => ReactNode;
  sortable?: boolean;
  sortValue?: (row: T) => string | number;
  align?: "left" | "center" | "right";
  width?: string | number;
  className?: string;
}

export interface DataTableProps<T> extends HTMLAttributes<HTMLDivElement> {
  columns: DataTableColumn<T>[];
  data: T[];
  getRowId?: (row: T, index: number) => string;
  emptyMessage?: ReactNode;
  caption?: string;
  dense?: boolean;
  searchable?: boolean;
  searchPlaceholder?: string;
  searchFilter?: (row: T, query: string) => boolean;
  pageSize?: number;
  loading?: boolean;
  skeletonRows?: number;
}

const alignClass = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

export function DataTable<T>({
  columns,
  data,
  getRowId,
  emptyMessage = "No records found.",
  caption,
  dense = false,
  searchable = false,
  searchPlaceholder = "Search…",
  searchFilter,
  pageSize = 10,
  loading = false,
  skeletonRows = 5,
  className,
  ...rest
}: DataTableProps<T>) {
  const [query, setQuery] = useState("");
  const [sortId, setSortId] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(0);
  const cellPad = dense ? "px-3 py-2" : "px-4 py-3";

  const filtered = useMemo(() => {
    if (!query.trim()) return data;
    const q = query.toLowerCase();
    return data.filter((row) => {
      if (searchFilter) return searchFilter(row, q);
      return JSON.stringify(row).toLowerCase().includes(q);
    });
  }, [data, query, searchFilter]);

  const sorted = useMemo(() => {
    if (!sortId) return filtered;
    const col = columns.find((c) => c.id === sortId);
    if (!col?.sortable) return filtered;
    const getter =
      col.sortValue ??
      ((row: T) => String(col.cell(row, 0)));
    return [...filtered].sort((a, b) => {
      const av = getter(a);
      const bv = getter(b);
      if (av < bv) return sortDir === "asc" ? -1 : 1;
      if (av > bv) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
  }, [filtered, sortId, sortDir, columns]);

  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize));
  const safePage = Math.min(page, pageCount - 1);
  const pageRows = sorted.slice(
    safePage * pageSize,
    safePage * pageSize + pageSize,
  );

  const toggleSort = (id: string) => {
    if (sortId === id) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortId(id);
      setSortDir("asc");
    }
  };

  return (
    <div
      className={cn(
        "w-full overflow-hidden rounded-kx-lg border border-kx-border bg-kx-surface-raised shadow-kx-sm",
        className,
      )}
      {...rest}
    >
      {searchable ? (
        <div className="border-b border-kx-border p-3">
          <TextInput
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(0);
            }}
            placeholder={searchPlaceholder}
            aria-label="Search table"
          />
        </div>
      ) : null}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          {caption ? <caption className="sr-only">{caption}</caption> : null}
          <thead>
            <tr className="border-b border-kx-border bg-kx-surface">
              {columns.map((column) => (
                <th
                  key={column.id}
                  scope="col"
                  style={column.width ? { width: column.width } : undefined}
                  className={cn(
                    cellPad,
                    "font-medium text-kx-text-muted",
                    alignClass[column.align ?? "left"],
                    column.className,
                  )}
                >
                  {column.sortable ? (
                    <button
                      type="button"
                      className="inline-flex items-center gap-1 hover:text-kx-text"
                      onClick={() => toggleSort(column.id)}
                    >
                      {column.header}
                      <span className="text-[10px] text-kx-text-subtle">
                        {sortId === column.id
                          ? sortDir === "asc"
                            ? "▲"
                            : "▼"
                          : "↕"}
                      </span>
                    </button>
                  ) : (
                    column.header
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: skeletonRows }).map((_, rowIdx) => (
                  <tr
                    key={`sk-${rowIdx}`}
                    className="border-b border-kx-border last:border-b-0"
                  >
                    {columns.map((column) => (
                      <td key={column.id} className={cellPad}>
                        <div className="h-4 animate-pulse rounded bg-kx-surface-sunken" />
                      </td>
                    ))}
                  </tr>
                ))
              : pageRows.length === 0
                ? (
                    <tr>
                      <td
                        colSpan={columns.length}
                        className={cn(cellPad, "text-center text-kx-text-muted")}
                      >
                        {emptyMessage}
                      </td>
                    </tr>
                  )
                : pageRows.map((row, index) => {
                    const absoluteIndex = safePage * pageSize + index;
                    const rowId =
                      getRowId?.(row, absoluteIndex) ?? String(absoluteIndex);
                    return (
                      <tr
                        key={rowId}
                        className="border-b border-kx-border last:border-b-0 transition-colors hover:bg-kx-surface/70"
                      >
                        {columns.map((column) => (
                          <td
                            key={column.id}
                            className={cn(
                              cellPad,
                              "text-kx-text",
                              alignClass[column.align ?? "left"],
                              column.className,
                            )}
                          >
                            {column.cell(row, absoluteIndex)}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
          </tbody>
        </table>
      </div>
      {!loading && sorted.length > pageSize ? (
        <div className="flex items-center justify-between gap-3 border-t border-kx-border px-3 py-2">
          <p className="text-xs text-kx-text-muted">
            {sorted.length} result{sorted.length === 1 ? "" : "s"} · Page{" "}
            {safePage + 1} of {pageCount}
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={safePage === 0}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={safePage >= pageCount - 1}
              onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
            >
              Next
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
