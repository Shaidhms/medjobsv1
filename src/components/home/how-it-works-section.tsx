"use client";

import { UserPlus, Search, FileCheck, Briefcase } from "lucide-react";

const steps = [
    {
        step: "01",
        icon: UserPlus,
        title: "Create Profile",
        description: "Sign up and build your professional healthcare profile in minutes",
    },
    {
        step: "02",
        icon: Search,
        title: "Find Jobs",
        description: "Search and filter thousands of verified healthcare opportunities",
    },
    {
        step: "03",
        icon: FileCheck,
        title: "Apply Easily",
        description: "Submit applications with one click using your saved profile",
    },
    {
        step: "04",
        icon: Briefcase,
        title: "Get Hired",
        description: "Connect with employers and land your dream healthcare job",
    },
];

export function HowItWorksSection() {
    return (
        <section className="py-16 md:py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                        How It Works
                    </h2>
                    <p className="text-gray-500 mt-3">
                        Your path to a rewarding healthcare career in four simple steps
                    </p>
                </div>

                {/* Steps */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((item, index) => (
                        <div key={item.step} className="relative">
                            {/* Connector Line */}
                            {index < steps.length - 1 && (
                                <div className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-gray-200" />
                            )}

                            <div className="relative bg-white rounded-xl p-6 text-center shadow-sm border border-gray-100">
                                {/* Step Number */}
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                                    Step {item.step}
                                </div>

                                {/* Icon */}
                                <div className="w-14 h-14 mx-auto bg-blue-50 rounded-xl flex items-center justify-center mb-4 mt-2">
                                    <item.icon className="w-7 h-7 text-blue-600" />
                                </div>

                                {/* Content */}
                                <h3 className="font-semibold text-gray-900 mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-gray-500 text-sm leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
