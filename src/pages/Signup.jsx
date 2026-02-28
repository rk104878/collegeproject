import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/UI/Button';
import { Input } from '../components/UI/Input';
import { Card, CardHeader, CardTitle, CardContent } from '../components/UI/Card';
import { Briefcase, Coins } from 'lucide-react';

export function Signup() {
    const { signup, isLoading } = useAuth();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'founder'
    });
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!formData.name || !formData.email || !formData.password) {
            setError('Please fill in all fields');
            return;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        try {
            await signup(formData.name, formData.email, formData.password, formData.role);
        } catch (err) {
            setError('Failed to create account.');
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <Card className="max-w-md w-full glass shadow-2xl">
                <CardHeader className="text-center space-y-2">
                    <CardTitle className="text-3xl font-extrabold tracking-tight">Create an account</CardTitle>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        Join IdeaBridge to connect with top founders and investors
                    </p>
                </CardHeader>
                <CardContent>
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        {error && (
                            <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-3 rounded-md text-sm text-center">
                                {error}
                            </div>
                        )}

                        <div className="grid grid-cols-2 gap-4 mb-6">
                            <button
                                type="button"
                                onClick={() => setFormData({ ...formData, role: 'founder' })}
                                className={`flex flex-col items-center justify-center p-4 border rounded-lg transition-all ${formData.role === 'founder'
                                    ? 'border-primary-500 bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400 dark:border-primary-500 ring-2 ring-primary-500 ring-opacity-50'
                                    : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
                                    }`}
                            >
                                <Briefcase className="w-6 h-6 mb-2" />
                                <span className="text-sm font-medium">Founder</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setFormData({ ...formData, role: 'investor' })}
                                className={`flex flex-col items-center justify-center p-4 border rounded-lg transition-all ${formData.role === 'investor'
                                    ? 'border-primary-500 bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400 dark:border-primary-500 ring-2 ring-primary-500 ring-opacity-50'
                                    : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
                                    }`}
                            >
                                <Coins className="w-6 h-6 mb-2" />
                                <span className="text-sm font-medium">Investor / Mentor</span>
                            </button>
                        </div>

                        <Input
                            label="Full name"
                            name="name"
                            type="text"
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />

                        <Input
                            label="Email address"
                            name="email"
                            type="email"
                            placeholder="you@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                        <Input
                            label="Password"
                            name="password"
                            type="password"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />

                        <Button type="submit" className="w-full text-lg h-12" variant="gradient" isLoading={isLoading}>
                            Create account
                        </Button>

                        <div className="text-center mt-6 text-sm">
                            <span className="text-slate-500 dark:text-slate-400">Already have an account? </span>
                            <Link to="/login" className="font-medium text-primary-600 dark:text-primary-400 hover:underline">
                                Sign in
                            </Link>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
