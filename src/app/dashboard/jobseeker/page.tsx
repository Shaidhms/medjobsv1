"use client";

import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { User, Briefcase, Heart, Bell, Settings, FileText, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function JobSeekerDashboard() {
    const { user, logout, loading } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    const profile = user?.profile as { fullName?: string; category?: string; qualification?: string } | null;

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
                {/* Welcome Header */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 mb-8 text-white">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                            <User className="w-8 h-8" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold">Welcome back, {profile?.fullName || 'Professional'}!</h1>
                            <p className="text-blue-100 mt-1">
                                {profile?.category} • {profile?.qualification}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                <Briefcase className="w-6 h-6 text-blue-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-gray-900">0</p>
                                <p className="text-sm text-gray-500">Applied Jobs</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                                <Heart className="w-6 h-6 text-pink-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-gray-900">0</p>
                                <p className="text-sm text-gray-500">Saved Jobs</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                <Bell className="w-6 h-6 text-green-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-gray-900">0</p>
                                <p className="text-sm text-gray-500">Job Alerts</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                                <FileText className="w-6 h-6 text-yellow-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-gray-900">0%</p>
                                <p className="text-sm text-gray-500">Profile Complete</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Recent Job Alerts */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Job Alerts</h2>
                            <div className="text-center py-8 text-gray-500">
                                <Bell className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                                <p>No job alerts yet</p>
                                <p className="text-sm">We&apos;ll notify you when matching jobs are posted</p>
                            </div>
                        </div>

                        {/* Applied Jobs */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <h2 className="text-lg font-semibold text-gray-900 mb-4">Applied Jobs</h2>
                            <div className="text-center py-8 text-gray-500">
                                <Briefcase className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                                <p>No applications yet</p>
                                <Link href="/jobs">
                                    <Button className="mt-4 bg-blue-600 hover:bg-blue-700">
                                        Browse Jobs
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Quick Links */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
                            <div className="space-y-2">
                                <Link href="/dashboard/jobseeker/profile" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 text-gray-700">
                                    <User className="w-5 h-5 text-blue-600" />
                                    <span>Edit Profile</span>
                                </Link>
                                <Link href="/dashboard/jobseeker/saved-jobs" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 text-gray-700">
                                    <Heart className="w-5 h-5 text-pink-600" />
                                    <span>Saved Jobs</span>
                                </Link>
                                <Link href="/dashboard/jobseeker/applications" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 text-gray-700">
                                    <Briefcase className="w-5 h-5 text-green-600" />
                                    <span>My Applications</span>
                                </Link>
                                <Link href="/dashboard/jobseeker/resume-builder" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 text-gray-700">
                                    <FileText className="w-5 h-5 text-yellow-600" />
                                    <span>Resume Builder</span>
                                </Link>
                                <Link href="/dashboard/jobseeker/settings" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 text-gray-700">
                                    <Settings className="w-5 h-5 text-gray-600" />
                                    <span>Settings</span>
                                </Link>
                                <button
                                    onClick={logout}
                                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-red-50 text-red-600 w-full"
                                >
                                    <LogOut className="w-5 h-5" />
                                    <span>Logout</span>
                                </button>
                            </div>
                        </div>

                        {/* Profile Completion */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <h2 className="text-lg font-semibold text-gray-900 mb-4">Complete Your Profile</h2>
                            <div className="space-y-3">
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 rounded-full bg-green-500"></div>
                                    <span className="text-sm text-gray-600">Basic Information</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 rounded-full bg-gray-300"></div>
                                    <span className="text-sm text-gray-600">Upload Resume</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 rounded-full bg-gray-300"></div>
                                    <span className="text-sm text-gray-600">Add Work Experience</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 rounded-full bg-gray-300"></div>
                                    <span className="text-sm text-gray-600">Add Photo</span>
                                </div>
                            </div>
                            <Link href="/dashboard/jobseeker/profile">
                                <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700">
                                    Complete Profile
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
