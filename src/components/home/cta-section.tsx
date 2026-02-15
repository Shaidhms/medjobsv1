"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTASection() {
    return (
        <section className="py-16 md:py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                    Ready to Find Your Perfect Healthcare Job?
                </h2>
                <p className="text-gray-500 max-w-xl mx-auto mb-8">
                    Join thousands of healthcare professionals who have found their dream careers through MedJobs
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/register">
                        <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8">
                            Create Free Account
                            <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                    </Link>
                    <Link href="/jobs">
                        <Button size="lg" variant="outline">
                            Browse Jobs
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
