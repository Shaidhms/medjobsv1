"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Upload, User, Mail, Phone, MapPin, Briefcase, GraduationCap, FileText, Linkedin, Check, X, Plus, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    CATEGORIES,
    GENDERS,
    STATES,
    LANGUAGES,
    getDistrictsForState,
    getQualificationsForCategory,
    getSkillsForCategory
} from "@/lib/constants";

interface PastWork {
    organization: string;
    periodFrom: string;
    periodTo: string;
    role: string;
}

export default function ProfessionalRegisterPage() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Resume upload state
    const [resumeFiles, setResumeFiles] = useState<File[]>([]);
    const [resumeUrls, setResumeUrls] = useState<string[]>([]);
    const [uploading, setUploading] = useState(false);
    const [noResume, setNoResume] = useState(false);
    const [dragActive, setDragActive] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Past work details state — TODO: Remove test data before production
    const [pastWorkDetails, setPastWorkDetails] = useState<PastWork[]>([
        { organization: "Apollo Hospital, Chennai", periodFrom: "2018-06", periodTo: "2022-03", role: "Resident Doctor" },
        { organization: "AIIMS, Delhi", periodFrom: "2015-07", periodTo: "2018-05", role: "Junior Resident" },
    ]);

    // TODO: Remove test data before production
    const [formData, setFormData] = useState({
        // Account
        email: "testdoctor@medjobs.com",
        password: "Test@1234",
        confirmPassword: "Test@1234",

        // Personal
        fullName: "Dr. Ravi Kumar",
        gender: "MALE",
        age: "35",
        phone: "9876543210",

        // Location
        state: "Tamil Nadu",
        district: "Chennai",
        residenceAddress: "42, Gandhi Nagar, Adyar, Chennai - 600020",
        preferredDistricts: ["Chennai", "Coimbatore"] as string[],

        // Professional
        category: "DOCTOR",
        qualification: "MBBS",
        licenseNumber: "TN-MC-2015-12345",
        yearsExperience: "8",

        // Education
        degree: "MBBS",
        collegeName: "Madras Medical College",
        yearOfPassing: "2015",

        // Skills
        skills: ["Patient Care", "Diagnosis"] as string[],
        languagesKnown: ["English", "Tamil", "Hindi"] as string[],

        // Preferences
        openToFreelance: true,
        jobAlertEnabled: true,
        linkedinUrl: "https://linkedin.com/in/dr-ravi-kumar",

        // Terms
        agreeToTerms: true,
    });

    const [districts, setDistricts] = useState<string[]>([]);
    const [qualifications, setQualifications] = useState<typeof CATEGORIES>([]);
    const [availableSkills, setAvailableSkills] = useState<string[]>([]);

    useEffect(() => {
        if (formData.state) {
            setDistricts(getDistrictsForState(formData.state));
            setFormData(prev => ({ ...prev, district: "", preferredDistricts: [] }));
        }
    }, [formData.state]);

    useEffect(() => {
        if (formData.category) {
            setQualifications(getQualificationsForCategory(formData.category));
            setAvailableSkills(getSkillsForCategory(formData.category));
            setFormData(prev => ({ ...prev, qualification: "", skills: [] }));
        }
    }, [formData.category]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        const checked = (e.target as HTMLInputElement).checked;

        setFormData(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
        setError("");
    };

    const toggleArrayItem = (field: 'skills' | 'languagesKnown' | 'preferredDistricts', item: string) => {
        setFormData(prev => {
            const arr = prev[field];
            if (arr.includes(item)) {
                return { ...prev, [field]: arr.filter(i => i !== item) };
            } else {
                return { ...prev, [field]: [...arr, item] };
            }
        });
    };

    // Resume upload handlers
    const handleFileSelect = (files: FileList | null) => {
        if (!files) return;

        const validTypes = [
            'application/pdf',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        ];
        const maxSize = 5 * 1024 * 1024; // 5MB

        const newFiles: File[] = [];
        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            if (!validTypes.includes(file.type)) {
                setError(`"${file.name}" is not a supported format. Please upload PDF or DOC/DOCX files.`);
                return;
            }
            if (file.size > maxSize) {
                setError(`"${file.name}" is too large. Maximum file size is 5MB.`);
                return;
            }
            newFiles.push(file);
        }

        const totalFiles = resumeFiles.length + newFiles.length;
        if (totalFiles > 5) {
            setError("You can upload a maximum of 5 files.");
            return;
        }

        setResumeFiles(prev => [...prev, ...newFiles]);
        setError("");
    };

    const removeFile = (index: number) => {
        setResumeFiles(prev => prev.filter((_, i) => i !== index));
        setResumeUrls(prev => prev.filter((_, i) => i !== index));
    };

    const uploadResumes = async (): Promise<string[]> => {
        if (resumeFiles.length === 0 || noResume) return [];

        // If already uploaded, return existing URLs
        if (resumeUrls.length === resumeFiles.length) return resumeUrls;

        setUploading(true);
        try {
            const formDataUpload = new FormData();
            resumeFiles.forEach(file => formDataUpload.append('files', file));

            const res = await fetch('/api/upload/resume', {
                method: 'POST',
                body: formDataUpload,
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error);

            setResumeUrls(data.urls);
            return data.urls;
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Upload failed';
            throw new Error(message);
        } finally {
            setUploading(false);
        }
    };

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        handleFileSelect(e.dataTransfer.files);
    };

    // Past work handlers
    const addWorkEntry = () => {
        setPastWorkDetails(prev => [...prev, { organization: "", periodFrom: "", periodTo: "", role: "" }]);
    };

    const updateWorkEntry = (index: number, field: keyof PastWork, value: string) => {
        setPastWorkDetails(prev => prev.map((entry, i) =>
            i === index ? { ...entry, [field]: value } : entry
        ));
    };

    const removeWorkEntry = (index: number) => {
        setPastWorkDetails(prev => prev.filter((_, i) => i !== index));
    };

    const formatFileSize = (bytes: number) => {
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    };

    const validateStep = (stepNum: number): boolean => {
        switch (stepNum) {
            case 1:
                if (!formData.email || !formData.password || !formData.confirmPassword) {
                    setError("Please fill in all account details");
                    return false;
                }
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
                    setError("Please enter a valid email address");
                    return false;
                }
                if (formData.password.length < 8) {
                    setError("Password must be at least 8 characters");
                    return false;
                }
                if (formData.password !== formData.confirmPassword) {
                    setError("Passwords do not match");
                    return false;
                }
                return true;
            case 2:
                if (!formData.fullName || !formData.phone || !formData.state || !formData.district) {
                    setError("Please fill in all required personal details");
                    return false;
                }
                if (!/^[6-9]\d{9}$/.test(formData.phone.replace(/\D/g, ''))) {
                    setError("Please enter a valid 10-digit mobile number");
                    return false;
                }
                return true;
            case 3:
                if (!formData.category || !formData.qualification) {
                    setError("Please select your category and qualification");
                    return false;
                }
                return true;
            case 4:
                if (!formData.agreeToTerms) {
                    setError("You must agree to the terms and conditions");
                    return false;
                }
                return true;
            default:
                return true;
        }
    };

    const nextStep = () => {
        if (validateStep(step)) {
            setStep(prev => Math.min(prev + 1, 4));
            setError("");
        }
    };

    const prevStep = () => {
        setStep(prev => Math.max(prev - 1, 1));
        setError("");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateStep(4)) return;

        setLoading(true);
        setError("");

        try {
            // Upload resumes first if any
            let uploadedUrls: string[] = [];
            if (resumeFiles.length > 0 && !noResume) {
                uploadedUrls = await uploadResumes();
            }

            const response = await fetch("/api/auth/register/professional", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...formData,
                    resumeUrls: uploadedUrls,
                    pastWorkDetails: pastWorkDetails.filter(w => w.organization || w.role),
                }),
            });

            const data = await response.json();

            if (response.ok) {
                router.push(`/verify-email?userId=${data.userId}&email=${encodeURIComponent(formData.email)}`);
            } else {
                setError(data.error || "Registration failed. Please try again.");
            }
        } catch (err) {
            const message = err instanceof Error ? err.message : "Network error. Please try again.";
            setError(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 py-4 sticky top-0 z-50">
                <div className="max-w-3xl mx-auto px-4 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-xl">M</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-lg font-bold text-gray-900 leading-tight">
                                Med<span className="text-blue-600">Jobs</span>
                            </span>
                        </div>
                    </Link>
                    <Link href="/" className="flex items-center gap-2 text-gray-600 hover:text-blue-600 text-sm font-medium">
                        <ArrowLeft className="w-4 h-4" />
                        Back to Home
                    </Link>
                </div>
            </div>

            <div className="max-w-3xl mx-auto px-4 py-8">
                {/* Progress Steps */}
                <div className="mb-8">
                    <div className="flex items-center justify-between mb-2">
                        {[1, 2, 3, 4].map((s) => (
                            <div key={s} className="flex items-center flex-1">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${s < step ? 'bg-green-500 text-white' :
                                        s === step ? 'bg-blue-600 text-white' :
                                            'bg-gray-200 text-gray-500'
                                    }`}>
                                    {s < step ? <Check className="w-5 h-5" /> : s}
                                </div>
                                {s < 4 && (
                                    <div className={`flex-1 h-1 mx-2 ${s < step ? 'bg-green-500' : 'bg-gray-200'}`} />
                                )}
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                        <span>Account</span>
                        <span>Personal</span>
                        <span>Professional</span>
                        <span>Complete</span>
                    </div>
                </div>

                {/* Form Card */}
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-6">
                        <h1 className="text-2xl font-bold text-white">Create Your Profile</h1>
                        <p className="text-blue-100 mt-1">Join thousands of healthcare professionals</p>
                    </div>

                    <form onSubmit={handleSubmit} className="p-6">
                        {error && (
                            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                                {error}
                            </div>
                        )}

                        {/* Step 1: Account Details */}
                        {step === 1 && (
                            <div className="space-y-5">
                                <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                                    <Mail className="w-5 h-5 text-blue-600" />
                                    Account Details
                                </h2>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        placeholder="your.email@example.com"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Password *</label>
                                        <input
                                            type="password"
                                            name="password"
                                            value={formData.password}
                                            onChange={handleInputChange}
                                            placeholder="Min 8 characters"
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password *</label>
                                        <input
                                            type="password"
                                            name="confirmPassword"
                                            value={formData.confirmPassword}
                                            onChange={handleInputChange}
                                            placeholder="Re-enter password"
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-gray-100">
                                    <p className="text-sm text-gray-600 mb-3">Or sign up with</p>
                                    <button
                                        type="button"
                                        className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                                    >
                                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                        </svg>
                                        Continue with Google
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Step 2: Personal Details */}
                        {step === 2 && (
                            <div className="space-y-5">
                                <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                                    <User className="w-5 h-5 text-blue-600" />
                                    Personal Information
                                </h2>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                                    <input
                                        type="text"
                                        name="fullName"
                                        value={formData.fullName}
                                        onChange={handleInputChange}
                                        placeholder="Enter your full name"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                                        <select
                                            name="gender"
                                            value={formData.gender}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        >
                                            <option value="">Select Gender</option>
                                            {GENDERS.map(g => (
                                                <option key={g.value} value={g.value}>{g.label}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                                        <input
                                            type="number"
                                            name="age"
                                            value={formData.age}
                                            onChange={handleInputChange}
                                            placeholder="Your age"
                                            min="18"
                                            max="70"
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                                    <div className="flex">
                                        <span className="inline-flex items-center px-4 py-3 bg-gray-100 border border-r-0 border-gray-300 rounded-l-lg text-gray-600">
                                            +91
                                        </span>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                            placeholder="10-digit mobile number"
                                            maxLength={10}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">State *</label>
                                        <select
                                            name="state"
                                            value={formData.state}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        >
                                            <option value="">Select State</option>
                                            {STATES.map(s => (
                                                <option key={s} value={s}>{s}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">District *</label>
                                        <select
                                            name="district"
                                            value={formData.district}
                                            onChange={handleInputChange}
                                            disabled={!formData.state}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                                        >
                                            <option value="">Select District</option>
                                            {districts.map(d => (
                                                <option key={d} value={d}>{d}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Residence Address</label>
                                    <textarea
                                        name="residenceAddress"
                                        value={formData.residenceAddress}
                                        onChange={handleInputChange}
                                        placeholder="Your complete address"
                                        rows={2}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>
                        )}

                        {/* Step 3: Professional Details */}
                        {step === 3 && (
                            <div className="space-y-5">
                                <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                                    <Briefcase className="w-5 h-5 text-blue-600" />
                                    Professional Details
                                </h2>

                                {/* Resume Upload Section */}
                                <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
                                    <div className="flex items-center justify-between mb-3">
                                        <h3 className="text-sm font-medium text-gray-900 flex items-center gap-2">
                                            <Upload className="w-4 h-4 text-blue-600" />
                                            Upload Resume
                                        </h3>
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={noResume}
                                                onChange={(e) => {
                                                    setNoResume(e.target.checked);
                                                    if (e.target.checked) {
                                                        setResumeFiles([]);
                                                        setResumeUrls([]);
                                                    }
                                                    setError("");
                                                }}
                                                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                            />
                                            <span className="text-sm text-gray-600">I don&apos;t have a resume</span>
                                        </label>
                                    </div>

                                    {!noResume ? (
                                        <>
                                            <div
                                                onDragEnter={handleDrag}
                                                onDragLeave={handleDrag}
                                                onDragOver={handleDrag}
                                                onDrop={handleDrop}
                                                onClick={() => fileInputRef.current?.click()}
                                                className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
                                                    dragActive
                                                        ? 'border-blue-500 bg-blue-100'
                                                        : 'border-gray-300 bg-white hover:border-blue-400 hover:bg-blue-50'
                                                }`}
                                            >
                                                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                                                <p className="text-sm text-gray-600">
                                                    <span className="font-medium text-blue-600">Click to upload</span> or drag and drop
                                                </p>
                                                <p className="text-xs text-gray-400 mt-1">PDF, DOC, DOCX (max 5MB each, up to 5 files)</p>
                                                <input
                                                    ref={fileInputRef}
                                                    type="file"
                                                    multiple
                                                    accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                                                    onChange={(e) => handleFileSelect(e.target.files)}
                                                    className="hidden"
                                                />
                                            </div>

                                            {resumeFiles.length > 0 && (
                                                <div className="mt-3 space-y-2">
                                                    {resumeFiles.map((file, index) => (
                                                        <div key={index} className="flex items-center justify-between bg-white rounded-lg px-3 py-2 border border-gray-200">
                                                            <div className="flex items-center gap-2 min-w-0">
                                                                <FileText className="w-4 h-4 text-blue-600 flex-shrink-0" />
                                                                <span className="text-sm text-gray-700 truncate">{file.name}</span>
                                                                <span className="text-xs text-gray-400 flex-shrink-0">({formatFileSize(file.size)})</span>
                                                            </div>
                                                            <button
                                                                type="button"
                                                                onClick={() => removeFile(index)}
                                                                className="p-1 hover:bg-red-50 rounded text-gray-400 hover:text-red-500 flex-shrink-0"
                                                            >
                                                                <X className="w-4 h-4" />
                                                            </button>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </>
                                    ) : (
                                        <p className="text-sm text-gray-500 italic">
                                            No worries! You can always upload your resume later from your profile.
                                        </p>
                                    )}
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                                        <select
                                            name="category"
                                            value={formData.category}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        >
                                            <option value="">Select Category</option>
                                            {CATEGORIES.map(c => (
                                                <option key={c.value} value={c.value}>{c.label}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Qualification *</label>
                                        <select
                                            name="qualification"
                                            value={formData.qualification}
                                            onChange={handleInputChange}
                                            disabled={!formData.category}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                                        >
                                            <option value="">Select Qualification</option>
                                            {qualifications.map(q => (
                                                <option key={q.value} value={q.value}>{q.label}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">License/Registration No.</label>
                                        <input
                                            type="text"
                                            name="licenseNumber"
                                            value={formData.licenseNumber}
                                            onChange={handleInputChange}
                                            placeholder="Medical Council Reg. No."
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Years of Experience</label>
                                        <input
                                            type="number"
                                            name="yearsExperience"
                                            value={formData.yearsExperience}
                                            onChange={handleInputChange}
                                            placeholder="0"
                                            min="0"
                                            max="50"
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-gray-100">
                                    <h3 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                                        <GraduationCap className="w-4 h-4" />
                                        Education Details
                                    </h3>
                                    <div className="grid grid-cols-3 gap-4">
                                        <div>
                                            <label className="block text-sm text-gray-600 mb-1">Degree</label>
                                            <input
                                                type="text"
                                                name="degree"
                                                value={formData.degree}
                                                onChange={handleInputChange}
                                                placeholder="e.g. MBBS"
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-600 mb-1">College Name</label>
                                            <input
                                                type="text"
                                                name="collegeName"
                                                value={formData.collegeName}
                                                onChange={handleInputChange}
                                                placeholder="College/University"
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-600 mb-1">Year of Passing</label>
                                            <input
                                                type="number"
                                                name="yearOfPassing"
                                                value={formData.yearOfPassing}
                                                onChange={handleInputChange}
                                                placeholder="2020"
                                                min="1970"
                                                max={new Date().getFullYear()}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Past Work Details */}
                                <div className="pt-4 border-t border-gray-100">
                                    <div className="flex items-center justify-between mb-3">
                                        <h3 className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                            <Briefcase className="w-4 h-4" />
                                            Past Work Experience
                                        </h3>
                                        <button
                                            type="button"
                                            onClick={addWorkEntry}
                                            className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium"
                                        >
                                            <Plus className="w-4 h-4" />
                                            Add Experience
                                        </button>
                                    </div>

                                    {pastWorkDetails.length === 0 && (
                                        <p className="text-sm text-gray-400 italic text-center py-3">
                                            No work experience added yet. Click &quot;Add Experience&quot; above.
                                        </p>
                                    )}

                                    <div className="space-y-3">
                                        {pastWorkDetails.map((work, index) => (
                                            <div key={index} className="bg-gray-50 rounded-lg p-4 border border-gray-200 relative">
                                                <button
                                                    type="button"
                                                    onClick={() => removeWorkEntry(index)}
                                                    className="absolute top-2 right-2 p-1 hover:bg-red-50 rounded text-gray-400 hover:text-red-500"
                                                >
                                                    <X className="w-4 h-4" />
                                                </button>
                                                <div className="grid grid-cols-2 gap-3 mb-3">
                                                    <div>
                                                        <label className="block text-xs text-gray-500 mb-1">Organization</label>
                                                        <input
                                                            type="text"
                                                            value={work.organization}
                                                            onChange={(e) => updateWorkEntry(index, 'organization', e.target.value)}
                                                            placeholder="Hospital / Clinic name"
                                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-xs text-gray-500 mb-1">Role / Designation</label>
                                                        <input
                                                            type="text"
                                                            value={work.role}
                                                            onChange={(e) => updateWorkEntry(index, 'role', e.target.value)}
                                                            placeholder="e.g. Senior Nurse"
                                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                                        />
                                                    </div>
                                                </div>
                                                <div className="grid grid-cols-2 gap-3">
                                                    <div>
                                                        <label className="block text-xs text-gray-500 mb-1">From (Month/Year)</label>
                                                        <input
                                                            type="month"
                                                            value={work.periodFrom}
                                                            onChange={(e) => updateWorkEntry(index, 'periodFrom', e.target.value)}
                                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-xs text-gray-500 mb-1">To (Month/Year or Present)</label>
                                                        <input
                                                            type="month"
                                                            value={work.periodTo}
                                                            onChange={(e) => updateWorkEntry(index, 'periodTo', e.target.value)}
                                                            placeholder="Leave empty for Present"
                                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {availableSkills.length > 0 && (
                                    <div className="pt-4 border-t border-gray-100">
                                        <label className="block text-sm font-medium text-gray-700 mb-3">Skills</label>
                                        <div className="flex flex-wrap gap-2">
                                            {availableSkills.map(skill => (
                                                <button
                                                    key={skill}
                                                    type="button"
                                                    onClick={() => toggleArrayItem('skills', skill)}
                                                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${formData.skills.includes(skill)
                                                            ? 'bg-blue-600 text-white'
                                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                                        }`}
                                                >
                                                    {skill}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-3">Languages Known</label>
                                    <div className="flex flex-wrap gap-2">
                                        {LANGUAGES.map(lang => (
                                            <button
                                                key={lang}
                                                type="button"
                                                onClick={() => toggleArrayItem('languagesKnown', lang)}
                                                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${formData.languagesKnown.includes(lang)
                                                        ? 'bg-blue-600 text-white'
                                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                                    }`}
                                            >
                                                {lang}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 4: Complete Profile */}
                        {step === 4 && (
                            <div className="space-y-5">
                                <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                                    <FileText className="w-5 h-5 text-blue-600" />
                                    Complete Your Profile
                                </h2>

                                {districts.length > 0 && (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-3">
                                            Preferred Work Locations (Select districts)
                                        </label>
                                        <div className="max-h-40 overflow-y-auto border border-gray-200 rounded-lg p-3">
                                            <div className="flex flex-wrap gap-2">
                                                {districts.map(dist => (
                                                    <button
                                                        key={dist}
                                                        type="button"
                                                        onClick={() => toggleArrayItem('preferredDistricts', dist)}
                                                        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${formData.preferredDistricts.includes(dist)
                                                                ? 'bg-green-600 text-white'
                                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                                            }`}
                                                    >
                                                        {dist}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        <Linkedin className="w-4 h-4 inline mr-1" />
                                        LinkedIn Profile URL
                                    </label>
                                    <input
                                        type="url"
                                        name="linkedinUrl"
                                        value={formData.linkedinUrl}
                                        onChange={handleInputChange}
                                        placeholder="https://linkedin.com/in/yourprofile"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div className="space-y-3 pt-4 border-t border-gray-100">
                                    <label className="flex items-center gap-3 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            name="openToFreelance"
                                            checked={formData.openToFreelance}
                                            onChange={handleInputChange}
                                            className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                        />
                                        <span className="text-sm text-gray-700">
                                            I am open for freelance/relieving duties (Locum)
                                        </span>
                                    </label>

                                    <label className="flex items-center gap-3 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            name="jobAlertEnabled"
                                            checked={formData.jobAlertEnabled}
                                            onChange={handleInputChange}
                                            className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                        />
                                        <span className="text-sm text-gray-700">
                                            Send me job alerts for matching positions
                                        </span>
                                    </label>
                                </div>

                                <div className="pt-4 border-t border-gray-100">
                                    <label className="flex items-start gap-3 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            name="agreeToTerms"
                                            checked={formData.agreeToTerms}
                                            onChange={handleInputChange}
                                            className="w-5 h-5 mt-0.5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                        />
                                        <span className="text-sm text-gray-700">
                                            I agree to the{" "}
                                            <Link href="/terms" className="text-blue-600 hover:underline">Terms and Conditions</Link>
                                            {" "}and{" "}
                                            <Link href="/privacy" className="text-blue-600 hover:underline">Privacy Policy</Link>
                                        </span>
                                    </label>
                                </div>
                            </div>
                        )}

                        {/* Navigation Buttons */}
                        <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
                            {step > 1 ? (
                                <Button
                                    type="button"
                                    onClick={prevStep}
                                    variant="outline"
                                    className="px-6"
                                >
                                    Previous
                                </Button>
                            ) : (
                                <div />
                            )}

                            {step < 4 ? (
                                <Button
                                    type="button"
                                    onClick={nextStep}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-6"
                                >
                                    Next Step
                                </Button>
                            ) : (
                                <Button
                                    type="submit"
                                    disabled={loading || uploading}
                                    className="bg-green-600 hover:bg-green-700 text-white px-8"
                                >
                                    {uploading ? (
                                        <><Loader2 className="w-4 h-4 animate-spin mr-2" />Uploading Resume...</>
                                    ) : loading ? (
                                        <><Loader2 className="w-4 h-4 animate-spin mr-2" />Creating Account...</>
                                    ) : (
                                        "Create Account"
                                    )}
                                </Button>
                            )}
                        </div>
                    </form>
                </div>

                {/* Login Link */}
                <p className="text-center mt-6 text-gray-600">
                    Already have an account?{" "}
                    <Link href="/login/professional" className="text-blue-600 font-medium hover:underline">
                        Login here
                    </Link>
                </p>
            </div>
        </div>
    );
}
