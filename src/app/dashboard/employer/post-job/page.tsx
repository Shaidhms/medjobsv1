"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
    ArrowLeft, Briefcase, MapPin, Clock, IndianRupee,
    FileText, Users, CheckCircle, AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import {
    CATEGORIES, QUALIFICATIONS, STATES, getDistrictsForState,
    EMPLOYMENT_TYPES
} from "@/lib/constants";

export default function PostJobPage() {
    const router = useRouter();
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
    const [districts, setDistricts] = useState<string[]>([]);

    const [formData, setFormData] = useState({
        title: "",
        category: "",
        qualification: "",
        description: "",
        requirements: "",
        state: "",
        district: "",
        location: "",
        employmentType: "FULL_TIME",
        isLocum: false,
        numberOfVacancies: 1,
        minExperience: 0,
        maxExperience: "",
        salaryMin: "",
        salaryMax: "",
        salaryNegotiable: false,
        inTime: "",
        outTime: "",
        foodProvided: false,
        accommodationProvided: false,
        transportProvided: false,
        otherBenefits: "",
    });

    useEffect(() => {
        if (!user || user.role !== "EMPLOYER") {
            router.push("/login/employer");
        }
    }, [user]);

    useEffect(() => {
        if (formData.state) {
            setDistricts(getDistrictsForState(formData.state));
            setFormData(prev => ({
                ...prev,
                location: `${prev.district || ""}, ${formData.state}`.replace(/^, /, ""),
            }));
        }
    }, [formData.state, formData.district]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        const checked = (e.target as HTMLInputElement).checked;
        setFormData(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
        setError("");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.title || !formData.category || !formData.qualification || !formData.description || !formData.state || !formData.district) {
            setError("Please fill in all required fields");
            return;
        }

        setLoading(true);
        setError("");

        try {
            const response = await fetch("/api/jobs", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...formData,
                    location: `${formData.district}, ${formData.state}`,
                    salaryMin: formData.salaryMin ? parseInt(formData.salaryMin) : null,
                    salaryMax: formData.salaryMax ? parseInt(formData.salaryMax) : null,
                    maxExperience: formData.maxExperience ? parseInt(formData.maxExperience) : null,
                    otherBenefits: formData.otherBenefits ? formData.otherBenefits.split(",").map(b => b.trim()) : [],
                }),
            });

            const data = await response.json();

            if (response.ok) {
                setSuccess(true);
                setTimeout(() => {
                    router.push("/dashboard/employer/jobs");
                }, 2000);
            } else {
                setError(data.error || "Failed to post job");
            }
        } catch (err) {
            setError("Network error. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-10 h-10 text-green-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Job Posted Successfully!</h2>
                    <p className="text-gray-600">Redirecting to your job listings...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-3xl mx-auto px-4 py-8">
                <div className="flex items-center gap-4 mb-6">
                    <Link href="/dashboard/employer" className="p-2 hover:bg-gray-100 rounded-lg">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Post a New Job</h1>
                        <p className="text-gray-600">Fill in the details to find the right candidate</p>
                    </div>
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 flex items-center gap-2">
                        <AlertCircle className="w-5 h-5" /> {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Basic Info */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-4">
                            <Briefcase className="w-5 h-5 text-emerald-600" />
                            Job Details
                        </h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Job Title *</label>
                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    placeholder="e.g. Senior Cardiologist, ICU Nurse"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                                    >
                                        <option value="">Select Category</option>
                                        {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Qualification *</label>
                                    <select
                                        name="qualification"
                                        value={formData.qualification}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                                    >
                                        <option value="">Select Qualification</option>
                                        {QUALIFICATIONS.map(q => <option key={q.value} value={q.value}>{q.label}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Job Description *</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows={5}
                                    placeholder="Describe the role, responsibilities, and what you're looking for..."
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Requirements</label>
                                <textarea
                                    name="requirements"
                                    value={formData.requirements}
                                    onChange={handleChange}
                                    rows={3}
                                    placeholder="List the key requirements for this position..."
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Location */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-4">
                            <MapPin className="w-5 h-5 text-emerald-600" />
                            Location
                        </h2>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">State *</label>
                                <select
                                    name="state"
                                    value={formData.state}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                                >
                                    <option value="">Select State</option>
                                    {STATES.map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">District *</label>
                                <select
                                    name="district"
                                    value={formData.district}
                                    onChange={handleChange}
                                    disabled={!formData.state}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 disabled:bg-gray-100"
                                >
                                    <option value="">Select District</option>
                                    {districts.map(d => <option key={d} value={d}>{d}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Employment Details */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-4">
                            <Clock className="w-5 h-5 text-emerald-600" />
                            Employment Details
                        </h2>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Employment Type *</label>
                                <select
                                    name="employmentType"
                                    value={formData.employmentType}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                                >
                                    {EMPLOYMENT_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Vacancies</label>
                                <input
                                    type="number"
                                    name="numberOfVacancies"
                                    value={formData.numberOfVacancies}
                                    onChange={handleChange}
                                    min="1"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Min Experience (years)</label>
                                <input
                                    type="number"
                                    name="minExperience"
                                    value={formData.minExperience}
                                    onChange={handleChange}
                                    min="0"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Max Experience (years)</label>
                                <input
                                    type="number"
                                    name="maxExperience"
                                    value={formData.maxExperience}
                                    onChange={handleChange}
                                    placeholder="Optional"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Shift Start Time</label>
                                <input
                                    type="time"
                                    name="inTime"
                                    value={formData.inTime}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Shift End Time</label>
                                <input
                                    type="time"
                                    name="outTime"
                                    value={formData.outTime}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                                />
                            </div>
                        </div>
                        <label className="flex items-center gap-2 mt-4 cursor-pointer">
                            <input
                                type="checkbox"
                                name="isLocum"
                                checked={formData.isLocum}
                                onChange={handleChange}
                                className="w-4 h-4 text-emerald-600 rounded"
                            />
                            <span className="text-sm text-gray-700">This is a Locum/Relieving position</span>
                        </label>
                    </div>

                    {/* Salary */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-4">
                            <IndianRupee className="w-5 h-5 text-emerald-600" />
                            Compensation
                        </h2>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Min Salary (₹/year)</label>
                                <input
                                    type="number"
                                    name="salaryMin"
                                    value={formData.salaryMin}
                                    onChange={handleChange}
                                    placeholder="e.g. 500000"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Max Salary (₹/year)</label>
                                <input
                                    type="number"
                                    name="salaryMax"
                                    value={formData.salaryMax}
                                    onChange={handleChange}
                                    placeholder="e.g. 800000"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                                />
                            </div>
                        </div>
                        <label className="flex items-center gap-2 mt-4 cursor-pointer">
                            <input
                                type="checkbox"
                                name="salaryNegotiable"
                                checked={formData.salaryNegotiable}
                                onChange={handleChange}
                                className="w-4 h-4 text-emerald-600 rounded"
                            />
                            <span className="text-sm text-gray-700">Salary is negotiable</span>
                        </label>
                    </div>

                    {/* Benefits */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-4">
                            <Users className="w-5 h-5 text-emerald-600" />
                            Benefits & Perks
                        </h2>
                        <div className="flex flex-wrap gap-4">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    name="foodProvided"
                                    checked={formData.foodProvided}
                                    onChange={handleChange}
                                    className="w-4 h-4 text-emerald-600 rounded"
                                />
                                <span className="text-sm text-gray-700">Food Provided</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    name="accommodationProvided"
                                    checked={formData.accommodationProvided}
                                    onChange={handleChange}
                                    className="w-4 h-4 text-emerald-600 rounded"
                                />
                                <span className="text-sm text-gray-700">Accommodation Provided</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    name="transportProvided"
                                    checked={formData.transportProvided}
                                    onChange={handleChange}
                                    className="w-4 h-4 text-emerald-600 rounded"
                                />
                                <span className="text-sm text-gray-700">Transport Provided</span>
                            </label>
                        </div>
                        <div className="mt-4">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Other Benefits</label>
                            <input
                                type="text"
                                name="otherBenefits"
                                value={formData.otherBenefits}
                                onChange={handleChange}
                                placeholder="e.g. Health Insurance, PF, Annual Bonus (comma separated)"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                            />
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => router.back()}
                            className="flex-1"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={loading}
                            className="flex-1 bg-emerald-600 hover:bg-emerald-700"
                        >
                            {loading ? "Posting..." : "Post Job"}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
