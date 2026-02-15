"use client";

import { type LucideIcon } from "lucide-react";

interface AdminStatCardProps {
    label: string;
    value: number | string;
    icon: LucideIcon;
    iconColor: string;
    iconBg: string;
}

export function AdminStatCard({ label, value, icon: Icon, iconColor, iconBg }: AdminStatCardProps) {
    return (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-4">
                <div className={`w-12 h-12 ${iconBg} rounded-lg flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${iconColor}`} />
                </div>
                <div>
                    <p className="text-2xl font-bold text-gray-900">{value}</p>
                    <p className="text-sm text-gray-500">{label}</p>
                </div>
            </div>
        </div>
    );
}
