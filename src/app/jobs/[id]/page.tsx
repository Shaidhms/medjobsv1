"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
    ArrowLeft, MapPin, Building2, Clock, Briefcase, IndianRupee,
    Calendar, Users, Heart, Share2, Phone, Globe, CheckCircle,
    Utensils, Home, Car, AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

interface Job {
    id: string;
    title: string;
    category: string;
    qualification: string;
    description: string;
    requirements: string | null;
    location: string;
    district: string;
    state: string;
    mapLocationLink: string | null;
    employmentType: string;
    isLocum: boolean;
    numberOfVacancies: number;
    minExperience: number;
    maxExperience: number | null;
    salaryMin: number | null;
    salaryMax: number | null;
    salaryNegotiable: boolean;
    inTime: string | null;
    outTime: string | null;
    foodProvided: boolean;
    accommodationProvided: boolean;
    transportProvided: boolean;
    otherBenefits: string[];
    status: string;
    createdAt: string;
    expiresAt: string | null;
    employer: {
        id: string;
        organizationName: string;
        logoUrl: string | null;
        category: string;
        institutionType: string | null;
        numberOfBeds: number | null;
        address: string;
        district: string;
        state: string;
        mapLocationLink: string | null;
        contactPhone: string;
        website: string | null;
        aboutInstitution: string | null;
        verified: boolean;
    };
    _count: {
        applications: number;
    };
}

export default function JobDetailsPage() {
    const params = useParams();
    const router = useRouter();
    const { user } = useAuth();

    const [job, setJob] = useState<Job | null>(null);
    const [loading, setLoading] = useState(true);
    const [hasApplied, setHasApplied] = useState(false);
    const [hasSaved, setHasSaved] = useState(false);
    const [applying, setApplying] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchJob();
    }, [params.id]);

    const fetchJob = async () => {
        try {
            const response = await fetch(`/api/jobs/${params.id}`);
            const data = await response.json();

            if (response.ok) {
                setJob(data.job);
                setHasApplied(data.hasApplied);
                setHasSaved(data.hasSaved);
            } else {
                setError(data.error || "Job not found");
            }
        } catch (err) {
            setError("Failed to load job details");
        } finally {
            setLoading(false);
        }
    };

    const handleApply = async () => {
        if (!user) {
            router.push("/login/professional");
            return;
        }

        setApplying(true);
        try {
            const response = await fetch(`/api/jobs/${params.id}/apply`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({}),
            });

            const data = await response.json();
            if (response.ok) {
                setHasApplied(true);
            } else {
                alert(data.error || "Failed to apply");
            }
        } catch (err) {
            alert("Network error");
        } finally {
            setApplying(false);
        }
    };

    const handleSave = async () => {
        if (!user) {
            router.push("/login/professional");
            return;
        }

        setSaving(true);
        try {
            const method = hasSaved ? "DELETE" : "POST";
            const response = await fetch(`/api/jobs/${params.id}/save`, { method });

            if (response.ok) {
                setHasSaved(!hasSaved);
            }
        } catch (err) {
            console.error("Save error:", err);
        } finally {
            setSaving(false);
        }
    };


    const handleShare = async () => {
        if (!job) return;
        if (navigator.share) {
            try {
                await navigator.share({
                    title: job.title,
                    text: `Check out this ${job.title} job at ${job.employer.organizationName}`,
                    url: window.location.href,
                });
            } catch (err) { }
        } else {
            try {
                await navigator.clipboard.writeText(window.location.href);
                alert("Job link copied to clipboard!");
            } catch (e) { }
        }
    };

    const formatSalary = (min: number | null, max: number | null) => {
        if (!min && !max) return "Not disclosed";
        if (min && max) return `₹${(min / 100000).toFixed(1)}-${(max / 100000).toFixed(1)} LPA`;
        if (min) return `₹${(min / 100000).toFixed(1)}+ LPA`;
        return `Up to ₹${(max! / 100000).toFixed(1)} LPA`;
    };

    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        const now = new Date();
        const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

        if (diffDays === 0) return "Today";
        if (diffDays === 1) return "Yesterday";
        if (diffDays < 7) return `${diffDays} days ago`;
        return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (error || !job) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <AlertCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Job Not Found</h1>
                    <p className="text-gray-600 mb-6">{error || "This job may have been removed"}</p>
                    <Link href="/jobs">
                        <Button>Browse All Jobs</Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
                <div className="max-w-6xl mx-auto px-4 py-4">
                    <Link href="/jobs" className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 text-sm font-medium">
                        <ArrowLeft className="w-4 h-4" />
                        Back to Jobs
                    </Link>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Job Header */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <div className="flex items-start gap-4">
                                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl">
                                    {job.employer.logoUrl ? (
                                        <img src={job.employer.logoUrl} alt="" className="w-full h-full rounded-xl object-cover" />
                                    ) : (
                                        job.employer.organizationName.charAt(0)
                                    )}
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <h1 className="text-2xl font-bold text-gray-900">{job.title}</h1>
                                            <p className="text-lg text-gray-600 flex items-center gap-2 mt-1">
                                                <a href="#employer-details" className="hover:text-blue-600 hover:underline transition-colors">
                                                    {job.employer.organizationName}
                                                </a>
                                                {job.employer.verified && (
                                                    <CheckCircle className="w-5 h-5 text-green-500" />
                                                )}
                                            </p>
                                        </div>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={handleSave}
                                                disabled={saving}
                                                className={`p-2 rounded-lg border ${hasSaved ? "bg-pink-50 border-pink-200 text-pink-600" : "border-gray-200 text-gray-400 hover:text-pink-600"
                                                    }`}
                                            >
                                                <Heart className={`w-5 h-5 ${hasSaved ? "fill-current" : ""}`} />
                                            </button>
                                            <button onClick={handleShare} className="p-2 rounded-lg border border-gray-200 text-gray-400 hover:text-blue-600">
                                                <Share2 className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-600">
                                        <span className="flex items-center gap-1">
                                            <MapPin className="w-4 h-4" />
                                            {job.district}, {job.state}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Briefcase className="w-4 h-4" />
                                            {job.employmentType.replace("_", " ")}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Clock className="w-4 h-4" />
                                            {job.minExperience}+ years
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <IndianRupee className="w-4 h-4" />
                                            {formatSalary(job.salaryMin, job.salaryMax)}
                                        </span>
                                    </div>

                                    <div className="flex flex-wrap gap-2 mt-4">
                                        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                                            {job.category.replace("_", " ")}
                                        </span>
                                        <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                                            {job.qualification.replace("_", " ")}
                                        </span>
                                        {job.isLocum && (
                                            <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium">
                                                Locum
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Job Description */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <h2 className="text-lg font-semibold text-gray-900 mb-4">Job Description</h2>
                            <div className="prose prose-gray max-w-none">
                                <p className="whitespace-pre-line text-gray-700">{job.description}</p>
                            </div>
                        </div>

                        {/* Requirements */}
                        {job.requirements && (
                            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                                <h2 className="text-lg font-semibold text-gray-900 mb-4">Requirements</h2>
                                <div className="prose prose-gray max-w-none">
                                    <p className="whitespace-pre-line text-gray-700">{job.requirements}</p>
                                </div>
                            </div>
                        )}

                        {/* Benefits & Amenities */}
                        {(job.foodProvided || job.accommodationProvided || job.transportProvided || job.otherBenefits.length > 0) && (
                            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                                <h2 className="text-lg font-semibold text-gray-900 mb-4">Benefits & Amenities</h2>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {job.foodProvided && (
                                        <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg">
                                            <Utensils className="w-5 h-5 text-green-600" />
                                            <span className="text-sm font-medium text-green-700">Food Provided</span>
                                        </div>
                                    )}
                                    {job.accommodationProvided && (
                                        <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
                                            <Home className="w-5 h-5 text-blue-600" />
                                            <span className="text-sm font-medium text-blue-700">Accommodation</span>
                                        </div>
                                    )}
                                    {job.transportProvided && (
                                        <div className="flex items-center gap-2 p-3 bg-purple-50 rounded-lg">
                                            <Car className="w-5 h-5 text-purple-600" />
                                            <span className="text-sm font-medium text-purple-700">Transport</span>
                                        </div>
                                    )}
                                </div>
                                {job.otherBenefits.length > 0 && (
                                    <div className="mt-4 flex flex-wrap gap-2">
                                        {job.otherBenefits.map((benefit, i) => (
                                            <span key={i} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                                                {benefit}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Locum Schedule */}
                        {job.isLocum && (
                            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                                <h2 className="text-lg font-semibold text-gray-900 mb-4">Locum Schedule</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="bg-orange-50 p-4 rounded-lg flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <Clock className="w-5 h-5 text-orange-600" />
                                            <div>
                                                <p className="text-sm text-orange-800 font-medium">Shift Timing</p>
                                                <p className="text-gray-900 font-bold">
                                                    {job.inTime || "--:--"} - {job.outTime || "--:--"}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="bg-blue-50 p-4 rounded-lg flex items-center gap-3 cursor-pointer hover:bg-blue-100 transition-colors">
                                        <Calendar className="w-5 h-5 text-blue-600" />
                                        <div>
                                            <p className="text-sm text-blue-800 font-medium">Availability</p>
                                            <p className="text-blue-900 font-bold">View Calendar</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Apply Card */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-24">
                            <div className="text-center mb-6">
                                <p className="text-3xl font-bold text-gray-900">
                                    {formatSalary(job.salaryMin, job.salaryMax)}
                                </p>
                                {job.salaryNegotiable && (
                                    <p className="text-sm text-gray-500">Negotiable</p>
                                )}
                            </div>

                            {hasApplied ? (
                                <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                                    <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
                                    <p className="font-semibold text-green-700">Application Submitted</p>
                                    <p className="text-sm text-green-600 mt-1">We&apos;ll notify you of updates</p>
                                </div>
                            ) : (
                                <Button
                                    onClick={handleApply}
                                    disabled={applying}
                                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-lg"
                                >
                                    {applying ? "Applying..." : "Apply Now"}
                                </Button>
                            )}

                            <div className="mt-6 space-y-3 text-sm text-gray-600">
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4" />
                                    <span>Posted {formatDate(job.createdAt)}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Users className="w-4 h-4" />
                                    <span>{job._count.applications} applications</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Briefcase className="w-4 h-4" />
                                    <span>{job.numberOfVacancies} opening{job.numberOfVacancies > 1 ? "s" : ""}</span>
                                </div>
                            </div>
                        </div>

                        {/* Employer Card */}
                        <div id="employer-details" className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 scroll-mt-24">
                            <h3 className="font-semibold text-gray-900 mb-4">About the Employer</h3>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                                    {job.employer.organizationName.charAt(0)}
                                </div>
                                <div>
                                    <p className="font-medium text-gray-900">{job.employer.organizationName}</p>
                                    <p className="text-sm text-gray-500">{job.employer.category.replace("_", " ")}</p>
                                </div>
                            </div>

                            <div className="space-y-2 text-sm text-gray-600">
                                <p className="flex items-center gap-2">
                                    <MapPin className="w-4 h-4" />
                                    {job.employer.district}, {job.employer.state}
                                </p>
                                {job.employer.numberOfBeds && (
                                    <p className="flex items-center gap-2">
                                        <Building2 className="w-4 h-4" />
                                        {job.employer.numberOfBeds} Beds
                                    </p>
                                )}
                                <p className="flex items-center gap-2">
                                    <Phone className="w-4 h-4" />
                                    {job.employer.contactPhone}
                                </p>
                                {job.employer.website && (
                                    <a href={job.employer.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-blue-600 hover:underline">
                                        <Globe className="w-4 h-4" />
                                        Visit Website
                                    </a>
                                )}
                            </div>

                            {job.employer.aboutInstitution && (
                                <p className="mt-4 text-sm text-gray-600 line-clamp-3">
                                    {job.employer.aboutInstitution}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
