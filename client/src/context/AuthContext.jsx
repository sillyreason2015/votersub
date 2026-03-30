import { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchCurrentUser, logout as logoutService } from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for token from OAuth redirect
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');
    if (token) {
      localStorage.setItem('guestpod_token', token);
      window.history.replaceState({}, '', window.location.pathname);
    }

    const loadUser = async () => {
      const storedToken = localStorage.getItem('guestpod_token');
      if (storedToken) {
        const data = await fetchCurrentUser();
        setUser(data);
      }
      setLoading(false);
    };

    loadUser();
  }, []);

  const login = (provider) => {
    // Navigate to mock login pages (prototype mode)
    navigate(`/auth/${provider}`);
  };

  const logout = async () => {
    await logoutService();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export default AuthContext;
