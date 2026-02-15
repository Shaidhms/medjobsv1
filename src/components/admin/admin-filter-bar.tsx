"use client";

import { Search } from "lucide-react";
import { CATEGORIES, STATES, getDistrictsForState, EMPLOYER_CATEGORIES } from "@/lib/constants";

interface FilterConfig {
    search?: boolean;
    state?: boolean;
    district?: boolean;
    category?: boolean;
    employerCategory?: boolean;
    qualification?: boolean;
    status?: { value: string; label: string }[];
    dateRange?: boolean;
}

interface FilterValues {
    search?: string;
    state?: string;
    district?: string;
    category?: string;
    employerCategory?: string;
    qualification?: string;
    status?: string;
    dateFrom?: string;
    dateTo?: string;
}

interface AdminFilterBarProps {
    filters: FilterConfig;
    values: FilterValues;
    onChange: (key: string, value: string) => void;
}

export function AdminFilterBar({ filters, values, onChange }: AdminFilterBarProps) {
    const districts = values.state ? getDistrictsForState(values.state) : [];

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6">
            <div className="flex flex-wrap gap-3">
                {filters.search && (
                    <div className="relative flex-1 min-w-[200px]">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search..."
                            value={values.search || ""}
                            onChange={(e) => onChange("search", e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        />
                    </div>
                )}

                {filters.category && (
                    <select
                        value={values.category || ""}
                        onChange={(e) => onChange("category", e.target.value)}
                        className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                    >
                        <option value="">All Categories</option>
                        {CATEGORIES.map((c) => (
                            <option key={c.value} value={c.value}>{c.label}</option>
                        ))}
                    </select>
                )}

                {filters.employerCategory && (
                    <select
                        value={values.employerCategory || ""}
                        onChange={(e) => onChange("employerCategory", e.target.value)}
                        className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                    >
                        <option value="">All Types</option>
                        {EMPLOYER_CATEGORIES.map((c) => (
                            <option key={c.value} value={c.value}>{c.label}</option>
                        ))}
                    </select>
                )}

                {filters.state && (
                    <select
                        value={values.state || ""}
                        onChange={(e) => {
                            onChange("state", e.target.value);
                            onChange("district", "");
                        }}
                        className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                    >
                        <option value="">All States</option>
                        {STATES.map((s) => (
                            <option key={s} value={s}>{s}</option>
                        ))}
                    </select>
                )}

                {filters.district && (
                    <select
                        value={values.district || ""}
                        onChange={(e) => onChange("district", e.target.value)}
                        disabled={!values.state}
                        className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 disabled:opacity-50"
                    >
                        <option value="">All Districts</option>
                        {districts.map((d) => (
                            <option key={d} value={d}>{d}</option>
                        ))}
                    </select>
                )}

                {filters.status && (
                    <select
                        value={values.status || ""}
                        onChange={(e) => onChange("status", e.target.value)}
                        className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                    >
                        <option value="">All Status</option>
                        {filters.status.map((s) => (
                            <option key={s.value} value={s.value}>{s.label}</option>
                        ))}
                    </select>
                )}

                {filters.dateRange && (
                    <>
                        <input
                            type="date"
                            value={values.dateFrom || ""}
                            onChange={(e) => onChange("dateFrom", e.target.value)}
                            className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                        />
                        <input
                            type="date"
                            value={values.dateTo || ""}
                            onChange={(e) => onChange("dateTo", e.target.value)}
                            className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                        />
                    </>
                )}
            </div>
        </div>
    );
}
