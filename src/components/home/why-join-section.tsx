"use client";

import { Shield, Clock, Users, Award, CheckCircle } from "lucide-react";

const benefits = [
    {
        icon: Shield,
        title: "Verified Employers",
        description: "All jobs are verified and posted by legitimate healthcare institutions",
    },
    {
        icon: Clock,
        title: "Quick Applications",
        description: "Apply to multiple jobs with just one click using your saved profile",
    },
    {
        icon: Users,
        title: "Direct Connect",
        description: "Connect directly with HR managers and recruiters from top hospitals",
    },
    {
        icon: Award,
        title: "Career Growth",
        description: "Access exclusive opportunities and career advancement resources",
    },
];

const features = [
    "100% Free for Job Seekers",
    "No Hidden Charges",
    "Resume Builder",
    "Job Alerts",
    "Application Tracking",
    "Interview Tips",
];

export function WhyJoinSection() {
    return (
        <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                        Why Join MedJobs?
                    </h2>
                    <p className="text-gray-500 mt-2">
                        The trusted platform for healthcare professionals
                    </p>
                </div>

                {/* Benefits Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {benefits.map((benefit) => (
                        <div
                            key={benefit.title}
                            className="text-center p-6 rounded-xl border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all"
                        >
                            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <benefit.icon className="w-7 h-7 text-blue-600" />
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                            <p className="text-gray-500 text-sm">{benefit.description}</p>
                        </div>
                    ))}
                </div>

                {/* Features List */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12">
                    <div className="max-w-3xl mx-auto">
                        <h3 className="text-xl md:text-2xl font-bold text-white text-center mb-8">
                            Everything You Need to Land Your Dream Job
                        </h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {features.map((feature) => (
                                <div key={feature} className="flex items-center gap-2 text-white">
                                    <CheckCircle className="w-5 h-5 text-blue-200 shrink-0" />
                                    <span className="text-sm">{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
