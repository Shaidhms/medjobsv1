"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { AdminFilterBar } from "@/components/admin/admin-filter-bar";
import { AdminDataTable, type Column } from "@/components/admin/admin-data-table";
import { CheckCircle, XCircle } from "lucide-react";

interface Employer {
    id: string;
    organizationName: string;
    category: string;
    district: string;
    state: string;
    verified: boolean;
    createdAt: string;
    user: { email: string; createdAt: string; emailVerified: string | null };
    _count: { jobs: number };
}

export default function AdminEmployersPage() {
    const { user } = useAuth();
    const router = useRouter();
    const [employers, setEmployers] = useState<Employer[]>([]);
    const [loading, setLoading] = useState(true);
    const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
    const [filters, setFilters] = useState({
        search: "", state: "", district: "", employerCategory: "", dateFrom: "", dateTo: "",
    });

    const fetchEmployers = useCallback(async (page = 1) => {
        setLoading(true);
        try {
            const params = new URLSearchParams({ page: String(page), limit: "10" });
            if (filters.search) params.set("search", filters.search);
            if (filters.state) params.set("state", filters.state);
            if (filters.district) params.set("district", filters.district);
            if (filters.employerCategory) params.set("category", filters.employerCategory);
            if (filters.dateFrom) params.set("dateFrom", filters.dateFrom);
            if (filters.dateTo) params.set("dateTo", filters.dateTo);
            const res = await fetch(`/api/admin/employers?${params}`);
            if (res.ok) {
                const data = await res.json();
                setEmployers(data.employers);
                setPagination(data.pagination);
            }
        } catch (error) {
            console.error("Failed to fetch employers:", error);
        } finally {
            setLoading(false);
        }
    }, [filters]);

    useEffect(() => {
        if (user?.role === "ADMIN") fetchEmployers();
    }, [user, fetchEmployers]);

    const handleFilterChange = (key: string, value: string) => {
        setFilters((prev) => ({ ...prev, [key]: value }));
    };

    const formatDate = (dateStr: string) =>
        new Date(dateStr).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

    const columns: Column<Employer>[] = [
        { key: "organizationName", label: "Organization", render: (item) => (
            <p className="font-medium text-gray-900">{item.organizationName}</p>
        )},
        { key: "category", label: "Category", render: (item) => item.category.replace(/_/g, " ") },
        { key: "state", label: "Location", render: (item) => `${item.district}, ${item.state}` },
        { key: "email", label: "Email", render: (item) => item.user.email },
        { key: "jobs", label: "Jobs", render: (item) => item._count.jobs },
        { key: "verified", label: "Verified", render: (item) => (
            item.verified
                ? <CheckCircle className="w-5 h-5 text-green-600" />
                : <XCircle className="w-5 h-5 text-gray-300" />
        )},
        { key: "createdAt", label: "Registered", render: (item) => formatDate(item.createdAt) },
    ];

    return (
        <div className="p-8">
            <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-8 mb-8 text-white">
                <h1 className="text-2xl font-bold">All Employers</h1>
                <p className="text-gray-300 mt-1">{pagination.total} registered employers</p>
            </div>

            <AdminFilterBar
                filters={{ search: true, state: true, district: true, employerCategory: true, dateRange: true }}
                values={filters}
                onChange={handleFilterChange}
            />

            <AdminDataTable
                data={employers}
                columns={columns}
                loading={loading}
                pagination={pagination}
                onPageChange={(page) => fetchEmployers(page)}
                onRowClick={(item) => router.push(`/admin/employers/${item.id}`)}
            />
        </div>
    );
}
