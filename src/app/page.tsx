"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Stethoscope, UserSearch } from "lucide-react";

export default function HomePage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <main className="min-h-screen bg-white overflow-x-hidden font-sans">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex flex-col items-center justify-center text-center px-4 py-20 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-teal-200/40 rounded-full blur-[100px]" />
          <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-blue-200/40 rounded-full blur-[100px]" />
        </div>

        <motion.div
          className="relative z-10 max-w-4xl mx-auto space-y-8"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {/* Main Title */}
          <motion.h1
            className="text-6xl md:text-8xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-blue-600 pb-2"
            variants={itemVariants}
          >
            Medjobs
          </motion.h1>

          {/* Tagline */}
          <motion.p
            className="text-2xl md:text-4xl font-medium text-gray-700 leading-tight"
            variants={itemVariants}
          >
            Quick Hiring. <span className="text-teal-600 font-bold">Faster job finding</span>
          </motion.p>

          {/* Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12 w-full"
            variants={itemVariants}
          >
            <Link href="/job-seekers" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="w-full sm:w-auto min-w-[280px] h-16 text-lg rounded-2xl bg-teal-600 hover:bg-teal-700 shadow-lg hover:shadow-teal-500/30 transition-all duration-300 group"
              >
                <Stethoscope className="mr-3 h-6 w-6 group-hover:scale-110 transition-transform" />
                Looking for job
                <ArrowRight className="ml-2 h-5 w-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </Button>
            </Link>

            <Link href="/register/employer" className="w-full sm:w-auto">
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto min-w-[280px] h-16 text-lg rounded-2xl border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white shadow-lg transition-all duration-300 group"
              >
                <UserSearch className="mr-3 h-6 w-6 group-hover:scale-110 transition-transform" />
                Looking for suitable candidate
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* About Content Section */}
      <section className="relative py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* About Text 1 */}
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Built by Doctors for <span className="text-teal-600">Healthcare</span>
              </h2>
              <div className="prose prose-lg text-gray-600 text-justify">
                <p>
                  <span className="font-semibold text-teal-700">MedJobs.app</span> is India’s trusted and dedicated healthcare job platform, built by a team of doctors who understand the real hiring challenges in hospitals.
                </p>
                <p>
                  Our mission is to empower healthcare professionals and help hospitals access verified, skilled talent across India. MEDJOBS aims to make medical hiring in India faster, transparent, scalable, and reliable. Built by clinicians who work closely with hospitals, the platform is tailored for healthcare-specific recruitment needs.
                </p>
              </div>
            </div>

            {/* Decorative Card/Image Placeholder - Kept abstract for aesthetics */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-teal-500 to-blue-600 rounded-3xl rotate-3 opacity-20 transform scale-105" />
              <div className="relative bg-white p-8 rounded-3xl shadow-xl border border-gray-100 h-full flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-teal-100 rounded-xl text-teal-600">
                    <Stethoscope className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-gray-900">Trusted Platform</h3>
                    <p className="text-sm text-gray-500">Verified by Medical Professionals</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full w-3/4 bg-teal-500 rounded-full" />
                  </div>
                  <div className="h-2 w-5/6 bg-gray-100 rounded-full" />
                  <div className="h-2 w-full bg-gray-100 rounded-full" />
                </div>
              </div>
            </div>
          </motion.div>

          <div className="my-24 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

          {/* About Text 2 - Full Width */}
          <motion.div
            className="max-w-4xl mx-auto text-center space-y-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Supporting Every <span className="text-blue-600">Healthcare Role</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              We support every major healthcare role — from doctors and nurses to hospital management executives, lab technicians, pharmacists, allied health staff, medical representatives, medical researchers, research assistants, and the full spectrum of hospital-based jobs.
            </p>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed font-medium">
              Helping job seekers discover the right opportunities anywhere in India and enabling hospitals to recruit with confidence.
            </p>

            <div className="pt-8">
              <div className="inline-flex flex-wrap justify-center gap-3">
                {["Doctors", "Nurses", "Pharmacists", "Lab Technicians", "Hospital Admin", "Researchers"].map((role) => (
                  <span key={role} className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold border border-blue-100">
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
