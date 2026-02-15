import Link from "next/link";
import { Plus, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300">
            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="flex flex-col items-center justify-center text-center">
                    {/* Logo & Description */}
                    <Link href="/" className="flex items-center gap-2 mb-4">
                        <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center">
                            <Plus className="w-6 h-6 text-white" strokeWidth={3} />
                        </div>
                        <span className="text-3xl font-bold text-white">
                            <span className="text-teal-400">Med</span>jobs
                        </span>
                    </Link>

                    {/* Social Links */}
                    <div className="flex gap-4 mb-8 mt-4">
                        <a href="https://www.facebook.com/medjobs2020" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-teal-600 transition-colors" title="Facebook">
                            <Facebook className="w-5 h-5" />
                        </a>
                        <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-teal-600 transition-colors" title="Instagram">
                            <Instagram className="w-5 h-5" />
                        </a>
                        <a href="https://youtube.com/@medjobsindia?si=6heIUlr9D18PY_WW" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-teal-600 transition-colors" title="YouTube">
                            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
                        </a>
                        <a href="https://x.com/Medjobs3" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-teal-600 transition-colors" title="X (Twitter)">
                            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" /></svg>
                        </a>
                    </div>

                    {/* Community Link */}
                    <div className="mb-8">
                        <a
                            href="https://chat.whatsapp.com/K2WAUVxWoPEEskC9DVQUL9"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-full font-semibold transition-colors"
                        >
                            Join Our Community on WhatsApp
                        </a>
                    </div>

                    {/* Bottom Bar */}
                    <div className="border-t border-gray-800 w-full pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
                        <p>© 2026 MedJobs. All rights reserved.</p>
                        <div className="flex gap-6 mt-4 md:mt-0">
                            <Link href="/terms" className="hover:text-teal-400 transition-colors">Terms and Condition</Link>
                            <Link href="/privacy" className="hover:text-teal-400 transition-colors">Privacy Policy</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
