"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { AdminFilterBar } from "@/components/admin/admin-filter-bar";
import { AdminDataTable, type Column } from "@/components/admin/admin-data-table";

interface JobSeeker {
    id: string;
    fullName: string;
    category: string;
    qualification: string;
    district: string;
    state: string;
    yearsExperience: number;
    createdAt: string;
    user: { email: string; createdAt: string; emailVerified: string | null };
    _count: { applications: number };
}

export default function AdminJobSeekersPage() {
    const { user } = useAuth();
    const router = useRouter();
    const [jobSeekers, setJobSeekers] = useState<JobSeeker[]>([]);
    const [loading, setLoading] = useState(true);
    const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
    const [filters, setFilters] = useState({
        search: "", state: "", district: "", category: "", qualification: "", dateFrom: "", dateTo: "",
    });

    const fetchJobSeekers = useCallback(async (page = 1) => {
        setLoading(true);
        try {
            const params = new URLSearchParams({ page: String(page), limit: "10" });
            Object.entries(filters).forEach(([key, val]) => { if (val) params.set(key, val); });
            const res = await fetch(`/api/admin/job-seekers?${params}`);
            if (res.ok) {
                const data = await res.json();
                setJobSeekers(data.jobSeekers);
                setPagination(data.pagination);
            }
        } catch (error) {
            console.error("Failed to fetch job seekers:", error);
        } finally {
            setLoading(false);
        }
    }, [filters]);

    useEffect(() => {
        if (user?.role === "ADMIN") fetchJobSeekers();
    }, [user, fetchJobSeekers]);

    const handleFilterChange = (key: string, value: string) => {
        setFilters((prev) => ({ ...prev, [key]: value }));
    };

    const formatDate = (dateStr: string) =>
        new Date(dateStr).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

    const columns: Column<JobSeeker>[] = [
        { key: "fullName", label: "Name", render: (item) => (
            <p className="font-medium text-gray-900">{item.fullName}</p>
        )},
        { key: "category", label: "Category" },
        { key: "qualification", label: "Qualification" },
        { key: "state", label: "Location", render: (item) => `${item.district}, ${item.state}` },
        { key: "yearsExperience", label: "Experience", render: (item) => `${item.yearsExperience} yr` },
        { key: "applications", label: "Applications", render: (item) => item._count.applications },
        { key: "createdAt", label: "Registered", render: (item) => formatDate(item.createdAt) },
    ];

    return (
        <div className="p-8">
            <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-8 mb-8 text-white">
                <h1 className="text-2xl font-bold">All Job Seekers</h1>
                <p className="text-gray-300 mt-1">{pagination.total} registered job seekers</p>
            </div>

            <AdminFilterBar
                filters={{ search: true, state: true, district: true, category: true, dateRange: true }}
                values={filters}
                onChange={handleFilterChange}
            />

            <AdminDataTable
                data={jobSeekers}
                columns={columns}
                loading={loading}
                pagination={pagination}
                onPageChange={(page) => fetchJobSeekers(page)}
                onRowClick={(item) => router.push(`/admin/job-seekers/${item.id}`)}
            />
        </div>
    );
}
