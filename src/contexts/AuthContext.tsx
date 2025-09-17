// src/contexts/AuthContext.tsx
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { API_CONFIG, STORAGE_KEYS } from '@/constants';

interface AuthContextType {
  isAuthenticated: boolean;
  token: string | null;
  user: { username: string; systemId: number } | null;
  isLoading: boolean;
  error: string | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

interface AuthProviderProps {
  children: ReactNode;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<{ username: string; systemId: number } | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  // Initialize auth state from storage
  useEffect(() => {
    const storedToken = sessionStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
    if (storedToken) {
      try {
        // Decode token to get user info (if JWT or similar)
        const payload = JSON.parse(atob(storedToken.split('.')[1]));
        setToken(storedToken);
        setUser({
          username: payload.username || '',
          systemId: payload.systemId || API_CONFIG.DEFAULT_SYSTEM_ID
        });
        setIsAuthenticated(true);
      } catch (err) {
        console.error('Invalid token format:', err);
        logout();
      }
    }
  }, []);

  const login = async (username: string, password: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams();
      params.append('username', username);
      params.append('password', password);
      params.append('systemId', API_CONFIG.DEFAULT_SYSTEM_ID.toString());

      const response = await fetch(
          `${API_CONFIG.BASE_URL}${API_CONFIG.AUTH_ENDPOINT}?${params.toString()}`,
          {
            method: 'POST',
            headers: API_CONFIG.HEADERS,
            body: '',
            credentials: 'include',
          }
      );


      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Authentication failed (${response.status})`);
      }

      const { token } = await response.json();

      if (!token) {
        throw new Error('No authentication token received');
      }

      // Store token and update state
      sessionStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
      setToken(token);
      setUser({ username, systemId: API_CONFIG.DEFAULT_SYSTEM_ID });
      setIsAuthenticated(true);

      toast.success('Login successful');
      navigate('/dashboard');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Authentication failed';
      setError(message);
      toast.error(message);
      console.error('Login error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    sessionStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);
    setError(null);
    toast.success('Logged out successfully');
    navigate('/login');
  };

  return (
      <AuthContext.Provider
          value={{
            isAuthenticated,
            token,
            user,
            isLoading,
            error,
            login,
            logout,
          }}
      >
        {children}
      </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};