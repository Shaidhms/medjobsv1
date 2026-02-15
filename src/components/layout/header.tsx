"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Plus, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isLoginDropdownOpen, setIsLoginDropdownOpen] = useState(false);

    return (
        <header className="bg-white sticky top-0 z-50 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-white border-2 border-teal-500 rounded-lg flex items-center justify-center">
                            <Plus className="w-6 h-6 text-teal-500" strokeWidth={3} />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xl font-bold leading-tight">
                                <span className="text-teal-600">Med</span>
                                <span className="text-gray-900">jobs</span>
                            </span>
                            <span className="text-[9px] text-gray-500 -mt-0.5 tracking-wide">Building Careers in Healthcare...</span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8">
                        <Link href="/job-seekers" className="text-gray-700 hover:text-teal-600 font-medium text-sm">
                            Find Jobs
                        </Link>
                        <Link href="/employers" className="text-gray-700 hover:text-teal-600 font-medium text-sm">
                            For Employers
                        </Link>
                        <Link href="/community" className="text-gray-700 hover:text-teal-600 font-medium text-sm">
                            Community
                        </Link>
                        <Link href="/about" className="text-gray-700 hover:text-teal-600 font-medium text-sm">
                            About
                        </Link>
                    </nav>

                    {/* Desktop Auth */}
                    <div className="hidden md:flex items-center gap-3">
                        {/* Login Button */}
                        <div className="relative">
                            <button
                                onClick={() => setIsLoginDropdownOpen(!isLoginDropdownOpen)}
                                onBlur={() => setTimeout(() => setIsLoginDropdownOpen(false), 150)}
                                className="px-5 py-2 border-2 border-gray-800 text-gray-800 rounded-full font-medium text-sm hover:bg-gray-800 hover:text-white transition-colors flex items-center gap-1"
                            >
                                Login
                                <ChevronDown className="w-4 h-4" />
                            </button>

                            {isLoginDropdownOpen && (
                                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                                    <Link
                                        href="/login/professional"
                                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-teal-50 hover:text-teal-600"
                                    >
                                        As Professional
                                    </Link>
                                    <Link
                                        href="/login/employer"
                                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-teal-50 hover:text-teal-600"
                                    >
                                        As Employer
                                    </Link>
                                </div>
                            )}
                        </div>

                        <Link href="/register">
                            <Button className="bg-teal-600 hover:bg-teal-700 text-white font-medium px-5 rounded-full">
                                Sign Up
                            </Button>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-gray-600"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100">
                    <div className="px-4 py-4 space-y-2">
                        <Link href="/job-seekers" className="block px-4 py-3 text-gray-700 font-medium rounded-lg hover:bg-gray-50">
                            Find Jobs
                        </Link>
                        <Link href="/employers" className="block px-4 py-3 text-gray-700 font-medium rounded-lg hover:bg-gray-50">
                            Employers
                        </Link>
                        <Link href="/community" className="block px-4 py-3 text-gray-700 font-medium rounded-lg hover:bg-gray-50">
                            Community
                        </Link>
                        <div className="pt-4 border-t border-gray-100 space-y-2">
                            <Link href="/login/professional" className="block px-4 py-3 text-gray-700 font-medium rounded-lg hover:bg-gray-50">
                                Login as Professional
                            </Link>
                            <Link href="/login/employer" className="block px-4 py-3 text-gray-700 font-medium rounded-lg hover:bg-gray-50">
                                Login as Employer
                            </Link>
                            <Link href="/register">
                                <Button className="w-full bg-teal-600 hover:bg-teal-700 mt-2 rounded-full">
                                    Sign Up
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
