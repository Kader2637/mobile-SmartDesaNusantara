import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, SafeAreaView } from 'react-native';
import { useRouter, Stack } from 'expo-router';
import { dummyKegiatan } from '../../data/kegiatan';
import { Ionicons } from '@expo/vector-icons';

export default function KegiatanList() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-bgLight">
      <Stack.Screen
        options={{
          headerShown: true,
          title: "Agenda Kegiatan Desa",
          headerTitleStyle: { fontWeight: '800', fontSize: 18, color: '#0F172A' },
          headerTitleAlign: 'center',
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} className="p-2 ml-1">
              <Ionicons name="arrow-back" size={22} color="#0F172A" />
            </TouchableOpacity>
          )
        }}
      />
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-6 py-6">
        
        <View className="mb-4">
          <Text className="text-xl font-black text-textDark">Agenda Kemasyarakatan</Text>
          <Text className="text-slate-500 text-sm mt-1">
            Informasi agenda kerja bakti, posyandu, dan musyawarah tingkat RT/RW
          </Text>
        </View>

        <View className="mb-10">
          {dummyKegiatan.map((item) => (
            <TouchableOpacity
              key={item.id}
              className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm mb-5 active:bg-slate-50"
              onPress={() => router.push(`/kegiatan/${item.id}`)}
            >
              <Image source={{ uri: item.gambar }} className="w-full h-40 object-cover" />
              
              <View className="p-5">
                <View className="flex-row items-center mb-2">
                  <View className="bg-primary/10 px-2.5 py-1 rounded-lg">
                    <Text className="text-primary text-[10px] font-black uppercase tracking-wider">
                      {item.kategori}
                    </Text>
                  </View>
                  <View className="w-1 h-1 rounded-full bg-slate-200 mx-2" />
                  <Text className="text-slate-400 text-xs font-semibold">{item.tanggal}</Text>
                </View>

                <Text className="text-textDark font-extrabold text-base leading-snug mb-2">
                  {item.judul}
                </Text>

                <View className="flex-row items-center mt-2.5">
                  <Ionicons name="time-outline" size={14} color="#94A3B8" className="mr-1.5" />
                  <Text className="text-slate-500 text-xs font-semibold">{item.waktu}</Text>
                </View>

                <View className="flex-row items-center mt-1.5">
                  <Ionicons name="location-outline" size={14} color="#94A3B8" className="mr-1.5" />
                  <Text className="text-slate-500 text-xs font-semibold" numberOfLines={1}>
                    {item.lokasi}
                  </Text>
                </View>

                <View className="flex-row items-center mt-4 border-t border-slate-50 pt-3 self-start">
                  <Text className="text-primary font-bold text-xs mr-1">Lihat Detail Acara</Text>
                  <Ionicons name="arrow-forward" size={12} color="#16A34A" />
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
