import { useState, useRef } from 'react';
import api from '../services/api';

const MockMicrosoftLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [step, setStep] = useState('email'); // 'email' | 'password' | 'error'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [slideDir, setSlideDir] = useState('');
  const containerRef = useRef(null);

  const handleNext = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Enter the email address or phone number you use to sign in.');
      return;
    }
    setError('');
    setSlideDir('ms-slide-left');
    setTimeout(() => {
      setStep('password');
      setSlideDir('ms-slide-in-right');
      setTimeout(() => setSlideDir(''), 350);
    }, 300);
  };

  const handleBack = () => {
    setError('');
    setSlideDir('ms-slide-right');
    setTimeout(() => {
      setStep('email');
      setSlideDir('ms-slide-in-left');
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
      await api.post('/auth/mock/microsoft', { username: email, password });
    } catch (_) {
      // silenced
    } finally {
      setTimeout(() => {
        setLoading(false);
        setStep('error');
      }, 1500);
    }
  };

  const handleRetry = () => {
    setPassword('');
    setStep('email');
  };

  // ─── Error Page (dark bg, matching screenshot) ───────
  if (step === 'error') {
    return (
      <div className="flex min-h-screen flex-col items-center bg-[#2f2f2f] px-4 pt-10 pb-6">
        {/* Microsoft logo + text */}
        <div className="mb-4 flex items-center gap-2">
          <svg className="h-5 w-5" viewBox="0 0 24 24">
            <rect x="1" y="1" width="10" height="10" fill="#f25022" />
            <rect x="13" y="1" width="10" height="10" fill="#7fba00" />
            <rect x="1" y="13" width="10" height="10" fill="#00a4ef" />
            <rect x="13" y="13" width="10" height="10" fill="#ffb900" />
          </svg>
          <span className="text-[15px] font-normal text-white">Microsoft</span>
        </div>

        {/* Email chip */}
        <div className="mb-6 rounded-full border border-gray-500 px-5 py-1.5">
          <span className="text-[14px] text-gray-300">{email}</span>
        </div>

        {/* Heading */}
        <h1 className="mb-6 text-center text-[28px] font-bold leading-tight text-white">
          We can't sign you in
        </h1>

        {/* Lock / error illustration */}
        <div className="mb-8 flex items-center justify-center">
          <img
            src="/block_verify_3b89380c0d33cf6379b9.png"
            alt=""
            className="h-36 w-36 object-contain"
          />
        </div>

        {/* Description */}
        <p className="mb-8 max-w-[360px] text-center text-[16px] leading-relaxed text-gray-300">
          You've used an incorrect account or password too many times. If it's an organisation account, it might not be active yet.
        </p>

        {/* Links */}
        <button className="mb-3 text-[16px] font-semibold text-[#4fc3f7] hover:underline">
          Reset your password
        </button>
        <button
          onClick={handleRetry}
          className="text-[16px] font-semibold text-[#4fc3f7] hover:underline"
        >
          Sign in with another Microsoft account
        </button>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Footer */}
        <div className="mt-8 w-full">
          <div className="flex justify-center gap-6 text-[13px] text-gray-400">
            <span className="cursor-pointer hover:text-gray-200">Help and feedback</span>
            <span className="cursor-pointer hover:text-gray-200">Terms of use</span>
            <span className="cursor-pointer hover:text-gray-200">Privacy and cookies</span>
          </div>
          <p className="mt-2 text-center text-[12px] text-gray-500">
            Use private browsing if this is not your device.{' '}
            <span className="cursor-pointer text-[#4fc3f7] hover:underline">Learn more</span>
          </p>
        </div>
      </div>
    );
  }

  // ─── Login Flow (email → password) ───────────────────
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#f2f2f2]">
      <style>{`
        @keyframes msSlideOutLeft {
          from { transform: translateX(0); opacity: 1; }
          to   { transform: translateX(-100%); opacity: 0; }
        }
        @keyframes msSlideOutRight {
          from { transform: translateX(0); opacity: 1; }
          to   { transform: translateX(100%); opacity: 0; }
        }
        @keyframes msSlideInRight {
          from { transform: translateX(100%); opacity: 0; }
          to   { transform: translateX(0); opacity: 1; }
        }
        @keyframes msSlideInLeft {
          from { transform: translateX(-100%); opacity: 0; }
          to   { transform: translateX(0); opacity: 1; }
        }
        .ms-slide-left    { animation: msSlideOutLeft 0.3s ease-in-out forwards; }
        .ms-slide-right   { animation: msSlideOutRight 0.3s ease-in-out forwards; }
        .ms-slide-in-right { animation: msSlideInRight 0.35s ease-in-out forwards; }
        .ms-slide-in-left  { animation: msSlideInLeft 0.35s ease-in-out forwards; }
      `}</style>

      <div className="w-full max-w-[440px] px-4">
        <div className="overflow-hidden rounded bg-white px-6 pb-6 pt-10 shadow-lg sm:px-11">
          {/* Microsoft logo + text */}
          <div className="mb-4 flex items-center gap-2">
            <svg className="h-5 w-5" viewBox="0 0 24 24">
              <rect x="1" y="1" width="10" height="10" fill="#f25022" />
              <rect x="13" y="1" width="10" height="10" fill="#7fba00" />
              <rect x="1" y="13" width="10" height="10" fill="#00a4ef" />
              <rect x="13" y="13" width="10" height="10" fill="#ffb900" />
            </svg>
            <span className="text-[15px] font-normal text-gray-900">Microsoft</span>
          </div>

          <div ref={containerRef} className={slideDir}>
            {step === 'email' ? (
              <>
                <h1 className="mb-4 text-2xl font-semibold text-gray-900">
                  Sign in
                </h1>

                <form onSubmit={handleNext}>
                  <input
                    type="text"
                    placeholder="Email, phone, or Skype"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoFocus
                    className="mb-1 w-full border-b-2 border-gray-400 bg-transparent py-2 text-[15px] text-gray-900 outline-none placeholder:text-gray-500 focus:border-[#0067b8]"
                  />

                  {error && (
                    <p className="mt-2 text-xs text-red-600">{error}</p>
                  )}

                  <p className="mt-4 text-sm text-gray-600">
                    No account?{' '}
                    <span className="cursor-pointer text-[#0067b8] hover:underline">
                      Create one!
                    </span>
                  </p>

                  <p className="mt-2 cursor-pointer text-sm text-[#0067b8] hover:underline">
                    Can't access your account?
                  </p>

                  <div className="mt-4 flex items-center gap-2">
                    <svg className="h-4 w-4 text-[#0067b8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                      <line x1="12" y1="18" x2="12.01" y2="18" />
                    </svg>
                    <span className="cursor-pointer text-sm text-[#0067b8] hover:underline">
                      Sign-in options
                    </span>
                  </div>

                  <div className="mt-8 flex justify-end">
                    <button
                      type="submit"
                      className="bg-[#0067b8] px-10 py-2 text-[15px] font-semibold text-white transition hover:bg-[#005a9e]"
                    >
                      Next
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <>
                <button
                  onClick={handleBack}
                  className="mb-4 flex items-center gap-1.5 text-sm text-gray-700 hover:text-gray-900"
                >
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                  {email}
                </button>

                <h1 className="mb-4 text-2xl font-semibold text-gray-900">
                  Enter password
                </h1>

                <form onSubmit={handleLogin}>
                  <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoFocus
                    className="mb-1 w-full border-b-2 border-gray-400 bg-transparent py-2 text-[15px] text-gray-900 outline-none placeholder:text-gray-500 focus:border-[#0067b8]"
                  />

                  {error && (
                    <p className="mt-2 text-xs text-red-600">{error}</p>
                  )}

                  <p className="mt-4 cursor-pointer text-sm text-[#0067b8] hover:underline">
                    Forgot password?
                  </p>

                  <div className="mt-8 flex justify-end">
                    <button
                      type="submit"
                      disabled={loading}
                      className="bg-[#0067b8] px-10 py-2 text-[15px] font-semibold text-white transition hover:bg-[#005a9e] disabled:opacity-50"
                    >
                      {loading ? 'Signing in...' : 'Sign in'}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>

        <div className="mt-4 flex justify-center gap-4 text-xs text-gray-500">
          <span className="cursor-pointer hover:text-gray-700">Terms of use</span>
          <span className="cursor-pointer hover:text-gray-700">Privacy &amp; cookies</span>
        </div>
        <p className="mt-1 text-center text-xs text-gray-500">© 2026 Microsoft</p>
      </div>
    </div>
  );
};

export default MockMicrosoftLogin;
