"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { ArrowLeft, MapPin, Phone, Mail, Briefcase, GraduationCap } from "lucide-react";

interface JobSeekerDetail {
    id: string;
    fullName: string;
    gender: string | null;
    age: number | null;
    phone: string;
    photoUrl: string | null;
    state: string;
    district: string;
    currentLocation: string;
    category: string;
    qualification: string;
    licenseNumber: string | null;
    yearsExperience: number;
    skills: string[];
    languagesKnown: string[];
    degree: string | null;
    collegeName: string | null;
    bio: string | null;
    openToWork: boolean;
    openToFreelance: boolean;
    createdAt: string;
    user: { email: string; createdAt: string; emailVerified: string | null };
    applications: {
        id: string;
        status: string;
        appliedAt: string;
        job: {
            id: string;
            title: string;
            category: string;
            employer: { organizationName: string; logoUrl: string | null };
        };
    }[];
}

const statusColors: Record<string, string> = {
    PENDING: "bg-yellow-100 text-yellow-700",
    SHORTLISTED: "bg-blue-100 text-blue-700",
    SELECTED_FOR_INTERVIEW: "bg-purple-100 text-purple-700",
    OFFERED: "bg-green-100 text-green-700",
    REJECTED: "bg-red-100 text-red-700",
    POSITION_FILLED: "bg-gray-100 text-gray-700",
    WITHDRAWN: "bg-gray-100 text-gray-700",
};

export default function AdminJobSeekerDetailPage() {
    const { user } = useAuth();
    const params = useParams();
    const [jobSeeker, setJobSeeker] = useState<JobSeekerDetail | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user?.role === "ADMIN" && params.id) fetchJobSeeker();
    }, [user, params.id]);

    async function fetchJobSeeker() {
        try {
            const res = await fetch(`/api/admin/job-seekers/${params.id}`);
            if (res.ok) {
                const data = await res.json();
                setJobSeeker(data.jobSeeker);
            }
        } catch (error) {
            console.error("Failed to fetch job seeker:", error);
        } finally {
            setLoading(false);
        }
    }

    const formatDate = (dateStr: string) =>
        new Date(dateStr).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

    if (loading) {
        return (
            <div className="p-8">
                <div className="animate-pulse space-y-6">
                    <div className="h-8 bg-gray-200 rounded w-32" />
                    <div className="h-48 bg-gray-200 rounded-xl" />
                </div>
            </div>
        );
    }

    if (!jobSeeker) {
        return (
            <div className="p-8 text-center">
                <p className="text-gray-500">Job seeker not found</p>
                <Link href="/admin/job-seekers" className="text-teal-600 hover:underline mt-2 inline-block">Back to Job Seekers</Link>
            </div>
        );
    }

    return (
        <div className="p-8">
            <Link href="/admin/job-seekers" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6">
                <ArrowLeft className="w-4 h-4" /> Back to Job Seekers
            </Link>

            {/* Profile Info */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
                <div className="flex items-start gap-4 mb-6">
                    <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 text-xl font-bold">
                        {jobSeeker.photoUrl ? (
                            <img src={jobSeeker.photoUrl} alt="" className="w-16 h-16 rounded-full object-cover" />
                        ) : (
                            jobSeeker.fullName.charAt(0)
                        )}
                    </div>
                    <div className="flex-1">
                        <h1 className="text-2xl font-bold text-gray-900">{jobSeeker.fullName}</h1>
                        <p className="text-sm text-gray-500">{jobSeeker.category} · {jobSeeker.qualification}</p>
                        <div className="flex items-center gap-3 mt-2">
                            {jobSeeker.openToWork && (
                                <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">Open to Work</span>
                            )}
                            {jobSeeker.openToFreelance && (
                                <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">Open to Freelance</span>
                            )}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <MapPin className="w-4 h-4 flex-shrink-0" />
                            {jobSeeker.district}, {jobSeeker.state}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Phone className="w-4 h-4 flex-shrink-0" />
                            {jobSeeker.phone}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Mail className="w-4 h-4 flex-shrink-0" />
                            {jobSeeker.user.email}
                        </div>
                    </div>
                    <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Briefcase className="w-4 h-4 flex-shrink-0" />
                            {jobSeeker.yearsExperience} years experience
                        </div>
                        {jobSeeker.degree && (
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                <GraduationCap className="w-4 h-4 flex-shrink-0" />
                                {jobSeeker.degree} {jobSeeker.collegeName ? `from ${jobSeeker.collegeName}` : ""}
                            </div>
                        )}
                        <div className="text-sm">
                            <span className="text-gray-500">Registered:</span>{" "}
                            <span className="text-gray-900">{formatDate(jobSeeker.createdAt)}</span>
                        </div>
                    </div>
                </div>

                {jobSeeker.skills.length > 0 && (
                    <div className="mb-4">
                        <h3 className="text-sm font-semibold text-gray-900 mb-2">Skills</h3>
                        <div className="flex flex-wrap gap-2">
                            {jobSeeker.skills.map((s) => (
                                <span key={s} className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-700">{s}</span>
                            ))}
                        </div>
                    </div>
                )}

                {jobSeeker.bio && (
                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 mb-1">Bio</h3>
                        <p className="text-sm text-gray-600">{jobSeeker.bio}</p>
                    </div>
                )}
            </div>

            {/* Applications */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                    Applications ({jobSeeker.applications.length})
                </h2>

                {jobSeeker.applications.length === 0 ? (
                    <p className="text-center text-gray-500 py-8">No applications yet</p>
                ) : (
                    <div className="space-y-3">
                        {jobSeeker.applications.map((app) => (
                            <Link
                                key={app.id}
                                href={`/admin/jobs/${app.job.id}`}
                                className="flex items-center justify-between p-4 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors"
                            >
                                <div>
                                    <p className="font-medium text-gray-900">{app.job.title}</p>
                                    <p className="text-xs text-gray-500">
                                        {app.job.employer.organizationName} · {app.job.category}
                                    </p>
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
