import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, Image, SafeAreaView, RefreshControl } from 'react-native';
import { useRouter, Stack } from 'expo-router';
import { dummyBerita, Berita } from '../../data/berita';
import { Ionicons } from '@expo/vector-icons';

export default function BeritaList() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [newsList, setNewsList] = useState<Berita[]>(dummyBerita);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      // Simulate refetching data or adding an item
      setRefreshing(false);
    }, 1500);
  }, []);

  const filteredNews = newsList.filter((item) =>
    item.judul.toLowerCase().includes(search.toLowerCase()) ||
    item.isi.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView className="flex-1 bg-bgLight">
      <Stack.Screen
        options={{
          headerShown: true,
          title: "Berita Desa",
          headerTitleStyle: { fontWeight: '800', fontSize: 18, color: '#0F172A' },
          headerTitleAlign: 'center',
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} className="p-2 ml-1">
              <Ionicons name="arrow-back" size={22} color="#0F172A" />
            </TouchableOpacity>
          )
        }}
      />
      
      {/* Search Header */}
      <View className="px-6 py-4 bg-white border-b border-slate-100 shadow-sm flex-row items-center">
        <View className="flex-1 flex-row items-center bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3">
          <Ionicons name="search" size={20} color="#94A3B8" />
          <TextInput
            placeholder="Cari berita desa..."
            value={search}
            onChangeText={setSearch}
            className="flex-1 ml-2 text-textDark text-[15px]"
            placeholderTextColor="#94A3B8"
          />
          {search ? (
            <TouchableOpacity onPress={() => setSearch('')} className="p-1">
              <Ionicons name="close-circle" size={18} color="#94A3B8" />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1 px-6 py-4"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={["#16A34A"]} />
        }
      >
        {filteredNews.length === 0 ? (
          <View className="py-20 items-center justify-center">
            <Ionicons name="newspaper-outline" size={48} color="#94A3B8" />
            <Text className="text-slate-500 text-sm font-semibold mt-4 text-center">
              Tidak ada berita yang ditemukan.
            </Text>
          </View>
        ) : (
          filteredNews.map((item) => (
            <TouchableOpacity
              key={item.id}
              className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm mb-5 active:bg-slate-50"
              onPress={() => router.push(`/berita/${item.id}`)}
            >
              <Image source={{ uri: item.thumbnail }} className="w-full h-44 object-cover" />
              <View className="p-5">
                <Text className="text-slate-400 text-xs font-semibold mb-1.5">{item.tanggal}</Text>
                <Text className="text-textDark font-extrabold text-base leading-snug mb-2">
                  {item.judul}
                </Text>
                <Text className="text-slate-500 text-sm leading-relaxed" numberOfLines={2}>
                  {item.isi}
                </Text>
                <View className="flex-row items-center mt-4 border-t border-slate-50 pt-3 self-start">
                  <Text className="text-primary font-bold text-xs mr-1">Baca Selengkapnya</Text>
                  <Ionicons name="arrow-forward" size={12} color="#16A34A" />
                </View>
              </View>
            </TouchableOpacity>
          ))
        )}
        <View className="h-10" />
      </ScrollView>
    </SafeAreaView>
  );
}
