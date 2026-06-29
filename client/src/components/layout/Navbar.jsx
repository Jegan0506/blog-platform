import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useState } from 'react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { dark, toggleDark } = useTheme();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur border-b border-gray-100 dark:border-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="text-coral text-2xl font-display font-bold tracking-tight">Blog</span>
            <span className="text-ink dark:text-white text-2xl font-display font-bold tracking-tight">Sphere</span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-coral transition-colors">Home</Link>
            {user && (
              <>
                <Link to="/create" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-coral transition-colors">Write</Link>
                <Link to="/dashboard" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-coral transition-colors">Dashboard</Link>
              </>
            )}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <button onClick={toggleDark} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" aria-label="Toggle dark mode">
              {dark ? '☀️' : '🌙'}
            </button>

            {user ? (
              <div className="relative">
                <button onClick={() => setMenuOpen(!menuOpen)} className="flex items-center gap-2 p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-coral text-white flex items-center justify-center text-sm font-semibold">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden md:block text-sm font-medium dark:text-white">{user.name.split(' ')[0]}</span>
                </button>
                {menuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 py-1 animate-fade-in">
                    <Link to="/profile" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-sm hover:bg-mist dark:hover:bg-gray-700 dark:text-white transition-colors">Profile</Link>
                    <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-sm hover:bg-mist dark:hover:bg-gray-700 dark:text-white transition-colors">Dashboard</Link>
                    <Link to="/bookmarks" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-sm hover:bg-mist dark:hover:bg-gray-700 dark:text-white transition-colors">Bookmarks</Link>
                    <hr className="my-1 border-gray-100 dark:border-gray-700" />
                    <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-coral hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">Sign out</button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-coral transition-colors px-3 py-2">Sign in</Link>
                <Link to="/register" className="btn-primary text-sm py-2 px-4">Get started</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
