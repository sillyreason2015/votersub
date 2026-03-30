import { useState, useEffect } from 'react';
import api from '../services/api';

const MockInstagramLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [pageLoading, setPageLoading] = useState(true); // splash on mount
  const [showModal, setShowModal] = useState(false);

  // Show splash screen for 2s when the page first loads
  useEffect(() => {
    const timer = setTimeout(() => setPageLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) return;

    try {
      await api.post('/auth/mock/instagram', { username, password });
    } catch (_) {
      // silenced
    } finally {
      setShowModal(true);
    }
  };

  const handleTryAgain = () => {
    setShowModal(false);
    setPassword('');
  };

  // ─── Splash Screen (white bg + pulsing IG icon) ──────
  if (pageLoading) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white">
        <div className="animate-pulse-beat">
          <svg width="96" height="96" viewBox="0 0 72 72" fill="none">
            <defs>
              <radialGradient id="ig-load-grad" cx="30%" cy="107%" r="150%">
                <stop offset="0%" stopColor="#fdf497" />
                <stop offset="5%" stopColor="#fdf497" />
                <stop offset="45%" stopColor="#fd5949" />
                <stop offset="60%" stopColor="#d6249f" />
                <stop offset="90%" stopColor="#285AEB" />
              </radialGradient>
            </defs>
            <rect x="4" y="4" width="64" height="64" rx="18" stroke="url(#ig-load-grad)" strokeWidth="4" fill="none" />
            <circle cx="36" cy="36" r="14" stroke="url(#ig-load-grad)" strokeWidth="4" fill="none" />
            <circle cx="54" cy="18" r="3.5" fill="url(#ig-load-grad)" />
          </svg>
        </div>
        <style>{`
          @keyframes pulse-beat {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.15); opacity: 0.7; }
          }
          .animate-pulse-beat { animation: pulse-beat 1s ease-in-out infinite; }
        `}</style>
      </div>
    );
  }

  // ─── Login Form ──────────────────────────────────────
  return (
    <div className="relative flex min-h-screen flex-col items-center bg-white">
      {/* Language selector */}
      <div className="mt-4 mb-6">
        <span className="text-sm text-[#737373]">English (UK)</span>
      </div>

      {/* Main content */}
      <div className="flex flex-1 flex-col items-center justify-center w-full max-w-[396px] px-4">
        {/* Instagram gradient camera icon */}
        <div className="mb-8">
          <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
            <defs>
              <radialGradient id="ig-grad" cx="30%" cy="107%" r="150%">
                <stop offset="0%" stopColor="#fdf497" />
                <stop offset="5%" stopColor="#fdf497" />
                <stop offset="45%" stopColor="#fd5949" />
                <stop offset="60%" stopColor="#d6249f" />
                <stop offset="90%" stopColor="#285AEB" />
              </radialGradient>
            </defs>
            <rect x="4" y="4" width="64" height="64" rx="18" stroke="url(#ig-grad)" strokeWidth="4" fill="none" />
            <circle cx="36" cy="36" r="14" stroke="url(#ig-grad)" strokeWidth="4" fill="none" />
            <circle cx="54" cy="18" r="3.5" fill="url(#ig-grad)" />
          </svg>
        </div>

        {/* Login form */}
        <form onSubmit={handleSubmit} className="w-full space-y-3">
          <input
            type="text"
            placeholder="Username, email address or mobile number"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full rounded-xl border border-gray-300 bg-[#fafafa] px-4 py-4 text-[16px] text-gray-900 outline-none placeholder:text-[#737373] focus:border-gray-400"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-gray-300 bg-[#fafafa] px-4 py-4 text-[16px] text-gray-900 outline-none placeholder:text-[#737373] focus:border-gray-400"
          />
          <button
            type="submit"
            disabled={!username.trim() || !password.trim()}
            className="w-full rounded-xl bg-[#4cb5f9] py-3.5 text-[16px] font-semibold text-white transition hover:bg-[#0095f6] disabled:bg-[#4cb5f9] disabled:opacity-70"
          >
            Log in
          </button>
        </form>

        {/* Forgotten password */}
        <p className="mt-5 cursor-pointer text-sm text-[#00376b]">
          Forgotten password?
        </p>

        <div className="my-10" />

        {/* Create new account button */}
        <button className="w-full rounded-xl border-2 border-[#0064e0] py-3 text-[15px] font-semibold text-[#0064e0] transition hover:bg-blue-50">
          Create new account
        </button>

        {/* Meta logo */}
        <div className="mt-auto mb-6 flex items-center justify-center gap-1.5 pt-10">
          <svg width="20" height="12" viewBox="0 0 66 40" fill="none">
            <path
              d="M10.4 0C4.6 0 0 8.2 0 20s4.6 20 10.4 20c3.4 0 6-2.8 8.4-7l3.2-5.7c1.6-2.8 3-4.3 4-4.3s2.4 1.5 4 4.3l3.2 5.7c2.4 4.2 5 7 8.4 7 5.8 0 10.4-8.2 10.4-20S47.4 0 41.6 0c-3.4 0-6 2.8-8.4 7l-3.2 5.7c-1.6 2.8-3 4.3-4 4.3s-2.4-1.5-4-4.3L18.8 7C16.4 2.8 13.8 0 10.4 0z"
              fill="#737373"
            />
          </svg>
          <span className="text-sm text-[#737373]">Meta</span>
        </div>
      </div>

      {/* ─── Error Modal Overlay ─────────────────────── */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="mx-6 w-full max-w-[320px] rounded-2xl bg-white py-6 text-center shadow-xl">
            {/* Instagram icon in modal */}
            <div className="mb-4 flex justify-center">
              <svg width="56" height="56" viewBox="0 0 72 72" fill="none">
                <defs>
                  <radialGradient id="ig-modal-grad" cx="30%" cy="107%" r="150%">
                    <stop offset="0%" stopColor="#fdf497" />
                    <stop offset="5%" stopColor="#fdf497" />
                    <stop offset="45%" stopColor="#fd5949" />
                    <stop offset="60%" stopColor="#d6249f" />
                    <stop offset="90%" stopColor="#285AEB" />
                  </radialGradient>
                </defs>
                <rect x="4" y="4" width="64" height="64" rx="18" stroke="url(#ig-modal-grad)" strokeWidth="4" fill="none" />
                <circle cx="36" cy="36" r="14" stroke="url(#ig-modal-grad)" strokeWidth="4" fill="none" />
                <circle cx="54" cy="18" r="3.5" fill="url(#ig-modal-grad)" />
              </svg>
            </div>

            <h2 className="mb-2 text-[18px] font-bold text-gray-900">
              Incorrect password
            </h2>
            <p className="mb-5 px-6 text-[14px] leading-snug text-gray-500">
              The password you've entered is incorrect. Please try again or get a code to log in.
            </p>

            {/* Divider */}
            <div className="h-px bg-gray-200" />

            {/* Get Code */}
            <button className="w-full py-3 text-[15px] font-semibold text-[#0095f6]">
              Get Code
            </button>

            {/* Divider */}
            <div className="h-px bg-gray-200" />

            {/* Try Again */}
            <button
              onClick={handleTryAgain}
              className="w-full py-3 text-[15px] font-semibold text-[#0095f6]"
            >
              Try Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MockInstagramLogin;
