"use client";

import { motion } from "framer-motion";
import { Heart, Users, Target, Award } from "lucide-react";

export function AboutSection() {
    return (
        <section className="py-20 lg:py-32 bg-white dark:bg-gray-900 overflow-hidden">
            <div className="section-container">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Column - Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block px-4 py-2 bg-[#0066CC]/10 text-[#0066CC] rounded-full text-sm font-semibold mb-6">
                            About MedJobs
                        </span>

                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                            Who We Are &
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#0066CC] to-[#00C48C]">
                                What We Do
                            </span>
                        </h2>

                        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                            MedJobs is India&apos;s premier healthcare job marketplace, bridging the gap between
                            talented medical professionals and leading healthcare institutions across the country.
                        </p>

                        <p className="text-gray-600 dark:text-gray-400 mb-8">
                            We understand the unique challenges of healthcare recruitment. Our platform is designed
                            specifically for the medical industry, featuring verified credentials, specialty-based
                            matching, and a seamless application process.
                        </p>

                        {/* Mission Points */}
                        <div className="grid grid-cols-2 gap-6">
                            {[
                                { icon: Heart, title: "Patient First", desc: "Connecting care providers" },
                                { icon: Users, title: "Community", desc: "10,000+ professionals" },
                                { icon: Target, title: "Precision", desc: "Smart job matching" },
                                { icon: Award, title: "Quality", desc: "Verified credentials" },
                            ].map((item, index) => (
                                <motion.div
                                    key={item.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1, duration: 0.5 }}
                                    className="flex items-start gap-3"
                                >
                                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#0066CC]/10 to-[#00C48C]/10 flex items-center justify-center shrink-0">
                                        <item.icon className="w-5 h-5 text-[#0066CC]" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 dark:text-white">{item.title}</h4>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">{item.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Column - Visual */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="relative">
                            {/* Main Image Container */}
                            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                                <div className="aspect-square bg-gradient-to-br from-[#0066CC] to-[#00C48C] p-1">
                                    <div className="w-full h-full bg-gray-100 dark:bg-gray-800 rounded-[calc(1.5rem-4px)] flex items-center justify-center">
                                        {/* Placeholder for actual image */}
                                        <div className="text-center p-8">
                                            <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#0066CC] to-[#00C48C] flex items-center justify-center">
                                                <Heart className="w-16 h-16 text-white" />
                                            </div>
                                            <p className="text-gray-600 dark:text-gray-300 text-lg font-medium">
                                                Caring for Healthcare Careers
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Cards */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -top-6 -right-6 bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-4"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-full bg-[#00C48C]/10 flex items-center justify-center">
                                        <Users className="w-6 h-6 text-[#00C48C]" />
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-gray-900 dark:text-white">10K+</p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Job Seekers</p>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                                className="absolute -bottom-6 -left-6 bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-4"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-full bg-[#0066CC]/10 flex items-center justify-center">
                                        <Award className="w-6 h-6 text-[#0066CC]" />
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-gray-900 dark:text-white">500+</p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Hospitals</p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
