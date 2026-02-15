"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Heart, MapPin, Briefcase, IndianRupee, Building2, Trash2, Clock, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

interface SavedJob {
    id: string;
    title: string;
    category: string;
    qualification: string;
    location: string;
    district: string;
    state: string;
    employmentType: string;
    salaryMin: number | null;
    salaryMax: number | null;
    createdAt: string;
    savedAt: string;
    employer: {
        organizationName: string;
        logoUrl: string | null;
        verified: boolean;
    };
}

export default function SavedJobsPage() {
    const router = useRouter();
    const { user } = useAuth();
    const [jobs, setJobs] = useState<SavedJob[]>([]);
    const [loading, setLoading] = useState(true);
    const [removing, setRemoving] = useState<string | null>(null);

    useEffect(() => {
        if (!user) {
            router.push("/login/professional");
            return;
        }
        fetchSavedJobs();
    }, [user]);

    const fetchSavedJobs = async () => {
        try {
            const res = await fetch("/api/profile/saved-jobs");
            const data = await res.json();
            if (res.ok) {
                setJobs(data.savedJobs);
            }
        } catch (err) {
            console.error("Error:", err);
        } finally {
            setLoading(false);
        }
    };

    const removeSavedJob = async (jobId: string) => {
        setRemoving(jobId);
        try {
            const res = await fetch(`/api/jobs/${jobId}/save`, { method: "DELETE" });
            if (res.ok) {
                setJobs(prev => prev.filter(j => j.id !== jobId));
            }
        } catch (err) {
            console.error("Error:", err);
        } finally {
            setRemoving(null);
        }
    };

    const formatSalary = (min: number | null, max: number | null) => {
        if (!min && !max) return "Not disclosed";
        if (min && max) return `₹${(min / 100000).toFixed(0)}-${(max / 100000).toFixed(0)} LPA`;
        if (min) return `₹${(min / 100000).toFixed(0)}+ LPA`;
        return `Up to ₹${(max! / 100000).toFixed(0)} LPA`;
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
                            <Heart className="w-6 h-6 text-pink-500" />
                            Saved Jobs
                        </h1>
                        <p className="text-gray-600">{jobs.length} job{jobs.length !== 1 ? "s" : ""} saved</p>
                    </div>
                    <Link href="/jobs">
                        <Button>Browse Jobs</Button>
                    </Link>
                </div>

                {jobs.length === 0 ? (
                    <div className="bg-white rounded-xl border border-gray-100 p-12 text-center">
                        <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <h2 className="text-xl font-semibold text-gray-900 mb-2">No saved jobs yet</h2>
                        <p className="text-gray-600 mb-6">Save jobs while browsing to review them later</p>
                        <Link href="/jobs">
                            <Button>Explore Jobs</Button>
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {jobs.map((job) => (
                            <div key={job.id} className="bg-white rounded-xl border border-gray-100 p-6 hover:shadow-md transition-shadow">
                                <div className="flex items-start gap-4">
                                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                                        {job.employer.organizationName.charAt(0)}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <Link href={`/jobs/${job.id}`}>
                                            <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600">{job.title}</h3>
                                        </Link>
                                        <p className="text-gray-600 flex items-center gap-1">
                                            <Building2 className="w-4 h-4" />
                                            {job.employer.organizationName}
                                            {job.employer.verified && <span className="text-green-500 text-xs">✓</span>}
                                        </p>

                                        <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-600">
                                            <span className="flex items-center gap-1">
                                                <MapPin className="w-4 h-4" />
                                                {job.district}, {job.state}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Briefcase className="w-4 h-4" />
                                                {job.employmentType.replace("_", " ")}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <IndianRupee className="w-4 h-4" />
                                                {formatSalary(job.salaryMin, job.salaryMax)}
                                            </span>
                                        </div>

                                        <div className="flex items-center justify-between mt-4">
                                            <span className="text-xs text-gray-500 flex items-center gap-1">
                                                <Clock className="w-3 h-3" />
                                                Saved on {formatDate(job.savedAt)}
                                            </span>
                                            <div className="flex gap-2">
                                                <Button
                                                    onClick={() => removeSavedJob(job.id)}
                                                    disabled={removing === job.id}
                                                    variant="outline"
                                                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                                >
                                                    <Trash2 className="w-4 h-4 mr-1" />
                                                    {removing === job.id ? "Removing..." : "Remove"}
                                                </Button>
                                                <Link href={`/jobs/${job.id}`}>
                                                    <Button>View Job</Button>
                                                </Link>
                                            </div>
                                        </div>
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
