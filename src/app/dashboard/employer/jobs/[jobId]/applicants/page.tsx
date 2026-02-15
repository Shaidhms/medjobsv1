"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
    ArrowLeft, User, Mail, Phone, MapPin, Briefcase,
    GraduationCap, FileText, CheckCircle, Clock, XCircle, Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { CATEGORIES, QUALIFICATIONS } from "@/lib/constants";

interface Applicant {
    id: string;
    status: string;
    coverLetter: string | null;
    appliedAt: string;
    jobSeeker: {
        id: string;
        fullName: string;
        email: string;
        phone: string;
        category: string;
        qualification: string;
        yearsExperience: number;
        district: string;
        state: string;
        photoUrl: string | null;
        resumeUrls: string[];
    };
}

const statusConfig: Record<string, { color: string; bg: string; label: string }> = {
    PENDING: { color: "text-yellow-700", bg: "bg-yellow-100", label: "Under Review" },
    SHORTLISTED: { color: "text-blue-700", bg: "bg-blue-100", label: "Shortlisted" },
    SELECTED_FOR_INTERVIEW: { color: "text-purple-700", bg: "bg-purple-100", label: "Interview" },
    OFFERED: { color: "text-green-700", bg: "bg-green-100", label: "Offered" },
    REJECTED: { color: "text-red-700", bg: "bg-red-100", label: "Rejected" },
    POSITION_FILLED: { color: "text-gray-700", bg: "bg-gray-100", label: "Position Filled" },
};

export default function ApplicantsPage({ params }: { params: Promise<{ jobId: string }> }) {
    const { jobId } = use(params);
    const router = useRouter();
    const { user } = useAuth();
    const [job, setJob] = useState<{ id: string; title: string } | null>(null);
    const [applicants, setApplicants] = useState<Applicant[]>([]);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState<string | null>(null);

    useEffect(() => {
        if (!user || user.role !== "EMPLOYER") {
            router.push("/login/employer");
            return;
        }
        fetchApplicants();
    }, [user, jobId]);

    const fetchApplicants = async () => {
        try {
            const res = await fetch(`/api/employer/jobs/${jobId}/applicants`);
            const data = await res.json();
            if (res.ok) {
                setJob(data.job);
                setApplicants(data.applications);
            }
        } catch (err) {
            console.error("Error:", err);
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (applicationId: string, status: string) => {
        setUpdating(applicationId);
        try {
            const res = await fetch(`/api/employer/jobs/${jobId}/applicants`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ applicationId, status }),
            });
            if (res.ok) {
                setApplicants(prev =>
                    prev.map(a => a.id === applicationId ? { ...a, status } : a)
                );
            }
        } catch (err) {
            console.error("Error:", err);
        } finally {
            setUpdating(null);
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
                <div className="flex items-center gap-4 mb-6">
                    <Link href="/dashboard/employer/jobs" className="p-2 hover:bg-gray-100 rounded-lg">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Applicants</h1>
                        <p className="text-gray-600">{job?.title} • {applicants.length} applicant{applicants.length !== 1 ? "s" : ""}</p>
                    </div>
                </div>

                {applicants.length === 0 ? (
                    <div className="bg-white rounded-xl border border-gray-100 p-12 text-center">
                        <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <h2 className="text-xl font-semibold text-gray-900 mb-2">No applicants yet</h2>
                        <p className="text-gray-600">Applications will appear here when candidates apply</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {applicants.map((app) => {
                            const status = statusConfig[app.status] || statusConfig.PENDING;
                            return (
                                <div key={app.id} className="bg-white rounded-xl border border-gray-100 p-6">
                                    <div className="flex items-start gap-4">
                                        <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                                            {app.jobSeeker.fullName.charAt(0)}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-start justify-between">
                                                <div>
                                                    <h3 className="text-lg font-semibold text-gray-900">{app.jobSeeker.fullName}</h3>
                                                    <p className="text-gray-600">
                                                        {CATEGORIES.find(c => c.value === app.jobSeeker.category)?.label} •
                                                        {QUALIFICATIONS.find(q => q.value === app.jobSeeker.qualification)?.label}
                                                    </p>
                                                </div>
                                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${status.bg} ${status.color}`}>
                                                    {status.label}
                                                </span>
                                            </div>

                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4 text-sm">
                                                <span className="flex items-center gap-1 text-gray-600">
                                                    <Mail className="w-4 h-4" />
                                                    {app.jobSeeker.email}
                                                </span>
                                                <span className="flex items-center gap-1 text-gray-600">
                                                    <Phone className="w-4 h-4" />
                                                    {app.jobSeeker.phone}
                                                </span>
                                                <span className="flex items-center gap-1 text-gray-600">
                                                    <MapPin className="w-4 h-4" />
                                                    {app.jobSeeker.district}, {app.jobSeeker.state}
                                                </span>
                                                <span className="flex items-center gap-1 text-gray-600">
                                                    <Briefcase className="w-4 h-4" />
                                                    {app.jobSeeker.yearsExperience} years exp
                                                </span>
                                            </div>

                                            {app.coverLetter && (
                                                <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                                                    <p className="text-sm text-gray-700">{app.coverLetter}</p>
                                                </div>
                                            )}

                                            <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                                                <span className="text-sm text-gray-500">
                                                    Applied {formatDate(app.appliedAt)}
                                                </span>
                                                <div className="flex gap-2">
                                                    {app.status === "PENDING" && (
                                                        <>
                                                            <Button
                                                                size="sm"
                                                                variant="outline"
                                                                onClick={() => updateStatus(app.id, "REJECTED")}
                                                                disabled={updating === app.id}
                                                                className="text-red-600 hover:bg-red-50"
                                                            >
                                                                <XCircle className="w-4 h-4 mr-1" />
                                                                Reject
                                                            </Button>
                                                            <Button
                                                                size="sm"
                                                                onClick={() => updateStatus(app.id, "SHORTLISTED")}
                                                                disabled={updating === app.id}
                                                                className="bg-emerald-600 hover:bg-emerald-700"
                                                            >
                                                                <CheckCircle className="w-4 h-4 mr-1" />
                                                                Shortlist
                                                            </Button>
                                                        </>
                                                    )}
                                                    {app.status === "SHORTLISTED" && (
                                                        <Button
                                                            size="sm"
                                                            onClick={() => updateStatus(app.id, "SELECTED_FOR_INTERVIEW")}
                                                            disabled={updating === app.id}
                                                            className="bg-purple-600 hover:bg-purple-700"
                                                        >
                                                            Schedule Interview
                                                        </Button>
                                                    )}
                                                    {app.status === "SELECTED_FOR_INTERVIEW" && (
                                                        <Button
                                                            size="sm"
                                                            onClick={() => updateStatus(app.id, "OFFERED")}
                                                            disabled={updating === app.id}
                                                            className="bg-green-600 hover:bg-green-700"
                                                        >
                                                            Send Offer
                                                        </Button>
                                                    )}
                                                </div>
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
