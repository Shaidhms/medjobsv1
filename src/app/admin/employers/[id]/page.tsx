"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { ArrowLeft, Building2, MapPin, Phone, Mail, Globe, CheckCircle, XCircle } from "lucide-react";

interface EmployerDetail {
    id: string;
    organizationName: string;
    logoUrl: string | null;
    registrationNumber: string | null;
    category: string;
    institutionType: string | null;
    numberOfBeds: number | null;
    address: string;
    district: string;
    state: string;
    contactPerson: string;
    contactPhone: string;
    contactEmail: string | null;
    website: string | null;
    aboutInstitution: string | null;
    servicesProvided: string[];
    departments: string[];
    verified: boolean;
    createdAt: string;
    user: { email: string; createdAt: string; emailVerified: string | null };
    jobs: {
        id: string;
        title: string;
        category: string;
        status: string;
        createdAt: string;
        _count: { applications: number };
    }[];
}

const statusColors: Record<string, string> = {
    ACTIVE: "bg-green-100 text-green-700",
    DRAFT: "bg-gray-100 text-gray-700",
    CLOSED: "bg-red-100 text-red-700",
    FILLED: "bg-blue-100 text-blue-700",
};

export default function AdminEmployerDetailPage() {
    const { user } = useAuth();
    const params = useParams();
    const [employer, setEmployer] = useState<EmployerDetail | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user?.role === "ADMIN" && params.id) fetchEmployer();
    }, [user, params.id]);

    async function fetchEmployer() {
        try {
            const res = await fetch(`/api/admin/employers/${params.id}`);
            if (res.ok) {
                const data = await res.json();
                setEmployer(data.employer);
            }
        } catch (error) {
            console.error("Failed to fetch employer:", error);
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

    if (!employer) {
        return (
            <div className="p-8 text-center">
                <p className="text-gray-500">Employer not found</p>
                <Link href="/admin/employers" className="text-teal-600 hover:underline mt-2 inline-block">Back to Employers</Link>
            </div>
        );
    }

    return (
        <div className="p-8">
            <Link href="/admin/employers" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6">
                <ArrowLeft className="w-4 h-4" /> Back to Employers
            </Link>

            {/* Employer Info */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
                <div className="flex items-start gap-4 mb-6">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                        {employer.logoUrl ? (
                            <img src={employer.logoUrl} alt="" className="w-16 h-16 rounded-lg object-cover" />
                        ) : (
                            <Building2 className="w-8 h-8 text-gray-400" />
                        )}
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center gap-3">
                            <h1 className="text-2xl font-bold text-gray-900">{employer.organizationName}</h1>
                            {employer.verified
                                ? <CheckCircle className="w-5 h-5 text-green-600" />
                                : <XCircle className="w-5 h-5 text-gray-300" />
                            }
                        </div>
                        <p className="text-sm text-gray-500">{employer.category.replace(/_/g, " ")} {employer.institutionType ? `· ${employer.institutionType.replace(/_/g, " ")}` : ""}</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <MapPin className="w-4 h-4 flex-shrink-0" />
                            {employer.address}, {employer.district}, {employer.state}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Phone className="w-4 h-4 flex-shrink-0" />
                            {employer.contactPerson} - {employer.contactPhone}
                        </div>
                        {employer.contactEmail && (
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                <Mail className="w-4 h-4 flex-shrink-0" /> {employer.contactEmail}
                            </div>
                        )}
                        {employer.website && (
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                <Globe className="w-4 h-4 flex-shrink-0" /> {employer.website}
                            </div>
                        )}
                    </div>
                    <div className="space-y-3">
                        <div className="text-sm">
                            <span className="text-gray-500">Account Email:</span>{" "}
                            <span className="text-gray-900">{employer.user.email}</span>
                        </div>
                        <div className="text-sm">
                            <span className="text-gray-500">Registered:</span>{" "}
                            <span className="text-gray-900">{formatDate(employer.createdAt)}</span>
                        </div>
                        {employer.registrationNumber && (
                            <div className="text-sm">
                                <span className="text-gray-500">Reg. Number:</span>{" "}
                                <span className="text-gray-900">{employer.registrationNumber}</span>
                            </div>
                        )}
                        {employer.numberOfBeds && (
                            <div className="text-sm">
                                <span className="text-gray-500">Beds:</span>{" "}
                                <span className="text-gray-900">{employer.numberOfBeds}</span>
                            </div>
                        )}
                    </div>
                </div>

                {employer.aboutInstitution && (
                    <div className="mb-4">
                        <h3 className="text-sm font-semibold text-gray-900 mb-1">About</h3>
                        <p className="text-sm text-gray-600">{employer.aboutInstitution}</p>
                    </div>
                )}

                {employer.departments.length > 0 && (
                    <div className="mb-4">
                        <h3 className="text-sm font-semibold text-gray-900 mb-2">Departments</h3>
                        <div className="flex flex-wrap gap-2">
                            {employer.departments.map((d) => (
                                <span key={d} className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-700">{d}</span>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Jobs */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                    Jobs ({employer.jobs.length})
                </h2>

                {employer.jobs.length === 0 ? (
                    <p className="text-center text-gray-500 py-8">No jobs posted</p>
                ) : (
                    <div className="space-y-3">
                        {employer.jobs.map((job) => (
                            <Link
                                key={job.id}
                                href={`/admin/jobs/${job.id}`}
                                className="flex items-center justify-between p-4 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors"
                            >
                                <div>
                                    <p className="font-medium text-gray-900">{job.title}</p>
                                    <p className="text-xs text-gray-500">{job.category} · {formatDate(job.createdAt)}</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-sm text-gray-500">{job._count.applications} applicants</span>
                                    <span className={`px-2 py-1 rounded text-xs font-medium ${statusColors[job.status]}`}>
                                        {job.status}
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
