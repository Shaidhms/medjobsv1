"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Users, Building2, Briefcase, TrendingUp } from "lucide-react";

const stats = [
    {
        icon: Users,
        value: 10000,
        suffix: "+",
        label: "Job Seekers",
        description: "Healthcare professionals registered",
    },
    {
        icon: Building2,
        value: 500,
        suffix: "+",
        label: "Hospitals",
        description: "Partner healthcare institutions",
    },
    {
        icon: Briefcase,
        value: 5000,
        suffix: "+",
        label: "Active Jobs",
        description: "Open positions available",
    },
    {
        icon: TrendingUp,
        value: 95,
        suffix: "%",
        label: "Success Rate",
        description: "Successful placements",
    },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (isInView) {
            const duration = 2000;
            const steps = 60;
            const stepValue = value / steps;
            let current = 0;

            const timer = setInterval(() => {
                current += stepValue;
                if (current >= value) {
                    setCount(value);
                    clearInterval(timer);
                } else {
                    setCount(Math.floor(current));
                }
            }, duration / steps);

            return () => clearInterval(timer);
        }
    }, [isInView, value]);

    return (
        <span ref={ref}>
            {count.toLocaleString()}
            {suffix}
        </span>
    );
}

export function StatsSection() {
    return (
        <section className="py-20 lg:py-24 bg-gradient-to-br from-[#0066CC] via-[#004A99] to-[#003D7A] relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-full h-full"
                        style={{
                            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                            backgroundSize: '40px 40px'
                        }}
                    />
                </div>
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
                <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#00C48C]/10 rounded-full blur-3xl" />
            </div>

            <div className="section-container relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                        Our Impact in Numbers
                    </h2>
                    <p className="text-lg text-white/70 max-w-2xl mx-auto">
                        Join thousands of healthcare professionals who have found their perfect career match through MedJobs.
                    </p>
                </motion.div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            className="group"
                        >
                            <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-6 lg:p-8 text-center border border-white/10 hover:bg-white/15 transition-all duration-300">
                                {/* Icon */}
                                <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <stat.icon className="w-8 h-8 text-white" />
                                </div>

                                {/* Value */}
                                <div className="text-4xl lg:text-5xl font-bold text-white mb-2">
                                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                                </div>

                                {/* Label */}
                                <h3 className="text-xl font-semibold text-white mb-1">
                                    {stat.label}
                                </h3>

                                {/* Description */}
                                <p className="text-white/60 text-sm">
                                    {stat.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
