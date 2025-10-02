
import React from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { NotificationProvider } from './contexts/NotificationContext';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';

const AppContent: React.FC = () => {
  const { user } = useAuth();
  return user ? <DashboardPage /> : <AuthPage />;
};

const App: React.FC = () => {
  return (
    <NotificationProvider>
      <AuthProvider>
        <div className="min-h-screen text-gray-800 dark:text-gray-200 font-sans">
          <AppContent />
        </div>
      </AuthProvider>
    </NotificationProvider>
  );
};

export default App;
