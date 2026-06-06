import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, Alert, SafeAreaView, Linking } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { dummyUMKM } from '../../data/umkm';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../../components/Button';

export default function UMKMDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const umkm = dummyUMKM.find((item) => item.id === id);

  if (!umkm) {
    return (
      <SafeAreaView className="flex-1 bg-bgLight justify-center items-center">
        <Text className="text-textDark font-bold">UMKM tidak ditemukan</Text>
        <TouchableOpacity onPress={() => router.back()} className="mt-4 bg-primary px-4 py-2 rounded-xl">
          <Text className="text-white font-bold">Kembali</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const handleWhatsApp = () => {
    const message = `Halo ${umkm.pemilik}, saya tertarik dengan produk ${umkm.nama} dari aplikasi Smart Desa Nusantara.`;
    const encodedMessage = encodeURIComponent(message);
    const waUrl = `https://wa.me/${umkm.whatsapp}?text=${encodedMessage}`;

    Alert.alert(
      "Simulasi Hubungi WhatsApp",
      `Membuka aplikasi WhatsApp...\n\nKepada: ${umkm.pemilik} (${umkm.nama})\nNomor: +${umkm.whatsapp}\nPesan: "${message}"`,
      [
        { text: "Batal", style: "cancel" },
        { text: "Buka WA (Tautan)", onPress: () => {
          // Fallback linking trigger
          Linking.openURL(waUrl).catch(() => {
            Alert.alert("Error", "Gagal membuka aplikasi WhatsApp di perangkat.");
          });
        }}
      ]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-bgLight">
      <Stack.Screen
        options={{
          headerShown: true,
          title: "Detail UMKM",
          headerTitleStyle: { fontWeight: '800', fontSize: 18, color: '#0F172A' },
          headerTitleAlign: 'center',
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} className="p-2 ml-1">
              <Ionicons name="arrow-back" size={22} color="#0F172A" />
            </TouchableOpacity>
          )
        }}
      />
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        <Image source={{ uri: umkm.foto }} className="w-full h-64 object-cover" />

        <View className="px-6 py-6 bg-white -mt-6 rounded-t-[30px] shadow-sm flex-1 min-h-[450px]">
          <View className="flex-row items-center mb-3">
            <View className="bg-primary/10 px-3 py-1.5 rounded-xl border border-primary/10">
              <Text className="text-primary text-[10px] font-black uppercase tracking-wider">
                {umkm.kategori}
              </Text>
            </View>
            <View className="w-1.5 h-1.5 rounded-full bg-slate-200 mx-2.5" />
            <Text className="text-slate-400 text-xs font-semibold">UMKM Desa Nusantara</Text>
          </View>

          <Text className="text-textDark font-black text-2xl leading-tight mb-2">
            {umkm.nama}
          </Text>

          <Text className="text-slate-500 font-bold text-sm mb-6">
            Pemilik: <Text className="text-textDark font-extrabold">{umkm.pemilik}</Text>
          </Text>

          <Text className="text-textDark font-extrabold text-base mb-2">Deskripsi Produk</Text>
          <Text className="text-slate-600 text-sm leading-relaxed mb-6 text-justify">
            {umkm.deskripsi}
          </Text>

          <Text className="text-textDark font-extrabold text-base mb-2">Alamat Usaha</Text>
          <View className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex-row items-start mb-8">
            <Ionicons name="location-sharp" size={18} color="#16A34A" className="mt-0.5 mr-2" />
            <Text className="text-slate-600 text-sm flex-1 leading-relaxed">
              {umkm.alamat}
            </Text>
          </View>

          <Button
            title="Hubungi Via WhatsApp"
            onPress={handleWhatsApp}
            variant="primary"
            className="mb-10"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
