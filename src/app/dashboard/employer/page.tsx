"use client";

import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { Building2, Briefcase, Users, Plus, Settings, LogOut, Eye, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function EmployerDashboard() {
    const { user, logout, loading } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-600"></div>
            </div>
        );
    }

    const profile = user?.profile as { organizationName?: string; category?: string; verified?: boolean } | null;

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
                {/* Welcome Header */}
                <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-2xl p-8 mb-8 text-white">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                                <Building2 className="w-8 h-8" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold">{profile?.organizationName || 'Your Organization'}</h1>
                                <p className="text-emerald-100 mt-1 flex items-center gap-2">
                                    {profile?.category}
                                    {profile?.verified && (
                                        <span className="bg-white/20 text-xs px-2 py-0.5 rounded-full">✓ Verified</span>
                                    )}
                                </p>
                            </div>
                        </div>
                        <Link href="/dashboard/employer/post-job">
                            <Button className="bg-white text-emerald-600 hover:bg-emerald-50 font-semibold">
                                <Plus className="w-4 h-4 mr-2" />
                                Post New Job
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                                <Briefcase className="w-6 h-6 text-emerald-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-gray-900">0</p>
                                <p className="text-sm text-gray-500">Active Jobs</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                <Users className="w-6 h-6 text-blue-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-gray-900">0</p>
                                <p className="text-sm text-gray-500">Total Applicants</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                                <Eye className="w-6 h-6 text-yellow-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-gray-900">0</p>
                                <p className="text-sm text-gray-500">Profile Views</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                                <FileText className="w-6 h-6 text-purple-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-gray-900">0</p>
                                <p className="text-sm text-gray-500">Positions Filled</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-6">
                        {/* Active Jobs */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-lg font-semibold text-gray-900">Your Job Listings</h2>
                                <Link href="/dashboard/employer/jobs" className="text-emerald-600 text-sm hover:underline">
                                    View All
                                </Link>
                            </div>
                            <div className="text-center py-8 text-gray-500">
                                <Briefcase className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                                <p>No jobs posted yet</p>
                                <Link href="/dashboard/employer/post-job">
                                    <Button className="mt-4 bg-emerald-600 hover:bg-emerald-700">
                                        Post Your First Job
                                    </Button>
                                </Link>
                            </div>
                        </div>

                        {/* Recent Applicants */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-lg font-semibold text-gray-900">Recent Applicants</h2>
                                <Link href="/dashboard/employer/applicants" className="text-emerald-600 text-sm hover:underline">
                                    View All
                                </Link>
                            </div>
                            <div className="text-center py-8 text-gray-500">
                                <Users className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                                <p>No applicants yet</p>
                                <p className="text-sm">Applicants will appear here once you post jobs</p>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Quick Links */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
                            <div className="space-y-2">
                                <Link href="/dashboard/employer/post-job" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 text-gray-700">
                                    <Plus className="w-5 h-5 text-emerald-600" />
                                    <span>Post New Job</span>
                                </Link>
                                <Link href="/dashboard/employer/jobs" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 text-gray-700">
                                    <Briefcase className="w-5 h-5 text-blue-600" />
                                    <span>Manage Jobs</span>
                                </Link>
                                <Link href="/dashboard/employer/applicants" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 text-gray-700">
                                    <Users className="w-5 h-5 text-purple-600" />
                                    <span>View Applicants</span>
                                </Link>
                                <Link href="/dashboard/employer/find-locum" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 text-gray-700">
                                    <Eye className="w-5 h-5 text-yellow-600" />
                                    <span>Find Locum Doctors</span>
                                </Link>
                                <Link href="/dashboard/employer/profile" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 text-gray-700">
                                    <Building2 className="w-5 h-5 text-gray-600" />
                                    <span>Organization Profile</span>
                                </Link>
                                <Link href="/dashboard/employer/settings" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 text-gray-700">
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

                        {/* Verification Status */}
                        {!profile?.verified && (
                            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
                                <h2 className="text-lg font-semibold text-yellow-800 mb-2">
                                    {(profile as Record<string, unknown>)?.verificationStatus === 'SUBMITTED' || (profile as Record<string, unknown>)?.verificationStatus === 'UNDER_REVIEW'
                                        ? 'Verification Under Review'
                                        : (profile as Record<string, unknown>)?.verificationStatus === 'REJECTED'
                                            ? 'Verification Rejected'
                                            : 'Complete Verification'}
                                </h2>
                                <p className="text-sm text-yellow-700 mb-4">
                                    {(profile as Record<string, unknown>)?.verificationStatus === 'SUBMITTED' || (profile as Record<string, unknown>)?.verificationStatus === 'UNDER_REVIEW'
                                        ? 'Your documents are being reviewed. We will notify you once verified.'
                                        : (profile as Record<string, unknown>)?.verificationStatus === 'REJECTED'
                                            ? 'Your verification was rejected. Please upload updated documents.'
                                            : 'Upload your business documents to verify your organization and build trust with job seekers.'}
                                </p>
                                <Link href="/dashboard/employer/profile">
                                    <Button variant="outline" className="w-full border-yellow-600 text-yellow-700 hover:bg-yellow-100">
                                        {(profile as Record<string, unknown>)?.verificationStatus === 'SUBMITTED' || (profile as Record<string, unknown>)?.verificationStatus === 'UNDER_REVIEW'
                                            ? 'View Status'
                                            : 'Upload Documents'}
                                    </Button>
                                </Link>
                            </div>
                        )}

                        {/* Tips */}
                        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6">
                            <h2 className="text-lg font-semibold text-emerald-800 mb-2">Tips for Better Hiring</h2>
                            <ul className="text-sm text-emerald-700 space-y-2">
                                <li>• Write detailed job descriptions</li>
                                <li>• Respond to applicants within 48 hours</li>
                                <li>• Keep your organization profile updated</li>
                                <li>• Use clear salary ranges</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
