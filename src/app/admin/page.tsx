"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { AdminStatCard } from "@/components/admin/admin-stat-card";
import {
    Users,
    Briefcase,
    FileText,
    Building2,
    UserCheck,
    Activity,
} from "lucide-react";

interface Stats {
    totalUsers: number;
    totalJobs: number;
    totalApplications: number;
    totalEmployers: number;
    totalJobSeekers: number;
    activeJobs: number;
    jobsByStatus: { status: string; _count: number }[];
    applicationsByStatus: { status: string; _count: number }[];
    recentUsers: { id: string; email: string; role: string; createdAt: string }[];
    recentJobs: { id: string; title: string; status: string; createdAt: string; employer: { organizationName: string } }[];
}

const statusColors: Record<string, string> = {
    ACTIVE: "bg-green-100 text-green-700",
    DRAFT: "bg-gray-100 text-gray-700",
    CLOSED: "bg-red-100 text-red-700",
    FILLED: "bg-blue-100 text-blue-700",
    PENDING: "bg-yellow-100 text-yellow-700",
    SHORTLISTED: "bg-blue-100 text-blue-700",
    SELECTED_FOR_INTERVIEW: "bg-purple-100 text-purple-700",
    OFFERED: "bg-green-100 text-green-700",
    REJECTED: "bg-red-100 text-red-700",
    WITHDRAWN: "bg-gray-100 text-gray-700",
};

const roleLabels: Record<string, string> = {
    JOB_SEEKER: "Job Seeker",
    EMPLOYER: "Employer",
    ADMIN: "Admin",
};

export default function AdminDashboard() {
    const { user } = useAuth();
    const [stats, setStats] = useState<Stats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user?.role === "ADMIN") {
            fetchStats();
        }
    }, [user]);

    async function fetchStats() {
        try {
            const res = await fetch("/api/admin/stats");
            if (res.ok) {
                const data = await res.json();
                setStats(data);
            }
        } catch (error) {
            console.error("Failed to fetch stats:", error);
        } finally {
            setLoading(false);
        }
    }

    const formatDate = (dateStr: string) => {
        return new Date(dateStr).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    if (loading) {
        return (
            <div className="p-8">
                <div className="animate-pulse space-y-6">
                    <div className="h-32 bg-gray-200 rounded-2xl" />
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {Array.from({ length: 6 }).map((_, i) => (
                            <div key={i} className="h-24 bg-gray-200 rounded-xl" />
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="p-8">
            {/* Header */}
            <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-8 mb-8 text-white">
                <h1 className="text-2xl font-bold">Admin Dashboard</h1>
                <p className="text-gray-300 mt-1">Platform overview and management</p>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
                <AdminStatCard
                    label="Total Users"
                    value={stats?.totalUsers || 0}
                    icon={Users}
                    iconColor="text-blue-600"
                    iconBg="bg-blue-100"
                />
                <AdminStatCard
                    label="Employers"
                    value={stats?.totalEmployers || 0}
                    icon={Building2}
                    iconColor="text-emerald-600"
                    iconBg="bg-emerald-100"
                />
                <AdminStatCard
                    label="Job Seekers"
                    value={stats?.totalJobSeekers || 0}
                    icon={UserCheck}
                    iconColor="text-purple-600"
                    iconBg="bg-purple-100"
                />
                <AdminStatCard
                    label="Total Jobs"
                    value={stats?.totalJobs || 0}
                    icon={Briefcase}
                    iconColor="text-orange-600"
                    iconBg="bg-orange-100"
                />
                <AdminStatCard
                    label="Active Jobs"
                    value={stats?.activeJobs || 0}
                    icon={Activity}
                    iconColor="text-teal-600"
                    iconBg="bg-teal-100"
                />
                <AdminStatCard
                    label="Applications"
                    value={stats?.totalApplications || 0}
                    icon={FileText}
                    iconColor="text-pink-600"
                    iconBg="bg-pink-100"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {/* Jobs by Status */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Jobs by Status</h2>
                    <div className="space-y-3">
                        {stats?.jobsByStatus?.map((item) => (
                            <div key={item.status} className="flex items-center justify-between">
                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[item.status] || "bg-gray-100 text-gray-700"}`}>
                                    {item.status.replace(/_/g, " ")}
                                </span>
                                <span className="text-sm font-semibold text-gray-900">{item._count}</span>
                            </div>
                        ))}
                        {(!stats?.jobsByStatus || stats.jobsByStatus.length === 0) && (
                            <p className="text-sm text-gray-500">No jobs yet</p>
                        )}
                    </div>
                </div>

                {/* Applications by Status */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Applications by Status</h2>
                    <div className="space-y-3">
                        {stats?.applicationsByStatus?.map((item) => (
                            <div key={item.status} className="flex items-center justify-between">
                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[item.status] || "bg-gray-100 text-gray-700"}`}>
                                    {item.status.replace(/_/g, " ")}
                                </span>
                                <span className="text-sm font-semibold text-gray-900">{item._count}</span>
                            </div>
                        ))}
                        {(!stats?.applicationsByStatus || stats.applicationsByStatus.length === 0) && (
                            <p className="text-sm text-gray-500">No applications yet</p>
                        )}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Users */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Registrations</h2>
                    <div className="space-y-3">
                        {stats?.recentUsers?.map((u) => (
                            <div key={u.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                                <div>
                                    <p className="text-sm font-medium text-gray-900">{u.email}</p>
                                    <p className="text-xs text-gray-500">{formatDate(u.createdAt)}</p>
                                </div>
                                <span className={`px-2 py-1 rounded text-xs font-medium ${
                                    u.role === "EMPLOYER" ? "bg-emerald-100 text-emerald-700" :
                                    u.role === "ADMIN" ? "bg-red-100 text-red-700" :
                                    "bg-blue-100 text-blue-700"
                                }`}>
                                    {roleLabels[u.role] || u.role}
                                </span>
                            </div>
                        ))}
                        {(!stats?.recentUsers || stats.recentUsers.length === 0) && (
                            <p className="text-sm text-gray-500">No users yet</p>
                        )}
                    </div>
                </div>

                {/* Recent Jobs */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Jobs</h2>
                    <div className="space-y-3">
                        {stats?.recentJobs?.map((j) => (
                            <div key={j.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                                <div>
                                    <p className="text-sm font-medium text-gray-900">{j.title}</p>
                                    <p className="text-xs text-gray-500">{j.employer.organizationName} - {formatDate(j.createdAt)}</p>
                                </div>
                                <span className={`px-2 py-1 rounded text-xs font-medium ${statusColors[j.status] || "bg-gray-100 text-gray-700"}`}>
                                    {j.status}
                                </span>
                            </div>
                        ))}
                        {(!stats?.recentJobs || stats.recentJobs.length === 0) && (
                            <p className="text-sm text-gray-500">No jobs yet</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
