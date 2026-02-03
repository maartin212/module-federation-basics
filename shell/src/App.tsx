import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

const RemoteDashboard = React.lazy(() => import('app_dashboard/Dashboard'));
const RemoteLogin = React.lazy(() => import('app_dashboard/Login'));

// Adapter to connect Shell Logic to Remote Login
const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLoginSuccess = (email: string) => {
    login(email);
    navigate('/dashboard'); 
  };

  return <RemoteLogin onLogin={handleLoginSuccess} />;
};

// Adapter to connect Shell Logic to Remote Dashboard
const DashboardPage = () => {
  const { user, logout } = useAuth();
  return <RemoteDashboard user={user} onLogout={logout} />;
};

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="shell-main-layout">
          <Suspense fallback={<div style={{ padding: '20px' }}>Loading...</div>}>
            <Routes>
              <Route path="/login" element={<LoginPage />} />

              <Route
                path="/dashboard/*"
                element={
                  <ProtectedRoute>
                    <DashboardPage />
                  </ProtectedRoute>
                }
              />

              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="*" element={<div>Page Not Found</div>} />
            </Routes>
          </Suspense>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
