import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, Alert, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../../context/auth';
import { Ionicons } from '@expo/vector-icons';

export default function Profil() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    Alert.alert(
      "Konfirmasi Keluar",
      "Apakah Anda yakin ingin keluar dari aplikasi?",
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Keluar",
          style: "destructive",
          onPress: async () => {
            await logout();
            router.replace('/login');
          }
        }
      ]
    );
  };

  const handleEdit = () => {
    router.push('/profil/edit');
  };

  return (
    <SafeAreaView className="flex-1 bg-bgLight">
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-6 py-4">
        
        {/* User Card Profile Header */}
        <View className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm mb-6 items-center">
          <Image
            source={{ uri: user?.photo || 'https://ui-avatars.com/api/?name=Warga' }}
            className="w-24 h-24 rounded-full border-4 border-slate-50 mb-4"
          />
          <Text className="text-textDark font-extrabold text-xl">{user?.namaLengkap || 'Nama Lengkap'}</Text>
          <Text className="text-slate-400 text-sm mt-0.5 mb-2.5">NIK: {user?.nik || '0000000000000000'}</Text>
          <View className={`px-3.5 py-1.5 rounded-2xl ${
            user?.role === 'admin' ? 'bg-rose-50 border border-rose-100' :
            user?.role === 'rt' ? 'bg-blue-50 border border-blue-100' :
            user?.role === 'umkm' ? 'bg-amber-50 border border-amber-100' : 'bg-emerald-50 border border-emerald-100'
          }`}>
            <Text className={`text-[11px] font-bold ${
              user?.role === 'admin' ? 'text-rose-600' :
              user?.role === 'rt' ? 'text-blue-600' :
              user?.role === 'umkm' ? 'text-amber-600' : 'text-emerald-600'
            }`}>
              {user?.role === 'admin' ? 'Admin Desa' :
               user?.role === 'rt' ? 'Ketua RT' :
               user?.role === 'umkm' ? 'Pelaku UMKM' : 'Warga Masyarakat'}
            </Text>
          </View>
          
          <TouchableOpacity
            className="bg-primary/10 border border-primary/20 px-5 py-2.5 rounded-2xl flex-row items-center mt-5 active:bg-primary/20"
            onPress={handleEdit}
          >
            <Ionicons name="create-outline" size={16} color="#16A34A" />
            <Text className="text-primary font-extrabold text-xs ml-1.5">Edit Profil Saya</Text>
          </TouchableOpacity>
        </View>

        {/* User Detail Data List */}
        <View className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm mb-6">
          <Text className="text-textDark font-extrabold text-base mb-4">Informasi Kependudukan</Text>

          <View className="mb-4 flex-row items-center justify-between border-b border-slate-50 pb-3">
            <View className="flex-row items-center">
              <Ionicons name="mail-outline" size={18} color="#94A3B8" className="mr-3" />
              <Text className="text-slate-500 font-semibold text-sm">Alamat Email</Text>
            </View>
            <Text className="text-textDark font-bold text-sm">{user?.email || '-'}</Text>
          </View>

          <View className="mb-4 flex-row items-center justify-between border-b border-slate-50 pb-3">
            <View className="flex-row items-center">
              <Ionicons name="call-outline" size={18} color="#94A3B8" className="mr-3" />
              <Text className="text-slate-500 font-semibold text-sm">Nomor HP / WA</Text>
            </View>
            <Text className="text-textDark font-bold text-sm">{user?.nomorHp || '-'}</Text>
          </View>

          <View className="mb-4 flex-row items-center justify-between border-b border-slate-50 pb-3">
            <View className="flex-row items-center">
              <Ionicons name="location-outline" size={18} color="#94A3B8" className="mr-3" />
              <Text className="text-slate-500 font-semibold text-sm">Rukun Tetangga (RT)</Text>
            </View>
            <Text className="text-textDark font-bold text-sm">RT {user?.rt || '-'}</Text>
          </View>

          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <Ionicons name="location-outline" size={18} color="#94A3B8" className="mr-3" />
              <Text className="text-slate-500 font-semibold text-sm">Rukun Warga (RW)</Text>
            </View>
            <Text className="text-textDark font-bold text-sm">RW {user?.rw || '-'}</Text>
          </View>
        </View>

        {/* Extra Settings & Information */}
        <View className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm mb-8">
          <TouchableOpacity className="flex-row justify-between items-center border-b border-slate-50 pb-3.5">
            <View className="flex-row items-center">
              <Ionicons name="shield-checkmark-outline" size={18} color="#94A3B8" className="mr-3" />
              <Text className="text-textDark font-bold text-[14px]">Keamanan Akun</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
          </TouchableOpacity>

          <TouchableOpacity className="flex-row justify-between items-center pt-3.5">
            <View className="flex-row items-center">
              <Ionicons name="information-circle-outline" size={18} color="#94A3B8" className="mr-3" />
              <Text className="text-textDark font-bold text-[14px]">Tentang Aplikasi</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
          </TouchableOpacity>
        </View>

        {/* Logout Button */}
        <TouchableOpacity
          className="bg-red-50 border border-red-100 rounded-3xl p-4 flex-row justify-center items-center shadow-sm mb-12 active:bg-red-100/50"
          onPress={handleLogout}
        >
          <Ionicons name="log-out" size={18} color="#DC2626" className="mr-2" />
          <Text className="text-red-600 font-extrabold text-base">Keluar Aplikasi</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}
