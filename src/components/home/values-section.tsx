"use client";

import { motion } from "framer-motion";
import { Shield, BadgeCheck, Zap, BarChart3 } from "lucide-react";

const values = [
    {
        icon: Shield,
        title: "Trust & Security",
        description: "Secure platform with industry-standard encryption protecting your data and career journey.",
        color: "from-blue-500 to-blue-600",
        bgColor: "bg-blue-50 dark:bg-blue-900/20",
    },
    {
        icon: BadgeCheck,
        title: "Verified Profiles",
        description: "All healthcare professionals and hospitals undergo strict verification of credentials.",
        color: "from-emerald-500 to-emerald-600",
        bgColor: "bg-emerald-50 dark:bg-emerald-900/20",
    },
    {
        icon: Zap,
        title: "Speed & Efficiency",
        description: "Quick matching algorithms connect the right candidates with the right opportunities.",
        color: "from-amber-500 to-orange-500",
        bgColor: "bg-amber-50 dark:bg-amber-900/20",
    },
    {
        icon: BarChart3,
        title: "Full Transparency",
        description: "Clear salary ranges, job requirements, and hospital information for informed decisions.",
        color: "from-purple-500 to-purple-600",
        bgColor: "bg-purple-50 dark:bg-purple-900/20",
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

export function ValuesSection() {
    return (
        <section className="py-20 lg:py-32 bg-gray-50 dark:bg-gray-800/50 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#0066CC]/5 to-transparent rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-[#00C48C]/5 to-transparent rounded-full blur-3xl" />
            </div>

            <div className="section-container relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-3xl mx-auto mb-16"
                >
                    <span className="inline-block px-4 py-2 bg-[#0066CC]/10 text-[#0066CC] rounded-full text-sm font-semibold mb-6">
                        Our Core Values
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                        Why Choose{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0066CC] to-[#00C48C]">
                            MedJobs?
                        </span>
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300">
                        We&apos;re committed to making healthcare recruitment better for everyone.
                        Here&apos;s what sets us apart from the rest.
                    </p>
                </motion.div>

                {/* Values Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {values.map((value, index) => (
                        <motion.div
                            key={value.title}
                            variants={cardVariants}
                            className="group"
                        >
                            <div className={`h-full ${value.bgColor} rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border border-transparent hover:border-white/50`}>
                                {/* Icon */}
                                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${value.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                    <value.icon className="w-7 h-7 text-white" />
                                </div>

                                {/* Content */}
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                                    {value.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                    {value.description}
                                </p>

                                {/* Index Badge */}
                                <div className="mt-6 flex items-center justify-between">
                                    <span className={`text-4xl font-bold opacity-10 bg-gradient-to-br ${value.color} bg-clip-text text-transparent`}>
                                        0{index + 1}
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
