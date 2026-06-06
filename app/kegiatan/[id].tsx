import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, SafeAreaView } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { dummyKegiatan } from '../../data/kegiatan';
import { Ionicons } from '@expo/vector-icons';

export default function KegiatanDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const kegiatan = dummyKegiatan.find((k) => k.id === id);

  if (!kegiatan) {
    return (
      <SafeAreaView className="flex-1 bg-bgLight justify-center items-center">
        <Text className="text-textDark font-bold">Kegiatan tidak ditemukan</Text>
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
          title: "Detail Kegiatan",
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
        <Image source={{ uri: kegiatan.gambar }} className="w-full h-64 object-cover" />

        <View className="px-6 py-6 bg-white -mt-6 rounded-t-[30px] shadow-sm flex-1 min-h-[450px]">
          <View className="flex-row items-center mb-3">
            <View className="bg-primary/10 px-3 py-1.5 rounded-xl">
              <Text className="text-primary text-[10px] font-black uppercase tracking-wider">
                {kegiatan.kategori}
              </Text>
            </View>
            <View className="w-1.5 h-1.5 rounded-full bg-slate-200 mx-2.5" />
            <Text className="text-slate-400 text-xs font-semibold">Agenda RT/RW</Text>
          </View>

          <Text className="text-textDark font-black text-2xl leading-tight mb-6">
            {kegiatan.judul}
          </Text>

          <Text className="text-textDark font-extrabold text-base mb-3.5">Detail Pelaksanaan</Text>
          
          <View className="bg-slate-50 border border-slate-100 rounded-3xl p-5 mb-6">
            <View className="flex-row items-center mb-3.5">
              <View className="bg-white p-2.5 rounded-xl border border-slate-100 mr-3">
                <Ionicons name="calendar" size={18} color="#16A34A" />
              </View>
              <View>
                <Text className="text-slate-400 text-[10px] font-bold uppercase">Tanggal Hari</Text>
                <Text className="text-textDark font-bold text-sm mt-0.5">{kegiatan.tanggal}</Text>
              </View>
            </View>

            <View className="flex-row items-center mb-3.5">
              <View className="bg-white p-2.5 rounded-xl border border-slate-100 mr-3">
                <Ionicons name="time" size={18} color="#16A34A" />
              </View>
              <View>
                <Text className="text-slate-400 text-[10px] font-bold uppercase">Waktu Pelaksanaan</Text>
                <Text className="text-textDark font-bold text-sm mt-0.5">{kegiatan.waktu}</Text>
              </View>
            </View>

            <View className="flex-row items-center">
              <View className="bg-white p-2.5 rounded-xl border border-slate-100 mr-3">
                <Ionicons name="location" size={18} color="#16A34A" />
              </View>
              <View className="flex-1">
                <Text className="text-slate-400 text-[10px] font-bold uppercase">Lokasi Pertemuan</Text>
                <Text className="text-textDark font-bold text-sm mt-0.5 leading-snug">{kegiatan.lokasi}</Text>
              </View>
            </View>
          </View>

          <Text className="text-textDark font-extrabold text-base mb-2">Deskripsi Kegiatan</Text>
          <Text className="text-slate-600 text-sm leading-relaxed text-justify mb-10">
            {kegiatan.keterangan}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
