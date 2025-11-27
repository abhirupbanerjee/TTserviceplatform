import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut } from 'lucide-react';

const Layout: React.FC = () => {
    const { user, logout, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen flex flex-col">
            <header className="bg-slate-900 text-white shadow-md">
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <Link to="/" className="text-2xl font-bold tracking-tight">
                        TT Unit Trust
                    </Link>

                    <nav className="hidden md:flex items-center space-x-6">
                        <Link to="/" className="hover:text-sky-400 transition">Home</Link>
                        <Link to="/about" className="hover:text-sky-400 transition">About</Link>
                        <Link to="/services" className="hover:text-sky-400 transition">Services</Link>

                        {isAuthenticated ? (
                            <>
                                {user?.role === 'CLIENT' && (
                                    <Link to="/dashboard" className="hover:text-sky-400 transition">Dashboard</Link>
                                )}
                                {user?.role === 'ADMIN' && (
                                    <Link to="/admin" className="hover:text-sky-400 transition">Admin Panel</Link>
                                )}
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center space-x-2 bg-slate-700 px-4 py-2 rounded hover:bg-slate-600 transition"
                                >
                                    <LogOut size={18} />
                                    <span>Logout</span>
                                </button>
                            </>
                        ) : (
                            <Link
                                to="/login"
                                className="bg-sky-500 px-6 py-2 rounded font-semibold hover:bg-sky-600 transition"
                            >
                                Login
                            </Link>
                        )}
                    </nav>
                </div>
            </header>

            <main className="flex-grow container mx-auto px-4 py-8">
                <Outlet />
            </main>

            <footer className="bg-slate-900 text-slate-400 py-8">
                <div className="container mx-auto px-4 text-center">
                    <p>&copy; {new Date().getFullYear()} Trinidad Unit Trust. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
