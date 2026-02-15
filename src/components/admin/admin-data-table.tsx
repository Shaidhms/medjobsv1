"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { type ReactNode } from "react";

export interface Column<T> {
    key: string;
    label: string;
    render?: (item: T) => ReactNode;
}

interface AdminDataTableProps<T> {
    data: T[];
    columns: Column<T>[];
    loading: boolean;
    pagination?: {
        page: number;
        totalPages: number;
        total: number;
    };
    onPageChange?: (page: number) => void;
    onRowClick?: (item: T) => void;
    keyField?: string;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function AdminDataTable<T extends Record<string, any>>({
    data,
    columns,
    loading,
    pagination,
    onPageChange,
    onRowClick,
    keyField = "id",
}: AdminDataTableProps<T>) {
    if (loading) {
        return (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="animate-pulse">
                    <div className="h-12 bg-gray-50 border-b" />
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="h-16 border-b border-gray-50 flex items-center px-6 gap-4">
                            <div className="h-4 bg-gray-200 rounded w-1/4" />
                            <div className="h-4 bg-gray-200 rounded w-1/6" />
                            <div className="h-4 bg-gray-200 rounded w-1/5" />
                            <div className="h-4 bg-gray-200 rounded w-1/6" />
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (data.length === 0) {
        return (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
                <p className="text-gray-500">No data found</p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="bg-gray-50 border-b border-gray-100">
                            {columns.map((col) => (
                                <th
                                    key={col.key}
                                    className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-3"
                                >
                                    {col.label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((item, index) => (
                            <tr
                                key={item[keyField] as string || index}
                                onClick={() => onRowClick?.(item)}
                                className={`border-b border-gray-50 ${
                                    index % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                                } ${onRowClick ? "cursor-pointer hover:bg-teal-50/50" : ""}`}
                            >
                                {columns.map((col) => (
                                    <td key={col.key} className="px-6 py-4 text-sm text-gray-700">
                                        {col.render
                                            ? col.render(item)
                                            : (item[col.key] as ReactNode) ?? "-"}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {pagination && pagination.totalPages > 1 && (
                <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100">
                    <p className="text-sm text-gray-500">
                        Showing page {pagination.page} of {pagination.totalPages} ({pagination.total} total)
                    </p>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => onPageChange?.(pagination.page - 1)}
                            disabled={pagination.page <= 1}
                            className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => onPageChange?.(pagination.page + 1)}
                            disabled={pagination.page >= pagination.totalPages}
                            className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
