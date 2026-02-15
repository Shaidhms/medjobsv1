import Link from "next/link";
import { ArrowRight, Building2, CheckCircle, Star, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function EmployersPage() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 py-20">
                <div className="max-w-5xl mx-auto px-4">
                    <div className="text-center">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                            Find Qualified Healthcare Professionals
                        </h1>
                        <p className="text-xl text-emerald-100 max-w-2xl mx-auto mb-8">
                            Post jobs and connect with verified doctors, nurses, and healthcare staff across India
                        </p>
                        <div className="flex gap-4 justify-center">
                            <Link href="/register/employer">
                                <Button className="bg-white text-emerald-600 hover:bg-emerald-50 text-lg px-8 py-6">
                                    Register Free <ArrowRight className="w-5 h-5 ml-2" />
                                </Button>
                            </Link>
                            <Link href="/login/employer">
                                <Button variant="outline" className="bg-transparent text-white border-white hover:bg-white/10 text-lg px-8 py-6">
                                    Login
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features */}
            <div className="max-w-5xl mx-auto px-4 py-16">
                <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Why Choose MedJobs?</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="text-center p-6">
                        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Users className="w-8 h-8 text-emerald-600" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Verified Professionals</h3>
                        <p className="text-gray-600">Access a pool of verified healthcare professionals with authentic credentials</p>
                    </div>
                    <div className="text-center p-6">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Star className="w-8 h-8 text-blue-600" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Quality Matches</h3>
                        <p className="text-gray-600">Smart matching connects you with candidates that fit your requirements</p>
                    </div>
                    <div className="text-center p-6">
                        <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Building2 className="w-8 h-8 text-purple-600" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Pan-India Reach</h3>
                        <p className="text-gray-600">Reach candidates across 28 states and all major cities in India</p>
                    </div>
                </div>
            </div>

            {/* How it Works */}
            <div className="bg-gray-50 py-16">
                <div className="max-w-5xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">How It Works</h2>
                    <div className="grid md:grid-cols-4 gap-8">
                        {[
                            { step: 1, title: "Register", desc: "Create your employer account for free" },
                            { step: 2, title: "Post Jobs", desc: "Add detailed job listings with requirements" },
                            { step: 3, title: "Review", desc: "Browse applications and shortlist candidates" },
                            { step: 4, title: "Hire", desc: "Connect and hire the right professionals" },
                        ].map((item) => (
                            <div key={item.step} className="text-center">
                                <div className="w-12 h-12 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                                    {item.step}
                                </div>
                                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                                <p className="text-gray-600 text-sm">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* CTA */}
            <div className="py-16">
                <div className="max-w-3xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to find your next hire?</h2>
                    <p className="text-gray-600 mb-8">Join thousands of healthcare organizations already using MedJobs</p>
                    <Link href="/register/employer">
                        <Button className="bg-emerald-600 hover:bg-emerald-700 text-lg px-8 py-6">
                            Get Started Free <ArrowRight className="w-5 h-5 ml-2" />
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
