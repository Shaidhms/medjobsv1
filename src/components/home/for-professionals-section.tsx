"use client";

import Link from "next/link";
import { ArrowRight, Check, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";

const benefits = [
    "Access 5,000+ verified job listings",
    "Apply to unlimited jobs for free",
    "Direct contact with hospital HR teams",
    "AI-powered resume builder",
    "Get job alerts for new openings",
];

const stats = [
    { value: "5K+", label: "Active jobs" },
    { value: "95%", label: "Response rate" },
    { value: "500+", label: "Partner hospitals" },
    { value: "1L+", label: "Active candidates" },
];

export function ForProfessionalsSection() {
    return (
        <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div className="text-white">
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full text-white text-sm font-medium mb-6">
                            <Briefcase className="w-4 h-4" />
                            For Professionals
                        </div>

                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Find Your Dream Healthcare Job
                        </h2>
                        <p className="text-blue-100 text-lg mb-8">
                            Apply to top hospitals and healthcare facilities. Get hired faster with our verified job listings.
                        </p>

                        <ul className="space-y-3 mb-8">
                            {benefits.map((benefit) => (
                                <li key={benefit} className="flex items-center gap-3">
                                    <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                                        <Check className="w-3 h-3 text-white" />
                                    </div>
                                    <span className="text-blue-50">{benefit}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="flex flex-wrap gap-4">
                            <Link href="/jobs">
                                <Button
                                    size="lg"
                                    className="bg-white text-blue-600 hover:bg-blue-50 font-semibold px-6"
                                >
                                    Browse Jobs
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                </Button>
                            </Link>
                            <Link href="/register/professional">
                                <Button
                                    size="lg"
                                    className="bg-transparent border-2 border-white text-white hover:bg-white/10 hover:text-white font-semibold px-6"
                                >
                                    Create Profile
                                </Button>
                            </Link>
                        </div>
                    </div>

                    {/* Right Side - Stats Card */}
                    <div className="bg-white rounded-2xl p-8 shadow-xl">
                        <h3 className="text-lg font-semibold text-gray-900 text-center mb-6">
                            Why professionals choose MedJobs
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                            {stats.map((stat) => (
                                <div
                                    key={stat.label}
                                    className="bg-gray-50 rounded-xl p-6 text-center"
                                >
                                    <div className="text-3xl font-bold text-blue-600 mb-1">
                                        {stat.value}
                                    </div>
                                    <div className="text-gray-500 text-sm">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
