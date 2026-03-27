import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { ThemeToggle } from './ThemeToggle';
import { useAuth } from '../context/AuthContext';
import { LogOut, Calendar, LayoutDashboard } from 'lucide-react';
import { cn } from '../utils/cn';

export const Layout = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navLinks = [
        { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { to: '/book', label: 'New Booking', icon: Calendar },
    ];

    return (
        <div className="min-h-screen flex flex-col transition-colors duration-200">
            <header className="sticky top-0 z-50 glass border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center space-x-4">
                            <Link to="/" className="flex items-center space-x-2">
                                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                                    <span className="text-white font-bold text-xl leading-none">Q</span>
                                </div>
                                <span className="font-bold text-xl text-slate-900 dark:text-white hidden sm:block">
                                    SmartQueue
                                </span>
                            </Link>
                        </div>

                        <div className="flex items-center space-x-4">
                            {user && (
                                <nav className="hidden md:flex space-x-8 mr-4">
                                    {navLinks.map(({ to, label, icon: Icon }) => (
                                        <Link
                                            key={to}
                                            to={to}
                                            className={cn(
                                                "flex items-center space-x-1 text-sm font-medium transition-colors",
                                                location.pathname.startsWith(to)
                                                    ? "text-indigo-600 dark:text-indigo-400"
                                                    : "text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                                            )}
                                        >
                                            <Icon className="w-4 h-4" />
                                            <span>{label}</span>
                                        </Link>
                                    ))}
                                </nav>
                            )}

                            <ThemeToggle />

                            {user ? (
                                <div className="flex items-center space-x-4">
                                    <div className="text-sm hidden sm:block">
                                        <span className="text-slate-500 dark:text-slate-400">Welcome, </span>
                                        <span className="font-medium text-slate-900 dark:text-white">{user.name}</span>
                                    </div>
                                    <button
                                        onClick={handleLogout}
                                        className="p-2 rounded-full text-slate-600 hover:bg-red-50 hover:text-red-600 dark:text-slate-400 dark:hover:bg-red-900/20 dark:hover:text-red-400 transition-colors"
                                        title="Logout"
                                    >
                                        <LogOut className="w-5 h-5" />
                                    </button>
                                </div>
                            ) : (
                                <div className="flex space-x-2">
                                    <Link to="/login" className="btn btn-secondary text-sm">
                                        Log in
                                    </Link>
                                    <Link to="/signup" className="btn btn-primary text-sm hidden sm:inline-flex">
                                        Sign up
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </header>

            <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in-up">
                <Outlet />
            </main>

            <footer className="mt-auto py-6 border-t border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500 dark:text-slate-400">
                <p>&copy; {new Date().getFullYear()} SmartQueue Systems. All rights reserved.</p>
            </footer>
        </div>
    );
};
