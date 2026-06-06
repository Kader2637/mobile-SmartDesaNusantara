import React from 'react';
import { Stack } from 'expo-router';
import { AuthProvider, useAuth } from '../context/auth';
import { View, ActivityIndicator } from 'react-native';
import { StatusBar } from 'expo-status-bar';

function MainLayout() {
  const { isLoading } = useAuth();

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center bg-bgLight">
        <ActivityIndicator size="large" color="#16A34A" />
      </View>
    );
  }

  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="berita/[id]" options={{ presentation: 'card' }} />
        <Stack.Screen name="umkm/[id]" options={{ presentation: 'card' }} />
        <Stack.Screen name="layanan/pengajuan" options={{ presentation: 'modal' }} />
        <Stack.Screen name="layanan/[id]" options={{ presentation: 'card' }} />
        <Stack.Screen name="kas/pembayaran" options={{ presentation: 'modal' }} />
        <Stack.Screen name="kas/transparansi" options={{ presentation: 'card' }} />
        <Stack.Screen name="kegiatan/[id]" options={{ presentation: 'card' }} />
        <Stack.Screen name="pengaduan/index" options={{ presentation: 'card' }} />
        <Stack.Screen name="profil/edit" options={{ presentation: 'modal' }} />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <MainLayout />
    </AuthProvider>
  );
}
