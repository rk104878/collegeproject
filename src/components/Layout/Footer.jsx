import React from 'react';
import { Link } from 'react-router-dom';
import { Lightbulb, Twitter, Linkedin, Github, Mail } from 'lucide-react';

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-8">

                    {/* Brand Info */}
                    <div className="md:col-span-1 space-y-6">
                        <Link to="/" className="flex items-center gap-2 group w-fit">
                            <div className="bg-gradient-to-br from-primary-500 to-blue-600 text-white p-2 rounded-xl shadow-md">
                                <Lightbulb size={20} />
                            </div>
                            <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">
                                IdeaBridge
                            </span>
                        </Link>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                            Where bright ideas meet the right resources. We connect innovative founders with visionary investors and experienced mentors.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-slate-400 hover:text-primary-500 transition-colors">
                                <Twitter size={20} />
                            </a>
                            <a href="#" className="text-slate-400 hover:text-primary-700 transition-colors">
                                <Linkedin size={20} />
                            </a>
                            <a href="#" className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                                <Github size={20} />
                            </a>
                            <a href="#" className="text-slate-400 hover:text-primary-500 transition-colors">
                                <Mail size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h4 className="font-semibold text-slate-900 dark:text-white">Platform</h4>
                        <ul className="space-y-3 text-sm">
                            <li><Link to="/explore" className="text-slate-600 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors">Explore Startups</Link></li>
                            <li><Link to="/mentors" className="text-slate-600 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors">Find Mentors</Link></li>
                            <li><Link to="/post-idea" className="text-slate-600 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors">Post Your Idea</Link></li>
                            <li><Link to="/dashboard" className="text-slate-600 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors">Dashboard</Link></li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div className="space-y-4">
                        <h4 className="font-semibold text-slate-900 dark:text-white">Company</h4>
                        <ul className="space-y-3 text-sm">
                            <li><Link to="/about" className="text-slate-600 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors">About Us</Link></li>
                            <li><a href="#" className="text-slate-600 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors">Careers</a></li>
                            <li><a href="#" className="text-slate-600 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors">Blog</a></li>
                            <li><a href="#" className="text-slate-600 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div className="space-y-4">
                        <h4 className="font-semibold text-slate-900 dark:text-white">Legal</h4>
                        <ul className="space-y-3 text-sm">
                            <li><a href="#" className="text-slate-600 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="text-slate-600 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="text-slate-600 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors">Cookie Guidelines</a></li>
                        </ul>
                    </div>

                </div>

                <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        &copy; {currentYear} IdeaBridge. All rights reserved.
                    </p>
                    <div className="flex gap-4 text-sm text-slate-500 dark:text-slate-400">
                        <span>Made with precision for visionary founders.</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
