import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, SafeAreaView } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { dummyBerita } from '../../data/berita';
import { Ionicons } from '@expo/vector-icons';

export default function BeritaDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const berita = dummyBerita.find((b) => b.id === id);

  if (!berita) {
    return (
      <SafeAreaView className="flex-1 bg-bgLight justify-center items-center">
        <Text className="text-textDark font-bold">Berita tidak ditemukan</Text>
        <TouchableOpacity onPress={() => router.back()} className="mt-4 bg-primary px-4 py-2 rounded-xl">
          <Text className="text-white font-bold">Kembali</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-bgLight">
      <Stack.Screen
        options={{
          headerShown: true,
          title: "Detail Berita",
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
        <Image source={{ uri: berita.thumbnail }} className="w-full h-60 object-cover" />
        
        <View className="px-6 py-6 bg-white -mt-6 rounded-t-[30px] shadow-sm flex-1 min-h-[500px]">
          <View className="flex-row items-center mb-3">
            <Ionicons name="calendar-outline" size={14} color="#94A3B8" className="mr-1.5" />
            <Text className="text-slate-400 text-xs font-semibold">{berita.tanggal}</Text>
            <View className="w-1.5 h-1.5 rounded-full bg-slate-200 mx-2" />
            <Text className="text-primary text-xs font-bold uppercase">Informasi Desa</Text>
          </View>

          <Text className="text-textDark font-black text-xl leading-snug mb-5">
            {berita.judul}
          </Text>

          <Text className="text-slate-600 text-[15px] leading-relaxed text-justify">
            {berita.isi}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
