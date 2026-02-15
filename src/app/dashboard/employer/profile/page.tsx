"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
    Building2, MapPin, Phone, Globe, FileText, Edit2, Save, X,
    CheckCircle, AlertCircle, Upload, Clock, ShieldCheck, ShieldX,
    ArrowLeft, Mail
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { EMPLOYER_CATEGORIES, INSTITUTION_TYPES } from "@/lib/constants";

interface AdditionalLocation {
    address: string;
    state: string;
    district: string;
    mapLink: string;
}

interface EmployerProfileData {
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
    mapLocationLink: string | null;
    additionalLocations: AdditionalLocation[] | null;
    contactPerson: string;
    contactPhone: string;
    contactEmail: string | null;
    website: string | null;
    aboutInstitution: string | null;
    servicesProvided: string[];
    departments: string[];
    verified: boolean;
    verificationStatus: string;
    mcaCertificateUrl: string | null;
    utilityBillUrl: string | null;
    ceaCertificateUrl: string | null;
}

export default function EmployerProfilePage() {
    const router = useRouter();
    const { user } = useAuth();
    const [profile, setProfile] = useState<EmployerProfileData | null>(null);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [uploadingDoc, setUploadingDoc] = useState<string | null>(null);

    // Only editable fields
    const [editData, setEditData] = useState({
        numberOfBeds: "",
        aboutInstitution: "",
        servicesProvided: "",
        departments: "",
    });

    useEffect(() => {
        if (!user) {
            router.push("/login/employer");
            return;
        }
        fetchProfile();
    }, [user, router]);

    const fetchProfile = async () => {
        try {
            const res = await fetch("/api/profile");
            const data = await res.json();
            if (res.ok) {
                setProfile(data.profile);
                setEditData({
                    numberOfBeds: data.profile.numberOfBeds?.toString() || "",
                    aboutInstitution: data.profile.aboutInstitution || "",
                    servicesProvided: data.profile.servicesProvided?.join(", ") || "",
                    departments: data.profile.departments?.join(", ") || "",
                });
            } else {
                setError("Failed to load profile");
            }
        } catch {
            setError("Network error");
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        setSaving(true);
        setError("");
        try {
            const res = await fetch("/api/profile", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    numberOfBeds: editData.numberOfBeds,
                    aboutInstitution: editData.aboutInstitution,
                    servicesProvided: editData.servicesProvided.split(",").map(s => s.trim()).filter(Boolean),
                    departments: editData.departments.split(",").map(d => d.trim()).filter(Boolean),
                }),
            });
            const data = await res.json();
            if (res.ok) {
                setProfile(data.profile);
                setEditing(false);
                setSuccess("Profile updated successfully!");
                setTimeout(() => setSuccess(""), 3000);
            } else {
                setError(data.error || "Failed to update profile");
            }
        } catch {
            setError("Network error");
        } finally {
            setSaving(false);
        }
    };

    const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploadingDoc("logo");
        setError("");
        try {
            const fd = new FormData();
            fd.append("file", file);
            fd.append("type", "logo");

            const uploadRes = await fetch("/api/upload/employer", { method: "POST", body: fd });
            const uploadData = await uploadRes.json();

            if (!uploadRes.ok) {
                setError(uploadData.error || "Logo upload failed");
                return;
            }

            const res = await fetch("/api/profile", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ logoUrl: uploadData.url }),
            });

            if (res.ok) {
                const data = await res.json();
                setProfile(data.profile);
                setSuccess("Logo updated!");
                setTimeout(() => setSuccess(""), 3000);
            }
        } catch {
            setError("Logo upload failed");
        } finally {
            setUploadingDoc(null);
        }
    };

    const handleDocUpload = async (e: React.ChangeEvent<HTMLInputElement>, docType: string) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploadingDoc(docType);
        setError("");
        try {
            const fd = new FormData();
            fd.append("file", file);
            fd.append("type", "document");

            const uploadRes = await fetch("/api/upload/employer", { method: "POST", body: fd });
            const uploadData = await uploadRes.json();

            if (!uploadRes.ok) {
                setError(uploadData.error || "Document upload failed");
                return;
            }

            const updateBody: Record<string, string> = { [docType]: uploadData.url };
            const res = await fetch("/api/profile", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(updateBody),
            });

            if (res.ok) {
                const data = await res.json();
                setProfile(data.profile);
                setSuccess("Document uploaded!");
                setTimeout(() => setSuccess(""), 3000);
            }
        } catch {
            setError("Document upload failed");
        } finally {
            setUploadingDoc(null);
        }
    };

    const getVerificationBadge = () => {
        if (!profile) return null;
        switch (profile.verificationStatus) {
            case "VERIFIED":
                return <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium"><ShieldCheck className="w-4 h-4" /> Verified</span>;
            case "SUBMITTED":
            case "UNDER_REVIEW":
                return <span className="inline-flex items-center gap-1 px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-medium"><Clock className="w-4 h-4" /> Under Review</span>;
            case "REJECTED":
                return <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium"><ShieldX className="w-4 h-4" /> Rejected</span>;
            default:
                return <span className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm font-medium"><Clock className="w-4 h-4" /> Pending Verification</span>;
        }
    };

    const getCategoryLabel = (val: string) => EMPLOYER_CATEGORIES.find(c => c.value === val)?.label || val;
    const getInstitutionLabel = (val: string) => INSTITUTION_TYPES.find(t => t.value === val)?.label || val;

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-600"></div>
            </div>
        );
    }

    if (!profile) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-500">Profile not found</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-4xl mx-auto px-4 py-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <Link href="/dashboard/employer" className="text-gray-400 hover:text-gray-600">
                            <ArrowLeft className="w-5 h-5" />
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Organization Profile</h1>
                            <div className="flex items-center gap-2 mt-1">
                                {getVerificationBadge()}
                            </div>
                        </div>
                    </div>
                    {!editing ? (
                        <Button onClick={() => setEditing(true)} className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700">
                            <Edit2 className="w-4 h-4" />
                            Edit Profile
                        </Button>
                    ) : (
                        <div className="flex gap-2">
                            <Button onClick={() => { setEditing(false); setEditData({ numberOfBeds: profile.numberOfBeds?.toString() || "", aboutInstitution: profile.aboutInstitution || "", servicesProvided: profile.servicesProvided?.join(", ") || "", departments: profile.departments?.join(", ") || "" }); }} variant="outline">
                                <X className="w-4 h-4 mr-1" /> Cancel
                            </Button>
                            <Button onClick={handleSave} disabled={saving} className="bg-green-600 hover:bg-green-700">
                                <Save className="w-4 h-4 mr-1" /> {saving ? "Saving..." : "Save"}
                            </Button>
                        </div>
                    )}
                </div>

                {error && (
                    <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 flex items-center gap-2">
                        <AlertCircle className="w-5 h-5 flex-shrink-0" /> {error}
                    </div>
                )}

                {success && (
                    <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 flex-shrink-0" /> {success}
                    </div>
                )}

                <div className="space-y-6">
                    {/* Organization Info */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-4">
                            <Building2 className="w-5 h-5 text-emerald-600" />
                            Organization Information
                        </h2>

                        <div className="flex items-start gap-6 mb-6">
                            {/* Logo */}
                            <div className="flex-shrink-0">
                                {profile.logoUrl ? (
                                    <div className="relative w-24 h-24 rounded-lg border border-gray-200 overflow-hidden">
                                        <Image src={profile.logoUrl} alt="Organization logo" fill className="object-cover" />
                                    </div>
                                ) : (
                                    <div className="w-24 h-24 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center">
                                        <Building2 className="w-10 h-10 text-gray-300" />
                                    </div>
                                )}
                                <label className="cursor-pointer mt-2 inline-flex items-center gap-1 text-xs text-emerald-600 hover:underline">
                                    <Upload className="w-3 h-3" />
                                    {uploadingDoc === "logo" ? "Uploading..." : "Change Logo"}
                                    <input
                                        type="file"
                                        accept="image/jpeg,image/png,image/webp,image/svg+xml"
                                        onChange={handleLogoUpload}
                                        className="hidden"
                                        disabled={uploadingDoc === "logo"}
                                    />
                                </label>
                            </div>

                            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-500 mb-1">Organization Name</label>
                                    <p className="text-gray-900 font-medium">{profile.organizationName}</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-500 mb-1">Category</label>
                                    <p className="text-gray-900">{getCategoryLabel(profile.category)}</p>
                                </div>
                                {profile.institutionType && (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-500 mb-1">Institution Type</label>
                                        <p className="text-gray-900">{getInstitutionLabel(profile.institutionType)}</p>
                                    </div>
                                )}
                                <div>
                                    <label className="block text-sm font-medium text-gray-500 mb-1">Number of Beds</label>
                                    {editing ? (
                                        <input
                                            type="number"
                                            value={editData.numberOfBeds}
                                            onChange={(e) => setEditData(prev => ({ ...prev, numberOfBeds: e.target.value }))}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                                            min="0"
                                        />
                                    ) : (
                                        <p className="text-gray-900">{profile.numberOfBeds || "-"}</p>
                                    )}
                                </div>
                                {profile.registrationNumber && (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-500 mb-1">Registration Number</label>
                                        <p className="text-gray-900">{profile.registrationNumber}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Location & Contact */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-4">
                            <MapPin className="w-5 h-5 text-emerald-600" />
                            Location & Contact
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-500 mb-1">Address</label>
                                <p className="text-gray-900">{profile.address}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-500 mb-1">State</label>
                                <p className="text-gray-900">{profile.state}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-500 mb-1">District</label>
                                <p className="text-gray-900">{profile.district}</p>
                            </div>
                            {profile.mapLocationLink && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-500 mb-1">Map Location</label>
                                    <a href={profile.mapLocationLink} target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline text-sm">
                                        View on Google Maps
                                    </a>
                                </div>
                            )}
                        </div>

                        {/* Additional Locations */}
                        {profile.additionalLocations && Array.isArray(profile.additionalLocations) && profile.additionalLocations.length > 0 && (
                            <div className="mt-4 pt-4 border-t border-gray-100">
                                <h3 className="text-sm font-medium text-gray-700 mb-3">Additional Locations</h3>
                                {(profile.additionalLocations as AdditionalLocation[]).map((loc, idx) => (
                                    <div key={idx} className="p-3 bg-gray-50 rounded-lg mb-2">
                                        <p className="text-sm text-gray-900">{loc.address}</p>
                                        <p className="text-xs text-gray-500">{loc.district}, {loc.state}</p>
                                        {loc.mapLink && (
                                            <a href={loc.mapLink} target="_blank" rel="noopener noreferrer" className="text-xs text-emerald-600 hover:underline">View on map</a>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}

                        <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-500 mb-1">Contact Person</label>
                                <p className="text-gray-900 flex items-center gap-1"><Phone className="w-4 h-4 text-gray-400" /> {profile.contactPerson}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-500 mb-1">Phone</label>
                                <p className="text-gray-900">+91 {profile.contactPhone}</p>
                            </div>
                            {profile.contactEmail && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-500 mb-1">Email</label>
                                    <p className="text-gray-900 flex items-center gap-1"><Mail className="w-4 h-4 text-gray-400" /> {profile.contactEmail}</p>
                                </div>
                            )}
                            {profile.website && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-500 mb-1">Website</label>
                                    <a href={profile.website} target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline flex items-center gap-1">
                                        <Globe className="w-4 h-4" /> {profile.website}
                                    </a>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* About */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-4">
                            <FileText className="w-5 h-5 text-emerald-600" />
                            About Organization
                        </h2>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-500 mb-1">Description</label>
                                {editing ? (
                                    <textarea
                                        value={editData.aboutInstitution}
                                        onChange={(e) => setEditData(prev => ({ ...prev, aboutInstitution: e.target.value }))}
                                        rows={4}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                                        placeholder="About your organization..."
                                    />
                                ) : (
                                    <p className="text-gray-700 whitespace-pre-wrap">{profile.aboutInstitution || "No description added yet."}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-500 mb-1">Services Provided</label>
                                {editing ? (
                                    <input
                                        type="text"
                                        value={editData.servicesProvided}
                                        onChange={(e) => setEditData(prev => ({ ...prev, servicesProvided: e.target.value }))}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                                        placeholder="Comma separated services"
                                    />
                                ) : (
                                    <div className="flex flex-wrap gap-2">
                                        {profile.servicesProvided.length > 0 ? (
                                            profile.servicesProvided.map(s => (
                                                <span key={s} className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-sm">{s}</span>
                                            ))
                                        ) : (
                                            <span className="text-gray-500 text-sm">No services listed</span>
                                        )}
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-500 mb-1">Departments</label>
                                {editing ? (
                                    <input
                                        type="text"
                                        value={editData.departments}
                                        onChange={(e) => setEditData(prev => ({ ...prev, departments: e.target.value }))}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                                        placeholder="Comma separated departments"
                                    />
                                ) : (
                                    <div className="flex flex-wrap gap-2">
                                        {profile.departments.length > 0 ? (
                                            profile.departments.map(d => (
                                                <span key={d} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm">{d}</span>
                                            ))
                                        ) : (
                                            <span className="text-gray-500 text-sm">No departments listed</span>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Verification Documents */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-2">
                            <ShieldCheck className="w-5 h-5 text-emerald-600" />
                            Verification Documents
                        </h2>
                        <p className="text-sm text-gray-500 mb-4">Upload business documents to verify your organization. This builds trust with job seekers.</p>

                        <div className="space-y-4">
                            {/* MCA Certificate */}
                            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                                <div className="flex items-center gap-3">
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${profile.mcaCertificateUrl ? 'bg-green-100' : 'bg-gray-100'}`}>
                                        <FileText className={`w-5 h-5 ${profile.mcaCertificateUrl ? 'text-green-600' : 'text-gray-400'}`} />
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900 text-sm">MCA Certificate</p>
                                        <p className="text-xs text-gray-500">
                                            {profile.mcaCertificateUrl ? "Uploaded" : "Not uploaded yet"}
                                        </p>
                                    </div>
                                </div>
                                <label className="cursor-pointer">
                                    <span className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium ${profile.mcaCertificateUrl
                                            ? 'bg-green-50 text-green-700 hover:bg-green-100'
                                            : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                                        }`}>
                                        <Upload className="w-3 h-3" />
                                        {uploadingDoc === "mcaCertificateUrl" ? "Uploading..." : profile.mcaCertificateUrl ? "Replace" : "Upload"}
                                    </span>
                                    <input
                                        type="file"
                                        accept="application/pdf,image/jpeg,image/png"
                                        onChange={(e) => handleDocUpload(e, "mcaCertificateUrl")}
                                        className="hidden"
                                        disabled={uploadingDoc === "mcaCertificateUrl"}
                                    />
                                </label>
                            </div>

                            {/* Utility Bill */}
                            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                                <div className="flex items-center gap-3">
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${profile.utilityBillUrl ? 'bg-green-100' : 'bg-gray-100'}`}>
                                        <FileText className={`w-5 h-5 ${profile.utilityBillUrl ? 'text-green-600' : 'text-gray-400'}`} />
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900 text-sm">Utility Bill</p>
                                        <p className="text-xs text-gray-500">
                                            {profile.utilityBillUrl ? "Uploaded" : "Not uploaded yet"}
                                        </p>
                                    </div>
                                </div>
                                <label className="cursor-pointer">
                                    <span className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium ${profile.utilityBillUrl
                                            ? 'bg-green-50 text-green-700 hover:bg-green-100'
                                            : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                                        }`}>
                                        <Upload className="w-3 h-3" />
                                        {uploadingDoc === "utilityBillUrl" ? "Uploading..." : profile.utilityBillUrl ? "Replace" : "Upload"}
                                    </span>
                                    <input
                                        type="file"
                                        accept="application/pdf,image/jpeg,image/png"
                                        onChange={(e) => handleDocUpload(e, "utilityBillUrl")}
                                        className="hidden"
                                        disabled={uploadingDoc === "utilityBillUrl"}
                                    />
                                </label>
                            </div>

                            {/* CEA Certificate */}
                            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                                <div className="flex items-center gap-3">
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${profile.ceaCertificateUrl ? 'bg-green-100' : 'bg-gray-100'}`}>
                                        <FileText className={`w-5 h-5 ${profile.ceaCertificateUrl ? 'text-green-600' : 'text-gray-400'}`} />
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900 text-sm">CEA Certificate</p>
                                        <p className="text-xs text-gray-500">
                                            {profile.ceaCertificateUrl ? "Uploaded" : "Not uploaded yet"}
                                        </p>
                                    </div>
                                </div>
                                <label className="cursor-pointer">
                                    <span className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium ${profile.ceaCertificateUrl
                                            ? 'bg-green-50 text-green-700 hover:bg-green-100'
                                            : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                                        }`}>
                                        <Upload className="w-3 h-3" />
                                        {uploadingDoc === "ceaCertificateUrl" ? "Uploading..." : profile.ceaCertificateUrl ? "Replace" : "Upload"}
                                    </span>
                                    <input
                                        type="file"
                                        accept="application/pdf,image/jpeg,image/png"
                                        onChange={(e) => handleDocUpload(e, "ceaCertificateUrl")}
                                        className="hidden"
                                        disabled={uploadingDoc === "ceaCertificateUrl"}
                                    />
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
