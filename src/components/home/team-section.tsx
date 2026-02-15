"use client";

import { motion } from "framer-motion";
import { Linkedin, Twitter } from "lucide-react";

const team = [
    {
        name: "Dr. Priya Sharma",
        role: "CEO & Co-Founder",
        bio: "Former Head of HR at Apollo Hospitals with 15+ years in healthcare recruitment.",
        image: "/images/team/priya.jpg",
        linkedin: "#",
        twitter: "#",
    },
    {
        name: "Rajesh Kumar",
        role: "CTO",
        bio: "Ex-Google engineer passionate about using technology to improve healthcare access.",
        image: "/images/team/rajesh.jpg",
        linkedin: "#",
        twitter: "#",
    },
    {
        name: "Dr. Anita Patel",
        role: "Chief Medical Officer",
        bio: "Practicing physician and healthcare policy expert ensuring quality standards.",
        image: "/images/team/anita.jpg",
        linkedin: "#",
        twitter: "#",
    },
    {
        name: "Vikram Singh",
        role: "Head of Operations",
        bio: "MBA from IIM Ahmedabad, scaling operations across 25+ Indian cities.",
        image: "/images/team/vikram.jpg",
        linkedin: "#",
        twitter: "#",
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: [0.25, 0.46, 0.45, 0.94] as const,
        },
    },
};

export function TeamSection() {
    return (
        <section className="py-20 lg:py-32 bg-white dark:bg-gray-900 overflow-hidden">
            <div className="section-container">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-3xl mx-auto mb-16"
                >
                    <span className="inline-block px-4 py-2 bg-[#0066CC]/10 text-[#0066CC] rounded-full text-sm font-semibold mb-6">
                        Meet Our Team
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                        The People Behind{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0066CC] to-[#00C48C]">
                            MedJobs
                        </span>
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300">
                        A passionate team of healthcare and technology experts committed to transforming medical recruitment in India.
                    </p>
                </motion.div>

                {/* Team Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                    {team.map((member) => (
                        <motion.div
                            key={member.name}
                            variants={cardVariants}
                            className="group"
                        >
                            <div className="relative bg-gray-50 dark:bg-gray-800 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                                {/* Image Container */}
                                <div className="relative aspect-square bg-gradient-to-br from-[#0066CC] to-[#00C48C] p-1">
                                    <div className="w-full h-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                                        {/* Placeholder Avatar */}
                                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#0066CC] to-[#00C48C] flex items-center justify-center text-white text-3xl font-bold">
                                            {member.name.split(" ").map(n => n[0]).join("")}
                                        </div>
                                    </div>

                                    {/* Overlay on Hover */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                                        <div className="flex gap-3">
                                            <a
                                                href={member.linkedin}
                                                className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
                                                aria-label={`${member.name} LinkedIn`}
                                            >
                                                <Linkedin className="w-5 h-5" />
                                            </a>
                                            <a
                                                href={member.twitter}
                                                className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
                                                aria-label={`${member.name} Twitter`}
                                            >
                                                <Twitter className="w-5 h-5" />
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                                        {member.name}
                                    </h3>
                                    <p className="text-[#0066CC] font-medium text-sm mb-3">
                                        {member.role}
                                    </p>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                                        {member.bio}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
