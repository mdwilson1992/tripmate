'use client';

import { createContext, useContext, useEffect, ReactNode } from 'react';
import { useTripStore } from '@/lib/store/tripStore';
import { User } from '@/types/travel';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const { user, isAuthenticated, setUser, setAuthenticated, logout: storeLogout } = useTripStore();

  // Simple password hashing for demo purposes
  const hashPassword = (password: string): string => {
    return btoa(password + 'salt'); // Base64 encoding with salt
  };

  // Check if user exists in localStorage
  const getUserFromStorage = (email: string): User | null => {
    try {
      const users = JSON.parse(localStorage.getItem('tripmate_users') || '[]');
      return users.find((u: User) => u.email === email) || null;
    } catch {
      return null;
    }
  };

  // Save user to localStorage
  const saveUserToStorage = (user: User) => {
    try {
      const users = JSON.parse(localStorage.getItem('tripmate_users') || '[]');
      const existingUserIndex = users.findIndex((u: User) => u.email === user.email);
      
      if (existingUserIndex >= 0) {
        users[existingUserIndex] = user;
      } else {
        users.push(user);
      }
      
      localStorage.setItem('tripmate_users', JSON.stringify(users));
    } catch (error) {
      console.error('Error saving user to storage:', error);
    }
  };

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const storedUser = getUserFromStorage(email);
      
      if (!storedUser) {
        return { success: false, error: 'User not found' };
      }

      if (storedUser.password !== hashPassword(password)) {
        return { success: false, error: 'Invalid password' };
      }

      const { password: _, ...userWithoutPassword } = storedUser;
      setUser(userWithoutPassword);
      setAuthenticated(true);
      
      // Set cookie for middleware authentication
      document.cookie = `tripmate_current_user=${JSON.stringify(userWithoutPassword)}; path=/; max-age=86400; SameSite=Lax`;
      
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Login failed' };
    }
  };

  const register = async (name: string, email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      // Check if user already exists
      const existingUser = getUserFromStorage(email);
      if (existingUser) {
        return { success: false, error: 'User already exists' };
      }

      // Create new user
      const newUser: User = {
        id: Date.now().toString(),
        name,
        email,
        password: hashPassword(password)
      };

      saveUserToStorage(newUser);

      const { password: _, ...userWithoutPassword } = newUser;
      setUser(userWithoutPassword);
      setAuthenticated(true);

      // Set cookie for middleware authentication
      document.cookie = `tripmate_current_user=${JSON.stringify(userWithoutPassword)}; path=/; max-age=86400; SameSite=Lax`;

      return { success: true };
    } catch (error) {
      return { success: false, error: 'Registration failed' };
    }
  };

  const logout = () => {
    console.log('Logout function called');
    
    // Clear all authentication-related localStorage first
    localStorage.removeItem('tripmate_current_user');
    localStorage.removeItem('tripmate-store');
    
    // Clear cookie for middleware authentication
    document.cookie = 'tripmate_current_user=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    
    // Use the store's logout function to properly clear all state
    storeLogout();
    
    // Force clear the Zustand persisted state
    try {
      localStorage.removeItem('tripmate-store');
    } catch (e) {
      console.error('Error clearing tripmate-store:', e);
    }
    
    console.log('Logout completed - localStorage and cookies cleared');
    
    // Force a page reload to ensure all state is cleared
    setTimeout(() => {
      window.location.href = '/';
    }, 100);
  };

  // Check for existing session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('tripmate_current_user');
    if (savedUser && !user) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        setAuthenticated(true);
        // Set cookie for middleware authentication
        document.cookie = `tripmate_current_user=${savedUser}; path=/; max-age=86400; SameSite=Lax`;
      } catch {
        localStorage.removeItem('tripmate_current_user');
      }
    }
  }, [user, setUser, setAuthenticated]);

  // Save current user to localStorage when authenticated
  useEffect(() => {
    if (user && isAuthenticated) {
      const userJson = JSON.stringify(user);
      localStorage.setItem('tripmate_current_user', userJson);
      // Set cookie for middleware authentication
      document.cookie = `tripmate_current_user=${userJson}; path=/; max-age=86400; SameSite=Lax`;
    } else {
      localStorage.removeItem('tripmate_current_user');
      // Clear cookie for middleware authentication
      document.cookie = 'tripmate_current_user=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    }
  }, [user, isAuthenticated]);

  const value = {
    user,
    isAuthenticated,
    login,
    register,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
