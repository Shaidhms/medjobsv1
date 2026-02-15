import Link from "next/link";
import { User, Building2, ArrowRight } from "lucide-react";

export default function RegisterPage() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white flex items-center justify-center py-12 px-4">
            <div className="max-w-2xl w-full">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Join MedJobs</h1>
                    <p className="text-gray-600">Choose how you&apos;d like to register</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {/* Professional */}
                    <Link
                        href="/register/professional"
                        className="group bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-blue-500 hover:shadow-lg transition-all"
                    >
                        <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-500 transition-colors">
                            <User className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors" />
                        </div>
                        <h2 className="text-xl font-semibold text-gray-900 mb-2">Healthcare Professional</h2>
                        <p className="text-gray-600 mb-4 text-sm">
                            Doctors, Nurses, Pharmacists, Lab Technicians, and other healthcare workers looking for jobs
                        </p>
                        <div className="flex items-center text-blue-600 font-medium group-hover:gap-2 transition-all">
                            Create Profile <ArrowRight className="w-4 h-4 ml-1" />
                        </div>
                    </Link>

                    {/* Employer */}
                    <Link
                        href="/register/employer"
                        className="group bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-emerald-500 hover:shadow-lg transition-all"
                    >
                        <div className="w-16 h-16 bg-emerald-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-emerald-500 transition-colors">
                            <Building2 className="w-8 h-8 text-emerald-600 group-hover:text-white transition-colors" />
                        </div>
                        <h2 className="text-xl font-semibold text-gray-900 mb-2">Healthcare Employer</h2>
                        <p className="text-gray-600 mb-4 text-sm">
                            Hospitals, Clinics, Labs, Pharma companies looking to hire healthcare professionals
                        </p>
                        <div className="flex items-center text-emerald-600 font-medium group-hover:gap-2 transition-all">
                            Register Organization <ArrowRight className="w-4 h-4 ml-1" />
                        </div>
                    </Link>
                </div>

                <p className="text-center text-gray-500 text-sm mt-8">
                    Already have an account?{" "}
                    <Link href="/login/professional" className="text-blue-600 hover:underline">Login here</Link>
                </p>
            </div>
        </div>
    );
}
