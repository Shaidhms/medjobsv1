"use client";

import { CATEGORIES } from "@/lib/constants";

interface CategoryFilterProps {
    selected: string;
    onChange: (category: string) => void;
}

export function CategoryFilter({ selected, onChange }: CategoryFilterProps) {
    const allCategories = [{ value: "", label: "All" }, ...CATEGORIES];

    return (
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {allCategories.map((cat) => (
                <button
                    key={cat.value}
                    onClick={() => onChange(cat.value)}
                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                        selected === cat.value
                            ? "bg-teal-600 text-white"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                >
                    {cat.label}
                </button>
            ))}
        </div>
    );
}
