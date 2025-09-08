import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import {
  type SortingState,
  type VisibilityState,
  type ColumnFiltersState,
  type PaginationState,
  flexRender,
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
} from "@tanstack/react-table";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DataTablePagination } from "./TablePagination";
import { DataTableToolbar } from "@/components/data-table";

export interface FilterOption {
  columnId: string;
  title: string;
  options: { label: string; value: string; icon?: React.ComponentType<any> }[];
}

interface DataTableProps<TData> {
  data: TData[];
  columns: ColumnDef<TData>[];
  filterOptions?: FilterOption[];
  searchPlaceholder?: string;
  enableRowSelection?: boolean;
  onRowSelectionChange?: (selectedRows: TData[]) => void;
}

export function TableCard<TData>({ data, columns, filterOptions = [], searchPlaceholder = "Filter...", enableRowSelection = false, onRowSelectionChange }: DataTableProps<TData>) {
  const [searchParams, setSearchParams] = useSearchParams();

  // State untuk tabel
  const [rowSelection, setRowSelection] = useState({});
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [globalFilter, setGlobalFilter] = useState(searchParams.get("filter") || "");
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: Number(searchParams.get("page")) || 0,
    pageSize: Number(searchParams.get("pageSize")) || 10,
  });

  // Sync state dengan URL parameters
  useEffect(() => {
    const params = new URLSearchParams();

    if (globalFilter) params.set("filter", globalFilter);
    params.set("page", pagination.pageIndex.toString());
    params.set("pageSize", pagination.pageSize.toString());

    columnFilters.forEach((filter) => {
      if (filter.value) {
        params.set(filter.id, Array.isArray(filter.value) ? filter.value.join(",") : filter.value.toString());
      }
    });

    setSearchParams(params);
  }, [globalFilter, pagination, columnFilters, setSearchParams]);

  // Notify parent component when row selection changes
  useEffect(() => {
    if (onRowSelectionChange) {
      const selectedRowIds = Object.keys(rowSelection);
      const selectedRows = data.filter((_, index) => selectedRowIds.includes(index.toString()));
      onRowSelectionChange(selectedRows);
    }
  }, [rowSelection, data, onRowSelectionChange]);

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnVisibility,
      rowSelection,
      columnFilters,
      globalFilter,
      pagination,
    },
    enableRowSelection: enableRowSelection,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
    onGlobalFilterChange: setGlobalFilter,
    onColumnFiltersChange: setColumnFilters,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
  });

  return (
    <div className='space-y-4 max-sm:has-[div[role="toolbar"]]:mb-16'>
      <DataTableToolbar table={table} searchPlaceholder={searchPlaceholder} filters={filterOptions} />
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id} colSpan={header.colSpan}>
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <DataTablePagination table={table} />
    </div>
  );
}
