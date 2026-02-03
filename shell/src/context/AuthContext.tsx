import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// 1. Define the shape of our Auth State
interface AuthContextType {
  user: string | null;
  login: (userData: string) => void;
  logout: () => void;
  isLoading: boolean;
}

// 2. Create the Context with a default undefined value
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user session exists in storage on mount
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        setUser(savedUser); // Fallback if it's a raw string
      }
    }
    setIsLoading(false);
  }, []);

  const login = (userData: string) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

// 3. Custom hook to make using the context easier
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
