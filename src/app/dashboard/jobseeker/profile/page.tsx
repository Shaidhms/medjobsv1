"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
    User, Mail, Phone, MapPin, Briefcase, GraduationCap,
    Calendar, Edit2, Save, X, Linkedin, FileText, Languages,
    Settings, CheckCircle, AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import {
    CATEGORIES, QUALIFICATIONS, STATES, getDistrictsForState,
    LANGUAGES, getSkillsForCategory, GENDERS
} from "@/lib/constants";

interface Profile {
    id: string;
    fullName: string;
    phone: string;
    gender: string | null;
    age: number | null;
    state: string;
    district: string;
    residenceAddress: string | null;
    category: string;
    qualification: string;
    yearsExperience: number;
    degree: string | null;
    collegeName: string | null;
    yearOfPassing: number | null;
    skills: string[];
    languagesKnown: string[];
    preferredDistricts: string[];
    openToFreelance: boolean;
    openToWork: boolean;
    jobAlertEnabled: boolean;
    linkedinUrl: string | null;
    bio: string | null;
    licenseNumber: string | null;
    photoUrl: string | null;
}

export default function ProfilePage() {
    const router = useRouter();
    const { user } = useAuth();
    const [profile, setProfile] = useState<Profile | null>(null);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [formData, setFormData] = useState<Partial<Profile>>({});
    const [districts, setDistricts] = useState<string[]>([]);
    const [availableSkills, setAvailableSkills] = useState<string[]>([]);

    useEffect(() => {
        if (!user) {
            router.push("/login/professional");
            return;
        }
        fetchProfile();
    }, [user]);

    useEffect(() => {
        if (formData.state) {
            setDistricts(getDistrictsForState(formData.state));
        }
    }, [formData.state]);

    useEffect(() => {
        if (formData.category) {
            setAvailableSkills(getSkillsForCategory(formData.category));
        }
    }, [formData.category]);

    const fetchProfile = async () => {
        try {
            const res = await fetch("/api/profile");
            const data = await res.json();
            if (res.ok) {
                setProfile(data.profile);
                setFormData(data.profile);
            } else {
                setError("Failed to load profile");
            }
        } catch (err) {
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
                body: JSON.stringify(formData),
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
        } catch (err) {
            setError("Network error");
        } finally {
            setSaving(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        const checked = (e.target as HTMLInputElement).checked;
        setFormData(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const toggleSkill = (skill: string) => {
        setFormData(prev => ({
            ...prev,
            skills: prev.skills?.includes(skill)
                ? prev.skills.filter(s => s !== skill)
                : [...(prev.skills || []), skill],
        }));
    };

    const toggleLanguage = (lang: string) => {
        setFormData(prev => ({
            ...prev,
            languagesKnown: prev.languagesKnown?.includes(lang)
                ? prev.languagesKnown.filter(l => l !== lang)
                : [...(prev.languagesKnown || []), lang],
        }));
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-4xl mx-auto px-4 py-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
                        <p className="text-gray-600">Manage your professional information</p>
                    </div>
                    {!editing ? (
                        <Button onClick={() => setEditing(true)} className="flex items-center gap-2">
                            <Edit2 className="w-4 h-4" />
                            Edit Profile
                        </Button>
                    ) : (
                        <div className="flex gap-2">
                            <Button onClick={() => { setEditing(false); setFormData(profile || {}); }} variant="outline">
                                <X className="w-4 h-4 mr-1" /> Cancel
                            </Button>
                            <Button onClick={handleSave} disabled={saving} className="bg-green-600 hover:bg-green-700">
                                <Save className="w-4 h-4 mr-1" /> {saving ? "Saving..." : "Save Changes"}
                            </Button>
                        </div>
                    )}
                </div>

                {error && (
                    <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 flex items-center gap-2">
                        <AlertCircle className="w-5 h-5" /> {error}
                    </div>
                )}

                {success && (
                    <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 flex items-center gap-2">
                        <CheckCircle className="w-5 h-5" /> {success}
                    </div>
                )}

                <div className="space-y-6">
                    {/* Personal Info */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-4">
                            <User className="w-5 h-5 text-blue-600" />
                            Personal Information
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                {editing ? (
                                    <input
                                        type="text"
                                        name="fullName"
                                        value={formData.fullName || ""}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    />
                                ) : (
                                    <p className="text-gray-900">{profile?.fullName}</p>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                                {editing ? (
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone || ""}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    />
                                ) : (
                                    <p className="text-gray-900 flex items-center gap-1">
                                        <Phone className="w-4 h-4" /> {profile?.phone}
                                    </p>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                                {editing ? (
                                    <select
                                        name="gender"
                                        value={formData.gender || ""}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="">Select Gender</option>
                                        {GENDERS.map(g => <option key={g.value} value={g.value}>{g.label}</option>)}
                                    </select>
                                ) : (
                                    <p className="text-gray-900">{profile?.gender || "-"}</p>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                                {editing ? (
                                    <input
                                        type="number"
                                        name="age"
                                        value={formData.age || ""}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    />
                                ) : (
                                    <p className="text-gray-900">{profile?.age || "-"} years</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Location */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-4">
                            <MapPin className="w-5 h-5 text-blue-600" />
                            Location
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                                {editing ? (
                                    <select
                                        name="state"
                                        value={formData.state || ""}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    >
                                        {STATES.map(s => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                ) : (
                                    <p className="text-gray-900">{profile?.state}</p>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">District</label>
                                {editing ? (
                                    <select
                                        name="district"
                                        value={formData.district || ""}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    >
                                        {districts.map(d => <option key={d} value={d}>{d}</option>)}
                                    </select>
                                ) : (
                                    <p className="text-gray-900">{profile?.district}</p>
                                )}
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                                {editing ? (
                                    <textarea
                                        name="residenceAddress"
                                        value={formData.residenceAddress || ""}
                                        onChange={handleChange}
                                        rows={2}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    />
                                ) : (
                                    <p className="text-gray-900">{profile?.residenceAddress || "-"}</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Professional Info */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-4">
                            <Briefcase className="w-5 h-5 text-blue-600" />
                            Professional Details
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                {editing ? (
                                    <select
                                        name="category"
                                        value={formData.category || ""}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    >
                                        {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                                    </select>
                                ) : (
                                    <p className="text-gray-900">{CATEGORIES.find(c => c.value === profile?.category)?.label}</p>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Qualification</label>
                                {editing ? (
                                    <select
                                        name="qualification"
                                        value={formData.qualification || ""}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    >
                                        {QUALIFICATIONS.map(q => <option key={q.value} value={q.value}>{q.label}</option>)}
                                    </select>
                                ) : (
                                    <p className="text-gray-900">{QUALIFICATIONS.find(q => q.value === profile?.qualification)?.label}</p>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Experience</label>
                                {editing ? (
                                    <input
                                        type="number"
                                        name="yearsExperience"
                                        value={formData.yearsExperience || ""}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    />
                                ) : (
                                    <p className="text-gray-900">{profile?.yearsExperience} years</p>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">License Number</label>
                                {editing ? (
                                    <input
                                        type="text"
                                        name="licenseNumber"
                                        value={formData.licenseNumber || ""}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    />
                                ) : (
                                    <p className="text-gray-900">{profile?.licenseNumber || "-"}</p>
                                )}
                            </div>
                        </div>

                        {/* Skills */}
                        <div className="mt-4">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Skills</label>
                            {editing ? (
                                <div className="flex flex-wrap gap-2">
                                    {availableSkills.map(skill => (
                                        <button
                                            key={skill}
                                            type="button"
                                            onClick={() => toggleSkill(skill)}
                                            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${formData.skills?.includes(skill)
                                                ? "bg-blue-600 text-white"
                                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                                }`}
                                        >
                                            {skill}
                                        </button>
                                    ))}
                                </div>
                            ) : (
                                <div className="flex flex-wrap gap-2">
                                    {profile?.skills && profile.skills.length > 0 ? (
                                        profile.skills.map(skill => (
                                            <span key={skill} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                                                {skill}
                                            </span>
                                        ))
                                    ) : (
                                        <span className="text-gray-500">No skills added</span>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Languages */}
                        <div className="mt-4">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Languages Known</label>
                            {editing ? (
                                <div className="flex flex-wrap gap-2">
                                    {LANGUAGES.map(lang => (
                                        <button
                                            key={lang}
                                            type="button"
                                            onClick={() => toggleLanguage(lang)}
                                            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${formData.languagesKnown?.includes(lang)
                                                ? "bg-green-600 text-white"
                                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                                }`}
                                        >
                                            {lang}
                                        </button>
                                    ))}
                                </div>
                            ) : (
                                <div className="flex flex-wrap gap-2">
                                    {profile?.languagesKnown && profile.languagesKnown.length > 0 ? (
                                        profile.languagesKnown.map(lang => (
                                            <span key={lang} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                                                {lang}
                                            </span>
                                        ))
                                    ) : (
                                        <span className="text-gray-500">No languages added</span>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Bio & Preferences */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-4">
                            <FileText className="w-5 h-5 text-blue-600" />
                            Bio & Preferences
                        </h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">About Me</label>
                                {editing ? (
                                    <textarea
                                        name="bio"
                                        value={formData.bio || ""}
                                        onChange={handleChange}
                                        rows={4}
                                        placeholder="Tell employers about yourself..."
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    />
                                ) : (
                                    <p className="text-gray-700">{profile?.bio || "No bio added yet."}</p>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">LinkedIn URL</label>
                                {editing ? (
                                    <input
                                        type="url"
                                        name="linkedinUrl"
                                        value={formData.linkedinUrl || ""}
                                        onChange={handleChange}
                                        placeholder="https://linkedin.com/in/yourprofile"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    />
                                ) : (
                                    profile?.linkedinUrl ? (
                                        <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center gap-1">
                                            <Linkedin className="w-4 h-4" /> View LinkedIn Profile
                                        </a>
                                    ) : <span className="text-gray-500">-</span>
                                )}
                            </div>

                            {editing && (
                                <div className="flex flex-col gap-3">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            name="openToWork"
                                            checked={formData.openToWork !== false}
                                            onChange={handleChange}
                                            className="w-4 h-4 text-blue-600 rounded"
                                        />
                                        <span className="text-sm text-gray-700">Open to work</span>
                                    </label>
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            name="openToFreelance"
                                            checked={formData.openToFreelance || false}
                                            onChange={handleChange}
                                            className="w-4 h-4 text-blue-600 rounded"
                                        />
                                        <span className="text-sm text-gray-700">Open to freelance/locum work</span>
                                    </label>
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            name="jobAlertEnabled"
                                            checked={formData.jobAlertEnabled !== false}
                                            onChange={handleChange}
                                            className="w-4 h-4 text-blue-600 rounded"
                                        />
                                        <span className="text-sm text-gray-700">Receive job alerts via email</span>
                                    </label>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
