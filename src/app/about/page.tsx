import Link from "next/link";
import { ArrowRight, Briefcase, Building2, Shield, Users, CheckCircle, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 py-20">
                <div className="max-w-5xl mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">About MedJobs</h1>
                    <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                        Connecting healthcare professionals with opportunities across India
                    </p>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 py-16">
                {/* Mission */}
                <section className="mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
                    <p className="text-lg text-gray-600 leading-relaxed">
                        MedJobs is dedicated to transforming healthcare recruitment in India by creating a seamless
                        connection between qualified healthcare professionals and reputable medical institutions.
                        We believe that every healthcare professional deserves the right opportunity, and every
                        hospital deserves access to qualified candidates.
                    </p>
                </section>

                {/* Values */}
                <section className="mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">Our Values</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="text-center p-6 bg-blue-50 rounded-xl">
                            <Shield className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                            <h3 className="text-xl font-semibold mb-2">Trust & Transparency</h3>
                            <p className="text-gray-600">Verified employers and authentic job listings you can rely on</p>
                        </div>
                        <div className="text-center p-6 bg-emerald-50 rounded-xl">
                            <Users className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
                            <h3 className="text-xl font-semibold mb-2">Community First</h3>
                            <p className="text-gray-600">Building a supportive network for healthcare professionals</p>
                        </div>
                        <div className="text-center p-6 bg-pink-50 rounded-xl">
                            <Heart className="w-12 h-12 text-pink-600 mx-auto mb-4" />
                            <h3 className="text-xl font-semibold mb-2">Healthcare Excellence</h3>
                            <p className="text-gray-600">Committed to improving healthcare delivery across India</p>
                        </div>
                    </div>
                </section>

                {/* Stats */}
                <section className="mb-16 bg-gray-50 rounded-2xl p-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">MedJobs by Numbers</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <p className="text-4xl font-bold text-blue-600">10,000+</p>
                            <p className="text-gray-600">Healthcare Professionals</p>
                        </div>
                        <div>
                            <p className="text-4xl font-bold text-emerald-600">500+</p>
                            <p className="text-gray-600">Hospitals & Clinics</p>
                        </div>
                        <div>
                            <p className="text-4xl font-bold text-purple-600">28</p>
                            <p className="text-gray-600">States Covered</p>
                        </div>
                        <div>
                            <p className="text-4xl font-bold text-orange-600">5,000+</p>
                            <p className="text-gray-600">Successful Placements</p>
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to get started?</h2>
                    <div className="flex gap-4 justify-center">
                        <Link href="/register/professional">
                            <Button className="bg-blue-600 hover:bg-blue-700">
                                Join as Professional <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                        </Link>
                        <Link href="/register/employer">
                            <Button variant="outline">
                                Register as Employer
                            </Button>
                        </Link>
                    </div>
                </section>
            </div>
        </div>
    );
}
