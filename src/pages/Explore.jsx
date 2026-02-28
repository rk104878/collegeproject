import React, { useState } from 'react';
import { Search, Filter, TrendingUp, Mail } from 'lucide-react';
import { Input } from '../components/UI/Input';
import { Button } from '../components/UI/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/UI/Card';

export function Explore() {
    const categories = ['All', 'SaaS', 'FinTech', 'HealthTech', 'EcoTech', 'AI/ML', 'EdTech'];
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    const allStartups = [
        { id: 1, name: 'EcoTech Solutions', category: 'EcoTech', stage: 'Seed', description: 'AI-driven energy optimization for commercial buildings. Reducing carbon footprint by 30%.', raising: '$1.5M' },
        { id: 2, name: 'FinFlow', category: 'FinTech', stage: 'Series A', description: 'Cross-border B2B payments embedded in ERP systems.', raising: '$5M' },
        { id: 3, name: 'HealthSync', category: 'HealthTech', stage: 'Pre-Seed', description: 'Wearable integration platform for remote patient monitoring.', raising: '$500k' },
        { id: 4, name: 'TensorOps', category: 'AI/ML', stage: 'Seed', description: 'MLOps platform simplifying model deployment for enterprise teams.', raising: '$2M' },
        { id: 5, name: 'LearnLoop', category: 'EdTech', stage: 'Series B', description: 'Personalized curriculum generation for K-12 using LLMs.', raising: '$12M' },
        { id: 6, name: 'NexusHR', category: 'SaaS', stage: 'Seed', description: 'Automated compliance and payroll for remote, global teams.', raising: '$1.2M' },
    ];

    const filtered = allStartups.filter(s => {
        const matchCat = activeCategory === 'All' || s.category === activeCategory;
        const matchSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCat && matchSearch;
    });

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
                <div>
                    <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Explore Startups</h1>
                    <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl">
                        Discover the next big thing. Filter by industry, stage, and find the perfect addition to your portfolio.
                    </p>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto">
                    <div className="relative w-full md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                        <Input
                            placeholder="Search companies..."
                            className="pl-9"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <Button variant="outline" className="shrink-0 flex gap-2">
                        <Filter className="w-4 h-4" />
                        Filters
                    </Button>
                </div>
            </div>

            {/* Categories */}
            <div className="flex overflow-x-auto pb-4 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0 gap-2 hide-scrollbar">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeCategory === cat
                                ? 'bg-primary-600 text-white shadow-md'
                                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Grid */}
            {filtered.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map((startup) => (
                        <Card key={startup.id} hover className="flex flex-col h-full bg-white/50 backdrop-blur-sm dark:bg-slate-900/50">
                            <CardHeader>
                                <div className="flex justify-between items-start mb-4">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300">
                                        {startup.category}
                                    </span>
                                    <div className="text-right">
                                        <span className="block text-xs text-slate-500 font-medium tracking-wider uppercase mb-1">Raising</span>
                                        <span className="text-sm font-bold text-green-600 dark:text-green-400">{startup.raising}</span>
                                    </div>
                                </div>
                                <CardTitle className="text-xl">{startup.name}</CardTitle>
                                <div className="flex items-center mt-2 text-sm text-primary-600 dark:text-primary-400 font-medium">
                                    <TrendingUp className="w-4 h-4 mr-1.5" />
                                    {startup.stage}
                                </div>
                                <CardDescription className="mt-4 text-base leading-relaxed flex-grow">
                                    {startup.description}
                                </CardDescription>
                            </CardHeader>
                            <div className="flex-grow"></div>
                            <CardFooter className="pt-4 border-t border-slate-100 dark:border-slate-800/80">
                                <Button variant="secondary" className="w-full flex justify-center gap-2">
                                    <Mail className="w-4 h-4" />
                                    Contact Founder
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            ) : (
                <div className="py-24 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 mb-4">
                        <Search className="w-8 h-8 text-slate-400" />
                    </div>
                    <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">No startups found</h3>
                    <p className="text-slate-500 dark:text-slate-400">Try adjusting your filters or search query.</p>
                    <Button variant="outline" className="mt-6" onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}>
                        Clear Filters
                    </Button>
                </div>
            )}
        </div>
    );
}
