import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AuthProvider, useAuth } from './AuthContext';
import App from './App.tsx';
import LoginScreen from './components/LoginScreen';
import './index.css';

function Root() {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? <App /> : <LoginScreen />;
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <Root />
    </AuthProvider>
  </StrictMode>
);
