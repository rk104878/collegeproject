import React from 'react';
import { Button } from '../components/UI/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/UI/Card';
import { Briefcase, Clock, MessageSquare, Linkedin } from 'lucide-react';

export function Mentors() {
    const mentors = [
        {
            id: 1,
            name: "Alexandra Chen",
            role: "Ex-VP Product at Stripe",
            expertise: ["FinTech", "Product Strategy", "B2B SaaS"],
            experience: "15+ years",
            image: "https://ui-avatars.com/api/?name=Alexandra+Chen&background=0D8ABC&color=fff&size=200",
            description: "Helping early-stage founders find product-market fit and design scalable monetization strategies."
        },
        {
            id: 2,
            name: "Marcus Johnson",
            role: "Partner at Catalyst Ventures",
            expertise: ["Fundraising", "Go-to-Market", "Enterprise"],
            experience: "20+ years",
            image: "https://ui-avatars.com/api/?name=Marcus+Johnson&background=1D4ED8&color=fff&size=200",
            description: "Former founder with 2 exits. Now investing in and advising B2B software companies at the Seed stages."
        },
        {
            id: 3,
            name: "Elena Rodriguez",
            role: "Director of Engineering, Google",
            expertise: ["AI/ML", "Scaling Infrastructure", "Team Building"],
            experience: "12+ years",
            image: "https://ui-avatars.com/api/?name=Elena+Rodriguez&background=059669&color=fff&size=200",
            description: "Advising technical founders on architecture decisions and how to hire their first 10 engineers."
        },
        {
            id: 4,
            name: "David Kim",
            role: "2x YC Founder",
            expertise: ["Growth", "Consumer", "Marketplaces"],
            experience: "8+ years",
            image: "https://ui-avatars.com/api/?name=David+Kim&background=7C3AED&color=fff&size=200",
            description: "Specializing in zero-to-one growth strategies, user acquisition loops, and community building."
        },
        {
            id: 5,
            name: "Sarah Jenkins",
            role: "CMO at HubSpot",
            expertise: ["Marketing", "Brand", "Content Strategy"],
            experience: "18+ years",
            image: "https://ui-avatars.com/api/?name=Sarah+Jenkins&background=DB2777&color=fff&size=200",
            description: "Building powerful category-defining brands and scalable inbound marketing engines."
        },
        {
            id: 6,
            name: "Tom Harris",
            role: "Ex-CFO at Shopify",
            expertise: ["Financial Modeling", "Pricing", "Operations"],
            experience: "25+ years",
            image: "https://ui-avatars.com/api/?name=Tom+Harris&background=EA580C&color=fff&size=200",
            description: "Helping founders understand their unit economics, build financial models, and structure their operations."
        },
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mb-6">Expert Mentorship</h1>
                <p className="text-lg text-slate-600 dark:text-slate-400">
                    Connect with industry veterans who have been in your shoes. Get guidance on product, growth, fundraising, and more.
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {mentors.map((mentor) => (
                    <Card key={mentor.id} hover className="glass-card flex flex-col group relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                            <a href="#" className="text-slate-400 hover:text-blue-500"><Linkedin className="w-5 h-5" /></a>
                        </div>
                        <CardHeader className="text-center mt-4">
                            <img
                                src={mentor.image}
                                alt={mentor.name}
                                className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-white dark:border-slate-800 shadow-md transform group-hover:scale-110 transition-transform duration-300"
                            />
                            <CardTitle className="mb-1">{mentor.name}</CardTitle>
                            <div className="text-primary-600 dark:text-primary-400 font-medium text-sm mb-4">
                                {mentor.role}
                            </div>
                            <CardDescription className="text-sm leading-relaxed mb-4">
                                {mentor.description}
                            </CardDescription>

                            <div className="flex flex-wrap gap-2 justify-center mb-4">
                                {mentor.expertise.map(skill => (
                                    <span key={skill} className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-1 rounded text-xs">
                                        {skill}
                                    </span>
                                ))}
                            </div>

                            <div className="flex items-center justify-center gap-4 text-xs text-slate-500 font-medium pb-2 border-b border-slate-100 dark:border-slate-800/80">
                                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {mentor.experience}</span>
                                <span className="flex items-center gap-1"><Briefcase className="w-3.5 h-3.5" /> Active</span>
                            </div>
                        </CardHeader>
                        <div className="flex-grow"></div>
                        <CardFooter className="pt-2">
                            <Button className="w-full flex justify-center gap-2 group-hover:bg-primary-700">
                                <MessageSquare className="w-4 h-4" />
                                Request Intro
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>

            <div className="mt-16 bg-primary-50 dark:bg-primary-900/20 rounded-2xl p-8 text-center border border-primary-100 dark:border-primary-800/30">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Want to become a mentor?</h3>
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-6">
                    Give back to the ecosystem and get early access to promising startups. We are continually looking for experienced operators and investors.
                </p>
                <Button variant="outline">Apply as Mentor</Button>
            </div>
        </div>
    );
}
