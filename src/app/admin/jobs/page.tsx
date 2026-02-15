"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { AdminFilterBar } from "@/components/admin/admin-filter-bar";
import { AdminDataTable, type Column } from "@/components/admin/admin-data-table";

interface Job {
    id: string;
    title: string;
    category: string;
    qualification: string;
    state: string;
    district: string;
    status: string;
    createdAt: string;
    employer: { organizationName: string };
    _count: { applications: number };
}

const JOB_STATUSES = [
    { value: "ACTIVE", label: "Active" },
    { value: "DRAFT", label: "Draft" },
    { value: "CLOSED", label: "Closed" },
    { value: "FILLED", label: "Filled" },
];

const statusColors: Record<string, string> = {
    ACTIVE: "bg-green-100 text-green-700",
    DRAFT: "bg-gray-100 text-gray-700",
    CLOSED: "bg-red-100 text-red-700",
    FILLED: "bg-blue-100 text-blue-700",
};

export default function AdminJobsPage() {
    const { user } = useAuth();
    const router = useRouter();
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);
    const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
    const [filters, setFilters] = useState({
        search: "", state: "", district: "", category: "", status: "", dateFrom: "", dateTo: "",
    });

    const fetchJobs = useCallback(async (page = 1) => {
        setLoading(true);
        try {
            const params = new URLSearchParams({ page: String(page), limit: "10" });
            Object.entries(filters).forEach(([key, val]) => { if (val) params.set(key, val); });
            const res = await fetch(`/api/admin/jobs?${params}`);
            if (res.ok) {
                const data = await res.json();
                setJobs(data.jobs);
                setPagination(data.pagination);
            }
        } catch (error) {
            console.error("Failed to fetch jobs:", error);
        } finally {
            setLoading(false);
        }
    }, [filters]);

    useEffect(() => {
        if (user?.role === "ADMIN") fetchJobs();
    }, [user, fetchJobs]);

    const handleFilterChange = (key: string, value: string) => {
        setFilters((prev) => ({ ...prev, [key]: value }));
    };

    const formatDate = (dateStr: string) =>
        new Date(dateStr).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

    const columns: Column<Job>[] = [
        { key: "title", label: "Title", render: (item) => (
            <div>
                <p className="font-medium text-gray-900">{item.title}</p>
                <p className="text-xs text-gray-500">{item.employer.organizationName}</p>
            </div>
        )},
        { key: "category", label: "Category" },
        { key: "state", label: "Location", render: (item) => `${item.district}, ${item.state}` },
        { key: "status", label: "Status", render: (item) => (
            <span className={`px-2 py-1 rounded text-xs font-medium ${statusColors[item.status] || "bg-gray-100"}`}>
                {item.status}
            </span>
        )},
        { key: "applications", label: "Applicants", render: (item) => item._count.applications },
        { key: "createdAt", label: "Posted", render: (item) => formatDate(item.createdAt) },
    ];

    return (
        <div className="p-8">
            <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-8 mb-8 text-white">
                <h1 className="text-2xl font-bold">All Jobs</h1>
                <p className="text-gray-300 mt-1">{pagination.total} total jobs on the platform</p>
            </div>

            <AdminFilterBar
                filters={{ search: true, state: true, district: true, category: true, status: JOB_STATUSES, dateRange: true }}
                values={filters}
                onChange={handleFilterChange}
            />

            <AdminDataTable
                data={jobs}
                columns={columns}
                loading={loading}
                pagination={pagination}
                onPageChange={(page) => fetchJobs(page)}
                onRowClick={(item) => router.push(`/admin/jobs/${item.id}`)}
            />
        </div>
    );
}
