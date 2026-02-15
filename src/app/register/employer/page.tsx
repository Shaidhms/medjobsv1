"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Building2, Mail, Phone, MapPin, Globe, FileText, Check, Upload, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    EMPLOYER_CATEGORIES,
    INSTITUTION_TYPES,
    STATES,
    getDistrictsForState
} from "@/lib/constants";

interface AdditionalLocation {
    address: string;
    state: string;
    district: string;
    mapLink: string;
}

export default function EmployerRegisterPage() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        // Account
        email: "",
        password: "",
        confirmPassword: "",

        // Organization
        organizationName: "",
        category: "",
        institutionType: "",
        numberOfBeds: "",
        registrationNumber: "",
        logoUrl: "",

        // Location
        address: "",
        state: "",
        district: "",
        mapLocationLink: "",

        // Contact
        contactPerson: "",
        contactPhone: "",
        contactEmail: "",
        website: "",

        // About
        aboutInstitution: "",
        servicesProvided: "",
        departments: "",

        // Terms
        agreeToTerms: false,
    });

    const [districts, setDistricts] = useState<string[]>([]);
    const [logoPreview, setLogoPreview] = useState<string | null>(null);
    const [uploadingLogo, setUploadingLogo] = useState(false);
    const [additionalLocations, setAdditionalLocations] = useState<AdditionalLocation[]>([]);
    const [additionalDistricts, setAdditionalDistricts] = useState<string[][]>([]);

    const isDev = process.env.NODE_ENV === "development";
    const skipDistrictResetRef = useRef(false);

    const fillTestData = () => {
        skipDistrictResetRef.current = true;
        setFormData({
            email: "testemployer@medjobs.com",
            password: "Test@1234",
            confirmPassword: "Test@1234",
            organizationName: "Sunrise Multi-Specialty Hospital",
            category: "HOSPITAL",
            institutionType: "SECONDARY_CARE",
            numberOfBeds: "150",
            registrationNumber: "REG-SUN-2025-001",
            logoUrl: "",
            address: "42, MG Road, Near Central Bus Stand",
            state: "Tamil Nadu",
            district: "Coimbatore",
            mapLocationLink: "https://maps.google.com/?q=11.0168,76.9558",
            contactPerson: "Dr. Priya Sharma",
            contactPhone: "9876501234",
            contactEmail: "hr@sunrisehospital.in",
            website: "https://www.sunrisehospital.in",
            aboutInstitution: "Sunrise Multi-Specialty Hospital is a 150-bed NABH accredited facility established in 2010. We provide comprehensive healthcare services with a focus on cardiology, orthopedics, and emergency medicine. Our mission is to deliver affordable, quality healthcare to the community.",
            servicesProvided: "Emergency Care, Cardiology, Orthopedics, General Surgery, Pediatrics, Gynecology, Radiology, Pathology, Physiotherapy",
            departments: "Emergency, ICU, Cardiology, Orthopedics, General Surgery, Pediatrics, OBG, Radiology, Pathology, Pharmacy",
            agreeToTerms: true,
        });
        setDistricts(getDistrictsForState("Tamil Nadu"));
        setAdditionalLocations([
            {
                address: "15, Avinashi Road, Peelamedu",
                state: "Tamil Nadu",
                district: "Coimbatore",
                mapLink: "https://maps.google.com/?q=11.0245,76.9613",
            },
        ]);
        setAdditionalDistricts([getDistrictsForState("Tamil Nadu")]);
        setStep(1);
        setError("");
    };

    useEffect(() => {
        if (formData.state) {
            setDistricts(getDistrictsForState(formData.state));
            if (skipDistrictResetRef.current) {
                skipDistrictResetRef.current = false;
            } else {
                setFormData(prev => ({ ...prev, district: "" }));
            }
        }
    }, [formData.state]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        const checked = (e.target as HTMLInputElement).checked;

        setFormData(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
        setError("");
    };

    const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (file.size > 5 * 1024 * 1024) {
            setError("Logo file must be less than 5MB");
            return;
        }

        if (!['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'].includes(file.type)) {
            setError("Logo must be JPEG, PNG, WebP, or SVG");
            return;
        }

        // Show preview immediately
        const reader = new FileReader();
        reader.onload = (ev) => setLogoPreview(ev.target?.result as string);
        reader.readAsDataURL(file);

        // Upload to server
        setUploadingLogo(true);
        setError("");
        try {
            const fd = new FormData();
            fd.append("file", file);
            fd.append("type", "logo");

            const res = await fetch("/api/upload/employer", { method: "POST", body: fd });
            const data = await res.json();

            if (res.ok) {
                setFormData(prev => ({ ...prev, logoUrl: data.url }));
            } else {
                setError(data.error || "Logo upload failed");
                setLogoPreview(null);
            }
        } catch {
            setError("Logo upload failed. Please try again.");
            setLogoPreview(null);
        } finally {
            setUploadingLogo(false);
        }
    };

    // Additional locations management
    const addLocation = () => {
        setAdditionalLocations(prev => [...prev, { address: "", state: "", district: "", mapLink: "" }]);
        setAdditionalDistricts(prev => [...prev, []]);
    };

    const removeLocation = (index: number) => {
        setAdditionalLocations(prev => prev.filter((_, i) => i !== index));
        setAdditionalDistricts(prev => prev.filter((_, i) => i !== index));
    };

    const updateLocation = (index: number, field: keyof AdditionalLocation, value: string) => {
        setAdditionalLocations(prev => {
            const updated = [...prev];
            updated[index] = { ...updated[index], [field]: value };
            return updated;
        });

        if (field === "state") {
            const dists = getDistrictsForState(value);
            setAdditionalDistricts(prev => {
                const updated = [...prev];
                updated[index] = dists;
                return updated;
            });
            setAdditionalLocations(prev => {
                const updated = [...prev];
                updated[index] = { ...updated[index], district: "" };
                return updated;
            });
        }
    };

    const isHospitalOrClinic = formData.category === 'HOSPITAL' || formData.category === 'CLINIC';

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
                if (!formData.organizationName || !formData.category) {
                    setError("Please fill in organization name and category");
                    return false;
                }
                if (isHospitalOrClinic && !formData.institutionType) {
                    setError("Please select the institution type");
                    return false;
                }
                return true;
            case 3:
                if (!formData.address || !formData.state || !formData.district || !formData.contactPerson || !formData.contactPhone) {
                    setError("Please fill in all required contact details");
                    return false;
                }
                if (!/^[6-9]\d{9}$/.test(formData.contactPhone.replace(/\D/g, ''))) {
                    setError("Please enter a valid 10-digit mobile number");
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
            const payload = {
                ...formData,
                additionalLocations: additionalLocations.filter(loc => loc.address && loc.state && loc.district),
            };

            const response = await fetch("/api/auth/register/employer", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            const data = await response.json();

            if (response.ok) {
                router.push(`/verify-email?userId=${data.userId}&email=${encodeURIComponent(formData.email)}`);
            } else {
                setError(data.error || "Registration failed. Please try again.");
            }
        } catch {
            setError("Network error. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-white">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 py-4 sticky top-0 z-50">
                <div className="max-w-3xl mx-auto px-4 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-xl">M</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-lg font-bold text-gray-900 leading-tight">
                                Med<span className="text-emerald-600">Jobs</span>
                            </span>
                        </div>
                    </Link>
                    <Link href="/" className="flex items-center gap-2 text-gray-600 hover:text-emerald-600 text-sm font-medium">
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
                                        s === step ? 'bg-emerald-600 text-white' :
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
                        <span>Organization</span>
                        <span>Contact</span>
                        <span>Complete</span>
                    </div>
                </div>

                {/* Form Card */}
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                    <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 px-6 py-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="text-2xl font-bold text-white">Register as Employer</h1>
                                <p className="text-emerald-100 mt-1">Post jobs and find qualified healthcare professionals</p>
                            </div>
                            {isDev && (
                                <button
                                    type="button"
                                    onClick={fillTestData}
                                    className="px-3 py-1.5 bg-white/20 hover:bg-white/30 text-white text-xs font-medium rounded-lg transition-colors"
                                >
                                    Fill Test Data
                                </button>
                            )}
                        </div>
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
                                    <Mail className="w-5 h-5 text-emerald-600" />
                                    Account Details
                                </h2>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        placeholder="organization@example.com"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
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
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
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
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 2: Organization Details */}
                        {step === 2 && (
                            <div className="space-y-5">
                                <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                                    <Building2 className="w-5 h-5 text-emerald-600" />
                                    Organization Details
                                </h2>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Organization Name *</label>
                                    <input
                                        type="text"
                                        name="organizationName"
                                        value={formData.organizationName}
                                        onChange={handleInputChange}
                                        placeholder="e.g. Apollo Hospitals Chennai"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                    />
                                </div>

                                {/* Logo Upload */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Organization Logo</label>
                                    <div className="flex items-center gap-4">
                                        {logoPreview ? (
                                            <div className="relative w-20 h-20 rounded-lg border border-gray-200 overflow-hidden">
                                                <Image src={logoPreview} alt="Logo preview" fill className="object-cover" />
                                            </div>
                                        ) : (
                                            <div className="w-20 h-20 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center">
                                                <Building2 className="w-8 h-8 text-gray-300" />
                                            </div>
                                        )}
                                        <div className="flex-1">
                                            <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                                                <Upload className="w-4 h-4" />
                                                {uploadingLogo ? "Uploading..." : "Upload Logo"}
                                                <input
                                                    type="file"
                                                    accept="image/jpeg,image/png,image/webp,image/svg+xml"
                                                    onChange={handleLogoUpload}
                                                    className="hidden"
                                                    disabled={uploadingLogo}
                                                />
                                            </label>
                                            <p className="text-xs text-gray-500 mt-1">JPEG, PNG, WebP or SVG. Max 5MB.</p>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                    >
                                        <option value="">Select Category</option>
                                        {EMPLOYER_CATEGORIES.map(c => (
                                            <option key={c.value} value={c.value}>{c.label}</option>
                                        ))}
                                    </select>
                                </div>

                                {isHospitalOrClinic && (
                                    <>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Institution Type *</label>
                                            <select
                                                name="institutionType"
                                                value={formData.institutionType}
                                                onChange={handleInputChange}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                            >
                                                <option value="">Select Type</option>
                                                {INSTITUTION_TYPES.map(t => (
                                                    <option key={t.value} value={t.value}>{t.label}</option>
                                                ))}
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Number of Beds</label>
                                            <input
                                                type="number"
                                                name="numberOfBeds"
                                                value={formData.numberOfBeds}
                                                onChange={handleInputChange}
                                                placeholder="e.g. 100"
                                                min="0"
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                            />
                                        </div>
                                    </>
                                )}

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Registration Number</label>
                                    <input
                                        type="text"
                                        name="registrationNumber"
                                        value={formData.registrationNumber}
                                        onChange={handleInputChange}
                                        placeholder="Business/Hospital Registration No."
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                    />
                                </div>
                            </div>
                        )}

                        {/* Step 3: Contact & Location */}
                        {step === 3 && (
                            <div className="space-y-5">
                                <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                                    <MapPin className="w-5 h-5 text-emerald-600" />
                                    Location & Contact
                                </h2>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Address *</label>
                                    <textarea
                                        name="address"
                                        value={formData.address}
                                        onChange={handleInputChange}
                                        placeholder="Complete address of your organization"
                                        rows={2}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">State *</label>
                                        <select
                                            name="state"
                                            value={formData.state}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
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
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:bg-gray-100"
                                        >
                                            <option value="">Select District</option>
                                            {districts.map(d => (
                                                <option key={d} value={d}>{d}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Google Maps Link</label>
                                    <input
                                        type="url"
                                        name="mapLocationLink"
                                        value={formData.mapLocationLink}
                                        onChange={handleInputChange}
                                        placeholder="https://maps.google.com/..."
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                    />
                                </div>

                                {/* Additional Locations */}
                                <div className="pt-4 border-t border-gray-100">
                                    <div className="flex items-center justify-between mb-3">
                                        <h3 className="text-sm font-medium text-gray-700">Additional Locations</h3>
                                        <button
                                            type="button"
                                            onClick={addLocation}
                                            className="inline-flex items-center gap-1 text-sm text-emerald-600 hover:text-emerald-700 font-medium"
                                        >
                                            <Plus className="w-4 h-4" />
                                            Add Location
                                        </button>
                                    </div>

                                    {additionalLocations.map((loc, index) => (
                                        <div key={index} className="mb-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                                            <div className="flex items-center justify-between mb-3">
                                                <span className="text-sm font-medium text-gray-600">Location {index + 2}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => removeLocation(index)}
                                                    className="text-red-500 hover:text-red-600"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                            <div className="space-y-3">
                                                <textarea
                                                    value={loc.address}
                                                    onChange={(e) => updateLocation(index, "address", e.target.value)}
                                                    placeholder="Address"
                                                    rows={2}
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                                />
                                                <div className="grid grid-cols-2 gap-3">
                                                    <select
                                                        value={loc.state}
                                                        onChange={(e) => updateLocation(index, "state", e.target.value)}
                                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                                    >
                                                        <option value="">Select State</option>
                                                        {STATES.map(s => (
                                                            <option key={s} value={s}>{s}</option>
                                                        ))}
                                                    </select>
                                                    <select
                                                        value={loc.district}
                                                        onChange={(e) => updateLocation(index, "district", e.target.value)}
                                                        disabled={!loc.state}
                                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:bg-gray-100"
                                                    >
                                                        <option value="">Select District</option>
                                                        {(additionalDistricts[index] || []).map(d => (
                                                            <option key={d} value={d}>{d}</option>
                                                        ))}
                                                    </select>
                                                </div>
                                                <input
                                                    type="url"
                                                    value={loc.mapLink}
                                                    onChange={(e) => updateLocation(index, "mapLink", e.target.value)}
                                                    placeholder="Google Maps link (optional)"
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="pt-4 border-t border-gray-100">
                                    <h3 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                                        <Phone className="w-4 h-4" />
                                        Contact Person
                                    </h3>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm text-gray-600 mb-1">Name *</label>
                                            <input
                                                type="text"
                                                name="contactPerson"
                                                value={formData.contactPerson}
                                                onChange={handleInputChange}
                                                placeholder="Contact person name"
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-600 mb-1">Phone *</label>
                                            <div className="flex">
                                                <span className="inline-flex items-center px-3 py-3 bg-gray-100 border border-r-0 border-gray-300 rounded-l-lg text-gray-600 text-sm">
                                                    +91
                                                </span>
                                                <input
                                                    type="tel"
                                                    name="contactPhone"
                                                    value={formData.contactPhone}
                                                    onChange={handleInputChange}
                                                    placeholder="10-digit number"
                                                    maxLength={10}
                                                    className="w-full px-4 py-3 border border-gray-300 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 mt-4">
                                        <div>
                                            <label className="block text-sm text-gray-600 mb-1">Email</label>
                                            <input
                                                type="email"
                                                name="contactEmail"
                                                value={formData.contactEmail}
                                                onChange={handleInputChange}
                                                placeholder="hr@organization.com"
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-600 mb-1 flex items-center gap-1">
                                                <Globe className="w-3 h-3" /> Website
                                            </label>
                                            <input
                                                type="url"
                                                name="website"
                                                value={formData.website}
                                                onChange={handleInputChange}
                                                placeholder="https://www.organization.com"
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 4: Complete */}
                        {step === 4 && (
                            <div className="space-y-5">
                                <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                                    <FileText className="w-5 h-5 text-emerald-600" />
                                    About Your Organization
                                </h2>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">About Institution</label>
                                    <textarea
                                        name="aboutInstitution"
                                        value={formData.aboutInstitution}
                                        onChange={handleInputChange}
                                        placeholder="Brief description about your organization, mission, and values..."
                                        rows={4}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Services Provided</label>
                                    <input
                                        type="text"
                                        name="servicesProvided"
                                        value={formData.servicesProvided}
                                        onChange={handleInputChange}
                                        placeholder="e.g. Emergency Care, Surgery, Cardiology (comma separated)"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                    />
                                    <p className="text-xs text-gray-500 mt-1">Separate multiple services with commas</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Departments</label>
                                    <input
                                        type="text"
                                        name="departments"
                                        value={formData.departments}
                                        onChange={handleInputChange}
                                        placeholder="e.g. Cardiology, Neurology, Orthopedics (comma separated)"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                    />
                                    <p className="text-xs text-gray-500 mt-1">Separate multiple departments with commas</p>
                                </div>

                                <div className="pt-4 border-t border-gray-100">
                                    <label className="flex items-start gap-3 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            name="agreeToTerms"
                                            checked={formData.agreeToTerms}
                                            onChange={handleInputChange}
                                            className="w-5 h-5 mt-0.5 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500"
                                        />
                                        <span className="text-sm text-gray-700">
                                            I agree to the{" "}
                                            <Link href="/terms" className="text-emerald-600 hover:underline">Terms and Conditions</Link>
                                            {" "}and{" "}
                                            <Link href="/privacy" className="text-emerald-600 hover:underline">Privacy Policy</Link>
                                        </span>
                                    </label>
                                </div>

                                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 mt-4">
                                    <h4 className="font-medium text-emerald-800 mb-2">What happens next?</h4>
                                    <ul className="text-sm text-emerald-700 space-y-1">
                                        <li>&#8226; Verify your email address</li>
                                        <li>&#8226; Upload verification documents from your profile</li>
                                        <li>&#8226; Start posting jobs and finding candidates</li>
                                    </ul>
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
                                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-6"
                                >
                                    Next Step
                                </Button>
                            ) : (
                                <Button
                                    type="submit"
                                    disabled={loading}
                                    className="bg-green-600 hover:bg-green-700 text-white px-8"
                                >
                                    {loading ? "Creating Account..." : "Create Employer Account"}
                                </Button>
                            )}
                        </div>
                    </form>
                </div>

                {/* Login Link */}
                <p className="text-center mt-6 text-gray-600">
                    Already have an account?{" "}
                    <Link href="/login/employer" className="text-emerald-600 font-medium hover:underline">
                        Login here
                    </Link>
                </p>
            </div>
        </div>
    );
}
