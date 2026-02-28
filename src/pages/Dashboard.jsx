import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/UI/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/UI/Card';
import { LayoutDashboard, MessageSquare, Bookmark, Settings, LogOut, CheckCircle2 } from 'lucide-react';

export function Dashboard() {
    const { user, logout, isAuthenticated } = useAuth();
    const [activeTab, setActiveTab] = useState('overview');

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    const isFounder = user?.role === 'founder';

    const Navigation = () => (
        <div className="w-full md:w-64 space-y-2 mb-8 md:mb-0 md:mr-8 border-r md:border-transparent dark:border-slate-800 pr-4">
            <button
                onClick={() => setActiveTab('overview')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'overview'
                    ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400 font-medium'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
            >
                <LayoutDashboard className="w-5 h-5" /> Overview
            </button>

            {!isFounder && (
                <button
                    onClick={() => setActiveTab('saved')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'saved'
                        ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400 font-medium'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                        }`}
                >
                    <Bookmark className="w-5 h-5" /> Saved Startups
                </button>
            )}

            <button
                onClick={() => setActiveTab('messages')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'messages'
                    ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400 font-medium'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
            >
                <MessageSquare className="w-5 h-5" /> Messages
                <span className="ml-auto bg-primary-600 text-white text-xs px-2 py-0.5 rounded-full">3</span>
            </button>

            <button
                onClick={() => setActiveTab('settings')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'settings'
                    ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400 font-medium'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
            >
                <Settings className="w-5 h-5" /> Settings
            </button>

            <div className="pt-8 border-t border-slate-200 dark:border-slate-800 mt-8">
                <button
                    onClick={logout}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                >
                    <LogOut className="w-5 h-5" /> Sign Out
                </button>
            </div>
        </div>
    );

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Welcome back, {user?.name}</h1>
                <p className="text-slate-600 dark:text-slate-400 capitalize">{user?.role} Account</p>
            </div>

            <div className="flex flex-col md:flex-row">
                <Navigation />

                <div className="flex-1">
                    {activeTab === 'overview' && (
                        <div className="space-y-6">
                            {/* Stats Row */}
                            <div className="grid sm:grid-cols-3 gap-6">
                                <Card className="glass-card">
                                    <CardContent className="p-6">
                                        <h3 className="text-sm font-medium text-slate-500 mb-1">Profile Views</h3>
                                        <div className="text-3xl font-bold text-slate-900 dark:text-white">124</div>
                                        <div className="text-sm text-green-500 mt-2 flex items-center gap-1">
                                            <TrendingUp className="w-4 h-4" /> +12% this week
                                        </div>
                                    </CardContent>
                                </Card>
                                <Card className="glass-card">
                                    <CardContent className="p-6">
                                        <h3 className="text-sm font-medium text-slate-500 mb-1">Messages</h3>
                                        <div className="text-3xl font-bold text-slate-900 dark:text-white">8</div>
                                        <div className="text-sm text-slate-500 mt-2">3 unread</div>
                                    </CardContent>
                                </Card>
                                <Card className="glass-card">
                                    <CardContent className="p-6">
                                        <h3 className="text-sm font-medium text-slate-500 mb-1">Profile Completion</h3>
                                        <div className="text-3xl font-bold text-slate-900 dark:text-white">85%</div>
                                        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5 mt-3">
                                            <div className="bg-primary-600 h-1.5 rounded-full" style={{ width: '85%' }}></div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>

                            {/* Main Content Area */}
                            {isFounder ? (
                                <Card className="glass-card">
                                    <CardHeader>
                                        <CardTitle>Your Active Postings</CardTitle>
                                        <CardDescription>Startups you are currently raising for</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="border border-slate-200 dark:border-slate-800 rounded-lg p-6 bg-slate-50 dark:bg-slate-900/50 flex flex-col sm:flex-row items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-primary-100 text-primary-600 dark:bg-primary-900/30 rounded-xl flex items-center justify-center font-bold text-xl">
                                                    W
                                                </div>
                                                <div>
                                                    <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                                        WebFlow AI <CheckCircle2 className="w-4 h-4 text-green-500" />
                                                    </h4>
                                                    <p className="text-sm text-slate-500">Seed Round • $1.2M Target</p>
                                                </div>
                                            </div>
                                            <div className="mt-4 sm:mt-0 flex gap-3">
                                                <Button variant="outline" size="sm">Edit</Button>
                                                <Button size="sm">View Insights</Button>
                                            </div>
                                        </div>

                                        <div className="mt-6 text-center">
                                            <Button variant="outline" className="border-dashed w-full h-24 text-slate-500 hover:text-primary-600 hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/10">
                                                + Post Another Idea
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            ) : (
                                <Card className="glass-card">
                                    <CardHeader>
                                        <CardTitle>Recommended For You</CardTitle>
                                        <CardDescription>Based on your investment thesis</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-4">
                                            {[1, 2].map((i) => (
                                                <div key={i} className="border border-slate-200 dark:border-slate-800 rounded-lg p-4 bg-white dark:bg-slate-900 flex justify-between items-center group hover:border-primary-500 transition-colors">
                                                    <div>
                                                        <span className="text-xs font-semibold text-primary-600 mb-1 block">FinTech • Seed</span>
                                                        <h4 className="font-bold text-slate-900 dark:text-white">PayStruct</h4>
                                                        <p className="text-sm text-slate-500 line-clamp-1">Infrastructure for cross-border payroll.</p>
                                                    </div>
                                                    <Button variant="ghost" size="sm">View</Button>
                                                </div>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            )}
                        </div>
                    )}

                    {activeTab === 'messages' && (
                        <Card className="glass-card min-h-[400px] flex items-center justify-center">
                            <div className="text-center text-slate-500">
                                <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-50" />
                                <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">Message Center</h3>
                                <p>Connect with founders and investors here.</p>
                            </div>
                        </Card>
                    )}

                    {/* Add other tabs content as needed */}
                </div>
            </div>
        </div>
    );
}

// Simple Mock TrendingUp Icon for Dashboard if not exported above
function TrendingUp(props) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
            <polyline points="16 7 22 7 22 13" />
        </svg>
    );
}
