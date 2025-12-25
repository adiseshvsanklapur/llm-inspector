import { Link, useLocation } from 'react-router-dom';
import { Home, Search, History, Settings, FileText } from 'lucide-react';

export default function Sidebar() {
    const location = useLocation();

    const isActive = (path) => location.pathname === path;
    const linkClass = (path) => `flex items-center gap-3 p-3 rounded transition ${isActive(path) ? 'bg-blue-600 text-white' : 'hover:bg-gray-800 text-gray-300 hover:text-white'}`;

    return (
        <div className="h-screen w-64 bg-gray-900 text-white flex flex-col p-4">
            <div className="text-2xl font-bold mb-8 text-blue-400">LLM Inspector</div>
            <nav className="flex-1 space-y-2">
                <Link to="/" className={linkClass('/')}>
                    <Home size={20} /> Dashboard
                </Link>
                <Link to="/inspector" className={linkClass('/inspector')}>
                    <Search size={20} /> Inspector
                </Link>
                <Link to="/bulk" className={linkClass('/bulk')}>
                    <FileText size={20} /> Bulk Eval
                </Link>
                <Link to="/history" className={linkClass('/history')}>
                    <History size={20} /> History
                </Link>
            </nav>
            <div className="mt-auto">
                <Link to="/settings" className={linkClass('/settings')}>
                    <Settings size={20} /> Settings
                </Link>
            </div>
        </div>
    );
}
