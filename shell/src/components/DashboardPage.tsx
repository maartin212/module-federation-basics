import { useAuth } from '@/context/AuthContext';
import React from 'react';

const RemoteDashboard = React.lazy(() => import('app_dashboard/Dashboard'));

// Adapter to connect Shell Logic to Remote Dashboard
const DashboardPage = () => {
  const { user, logout } = useAuth();
  return <RemoteDashboard user={user} onLogout={logout} />;
};

export default DashboardPage;