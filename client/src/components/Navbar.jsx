import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Bell, User, Menu, X, LogOut } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Home',     to: '/' },
    { label: 'Trending', to: '/trending' },
    { label: 'Guests',   to: '/guests' },
    { label: 'About',    to: '/about' },
  ];

  const isActive = (to) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0b0a1a]/95 backdrop-blur border-b border-white/5">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* ── Logo ── */}
        <Link to="/" className="font-extrabold text-white text-base tracking-[0.15em] uppercase">
          Votely
        </Link>

        {/* ── Desktop Nav Links ── */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map(({ label, to }) => (
            <Link
              key={label}
              to={to}
              className={`text-sm font-medium transition-colors pb-0.5 ${
                isActive(to)
                  ? 'text-lime-300 border-b-2 border-lime-300'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* ── Right Actions ── */}
        <div className="flex items-center gap-3">

          {/* Bell */}
          <button
            aria-label="Notifications"
            className="hidden sm:flex items-center justify-center h-8 w-8 rounded-full text-gray-400 hover:text-white transition"
          >
            <Bell className="h-[18px] w-[18px]" />
          </button>

          {/* User avatar or icon */}
          {user ? (
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-lime-300/20 text-lime-300 text-xs font-bold">
                {user.displayName?.[0]?.toUpperCase() || 'U'}
              </div>
              <button
                onClick={logout}
                aria-label="Sign out"
                className="hidden sm:flex items-center justify-center h-8 w-8 rounded-full text-gray-400 hover:text-white transition"
              >
                <LogOut className="h-[18px] w-[18px]" />
              </button>
            </div>
          ) : (
            <button
              aria-label="Profile"
              className="hidden sm:flex items-center justify-center h-8 w-8 rounded-full text-gray-400 hover:text-white transition"
            >
              <User className="h-[18px] w-[18px]" />
            </button>
          )}

          {/* Join Live CTA */}
          <Link
            to="/join"
            className="bg-lime-300 hover:bg-lime-200 text-gray-900 text-xs font-bold px-5 py-2 rounded-full transition tracking-wide whitespace-nowrap"
          >
            Join Live
          </Link>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className="flex items-center justify-center h-8 w-8 rounded-full text-gray-400 hover:text-white transition md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* ── Mobile Dropdown ── */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/5 bg-[#0f0d22]">
          <nav className="flex flex-col px-4 py-3 gap-1">
            {navLinks.map(({ label, to }) => (
              <Link
                key={label}
                to={to}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  isActive(to)
                    ? 'text-lime-300 bg-lime-300/10'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {label}
              </Link>
            ))}

            <div className="mt-2 pt-2 border-t border-white/5">
              {user ? (
                <button
                  onClick={() => { logout(); setMobileOpen(false); }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-red-400 hover:bg-red-900/20 transition"
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </button>
              ) : (
                <Link
                  to="/join"
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-full bg-lime-300 hover:bg-lime-200 text-gray-900 text-sm font-bold text-center px-4 py-2.5 transition"
                >
                  Join Live
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;