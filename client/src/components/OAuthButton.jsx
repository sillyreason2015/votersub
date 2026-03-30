import { ChevronRight } from 'lucide-react';

const providerConfig = {
  instagram: {
    label: 'Vote with Instagram',
    icon: (
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400">
        <svg className="h-5 w-5 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
        </svg>
      </div>
    ),
  },
  twitter: {
    label: 'Vote with X',
    icon: (
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-black">
        <svg className="h-5 w-5 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      </div>
    ),
  },
  microsoft: {
    label: 'Vote with Microsoft',
    icon: (
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-600">
        <svg className="h-5 w-5 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M11.4 24H0V12.6h11.4V24zM24 24H12.6V12.6H24V24zM11.4 11.4H0V0h11.4v11.4zm12.6 0H12.6V0H24v11.4z" />
        </svg>
      </div>
    ),
  },
};

const OAuthButton = ({ provider, onClick }) => {
  const config = providerConfig[provider];
  if (!config) return null;

  return (
    <button
      onClick={() => onClick(provider)}
      className="group flex w-full items-center gap-4 rounded-xl border border-gray-100 bg-white px-4 py-3 text-left transition hover:border-gray-200 hover:shadow-sm dark:border-gray-700 dark:bg-[#252525] dark:hover:border-gray-600"
    >
      {config.icon}
      <span className="flex-1 text-sm font-medium text-gray-700 dark:text-gray-200">
        {config.label}
      </span>
      <ChevronRight className="h-4 w-4 text-gray-400 transition group-hover:translate-x-0.5" />
    </button>
  );
};

export default OAuthButton;
