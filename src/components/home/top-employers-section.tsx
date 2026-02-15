"use client";

import Link from "next/link";
import { Building2, MapPin, Users, ArrowRight } from "lucide-react";

const topEmployers = [
    {
        name: "Apollo Hospitals",
        location: "Pan India",
        openings: "120+ Jobs",
        logo: "A",
        color: "bg-blue-600",
    },
    {
        name: "Fortis Healthcare",
        location: "Pan India",
        openings: "85+ Jobs",
        logo: "F",
        color: "bg-red-600",
    },
    {
        name: "Max Healthcare",
        location: "North India",
        openings: "65+ Jobs",
        logo: "M",
        color: "bg-green-600",
    },
    {
        name: "AIIMS",
        location: "New Delhi",
        openings: "45+ Jobs",
        logo: "A",
        color: "bg-orange-600",
    },
    {
        name: "Medanta",
        location: "Gurgaon, Delhi NCR",
        openings: "55+ Jobs",
        logo: "M",
        color: "bg-purple-600",
    },
    {
        name: "Narayana Health",
        location: "South India",
        openings: "70+ Jobs",
        logo: "N",
        color: "bg-teal-600",
    },
];

export function TopEmployersSection() {
    return (
        <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                {/* Header */}
                <div className="text-center mb-10">
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                        Top Employers
                    </h2>
                    <p className="text-gray-500 mt-2">
                        Leading healthcare institutions hiring on MedJobs
                    </p>
                </div>

                {/* Employers Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {topEmployers.map((employer) => (
                        <Link key={employer.name} href={`/employers/${employer.name.toLowerCase().replace(/\s+/g, '-')}`}>
                            <div className="bg-white rounded-lg border border-gray-200 p-5 hover:shadow-lg hover:border-blue-300 transition-all duration-200">
                                <div className="flex items-center gap-4">
                                    <div className={`w-14 h-14 ${employer.color} rounded-lg flex items-center justify-center shrink-0`}>
                                        <span className="text-white font-bold text-xl">{employer.logo}</span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-semibold text-gray-900">{employer.name}</h3>
                                        <div className="flex items-center gap-1 text-gray-500 text-sm mt-1">
                                            <MapPin className="w-4 h-4" />
                                            <span>{employer.location}</span>
                                        </div>
                                        <div className="flex items-center gap-1 text-blue-600 text-sm mt-1 font-medium">
                                            <Users className="w-4 h-4" />
                                            <span>{employer.openings}</span>
                                        </div>
                                    </div>
                                    <ArrowRight className="w-5 h-5 text-gray-400" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
