"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { ArrowLeft, MapPin, Clock, DollarSign, Users, Briefcase } from "lucide-react";

interface JobDetail {
    id: string;
    title: string;
    category: string;
    qualification: string;
    description: string;
    requirements: string | null;
    location: string;
    district: string;
    state: string;
    employmentType: string;
    status: string;
    salaryMin: string | null;
    salaryMax: string | null;
    salaryNegotiable: boolean;
    minExperience: number;
    maxExperience: number | null;
    inTime: string | null;
    outTime: string | null;
    numberOfVacancies: number;
    createdAt: string;
    employer: {
        id: string;
        organizationName: string;
        logoUrl: string | null;
        category: string;
        district: string;
        state: string;
        verified: boolean;
    };
    applications: {
        id: string;
        status: string;
        appliedAt: string;
        jobSeeker: {
            id: string;
            fullName: string;
            photoUrl: string | null;
            category: string;
            qualification: string;
            yearsExperience: number;
            district: string;
            state: string;
        };
    }[];
    _count: { applications: number; savedBy: number };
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

export default function AdminJobDetailPage() {
    const { user } = useAuth();
    const params = useParams();
    const [job, setJob] = useState<JobDetail | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user?.role === "ADMIN" && params.id) {
            fetchJob();
        }
    }, [user, params.id]);

    async function fetchJob() {
        try {
            const res = await fetch(`/api/admin/jobs/${params.id}`);
            if (res.ok) {
                const data = await res.json();
                setJob(data.job);
            }
        } catch (error) {
            console.error("Failed to fetch job:", error);
        } finally {
            setLoading(false);
        }
    }

    const formatDate = (dateStr: string) =>
        new Date(dateStr).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

    const formatSalary = (min: string | null, max: string | null) => {
        if (!min && !max) return "Not specified";
        if (min && max) return `₹${Number(min).toLocaleString()} - ₹${Number(max).toLocaleString()}`;
        if (min) return `₹${Number(min).toLocaleString()}+`;
        return `Up to ₹${Number(max).toLocaleString()}`;
    };

    if (loading) {
        return (
            <div className="p-8">
                <div className="animate-pulse space-y-6">
                    <div className="h-8 bg-gray-200 rounded w-32" />
                    <div className="h-48 bg-gray-200 rounded-xl" />
                    <div className="h-64 bg-gray-200 rounded-xl" />
                </div>
            </div>
        );
    }

    if (!job) {
        return (
            <div className="p-8 text-center">
                <p className="text-gray-500">Job not found</p>
                <Link href="/admin/jobs" className="text-teal-600 hover:underline mt-2 inline-block">
                    Back to Jobs
                </Link>
            </div>
        );
    }

    return (
        <div className="p-8">
            <Link href="/admin/jobs" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6">
                <ArrowLeft className="w-4 h-4" />
                Back to Jobs
            </Link>

            {/* Job Info */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
                <div className="flex items-start justify-between mb-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">{job.title}</h1>
                        <Link href={`/admin/employers/${job.employer.id}`} className="text-teal-600 hover:underline text-sm">
                            {job.employer.organizationName}
                        </Link>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[job.status]}`}>
                        {job.status}
                    </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin className="w-4 h-4" />
                        {job.district}, {job.state}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Briefcase className="w-4 h-4" />
                        {job.employmentType.replace(/_/g, " ")}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <DollarSign className="w-4 h-4" />
                        {formatSalary(job.salaryMin, job.salaryMax)}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Clock className="w-4 h-4" />
                        {job.inTime && job.outTime ? `${job.inTime} - ${job.outTime}` : "Flexible"}
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                    <div>
                        <p className="text-xs text-gray-500">Category</p>
                        <p className="text-sm font-medium">{job.category}</p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-500">Qualification</p>
                        <p className="text-sm font-medium">{job.qualification}</p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-500">Experience</p>
                        <p className="text-sm font-medium">{job.minExperience}{job.maxExperience ? `-${job.maxExperience}` : "+"} years</p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-500">Vacancies</p>
                        <p className="text-sm font-medium">{job.numberOfVacancies}</p>
                    </div>
                </div>

                <div className="mb-4">
                    <h3 className="text-sm font-semibold text-gray-900 mb-2">Description</h3>
                    <p className="text-sm text-gray-600 whitespace-pre-wrap">{job.description}</p>
                </div>

                {job.requirements && (
                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 mb-2">Requirements</h3>
                        <p className="text-sm text-gray-600 whitespace-pre-wrap">{job.requirements}</p>
                    </div>
                )}

                <div className="mt-4 flex items-center gap-6 text-sm text-gray-500">
                    <span>Posted: {formatDate(job.createdAt)}</span>
                    <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" /> {job._count.applications} applicants
                    </span>
                    <span>{job._count.savedBy} saves</span>
                </div>
            </div>

            {/* Applicants */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                    Applicants ({job.applications.length})
                </h2>

                {job.applications.length === 0 ? (
                    <p className="text-center text-gray-500 py-8">No applicants yet</p>
                ) : (
                    <div className="space-y-3">
                        {job.applications.map((app) => (
                            <Link
                                key={app.id}
                                href={`/admin/job-seekers/${app.jobSeeker.id}`}
                                className="flex items-center justify-between p-4 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-medium">
                                        {app.jobSeeker.fullName.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900">{app.jobSeeker.fullName}</p>
                                        <p className="text-xs text-gray-500">
                                            {app.jobSeeker.qualification} · {app.jobSeeker.yearsExperience} yr exp · {app.jobSeeker.district}, {app.jobSeeker.state}
                                        </p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className={`px-2 py-1 rounded text-xs font-medium ${statusColors[app.status] || "bg-gray-100"}`}>
                                        {app.status.replace(/_/g, " ")}
                                    </span>
                                    <p className="text-xs text-gray-500 mt-1">{formatDate(app.appliedAt)}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
