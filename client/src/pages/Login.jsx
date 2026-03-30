import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import OAuthButton from '../components/OAuthButton';

const Login = () => {
  const { user, login } = useAuth();

  if (user) return <Navigate to="/dashboard" replace />;

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-8 shadow-lg dark:border-gray-800 dark:bg-[#1a1a1a]">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Welcome to GuestPod</h1>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Connect with one of your social accounts to start voting
          </p>
        </div>

        <div className="space-y-3">
          <OAuthButton provider="instagram" onClick={login} />
          <OAuthButton provider="twitter" onClick={login} />
          <OAuthButton provider="microsoft" onClick={login} />
        </div>

        <p className="mt-6 text-center text-xs text-gray-400 dark:text-gray-500">
          Privacy first. We only use your handle to count your vote once.
        </p>
      </div>
    </div>
  );
};

export default Login;
