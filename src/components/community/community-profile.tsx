"use client";

import { useAuth } from "@/contexts/AuthContext";
import { User, MapPin, Briefcase, GraduationCap } from "lucide-react";
import { CATEGORIES } from "@/lib/constants";

const categoryLabel = (value: string) =>
    CATEGORIES.find((c) => c.value === value)?.label || value;

export function CommunityProfile() {
    const { user } = useAuth();

    if (!user) {
        return (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
                <User className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-sm text-gray-500 mb-2">Login to join the community</p>
                <a href="/login/professional" className="text-teal-600 text-sm font-medium hover:underline">
                    Sign In
                </a>
            </div>
        );
    }

    const profile = user.profile as Record<string, unknown> | null;
    const isJobSeeker = user.role === "JOB_SEEKER";
    const isEmployer = user.role === "EMPLOYER";

    const name = isJobSeeker
        ? (profile?.fullName as string) || "Job Seeker"
        : isEmployer
            ? (profile?.organizationName as string) || "Employer"
            : "Admin";

    const avatar = isJobSeeker
        ? (profile?.photoUrl as string | null)
        : isEmployer
            ? (profile?.logoUrl as string | null)
            : null;

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-gradient-to-r from-teal-500 to-teal-600 h-20" />
            <div className="px-6 pb-6 -mt-8">
                <div className="w-16 h-16 rounded-full bg-white border-4 border-white shadow-sm flex items-center justify-center text-lg font-bold text-gray-600 mb-3">
                    {avatar ? (
                        <img src={avatar} alt="" className="w-full h-full rounded-full object-cover" />
                    ) : (
                        name.charAt(0)
                    )}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{name}</h3>
                <p className="text-sm text-gray-500">{user.email}</p>

                {isJobSeeker && profile && (
                    <div className="mt-4 space-y-2">
                        {typeof profile.category === "string" && (
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                <Briefcase className="w-4 h-4" />
                                {categoryLabel(profile.category)}
                            </div>
                        )}
                        {typeof profile.qualification === "string" && (
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                <GraduationCap className="w-4 h-4" />
                                {profile.qualification}
                            </div>
                        )}
                    </div>
                )}

                {isEmployer && profile && (
                    <div className="mt-4 space-y-2">
                        {typeof profile.category === "string" && (
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                <Briefcase className="w-4 h-4" />
                                {profile.category.replace(/_/g, " ")}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
