import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Input } from '../components/UI/Input';
import { Button } from '../components/UI/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/UI/Card';

export function PostIdea() {
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const [formData, setFormData] = useState({
        businessName: '',
        founderName: '',
        industry: '',
        fundingRequired: '',
        pitch: '',
        isPrivate: false
    });

    const [errors, setErrors] = useState({});

    const validate = () => {
        const newErrors = {};
        if (!formData.businessName) newErrors.businessName = 'Business name is required';
        if (!formData.founderName) newErrors.founderName = 'Founder name is required';
        if (!formData.industry) newErrors.industry = 'Industry is required';
        if (!formData.fundingRequired) newErrors.fundingRequired = 'Funding amount is required';
        if (!formData.pitch || formData.pitch.length < 50) newErrors.pitch = 'Pitch must be at least 50 characters';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            setIsSubmitting(true);
            // Simulate API call
            setTimeout(() => {
                setIsSubmitting(false);
                setIsSuccess(true);
                setTimeout(() => {
                    navigate('/dashboard');
                }, 2000);
            }, 1500);
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
        // Clear error when user types
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: null }));
        }
    };

    if (isSuccess) {
        return (
            <div className="min-h-[80vh] flex items-center justify-center p-4">
                <div className="text-center animate-in fade-in zoom-in duration-500">
                    <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 className="w-12 h-12 text-green-600 dark:text-green-400" />
                    </div>
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Idea Submitted Successfully!</h2>
                    <p className="text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                        Your startup profile has been created. Redirecting you to your dashboard...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
            <div className="text-center mb-10">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Post Your Startup Idea</h1>
                <p className="text-lg text-slate-600 dark:text-slate-400">
                    Get in front of our curated network of investors. Provide the details below to complete your profile.
                </p>
            </div>

            <Card className="glass shadow-xl">
                <CardHeader>
                    <CardTitle>Startup Profile</CardTitle>
                    <CardDescription>All fields except privacy toggle are required.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid sm:grid-cols-2 gap-6">
                            <Input
                                label="Business Name"
                                name="businessName"
                                placeholder="e.g. Acme Corp"
                                value={formData.businessName}
                                onChange={handleChange}
                                error={errors.businessName}
                            />
                            <Input
                                label="Founder Name(s)"
                                name="founderName"
                                placeholder="Jane Doe, John Smith"
                                value={formData.founderName}
                                onChange={handleChange}
                                error={errors.founderName}
                            />
                        </div>

                        <div className="grid sm:grid-cols-2 gap-6">
                            <div className="space-y-1.5">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Industry</label>
                                <select
                                    name="industry"
                                    value={formData.industry}
                                    onChange={handleChange}
                                    className={`flex h-10 w-full rounded-md border bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-50 ${errors.industry ? 'border-red-500' : 'border-slate-300'}`}
                                >
                                    <option value="">Select an industry</option>
                                    <option value="SaaS">SaaS</option>
                                    <option value="FinTech">FinTech</option>
                                    <option value="HealthTech">HealthTech</option>
                                    <option value="EcoTech">EcoTech</option>
                                    <option value="AI/ML">AI/ML</option>
                                    <option value="EdTech">EdTech</option>
                                    <option value="E-commerce">E-commerce</option>
                                    <option value="Other">Other</option>
                                </select>
                                {errors.industry && <p className="text-sm text-red-500">{errors.industry}</p>}
                            </div>
                            <Input
                                label="Funding Required"
                                name="fundingRequired"
                                placeholder="e.g. $500k, $2M"
                                value={formData.fundingRequired}
                                onChange={handleChange}
                                error={errors.fundingRequired}
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Elevator Pitch</label>
                            <textarea
                                name="pitch"
                                rows={5}
                                placeholder="Describe your solution, target market, and traction (min 50 chars)..."
                                value={formData.pitch}
                                onChange={handleChange}
                                className={`flex w-full rounded-md border bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-50 resize-y max-h-64 ${errors.pitch ? 'border-red-500' : 'border-slate-300'}`}
                            />
                            <div className="flex justify-between items-center mt-1">
                                {errors.pitch ? (
                                    <p className="text-sm text-red-500">{errors.pitch}</p>
                                ) : (
                                    <span />
                                )}
                                <span className={`text-xs ${formData.pitch.length < 50 ? 'text-slate-500' : 'text-green-500'}`}>
                                    {formData.pitch.length} / 50 min
                                </span>
                            </div>
                        </div>

                        <div className="flex items-start bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
                            <div className="flex items-center h-5">
                                <input
                                    id="isPrivate"
                                    name="isPrivate"
                                    type="checkbox"
                                    checked={formData.isPrivate}
                                    onChange={handleChange}
                                    className="w-4 h-4 text-primary-600 bg-slate-100 border-slate-300 rounded focus:ring-primary-500 dark:focus:ring-primary-600 dark:ring-offset-slate-800 focus:ring-2 dark:bg-slate-700 dark:border-slate-600 cursor-pointer"
                                />
                            </div>
                            <div className="ml-3 text-sm">
                                <label htmlFor="isPrivate" className="font-medium text-slate-900 dark:text-white cursor-pointer">
                                    Make profile Private (Investors Only)
                                </label>
                                <p className="text-slate-500 dark:text-slate-400 mt-1">
                                    Hide your startup from public view. Only verified investors and mentors will be able to see your details.
                                </p>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            className="w-full h-12 text-lg"
                            variant="gradient"
                            isLoading={isSubmitting}
                        >
                            {!isSubmitting && <Send className="w-5 h-5 mr-2" />}
                            Submit Application
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
