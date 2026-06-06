import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter, useSegments } from 'expo-router';

export interface User {
  nik: string;
  namaLengkap: string;
  email: string;
  nomorHp: string;
  rt: string;
  rw: string;
  password?: string;
  photo?: string;
  role?: 'admin' | 'rt' | 'umkm' | 'masyarakat';
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (nik: string, constPassword: string) => Promise<{ success: boolean; message: string }>;
  register: (userData: User) => Promise<{ success: boolean; message: string }>;
  logout: () => Promise<void>;
  updateProfile: (updatedUser: Partial<User>) => Promise<{ success: boolean; message: string }>;
}

const AuthContext = createContext<AuthContextType | null>(null);

// Default test users representing different roles
const DEFAULT_USERS: User[] = [
  {
    nik: "1234567890123456",
    namaLengkap: "Budi Santoso",
    email: "budi@desanusantara.id",
    nomorHp: "08123456789",
    rt: "03",
    rw: "02",
    password: "password123",
    photo: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150",
    role: "masyarakat"
  },
  {
    nik: "1111111111111111",
    namaLengkap: "Admin Desa (Kades)",
    email: "admin@desanusantara.id",
    nomorHp: "08111111111",
    rt: "01",
    rw: "01",
    password: "password123",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
    role: "admin"
  },
  {
    nik: "2222222222222222",
    namaLengkap: "Pak RT Bambang",
    email: "rt03@desanusantara.id",
    nomorHp: "08222222222",
    rt: "03",
    rw: "02",
    password: "password123",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
    role: "rt"
  },
  {
    nik: "3333333333333333",
    namaLengkap: "Ibu Siti (Soto Nusantara)",
    email: "siti.umkm@desanusantara.id",
    nomorHp: "08333333333",
    rt: "03",
    rw: "02",
    password: "password123",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150",
    role: "umkm"
  }
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const segments = useSegments();

  // Load session on startup
  useEffect(() => {
    async function loadSession() {
      try {
        // First check if registered users is initialized
        const usersJSON = await AsyncStorage.getItem('registered_users');
        if (!usersJSON || JSON.parse(usersJSON).length <= 1) {
          // Add/update default users for easy testing
          await AsyncStorage.setItem('registered_users', JSON.stringify(DEFAULT_USERS));
        }

        const activeUserJSON = await AsyncStorage.getItem('active_user');
        if (activeUserJSON) {
          setUser(JSON.parse(activeUserJSON));
        }
      } catch (e) {
        console.error("Failed to load auth session", e);
      } finally {
        setIsLoading(false);
      }
    }
    loadSession();
  }, []);

  // Protect routes based on user state
  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === '(auth)';

    if (!user && !inAuthGroup) {
      // User is not logged in and trying to access app screens -> redirect to login
      router.replace('/login');
    } else if (user && inAuthGroup) {
      // User is logged in and trying to access auth screens -> redirect to dashboard
      router.replace('/(tabs)');
    }
  }, [user, segments, isLoading]);

  const login = async (identifier: string, constPassword: string) => {
    try {
      const usersJSON = await AsyncStorage.getItem('registered_users');
      const users: User[] = usersJSON ? JSON.parse(usersJSON) : DEFAULT_USERS;

      const foundUser = users.find(u => 
        (u.nik === identifier || u.email.toLowerCase() === identifier.toLowerCase()) && 
        u.password === constPassword
      );
      if (foundUser) {
        // Set session
        const sessionUser = { ...foundUser };
        delete sessionUser.password; // clean password from active state
        await AsyncStorage.setItem('active_user', JSON.stringify(sessionUser));
        setUser(sessionUser);
        return { success: true, message: "Login berhasil!" };
      } else {
        return { success: false, message: "NIK, Email atau Password salah." };
      }
    } catch (e) {
      return { success: false, message: "Terjadi kesalahan sistem saat login." };
    }
  };

  const register = async (userData: User) => {
    try {
      const usersJSON = await AsyncStorage.getItem('registered_users');
      const users: User[] = usersJSON ? JSON.parse(usersJSON) : DEFAULT_USERS;

      // Check if NIK already registered
      if (users.some(u => u.nik === userData.nik)) {
        return { success: false, message: "NIK sudah terdaftar." };
      }

      // Append new user
      const updatedUsers = [...users, userData];
      await AsyncStorage.setItem('registered_users', JSON.stringify(updatedUsers));

      // Auto login
      const sessionUser = { ...userData };
      delete sessionUser.password;
      await AsyncStorage.setItem('active_user', JSON.stringify(sessionUser));
      setUser(sessionUser);

      return { success: true, message: "Registrasi berhasil!" };
    } catch (e) {
      return { success: false, message: "Gagal menyimpan data registrasi." };
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem('active_user');
      setUser(null);
    } catch (e) {
      console.error("Failed to clear session", e);
    }
  };

  const updateProfile = async (updatedData: Partial<User>) => {
    try {
      if (!user) return { success: false, message: "User tidak aktif." };

      const usersJSON = await AsyncStorage.getItem('registered_users');
      const users: User[] = usersJSON ? JSON.parse(usersJSON) : DEFAULT_USERS;

      // Update in registered list
      const updatedUsers = users.map(u => {
        if (u.nik === user.nik) {
          return { ...u, ...updatedData };
        }
        return u;
      });
      await AsyncStorage.setItem('registered_users', JSON.stringify(updatedUsers));

      // Update active user state
      const newUserState = { ...user, ...updatedData };
      await AsyncStorage.setItem('active_user', JSON.stringify(newUserState));
      setUser(newUserState);

      return { success: true, message: "Profil berhasil diperbarui!" };
    } catch (e) {
      return { success: false, message: "Gagal memperbarui profil." };
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
