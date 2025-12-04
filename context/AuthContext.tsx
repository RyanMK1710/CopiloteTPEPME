import React, { createContext, useContext, ReactNode } from 'react';
import { AuthUser } from '../App';

interface AuthContextType {
  onLogout: () => void;
  user: AuthUser | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode; onLogout: () => void; user: AuthUser | null; }> = ({ children, onLogout, user }) => {
  return (
    <AuthContext.Provider value={{ onLogout, user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};