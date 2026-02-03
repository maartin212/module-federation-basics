import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { useNavigate } from 'react-router-dom';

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

export default LoginPage;