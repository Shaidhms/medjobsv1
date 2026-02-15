"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
    Briefcase, MapPin, Users, Eye, Edit, Trash2, Plus,
    Clock, CheckCircle, XCircle, AlertCircle, Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

interface Job {
    id: string;
    title: string;
    category: string;
    district: string;
    state: string;
    employmentType: string;
    status: string;
    createdAt: string;
    expiresAt: string;
    _count: {
        applications: number;
    };
}

const statusColors: Record<string, string> = {
    ACTIVE: "bg-green-100 text-green-700",
    DRAFT: "bg-gray-100 text-gray-700",
    CLOSED: "bg-red-100 text-red-700",
    FILLED: "bg-blue-100 text-blue-700",
};

export default function ManageJobsPage() {
    const router = useRouter();
    const { user } = useAuth();
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState<string | null>(null);

    useEffect(() => {
        if (!user || user.role !== "EMPLOYER") {
            router.push("/login/employer");
            return;
        }
        fetchJobs();
    }, [user]);

    const fetchJobs = async () => {
        try {
            const res = await fetch("/api/employer/jobs");
            const data = await res.json();
            if (res.ok) {
                setJobs(data.jobs);
            }
        } catch (err) {
            console.error("Error:", err);
        } finally {
            setLoading(false);
        }
    };

    const deleteJob = async (jobId: string) => {
        if (!confirm("Are you sure you want to delete this job?")) return;

        setDeleting(jobId);
        try {
            const res = await fetch(`/api/jobs/${jobId}`, { method: "DELETE" });
            if (res.ok) {
                setJobs(prev => prev.filter(j => j.id !== jobId));
            }
        } catch (err) {
            console.error("Error:", err);
        } finally {
            setDeleting(null);
        }
    };

    const formatDate = (dateStr: string) => {
        return new Date(dateStr).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-5xl mx-auto px-4 py-8">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Manage Jobs</h1>
                        <p className="text-gray-600">{jobs.length} job{jobs.length !== 1 ? "s" : ""} posted</p>
                    </div>
                    <Link href="/dashboard/employer/post-job">
                        <Button className="bg-emerald-600 hover:bg-emerald-700">
                            <Plus className="w-4 h-4 mr-2" />
                            Post New Job
                        </Button>
                    </Link>
                </div>

                {jobs.length === 0 ? (
                    <div className="bg-white rounded-xl border border-gray-100 p-12 text-center">
                        <Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <h2 className="text-xl font-semibold text-gray-900 mb-2">No jobs posted yet</h2>
                        <p className="text-gray-600 mb-6">Post your first job to start receiving applications</p>
                        <Link href="/dashboard/employer/post-job">
                            <Button className="bg-emerald-600 hover:bg-emerald-700">Post a Job</Button>
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {jobs.map((job) => (
                            <div key={job.id} className="bg-white rounded-xl border border-gray-100 p-6 hover:shadow-md transition-shadow">
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[job.status]}`}>
                                                {job.status}
                                            </span>
                                        </div>
                                        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                                            <span className="flex items-center gap-1">
                                                <MapPin className="w-4 h-4" />
                                                {job.district}, {job.state}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Briefcase className="w-4 h-4" />
                                                {job.employmentType.replace("_", " ")}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Users className="w-4 h-4" />
                                                {job._count.applications} applicant{job._count.applications !== 1 ? "s" : ""}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Clock className="w-4 h-4" />
                                                Posted {formatDate(job.createdAt)}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <Link href={`/dashboard/employer/jobs/${job.id}/applicants`}>
                                            <Button variant="outline" size="sm">
                                                <Users className="w-4 h-4 mr-1" />
                                                Applicants
                                            </Button>
                                        </Link>
                                        <Link href={`/jobs/${job.id}`}>
                                            <Button variant="outline" size="sm">
                                                <Eye className="w-4 h-4" />
                                            </Button>
                                        </Link>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => deleteJob(job.id)}
                                            disabled={deleting === job.id}
                                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
