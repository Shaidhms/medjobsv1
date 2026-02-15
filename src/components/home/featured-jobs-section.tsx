"use client";

import Link from "next/link";
import { MapPin, Clock, Briefcase, Building2, IndianRupee, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const featuredJobs = [
    {
        id: "1",
        title: "Senior Cardiologist",
        hospital: "Apollo Hospitals",
        location: "Mumbai",
        salary: "₹25-40 LPA",
        experience: "5-10 years",
        type: "Full Time",
        posted: "2 days ago",
        logo: "A",
    },
    {
        id: "2",
        title: "Staff Nurse - ICU",
        hospital: "Fortis Healthcare",
        location: "Delhi",
        salary: "₹4-6 LPA",
        experience: "2-5 years",
        type: "Full Time",
        posted: "1 day ago",
        logo: "F",
    },
    {
        id: "3",
        title: "General Physician",
        hospital: "Max Healthcare",
        location: "Bangalore",
        salary: "₹15-22 LPA",
        experience: "3-8 years",
        type: "Full Time",
        posted: "3 days ago",
        logo: "M",
    },
    {
        id: "4",
        title: "Pharmacist",
        hospital: "Medanta Hospital",
        location: "Gurgaon",
        salary: "₹5-8 LPA",
        experience: "1-3 years",
        type: "Full Time",
        posted: "Today",
        logo: "M",
    },
    {
        id: "5",
        title: "Lab Technician",
        hospital: "AIIMS",
        location: "New Delhi",
        salary: "₹4-6 LPA",
        experience: "2-4 years",
        type: "Full Time",
        posted: "1 week ago",
        logo: "A",
    },
    {
        id: "6",
        title: "Pediatric Surgeon",
        hospital: "Narayana Health",
        location: "Hyderabad",
        salary: "₹35-50 LPA",
        experience: "8-15 years",
        type: "Full Time",
        posted: "4 days ago",
        logo: "N",
    },
];

export function FeaturedJobsSection() {
    return (
        <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                {/* Header */}
                <div className="text-center mb-10">
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                        Featured Jobs
                    </h2>
                    <p className="text-gray-500 mt-2">
                        Latest opportunities from top healthcare employers
                    </p>
                </div>

                {/* Jobs Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {featuredJobs.map((job) => (
                        <Link key={job.id} href={`/jobs/${job.id}`}>
                            <div className="bg-white rounded-lg border border-gray-200 p-5 hover:shadow-lg hover:border-blue-300 transition-all duration-200 h-full">
                                {/* Header */}
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center shrink-0">
                                        <span className="text-blue-600 font-bold text-lg">{job.logo}</span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-semibold text-gray-900 hover:text-blue-600 transition-colors">
                                            {job.title}
                                        </h3>
                                        <div className="flex items-center gap-1 text-gray-500 text-sm mt-1">
                                            <Building2 className="w-4 h-4" />
                                            <span>{job.hospital}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Details */}
                                <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                                    <div className="flex items-center gap-1.5 text-gray-600">
                                        <MapPin className="w-4 h-4 text-gray-400" />
                                        <span>{job.location}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5 text-gray-600">
                                        <Briefcase className="w-4 h-4 text-gray-400" />
                                        <span>{job.experience}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5 text-gray-900 font-medium">
                                        <IndianRupee className="w-4 h-4 text-gray-400" />
                                        <span>{job.salary}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5 text-gray-600">
                                        <Clock className="w-4 h-4 text-gray-400" />
                                        <span>{job.posted}</span>
                                    </div>
                                </div>

                                {/* Footer */}
                                <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                                    <span className="inline-flex items-center px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded">
                                        {job.type}
                                    </span>
                                    <span className="text-blue-600 text-sm font-medium flex items-center gap-1">
                                        View Details
                                        <ArrowRight className="w-4 h-4" />
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* View All Button */}
                <div className="mt-10 text-center">
                    <Link href="/jobs">
                        <Button variant="outline" size="lg" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                            View All Jobs
                            <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
