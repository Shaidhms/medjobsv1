"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Search, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export function HeroSection() {
    const router = useRouter();
    const [keyword, setKeyword] = useState("");
    const [location, setLocation] = useState("");

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (keyword) params.set("q", keyword);
        if (location) params.set("location", location);
        router.push(`/jobs?${params.toString()}`);
    };

    return (
        <section className="relative min-h-[85vh] bg-white overflow-hidden">
            {/* Diagonal Teal Background */}
            <div
                className="absolute top-0 right-0 w-[60%] h-full bg-gradient-to-br from-teal-500 to-teal-700"
                style={{
                    clipPath: "polygon(30% 0, 100% 0, 100% 100%, 0% 100%)",
                }}
            />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center min-h-[85vh]">
                    {/* Left Content */}
                    <div className="w-full lg:w-1/2 py-16 lg:py-24 z-10">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                            Where Healthcare
                            <br />
                            Careers{" "}
                            <span className="text-teal-600">Take Off!</span>
                        </h1>

                        <p className="mt-6 text-gray-600 text-lg leading-relaxed max-w-lg">
                            Explore verified hospital, clinic, and locum job openings
                            updated daily and checked by our team.
                        </p>

                        {/* Search Box */}
                        <form onSubmit={handleSearch} className="mt-8 bg-white border border-gray-200 rounded-xl shadow-lg p-2 max-w-xl">
                            <div className="flex flex-col sm:flex-row gap-2">
                                <div className="flex-1 flex items-center px-3 py-2 bg-gray-50 rounded-lg">
                                    <Search className="w-5 h-5 text-gray-400 shrink-0" />
                                    <input
                                        type="text"
                                        placeholder="Job title or keyword"
                                        value={keyword}
                                        onChange={(e) => setKeyword(e.target.value)}
                                        className="w-full ml-2 bg-transparent text-gray-900 placeholder-gray-400 focus:outline-none text-sm"
                                    />
                                </div>
                                <div className="flex-1 flex items-center px-3 py-2 bg-gray-50 rounded-lg">
                                    <MapPin className="w-5 h-5 text-gray-400 shrink-0" />
                                    <input
                                        type="text"
                                        placeholder="City or location"
                                        value={location}
                                        onChange={(e) => setLocation(e.target.value)}
                                        className="w-full ml-2 bg-transparent text-gray-900 placeholder-gray-400 focus:outline-none text-sm"
                                    />
                                </div>
                                <Button
                                    type="submit"
                                    className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-5 rounded-lg"
                                >
                                    Search
                                </Button>
                            </div>
                        </form>

                        <div className="mt-6 flex flex-wrap gap-4">
                            <Link href="/jobs">
                                <Button
                                    size="lg"
                                    className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-8 py-6 rounded-full"
                                >
                                    Browse Jobs
                                </Button>
                            </Link>
                            <Link href="/dashboard/employer/post-job">
                                <Button
                                    size="lg"
                                    variant="outline"
                                    className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white font-semibold px-8 py-6 rounded-full"
                                >
                                    Post a Job (Free)
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                </Button>
                            </Link>
                        </div>
                    </div>

                    {/* Right Side - Floating Images */}
                    <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-1/2">
                        <div className="relative h-[600px] w-full">
                            {/* Image 1 - Top Right */}
                            <div className="absolute top-0 right-32 w-48 h-64 bg-white rounded-xl shadow-2xl overflow-hidden transform rotate-6">
                                <div className="w-full h-full bg-gradient-to-br from-teal-200 to-teal-300 flex items-center justify-center">
                                    <div className="text-center p-4">
                                        <div className="w-16 h-16 bg-white/50 rounded-full mx-auto mb-3 flex items-center justify-center">
                                            <svg className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                            </svg>
                                        </div>
                                        <p className="text-teal-800 text-sm font-medium">Pharmacist</p>
                                    </div>
                                </div>
                            </div>

                            {/* Image 2 - Center */}
                            <div className="absolute top-1/3 left-8 w-56 h-72 bg-white rounded-xl shadow-2xl overflow-hidden transform -rotate-3">
                                <div className="w-full h-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                                    <div className="text-center p-4">
                                        <div className="w-20 h-20 bg-white/50 rounded-full mx-auto mb-3 flex items-center justify-center">
                                            <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <p className="text-blue-800 text-sm font-medium">Doctor</p>
                                    </div>
                                </div>
                            </div>

                            {/* Image 3 - Right Center */}
                            <div className="absolute top-1/4 right-4 w-44 h-56 bg-white rounded-xl shadow-2xl overflow-hidden transform rotate-12">
                                <div className="w-full h-full bg-gradient-to-br from-rose-100 to-rose-200 flex items-center justify-center">
                                    <div className="text-center p-4">
                                        <div className="w-14 h-14 bg-white/50 rounded-full mx-auto mb-3 flex items-center justify-center">
                                            <svg className="w-7 h-7 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                            </svg>
                                        </div>
                                        <p className="text-rose-800 text-sm font-medium">Nurse</p>
                                    </div>
                                </div>
                            </div>

                            {/* Image 4 - Bottom */}
                            <div className="absolute bottom-8 left-24 w-64 h-48 bg-white rounded-xl shadow-2xl overflow-hidden transform -rotate-6">
                                <div className="w-full h-full bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center">
                                    <div className="text-center p-4">
                                        <div className="w-16 h-16 bg-white/50 rounded-full mx-auto mb-3 flex items-center justify-center">
                                            <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                            </svg>
                                        </div>
                                        <p className="text-emerald-800 text-sm font-medium">Medical Team</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
