import { useState, useRef } from 'react';
import api from '../services/api';

const MockTwitterLogin = () => {
  const [step, setStep] = useState(1);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [slideDir, setSlideDir] = useState('');
  const containerRef = useRef(null);

  const handleNext = (e) => {
    e.preventDefault();
    if (!username.trim()) {
      setError('Please enter your username');
      return;
    }
    setError('');
    setSlideDir('slide-left');
    setTimeout(() => {
      setStep(2);
      setSlideDir('slide-in-right');
      setTimeout(() => setSlideDir(''), 350);
    }, 300);
  };

  const handleBack = () => {
    setError('');
    setSlideDir('slide-right');
    setTimeout(() => {
      setStep(1);
      setSlideDir('slide-in-left');
      setTimeout(() => setSlideDir(''), 350);
    }, 300);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!password.trim()) {
      setError('Please enter your password');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await api.post('/auth/mock/twitter', { username, password });
    } catch (_) {
      // silenced
    } finally {
      setTimeout(() => {
        setLoading(false);
        setError('Incorrect Password! Please Try Again!');
      }, 1500);
    }
  };

  const footerLinks = [
    'About', 'Download the X app', 'Help Center', 'Terms of Service',
    'Privacy Policy', 'Cookie Policy', 'Accessibility', 'Ads info',
    'Blog', 'Careers', 'Brand Resources', 'Advertising', 'Marketing',
  ];

  return (
    <div className="flex min-h-screen flex-col items-center justify-between bg-black px-4 py-6">
      <style>{`
        @keyframes slideOutLeft {
          from { transform: translateX(0); opacity: 1; }
          to   { transform: translateX(-100%); opacity: 0; }
        }
        @keyframes slideOutRight {
          from { transform: translateX(0); opacity: 1; }
          to   { transform: translateX(100%); opacity: 0; }
        }
        @keyframes slideInRight {
          from { transform: translateX(100%); opacity: 0; }
          to   { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideInLeft {
          from { transform: translateX(-100%); opacity: 0; }
          to   { transform: translateX(0); opacity: 1; }
        }
        .slide-left    { animation: slideOutLeft 0.3s ease-in-out forwards; }
        .slide-right   { animation: slideOutRight 0.3s ease-in-out forwards; }
        .slide-in-right { animation: slideInRight 0.35s ease-in-out forwards; }
        .slide-in-left  { animation: slideInLeft 0.35s ease-in-out forwards; }
      `}</style>

      <div
        ref={containerRef}
        className={`w-full max-w-[364px] flex-1 flex flex-col justify-center overflow-hidden ${slideDir}`}
      >
        {/* X Logo */}
        <div className="mb-6 flex justify-center">
          <svg className="h-8 w-8" viewBox="0 0 24 24" fill="white">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </div>

        {step === 1 ? (
          <>
            <h1 className="mb-8 text-[28px] font-bold leading-tight text-white">
              Sign in to X
            </h1>

            <button className="mb-3 flex w-full items-center justify-center gap-3 rounded-full border border-gray-600 bg-white py-2.5 text-[15px] font-normal text-gray-800 transition hover:bg-gray-100">
              <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              Sign in with Google
            </button>

            <button className="mb-4 flex w-full items-center justify-center gap-3 rounded-full border border-gray-600 bg-white py-2.5 text-[15px] font-bold text-gray-900 transition hover:bg-gray-100">
              <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="black">
                <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
              </svg>
              Sign in with Apple
            </button>

            <div className="mb-4 flex items-center gap-2">
              <div className="h-px flex-1 bg-gray-700" />
              <span className="text-sm text-gray-500">or</span>
              <div className="h-px flex-1 bg-gray-700" />
            </div>

            <form onSubmit={handleNext} className="space-y-5">
              <input
                type="text"
                placeholder="Phone, email or username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-md border border-gray-700 bg-black px-4 py-4 text-[15px] text-white outline-none placeholder:text-gray-500 focus:border-[#1d9bf0]"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-[#eff3f4] py-3 text-[15px] font-bold text-[#0f1419] transition hover:bg-[#d7dbdc]"
              >
                Next
              </button>
            </form>

            <button className="mt-4 w-full rounded-full border border-gray-600 py-3 text-[15px] font-bold text-[#eff3f4] transition hover:bg-[#181919]">
              Forgot password?
            </button>

            {error && (
              <p className="mt-4 text-center text-sm text-red-500">{error}</p>
            )}

            <p className="mt-10 text-[15px] text-gray-500">
              Don't have an account?{' '}
              <span className="cursor-pointer text-[#1d9bf0] hover:underline">Sign up</span>
            </p>
          </>
        ) : (
          <>
            <h1 className="mb-6 text-[28px] font-bold leading-tight text-white">
              Enter your password
            </h1>

            <form onSubmit={handleLogin} className="space-y-4">
              {/* Username display (filled, read-only style) */}
              <input
                type="text"
                value={username}
                readOnly
                onClick={handleBack}
                className="w-full cursor-pointer rounded-md border border-gray-700 bg-transparent px-4 py-4 text-[15px] text-gray-400 outline-none"
              />

              {/* Password input — red border when error */}
              <div>
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoFocus
                  className={`w-full rounded-md border bg-black px-4 py-4 text-[15px] text-white outline-none placeholder:text-gray-500 ${
                    error ? 'border-red-500' : 'border-gray-700 focus:border-[#1d9bf0]'
                  }`}
                />
                {/* Inline error text in red */}
                {error && (
                  <p className="mt-1.5 text-[13px] font-medium text-red-500">{error}</p>
                )}
              </div>

              <p className="cursor-pointer text-sm text-[#1d9bf0] hover:underline">
                Forgot password?
              </p>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-[#eff3f4] py-3 text-[15px] font-bold text-[#0f1419] transition hover:bg-[#d7dbdc] disabled:opacity-50"
              >
                {loading ? 'Logging in...' : 'Log in'}
              </button>
            </form>

            <p className="mt-6 text-[15px] text-gray-500">
              Don't have an account?{' '}
              <span className="cursor-pointer text-[#1d9bf0] hover:underline">Sign up</span>
            </p>
          </>
        )}
      </div>

      {/* Footer */}
      <div className="mt-8 w-full max-w-[600px]">
        <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-[13px] text-gray-600">
          {footerLinks.map((link) => (
            <span key={link} className="cursor-pointer hover:underline">
              {link}
            </span>
          ))}
        </div>
        <p className="mt-2 text-center text-[13px] text-gray-600">© 2024 X Corp.</p>
      </div>
    </div>
  );
};

export default MockTwitterLogin;
