import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    Lightbulb,
    Menu,
    X,
    Sun,
    Moon,
    UserCircle
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../UI/Button';
import { cn } from '../../utils/cn';

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const { isDarkMode, toggleTheme } = useTheme();
    const { user, logout, isAuthenticated } = useAuth();
    const location = useLocation();

    const navigation = [
        { name: 'Home', href: '/' },
        { name: 'About', href: '/about' },
        { name: 'Explore Startups', href: '/explore' },
        { name: 'Mentors', href: '/mentors' },
    ];

    const closeMenu = () => setIsOpen(false);

    return (
        <nav className="sticky top-0 z-50 w-full glass">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link to="/" className="flex items-center gap-2 group">
                            <div className="bg-gradient-to-br from-primary-500 to-blue-600 text-white p-2 rounded-xl shadow-lg group-hover:scale-105 transition-transform">
                                <Lightbulb size={24} />
                            </div>
                            <span className="font-bold text-2xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300">
                                IdeaBridge
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex md:items-center md:space-x-8">
                        {navigation.map((item) => {
                            const isActive = location.pathname === item.href;
                            return (
                                <Link
                                    key={item.name}
                                    to={item.href}
                                    className={cn(
                                        'text-sm font-medium transition-colors hover:text-primary-600 dark:hover:text-primary-400',
                                        isActive
                                            ? 'text-primary-600 dark:text-primary-400'
                                            : 'text-slate-600 dark:text-slate-300'
                                    )}
                                >
                                    {item.name}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Desktop Right items */}
                    <div className="hidden md:flex items-center space-x-4">
                        <button
                            onClick={toggleTheme}
                            className="p-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                            aria-label="Toggle dark mode"
                        >
                            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                        </button>

                        {isAuthenticated ? (
                            <div className="flex items-center gap-4">
                                <Link to="/post-idea">
                                    <Button variant="outline" size="sm">Post Idea</Button>
                                </Link>
                                <Link to="/dashboard" className="flex items-center gap-2 text-slate-700 dark:text-slate-200 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                                    <UserCircle size={24} />
                                    <span className="text-sm font-medium">{user?.name?.split(' ')[0]}</span>
                                </Link>
                            </div>
                        ) : (
                            <div className="flex items-center gap-3">
                                <Link to="/login">
                                    <Button variant="ghost" size="sm">Log in</Button>
                                </Link>
                                <Link to="/signup">
                                    <Button variant="gradient" size="sm">Sign up</Button>
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <div className="flex items-center md:hidden space-x-4">
                        <button
                            onClick={toggleTheme}
                            className="p-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                        >
                            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 p-2"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <div className="md:hidden glass absolute top-20 left-0 w-full border-b border-white/20 dark:border-slate-800/50 shadow-lg">
                    <div className="px-4 pt-2 pb-6 space-y-2">
                        {navigation.map((item) => (
                            <Link
                                key={item.name}
                                to={item.href}
                                onClick={closeMenu}
                                className={cn(
                                    'block px-3 py-2 rounded-md text-base font-medium',
                                    location.pathname === item.href
                                        ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                                )}
                            >
                                {item.name}
                            </Link>
                        ))}

                        <div className="pt-4 mt-2 border-t border-slate-200 dark:border-slate-700">
                            {isAuthenticated ? (
                                <div className="space-y-3">
                                    <Link
                                        to="/dashboard"
                                        onClick={closeMenu}
                                        className="flex items-center gap-3 px-3 py-2 text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-md"
                                    >
                                        <UserCircle size={20} />
                                        My Dashboard
                                    </Link>
                                    <Link to="/post-idea" onClick={closeMenu} className="block w-full">
                                        <Button variant="outline" className="w-full justify-center">Post an Idea</Button>
                                    </Link>
                                    <Button
                                        variant="ghost"
                                        className="w-full justify-start px-3 text-red-500 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20"
                                        onClick={() => {
                                            logout();
                                            closeMenu();
                                        }}
                                    >
                                        Log out
                                    </Button>
                                </div>
                            ) : (
                                <div className="grid grid-cols-2 gap-4 px-3">
                                    <Link to="/login" onClick={closeMenu} className="w-full">
                                        <Button variant="outline" className="w-full">Log in</Button>
                                    </Link>
                                    <Link to="/signup" onClick={closeMenu} className="w-full">
                                        <Button variant="gradient" className="w-full">Sign up</Button>
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
