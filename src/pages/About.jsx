import React from 'react';
import { Target, Shield, Zap, Globe2 } from 'lucide-react';

export function About() {
    const values = [
        {
            title: "Visionary Driven",
            description: "We believe great ideas can come from anywhere. We provide the platform to let them shine.",
            icon: <Target className="w-6 h-6 text-primary-500" />
        },
        {
            title: "Trust & Security",
            description: "Robust verification processes to ensure quality deal flow and protect intellectual property.",
            icon: <Shield className="w-6 h-6 text-primary-500" />
        },
        {
            title: "Frictionless Connection",
            description: "Removing the traditional gatekeepers to connect capital directly with innovation.",
            icon: <Zap className="w-6 h-6 text-primary-500" />
        },
        {
            title: "Global Reach",
            description: "A borderless network of founders, mentors, and investors across the tech ecosystem.",
            icon: <Globe2 className="w-6 h-6 text-primary-500" />
        }
    ];

    return (
        <div className="w-full">
            {/* Header */}
            <section className="pt-24 pb-16 px-4 text-center max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6">
                    Bridging the gap between <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-blue-500">
                        Vision and Execution
                    </span>
                </h1>
                <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mt-6">
                    IdeaBridge was founded on a simple premise: raising capital and finding mentorship shouldn't depend solely on your warm network. We're democratizing access to startup funding.
                </p>
            </section>

            {/* Main Image / Graphic */}
            <section className="px-4 max-w-6xl mx-auto mb-24">
                <div className="aspect-video rounded-3xl overflow-hidden glass shadow-2xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 flex items-center justify-center p-12">
                    <div className="text-center">
                        <h2 className="text-3xl md:text-5xl font-black text-slate-300 dark:text-slate-700 uppercase tracking-widest mb-4">IdeaBridge</h2>
                        <div className="h-2 w-32 mx-auto bg-gradient-to-r from-primary-500 to-blue-500 rounded-full"></div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Our Core Values</h2>
                        <p className="text-slate-600 dark:text-slate-400">The principles that guide everything we build.</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((v, i) => (
                            <div key={i} className="glass-card p-6 rounded-2xl">
                                <div className="w-12 h-12 rounded-lg bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center mb-6">
                                    {v.icon}
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{v.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{v.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-slate-800">
                    <div className="py-8 md:py-0">
                        <div className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-blue-500 mb-2">$500M+</div>
                        <div className="text-slate-600 dark:text-slate-400 font-medium">Capital Facilitated</div>
                    </div>
                    <div className="py-8 md:py-0">
                        <div className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-blue-500 mb-2">10k+</div>
                        <div className="text-slate-600 dark:text-slate-400 font-medium">Active Founders</div>
                    </div>
                    <div className="py-8 md:py-0">
                        <div className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-blue-500 mb-2">2,500+</div>
                        <div className="text-slate-600 dark:text-slate-400 font-medium">Verified Investors</div>
                    </div>
                </div>
            </section>
        </div>
    );
}
