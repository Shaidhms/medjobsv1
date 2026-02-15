"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
    Search,
    MapPin,
    CheckCircle,
    Wallet,
    Stethoscope,
    UserCheck,
    Filter,
    Sparkles,
    BriefcaseMedical,
    Users,
    Activity,
    ArrowRight
} from "lucide-react";

export default function JobSeekersPage() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.5 }
        }
    };

    const features = [
        {
            title: "Find jobs closer to your home",
            desc: "You can find healthcare and medical jobs available nearby hospitals in your own locality and city in real time. Choose a job that suits your work life balance.",
            icon: MapPin
        },
        {
            title: "Verified Healthcare Job Listings",
            desc: "All job postings on MedJobs.app come directly from hospitals, clinics, labs, and healthcare organizations and recruiters. Find verified and new vacancies — no misleading listings.",
            icon: CheckCircle
        },
        {
            title: "Free for Job Seekers",
            desc: "Searching and applying for jobs is completely free. No hidden costs. No subscription. No recruitment charges.",
            icon: Wallet
        },
        {
            title: "Jobs Across All Healthcare Cadres",
            desc: "We cover the complete spectrum: Doctors, Nurses, Lab Technicians, Pharmacists, Paramedical, Physiotherapists, Allied health roles, and Hospital operations.",
            icon: Stethoscope
        },
        {
            title: "Direct Connection With Employers",
            desc: "No middlemen. No agency cuts. You apply directly to hospitals and recruiters, increasing your chance of quick response and interviews.",
            icon: UserCheck
        },
        {
            title: "Smart Filters & AI Search",
            desc: "Search jobs easily using healthcare-focused filters like Cadre, Qualification, Hospital type, Salary range, and Shift timings. AI search assistant enables you to find jobs with natural language.",
            icon: Filter
        },
        {
            title: "Personalized Job Recommendations",
            desc: "Our platform uses structured healthcare job data to match you with roles that fit your qualification, experience, specialty, and location preference.",
            icon: Sparkles
        },
        {
            title: "Locum Job Services",
            desc: "Looking for flexible work? Find locum jobs for every healthcare role—extra shifts, freelance, relieving duties, or part-time clinical work in your locality.",
            icon: BriefcaseMedical
        },
        {
            title: "Exclusive Healthcare Community",
            desc: "Get regular professional updates, career guidance, mentorship support, skill-building insights, and early access to job opportunities.",
            icon: Users
        },
        {
            title: "Designed & Built by Doctors",
            desc: "Created by clinicians who understand hospital staffing needs, actual hiring bottlenecks, and skill requirements for each role. Ensures better job matching.",
            icon: Activity
        }
    ];

    const hospitals = [
        { name: "Medanta", domain: "medanta.org" },
        { name: "Fortis", domain: "fortishealthcare.com" },
        { name: "Apollo Hospitals", domain: "apollohospitals.com" },
        { name: "Manipal Hospitals", domain: "manipalhospitals.com" },
        { name: "Max Healthcare", domain: "maxhealthcare.in" },
        { name: "Aster Medcity", domain: "astermedcity.com" },
        { name: "Yashoda Hospitals", domain: "yashodahospitals.com" },
        { name: "Narayana Health", domain: "narayanahealth.org" },
        { name: "Kokilaben Hospital", domain: "kokilabenhospital.com" },
        { name: "Artemis Hospitals", domain: "artemishospitals.com" },
    ];

    return (
        <main className="min-h-screen bg-white font-sans">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-teal-50 to-blue-50 py-20 px-4">
                <div className="max-w-7xl mx-auto text-center">
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={containerVariants}
                        className="space-y-6"
                    >
                        <motion.h1 variants={itemVariants} className="text-4xl md:text-6xl font-extrabold text-gray-900">
                            MedJobs for <span className="text-teal-600">Job Seekers</span>
                        </motion.h1>
                        <motion.p variants={itemVariants} className="text-2xl md:text-3xl font-semibold text-blue-800">
                            Find the Right Healthcare Job in India
                        </motion.p>
                        <motion.div variants={itemVariants} className="max-w-3xl mx-auto space-y-4 text-lg text-gray-700">
                            <p>
                                MedJobs.app is India’s dedicated job portal for healthcare professionals — built by doctors to help you find the right job faster. Whether you’re a doctor, staff nurse, lab technician, pharmacist, paramedical professional, physiotherapist, radiographer, biomedical engineer, hospital administrator, or any allied health worker, MedJobs.app brings verified opportunities directly to you.
                            </p>
                            <p className="font-medium">
                                Explore thousands of hospital jobs, clinic jobs, and medical vacancies across India.
                            </p>
                        </motion.div>

                        <motion.div variants={itemVariants} className="pt-8">
                            <Link href="/jobs">
                                <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-white text-xl px-10 py-6 rounded-full shadow-lg hover:shadow-xl transition-all h-auto">
                                    Get Started
                                    <ArrowRight className="ml-2 w-6 h-6" />
                                </Button>
                            </Link>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Hospital Ticker Section */}
            <section className="py-12 bg-white border-b border-gray-100 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 mb-8 text-center">
                    <h2 className="text-xl font-semibold text-gray-500 uppercase tracking-widest">Trusted by Top Healthcare Organizations</h2>
                </div>
                <div className="relative w-full">
                    {/* Gradient Masks */}
                    <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
                    <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

                    <motion.div
                        className="flex gap-8 items-center w-max"
                        animate={{ x: ["0%", "-50%"] }}
                        transition={{
                            repeat: Infinity,
                            ease: "linear",
                            duration: 40
                        }}
                    >
                        {[...hospitals, ...hospitals].map((h, i) => (
                            <Link href={`/jobs?q=${encodeURIComponent(h.name)}`} key={i} className="flex-shrink-0 group">
                                <div className="flex flex-col items-center justify-center gap-3 px-8 py-6 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-lg transition-all border border-gray-100 hover:border-teal-200 cursor-pointer w-56 h-36">
                                    <img
                                        src={`https://www.google.com/s2/favicons?domain=${h.domain}&sz=128`}
                                        className="h-16 w-16 object-contain grayscale group-hover:grayscale-0 transition-all duration-300 opacity-70 group-hover:opacity-100"
                                        alt={h.name}
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).style.display = 'none';
                                        }}
                                    />
                                    <span className="text-sm font-semibold text-gray-500 group-hover:text-teal-700 transition-colors truncate w-full text-center">{h.name}</span>
                                </div>
                            </Link>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Intro Stats/Text */}
            <section className="py-16 px-4 bg-white">
                <div className="max-w-5xl mx-auto text-center space-y-8">
                    <h2 className="text-3xl font-bold text-gray-900">Start Your Healthcare Career With MedJobs.app</h2>
                    <p className="text-lg text-gray-600 leading-relaxed">
                        Whether you’re starting your career or looking for growth, MedJobs.app connects you to employers actively hiring across India.
                        Find jobs in: <strong>Hospitals, Clinics, Diagnostic centers, Labs, Pharma companies, Pharmacies, Rehabilitation centers, Homecare services, Healthtech companies, Medical coding etc.</strong>
                    </p>
                </div>
            </section>

            {/* Why Choose Section */}
            <section className="py-16 px-4 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">Why Choose MedJobs.app</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                        {features.map((feature, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex gap-4"
                            >
                                <div className="shrink-0">
                                    <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center text-teal-600">
                                        <feature.icon className="w-6 h-6" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                                    <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="py-20 px-4 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">How It Works for Job Seekers</h2>

                    <div className="relative">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-teal-200 via-blue-200 to-teal-200 -z-10 transform -translate-y-1/2" />

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            {/* Step 1 */}
                            <div className="relative bg-white p-6 rounded-2xl text-center group">
                                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-teal-500 to-teal-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg mb-6 group-hover:scale-110 transition-transform">1</div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">Create Account & Upload Resume</h3>
                                <p className="text-gray-600">
                                    Sign up with qualifications and preferred location.
                                    <span className="block mt-2 text-sm text-blue-600">
                                        Need a resume? Use <a href="https://medjobsresumemaker.com" target="_blank" className="underline hover:text-blue-800">medjobsresumemaker.com</a>
                                    </span>
                                </p>
                            </div>

                            {/* Step 2 */}
                            <div className="relative bg-white p-6 rounded-2xl text-center group">
                                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg mb-6 group-hover:scale-110 transition-transform">2</div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">Search & Filter Jobs</h3>
                                <p className="text-gray-600">
                                    Find suitable jobs in real-time. Search by locality, title, or hospital. Filter by salary and experience.
                                </p>
                            </div>

                            {/* Step 3 */}
                            <div className="relative bg-white p-6 rounded-2xl text-center group">
                                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg mb-6 group-hover:scale-110 transition-transform">3</div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">Apply & Connect</h3>
                                <p className="text-gray-600">
                                    Apply instantly with one click. Get job alerts, call hospitals directly, and get hired fast!
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-16 text-center">
                        <Link href="/jobs">
                            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white text-xl px-12 py-8 rounded-full shadow-xl hover:shadow-2xl transition-all h-auto">
                                Search Jobs Now
                                <Search className="ml-3 w-6 h-6" />
                            </Button>
                        </Link>
                        <p className="mt-4 text-gray-500">Fast, transparent, and free — find your right job quickly.</p>
                    </div>
                </div>
            </section>
        </main>
    );
}
