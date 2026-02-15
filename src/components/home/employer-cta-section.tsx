"use client";

import Link from "next/link";
import { Building2, Users, Clock, Shield, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const benefits = [
    "Access 1M+ verified healthcare professionals",
    "Post unlimited jobs for 30 days",
    "Advanced candidate matching & filtering",
    "Dedicated account support",
];

export function EmployerCTASection() {
    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 lg:p-16">
                    <div className="grid lg:grid-cols-2 gap-10 items-center">
                        {/* Content */}
                        <div>
                            <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1.5 text-white text-sm font-medium mb-6">
                                <Building2 className="w-4 h-4" />
                                For Employers
                            </div>

                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                                Hire Healthcare Talent Faster
                            </h2>

                            <p className="text-blue-100 text-lg mb-8">
                                Post jobs and connect with qualified healthcare professionals actively looking for new opportunities.
                            </p>

                            {/* Benefits */}
                            <ul className="space-y-3 mb-8">
                                {benefits.map((benefit) => (
                                    <li key={benefit} className="flex items-center gap-3 text-white">
                                        <CheckCircle2 className="w-5 h-5 text-blue-200 shrink-0" />
                                        <span>{benefit}</span>
                                    </li>
                                ))}
                            </ul>

                            {/* CTA */}
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link href="/register/employer">
                                    <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 font-semibold px-6">
                                        Start Hiring Free
                                        <ArrowRight className="w-4 h-4 ml-2" />
                                    </Button>
                                </Link>
                                <Link href="/pricing">
                                    <Button size="lg" className="bg-transparent border-2 border-white/30 text-white hover:bg-white/10 hover:text-white">
                                        View Pricing
                                    </Button>
                                </Link>
                            </div>
                        </div>

                        {/* Stats Card */}
                        <div className="hidden lg:block">
                            <div className="bg-white rounded-xl p-8 shadow-xl">
                                <h3 className="font-semibold text-gray-900 text-lg mb-6">
                                    Why employers choose MedJobs
                                </h3>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                                        <div className="text-3xl font-bold text-blue-600">7</div>
                                        <div className="text-gray-500 text-sm mt-1">Days avg. time to hire</div>
                                    </div>
                                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                                        <div className="text-3xl font-bold text-blue-600">89%</div>
                                        <div className="text-gray-500 text-sm mt-1">Response rate</div>
                                    </div>
                                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                                        <div className="text-3xl font-bold text-blue-600">2K+</div>
                                        <div className="text-gray-500 text-sm mt-1">Partner hospitals</div>
                                    </div>
                                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                                        <div className="text-3xl font-bold text-blue-600">1M+</div>
                                        <div className="text-gray-500 text-sm mt-1">Active candidates</div>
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
