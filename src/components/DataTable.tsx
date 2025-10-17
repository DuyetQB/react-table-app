import * as React from "react";
import {
  Search,
  SlidersHorizontal,
  Plus,
  Sparkles,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Download,
} from "lucide-react";
import { makeRowId } from "@/utils/id";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
} from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type Column<T> = {
  header: string;
  accessor: keyof T;
  align?: "left" | "center" | "right";
  sortable?: boolean;
};

type DataTableProps<T> = {
  title?: string;
  caption?: string;
  columns: Column<T>[];
  data: T[];
  pageSize?: number;
  onAddRow?: () => void;
  onAskAI?: () => void;
};

type SortConfig<T> = {
  key: keyof T | null;
  direction: "asc" | "desc" | null;
};

export function DataTable<T extends { id?: string | number }>({
  title = "Data Table",
  caption,
  columns,
  data,
  pageSize = 100,
  onAddRow,
  onAskAI,
}: DataTableProps<T>) {
  const [visiblePages, setVisiblePages] = React.useState(1);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [sortConfig, setSortConfig] = React.useState<SortConfig<T>>({
    key: null,
    direction: null,
  });

  const containerRef = React.useRef<HTMLDivElement>(null);

  const filteredData = React.useMemo(() => {
    if (!searchQuery) return data;
    const q = searchQuery.toLowerCase();

    return data.filter((row) =>
      columns.some((col) => {
        const value = row[col.accessor];
        if (value === null || value === undefined) return false;

        if (typeof value === "string" || typeof value === "number") {
          return value.toString().toLowerCase().includes(q);
        }

        if (typeof value === "boolean") {
          return value.toString().toLowerCase().includes(q);
        }

        if (typeof value === "object") {
          try {
            return JSON.stringify(value).toLowerCase().includes(q);
          } catch {
            return false;
          }
        }

        return false;
      })
    );
  }, [data, searchQuery, columns]);

  const sortedData = React.useMemo(() => {
    if (!sortConfig.key || !sortConfig.direction) return filteredData;
    return [...filteredData].sort((a, b) => {
      const aVal = a[sortConfig.key!];
      const bVal = b[sortConfig.key!];
      if (aVal === bVal) return 0;
      const comparison = aVal < bVal ? -1 : 1;
      return sortConfig.direction === "asc" ? comparison : -comparison;
    });
  }, [filteredData, sortConfig]);

  const visibleCount = Math.min(sortedData.length, visiblePages * pageSize);

  const handleScroll = React.useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    if (el.scrollTop + el.clientHeight + 100 >= el.scrollHeight) {
      setVisiblePages((p) => {
        if (p * pageSize >= sortedData.length) return p;
        return p + 1;
      });
    }
  }, [sortedData.length, pageSize]);

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.addEventListener("scroll", handleScroll);
    return () => el.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const handleSort = (key: keyof T) => {
    setSortConfig((prev) => {
      if (prev.key !== key) {
        return { key, direction: "asc" };
      }
      if (prev.direction === "asc") {
        return { key, direction: "desc" };
      }
      return { key: null, direction: null };
    });
  };

  const getSortIcon = (key: keyof T) => {
    if (sortConfig.key !== key) {
      return <ArrowUpDown className="w-3.5 h-3.5 ml-1 opacity-40" />;
    }
    return sortConfig.direction === "asc" ? (
      <ArrowUp className="w-3.5 h-3.5 ml-1" />
    ) : (
      <ArrowDown className="w-3.5 h-3.5 ml-1" />
    );
  };

  return (
    <Card className="border-0 shadow-lg bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="border-b bg-white/50 backdrop-blur-sm">
        <div className="p-4 space-y-4 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
              {title}
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">
              {sortedData.length} records
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Search across all columns..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white border-slate-200 focus:ring-2 focus:ring-purple-500/20"
              />
            </div>
            <Button
              onClick={onAddRow}
              className="gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200"
            >
              <Plus className="w-4 h-4" /> Add Row
            </Button>
            <Button
              onClick={void 0}
              className="pl-10 bg-black border-slate-200 focus:ring-2 focus:ring-purple-500/20"
            >
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </Button>
            <Button className="gap-2 bg-white text-slate-700 border-slate-200 hover:bg-slate-50">
              <Download className="w-4 h-4" /> Export
            </Button>
            <Button
              onClick={onAskAI}
              className="gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0 hover:from-purple-600 hover:to-pink-600 shadow-md hover:shadow-lg transition-all"
            >
              <Sparkles className="w-4 h-4" /> Ask AI
            </Button>
          </div>
        </div>
      </div>

      <CardContent className="p-0">
        <div ref={containerRef} className="h-[600px] overflow-auto">
          <Table>
            {caption && <TableCaption>{caption}</TableCaption>}
            <TableHeader className="sticky top-0 bg-slate-100 z-10 shadow-sm">
              <TableRow className="hover:bg-transparent border-slate-200">
                {columns.map((col) => (
                  <TableHead
                    key={col.accessor as string}
                    className={`font-semibold text-slate-700 ${
                      col.align === "center"
                        ? "text-center"
                        : col.align === "right"
                        ? "text-right"
                        : ""
                    }`}
                  >
                    {col.sortable !== false ? (
                      <button
                        onClick={() => handleSort(col.accessor)}
                        className="flex items-center hover:text-purple-600 transition-colors"
                      >
                        {col.header}
                        {getSortIcon(col.accessor)}
                      </button>
                    ) : (
                      col.header
                    )}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>

            <TableBody>
              {sortedData.slice(0, visibleCount).length > 0 ? (
                sortedData.slice(0, visibleCount).map((row, i) => (
                  <TableRow
                    key={makeRowId(row, i)}
                    className="hover:bg-slate-50 transition-colors border-slate-200"
                  >
                    {columns.map((col) => (
                      <TableCell
                        key={col.accessor as string}
                        className={`text-slate-700 ${
                          col.align === "center"
                            ? "text-center"
                            : col.align === "right"
                            ? "text-right"
                            : ""
                        }`}
                      >
                        {row[col.accessor] as React.ReactNode}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={columns.length}
                    className="text-center text-slate-500 py-4"
                  >
                    No data found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <div className="p-4 border-t bg-white/50 backdrop-blur-sm flex items-center justify-between text-sm">
          <div className="flex items-center gap-4">
            <span className="text-slate-600">
              Showing{" "}
              <span className="font-semibold text-slate-900">
                {visibleCount}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-slate-900">
                {sortedData.length}
              </span>{" "}
              rows
            </span>
            {searchQuery && (
              <span className="text-slate-500">
                (filtered from {data.length} total)
              </span>
            )}
          </div>
          {visibleCount < sortedData.length && (
            <span className="text-slate-400 text-xs">Scroll for more...</span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
