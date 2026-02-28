import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/UI/Button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/UI/Card';
import { ArrowRight, Rocket, Users, Target, CheckCircle2, Star, TrendingUp } from 'lucide-react';

export function Home() {
    const steps = [
        {
            title: 'Post Your Idea',
            description: 'Share your vision, industry, and funding requirements privately or publicly.',
            icon: <Target className="w-8 h-8 text-primary-500" />
        },
        {
            title: 'Connect with Experts',
            description: 'Get discovered by top investors and industry-leading mentors.',
            icon: <Users className="w-8 h-8 text-blue-500" />
        },
        {
            title: 'Get Funded & Grow',
            description: 'Secure capital and expert guidance to scale your startup.',
            icon: <Rocket className="w-8 h-8 text-indigo-500" />
        }
    ];

    const featuredStartups = [
        { name: 'EcoTech Solutions', category: 'Clean Energy', stage: 'Seed', description: 'AI-driven energy optimization for commercial buildings.' },
        { name: 'FinFlow', category: 'FinTech', stage: 'Series A', description: 'Cross-border B2B payments embedded in ERP systems.' },
        { name: 'HealthSync', category: 'HealthTech', stage: 'Pre-Seed', description: 'Wearable integration platform for remote patient monitoring.' },
    ];

    const testimonials = [
        { quote: "IdeaBridge connected me with my lead investor within 2 weeks of posting our seed round.", author: "Sarah J.", role: "Founder, EcoTech Solutions" },
        { quote: "As an angel investor, this platform gives me curated, high-quality deal flow perfectly matched to my thesis.", author: "Michael T.", role: "Angel Investor" },
    ];

    return (
        <div className="flex flex-col w-full">
            {/* Hero Section */}
            <section className="relative px-4 pt-24 pb-32 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full text-center">
                <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1f2937_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-medium mb-8">
                    <span className="flex h-2 w-2 rounded-full bg-primary-600 animate-pulse"></span>
                    Now accepting early-stage applications
                </div>

                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6">
                    Turn Your Idea into a <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-blue-500">
                        Funded Startup
                    </span>
                </h1>

                <p className="mt-6 text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
                    The premium platform connecting visionary founders with strategic investors, seasoned mentors, and the resources needed to scale.
                </p>

                <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Link to="/post-idea">
                        <Button size="lg" variant="gradient" className="w-full sm:w-auto group">
                            Post Your Idea
                            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </Link>
                    <Link to="/explore">
                        <Button size="lg" variant="secondary" className="w-full sm:w-auto glass">
                            Explore Startups
                        </Button>
                    </Link>
                </div>

                <div className="mt-16 flex items-center justify-center gap-8 text-slate-500 dark:text-slate-400 text-sm font-medium">
                    <div className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-green-500" /> Verified Investors</div>
                    <div className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-green-500" /> Zero Platform Fees</div>
                    <div className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-green-500" /> Private Profiles</div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">How IdeaBridge Works</h2>
                        <p className="text-slate-600 dark:text-slate-400">A streamlined process designed to cut through the noise and get your team in front of the right people.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 relative">
                        <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-primary-500/20 via-blue-500/20 to-indigo-500/20 -z-10"></div>
                        {steps.map((step, index) => (
                            <div key={index} className="flex flex-col items-center text-center p-6 glass-card rounded-2xl">
                                <div className="w-16 h-16 rounded-full bg-white dark:bg-slate-800 shadow-md flex items-center justify-center mb-6">
                                    {step.icon}
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{step.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{step.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Startups */}
            <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Trending Startups</h2>
                        <p className="text-slate-600 dark:text-slate-400">Discover high-potential ventures actively raising capital.</p>
                    </div>
                    <Link to="/explore" className="hidden sm:flex text-primary-600 dark:text-primary-400 font-medium items-center hover:underline">
                        View all <ArrowRight className="ml-1 w-4 h-4" />
                    </Link>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {featuredStartups.map((startup, i) => (
                        <Card key={i} hover className="overflow-hidden group">
                            <div className="h-2 w-full bg-gradient-to-r from-primary-500 to-blue-500"></div>
                            <CardHeader>
                                <div className="flex justify-between items-start mb-2">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-300">
                                        {startup.category}
                                    </span>
                                    <span className="flex items-center text-xs text-slate-500 font-medium">
                                        <TrendingUp className="w-3 h-3 mr-1" />
                                        {startup.stage}
                                    </span>
                                </div>
                                <CardTitle>{startup.name}</CardTitle>
                                <CardDescription className="line-clamp-2 mt-2 leading-relaxed">
                                    {startup.description}
                                </CardDescription>
                            </CardHeader>
                            <CardFooter className="pt-4 border-t border-slate-100 dark:border-slate-800">
                                <Button variant="ghost" className="w-full justify-between group-hover:bg-primary-50 dark:group-hover:bg-primary-900/20 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                    View Pitch Deck
                                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-24 bg-gradient-to-br from-primary-600 to-blue-700 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold mb-16">Trusted by Founders & Investors</h2>
                    <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        {testimonials.map((test, i) => (
                            <div key={i} className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl text-left">
                                <div className="flex gap-1 mb-4 text-yellow-400">
                                    <Star fill="currentColor" size={20} />
                                    <Star fill="currentColor" size={20} />
                                    <Star fill="currentColor" size={20} />
                                    <Star fill="currentColor" size={20} />
                                    <Star fill="currentColor" size={20} />
                                </div>
                                <p className="text-lg font-medium leading-relaxed mb-6">"{test.quote}"</p>
                                <div>
                                    <div className="font-bold">{test.author}</div>
                                    <div className="text-blue-200 text-sm">{test.role}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
