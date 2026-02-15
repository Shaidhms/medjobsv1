"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FileText, MapPin, Briefcase, Building2, Clock, CheckCircle, XCircle, AlertCircle, Loader2, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

interface Application {
    id: string;
    status: string;
    appliedAt: string;
    coverLetter: string | null;
    job: {
        id: string;
        title: string;
        category: string;
        district: string;
        state: string;
        employmentType: string;
        employer: {
            organizationName: string;
            logoUrl: string | null;
            verified: boolean;
        };
    };
}

const statusConfig: Record<string, { color: string; bg: string; icon: any; label: string }> = {
    PENDING: { color: "text-yellow-700", bg: "bg-yellow-100", icon: Clock, label: "Under Review" },
    SHORTLISTED: { color: "text-blue-700", bg: "bg-blue-100", icon: CheckCircle, label: "Shortlisted" },
    SELECTED_FOR_INTERVIEW: { color: "text-purple-700", bg: "bg-purple-100", icon: Calendar, label: "Interview Scheduled" },
    OFFERED: { color: "text-green-700", bg: "bg-green-100", icon: CheckCircle, label: "Offer Received" },
    REJECTED: { color: "text-red-700", bg: "bg-red-100", icon: XCircle, label: "Not Selected" },
    POSITION_FILLED: { color: "text-gray-700", bg: "bg-gray-100", icon: AlertCircle, label: "Position Filled" },
    WITHDRAWN: { color: "text-gray-700", bg: "bg-gray-100", icon: XCircle, label: "Withdrawn" },
};

export default function ApplicationsPage() {
    const router = useRouter();
    const { user } = useAuth();
    const [applications, setApplications] = useState<Application[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<string>("all");

    useEffect(() => {
        if (!user) {
            router.push("/login/professional");
            return;
        }
        fetchApplications();
    }, [user]);

    const fetchApplications = async () => {
        try {
            const res = await fetch("/api/profile/applications");
            const data = await res.json();
            if (res.ok) {
                setApplications(data.applications);
            }
        } catch (err) {
            console.error("Error:", err);
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateStr: string) => {
        return new Date(dateStr).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    const filteredApplications = filter === "all"
        ? applications
        : applications.filter(a => a.status === filter);

    const stats = {
        total: applications.length,
        pending: applications.filter(a => a.status === "PENDING").length,
        shortlisted: applications.filter(a => ["SHORTLISTED", "SELECTED_FOR_INTERVIEW", "OFFERED"].includes(a.status)).length,
        rejected: applications.filter(a => ["REJECTED", "POSITION_FILLED"].includes(a.status)).length,
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-4xl mx-auto px-4 py-8">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                            <FileText className="w-6 h-6 text-blue-600" />
                            My Applications
                        </h1>
                        <p className="text-gray-600">{applications.length} application{applications.length !== 1 ? "s" : ""}</p>
                    </div>
                    <Link href="/jobs">
                        <Button>Find More Jobs</Button>
                    </Link>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-4 gap-4 mb-6">
                    <div className="bg-white rounded-xl border border-gray-100 p-4 text-center">
                        <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                        <p className="text-sm text-gray-500">Total</p>
                    </div>
                    <div className="bg-yellow-50 rounded-xl border border-yellow-100 p-4 text-center">
                        <p className="text-2xl font-bold text-yellow-700">{stats.pending}</p>
                        <p className="text-sm text-yellow-600">Pending</p>
                    </div>
                    <div className="bg-green-50 rounded-xl border border-green-100 p-4 text-center">
                        <p className="text-2xl font-bold text-green-700">{stats.shortlisted}</p>
                        <p className="text-sm text-green-600">Shortlisted</p>
                    </div>
                    <div className="bg-gray-50 rounded-xl border border-gray-200 p-4 text-center">
                        <p className="text-2xl font-bold text-gray-700">{stats.rejected}</p>
                        <p className="text-sm text-gray-500">Closed</p>
                    </div>
                </div>

                {/* Filter tabs */}
                <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                    {[
                        { key: "all", label: "All" },
                        { key: "PENDING", label: "Under Review" },
                        { key: "SHORTLISTED", label: "Shortlisted" },
                        { key: "SELECTED_FOR_INTERVIEW", label: "Interview" },
                        { key: "OFFERED", label: "Offers" },
                        { key: "REJECTED", label: "Rejected" },
                    ].map(tab => (
                        <button
                            key={tab.key}
                            onClick={() => setFilter(tab.key)}
                            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${filter === tab.key
                                    ? "bg-blue-600 text-white"
                                    : "bg-white border border-gray-200 text-gray-600 hover:border-blue-300"
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {filteredApplications.length === 0 ? (
                    <div className="bg-white rounded-xl border border-gray-100 p-12 text-center">
                        <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <h2 className="text-xl font-semibold text-gray-900 mb-2">
                            {filter === "all" ? "No applications yet" : `No ${statusConfig[filter]?.label || filter} applications`}
                        </h2>
                        <p className="text-gray-600 mb-6">
                            {filter === "all" ? "Start applying to jobs to track your applications here" : "Try a different filter"}
                        </p>
                        <Link href="/jobs">
                            <Button>Browse Jobs</Button>
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {filteredApplications.map((app) => {
                            const status = statusConfig[app.status] || statusConfig.PENDING;
                            const StatusIcon = status.icon;

                            return (
                                <div key={app.id} className="bg-white rounded-xl border border-gray-100 p-6 hover:shadow-md transition-shadow">
                                    <div className="flex items-start gap-4">
                                        <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                                            {app.job.employer.organizationName.charAt(0)}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-start justify-between gap-4">
                                                <div>
                                                    <Link href={`/jobs/${app.job.id}`}>
                                                        <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600">{app.job.title}</h3>
                                                    </Link>
                                                    <p className="text-gray-600 flex items-center gap-1">
                                                        <Building2 className="w-4 h-4" />
                                                        {app.job.employer.organizationName}
                                                    </p>
                                                </div>
                                                <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1 ${status.bg} ${status.color}`}>
                                                    <StatusIcon className="w-4 h-4" />
                                                    {status.label}
                                                </span>
                                            </div>

                                            <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-600">
                                                <span className="flex items-center gap-1">
                                                    <MapPin className="w-4 h-4" />
                                                    {app.job.district}, {app.job.state}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Briefcase className="w-4 h-4" />
                                                    {app.job.employmentType.replace("_", " ")}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Clock className="w-4 h-4" />
                                                    Applied {formatDate(app.appliedAt)}
                                                </span>
                                            </div>

                                            <div className="flex items-center justify-end mt-4">
                                                <Link href={`/jobs/${app.job.id}`}>
                                                    <Button variant="outline">View Job</Button>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
