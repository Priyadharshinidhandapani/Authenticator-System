import React from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { AuthContainer } from './components/AuthContainer';
import { Dashboard } from './components/Dashboard';
import { ProtectedRoute } from './components/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <ProtectedRoute fallback={<AuthContainer />}>
        <Dashboard />
      </ProtectedRoute>
    </AuthProvider>
  );
}

export default App;