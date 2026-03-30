import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Poll from './pages/Poll';
import Results from './pages/Results';
import MockInstagramLogin from './pages/MockInstagramLogin';
import MockTwitterLogin from './pages/MockTwitterLogin';
import MockMicrosoftLogin from './pages/MockMicrosoftLogin';
import Admin from './pages/Admin';

const App = () => {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <Routes>
            {/* Mock OAuth login pages (no navbar) */}
            <Route path="/auth/instagram" element={<MockInstagramLogin />} />
            <Route path="/auth/twitter" element={<MockTwitterLogin />} />
            <Route path="/auth/microsoft" element={<MockMicrosoftLogin />} />
            <Route path="/admin" element={<Admin />} />

            {/* Main app pages (with navbar) */}
            <Route
              path="*"
              element={
                <div className="min-h-screen bg-white dark:bg-[#0b1120] transition-colors duration-200">
                  <Navbar />
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/auth/success" element={<Home />} />
                    <Route
                      path="/dashboard"
                      element={
                        <ProtectedRoute>
                          <Dashboard />
                        </ProtectedRoute>
                      }
                    />
                    <Route path="/poll/:id" element={<Poll />} />
                    <Route path="/results/:id" element={<Results />} />
                  </Routes>
                </div>
              }
            />
          </Routes>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
};

export default App;
