"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { AdminFilterBar } from "@/components/admin/admin-filter-bar";
import { AdminDataTable, type Column } from "@/components/admin/admin-data-table";

interface Application {
    id: string;
    status: string;
    appliedAt: string;
    job: {
        id: string;
        title: string;
        category: string;
        employer: { organizationName: string };
    };
    jobSeeker: {
        id: string;
        fullName: string;
        category: string;
        qualification: string;
    };
}

const APPLICATION_STATUSES = [
    { value: "PENDING", label: "Pending" },
    { value: "SHORTLISTED", label: "Shortlisted" },
    { value: "SELECTED_FOR_INTERVIEW", label: "Interview" },
    { value: "OFFERED", label: "Offered" },
    { value: "REJECTED", label: "Rejected" },
    { value: "POSITION_FILLED", label: "Filled" },
    { value: "WITHDRAWN", label: "Withdrawn" },
];

const statusColors: Record<string, string> = {
    PENDING: "bg-yellow-100 text-yellow-700",
    SHORTLISTED: "bg-blue-100 text-blue-700",
    SELECTED_FOR_INTERVIEW: "bg-purple-100 text-purple-700",
    OFFERED: "bg-green-100 text-green-700",
    REJECTED: "bg-red-100 text-red-700",
    POSITION_FILLED: "bg-gray-100 text-gray-700",
    WITHDRAWN: "bg-gray-100 text-gray-700",
};

export default function AdminApplicationsPage() {
    const { user } = useAuth();
    const router = useRouter();
    const [applications, setApplications] = useState<Application[]>([]);
    const [loading, setLoading] = useState(true);
    const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
    const [filters, setFilters] = useState({
        search: "", status: "", dateFrom: "", dateTo: "",
    });

    const fetchApplications = useCallback(async (page = 1) => {
        setLoading(true);
        try {
            const params = new URLSearchParams({ page: String(page), limit: "10" });
            Object.entries(filters).forEach(([key, val]) => { if (val) params.set(key, val); });
            const res = await fetch(`/api/admin/applications?${params}`);
            if (res.ok) {
                const data = await res.json();
                setApplications(data.applications);
                setPagination(data.pagination);
            }
        } catch (error) {
            console.error("Failed to fetch applications:", error);
        } finally {
            setLoading(false);
        }
    }, [filters]);

    useEffect(() => {
        if (user?.role === "ADMIN") fetchApplications();
    }, [user, fetchApplications]);

    const handleFilterChange = (key: string, value: string) => {
        setFilters((prev) => ({ ...prev, [key]: value }));
    };

    const formatDate = (dateStr: string) =>
        new Date(dateStr).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

    const columns: Column<Application>[] = [
        { key: "jobSeeker", label: "Applicant", render: (item) => (
            <div>
                <p className="font-medium text-gray-900">{item.jobSeeker.fullName}</p>
                <p className="text-xs text-gray-500">{item.jobSeeker.qualification}</p>
            </div>
        )},
        { key: "job", label: "Job", render: (item) => (
            <div>
                <p className="font-medium text-gray-900">{item.job.title}</p>
                <p className="text-xs text-gray-500">{item.job.employer.organizationName}</p>
            </div>
        )},
        { key: "category", label: "Category", render: (item) => item.job.category },
        { key: "status", label: "Status", render: (item) => (
            <span className={`px-2 py-1 rounded text-xs font-medium ${statusColors[item.status] || "bg-gray-100"}`}>
                {item.status.replace(/_/g, " ")}
            </span>
        )},
        { key: "appliedAt", label: "Applied", render: (item) => formatDate(item.appliedAt) },
    ];

    return (
        <div className="p-8">
            <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-8 mb-8 text-white">
                <h1 className="text-2xl font-bold">All Applications</h1>
                <p className="text-gray-300 mt-1">{pagination.total} total applications</p>
            </div>

            <AdminFilterBar
                filters={{ search: true, status: APPLICATION_STATUSES, dateRange: true }}
                values={filters}
                onChange={handleFilterChange}
            />

            <AdminDataTable
                data={applications}
                columns={columns}
                loading={loading}
                pagination={pagination}
                onPageChange={(page) => fetchApplications(page)}
                onRowClick={(item) => router.push(`/admin/jobs/${item.job.id}`)}
            />
        </div>
    );
}
