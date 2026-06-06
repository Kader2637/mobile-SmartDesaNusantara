import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, Image, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { dummyUMKM, UMKM } from '../../data/umkm';
import { Ionicons } from '@expo/vector-icons';

const CATEGORIES = ['Semua', 'Makanan Ringan', 'Fashion & Tekstil', 'Kerajinan Tangan', 'Kuliner', 'Lainnya'];

export default function UMKMDesa() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const filteredUMKM = dummyUMKM.filter((item) => {
    const matchesSearch =
      item.nama.toLowerCase().includes(search.toLowerCase()) ||
      item.pemilik.toLowerCase().includes(search.toLowerCase()) ||
      item.kategori.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === 'Semua' ||
      item.kategori === selectedCategory ||
      (selectedCategory === 'Lainnya' &&
        !['Makanan Ringan', 'Fashion & Tekstil', 'Kerajinan Tangan', 'Kuliner'].includes(item.kategori));

    return matchesSearch && matchesCategory;
  });

  return (
    <SafeAreaView className="flex-1 bg-bgLight">
      <View className="px-6 pt-4 pb-2 bg-white shadow-sm border-b border-slate-100">
        {/* Search Bar */}
        <View className="flex-row items-center bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 mb-3">
          <Ionicons name="search" size={20} color="#94A3B8" />
          <TextInput
            placeholder="Cari UMKM, pemilik, atau produk..."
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

        {/* Category Horizontal list */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 8 }}
        >
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                onPress={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-2xl mr-2.5 border ${
                  isSelected
                    ? 'bg-primary border-primary'
                    : 'bg-white border-slate-200'
                }`}
              >
                <Text
                  className={`text-xs font-bold ${
                    isSelected ? 'text-white' : 'text-slate-500'
                  }`}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Grid of UMKM Cards */}
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-6 py-4">
        {filteredUMKM.length === 0 ? (
          <View className="py-20 items-center justify-center">
            <Ionicons name="storefront-outline" size={48} color="#94A3B8" />
            <Text className="text-slate-500 text-sm font-semibold mt-4 text-center">
              Tidak menemukan UMKM yang sesuai.
            </Text>
            <Text className="text-slate-400 text-xs mt-1 text-center">
              Coba gunakan kata kunci atau kategori lain.
            </Text>
          </View>
        ) : (
          <View className="flex-row flex-wrap justify-between pb-8">
            {filteredUMKM.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={{ width: '48%' }}
                className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm mb-4 active:scale-98"
                onPress={() => router.push(`/umkm/${item.id}`)}
              >
                <Image source={{ uri: item.foto }} className="w-full h-28 object-cover" />
                
                <View className="p-3">
                  <Text className="text-[10px] text-primary font-bold uppercase tracking-wider mb-1">
                    {item.kategori}
                  </Text>
                  
                  <Text className="text-textDark font-extrabold text-[14px] leading-tight" numberOfLines={1}>
                    {item.nama}
                  </Text>
                  
                  <Text className="text-slate-400 text-xs font-semibold mt-1" numberOfLines={1}>
                    Oleh: {item.pemilik}
                  </Text>
                  
                  <View className="flex-row items-center mt-2.5 bg-slate-50 rounded-xl px-2 py-1.5 self-start">
                    <Ionicons name="location-sharp" size={10} color="#16A34A" />
                    <Text className="text-[10px] text-slate-500 font-semibold ml-0.5" numberOfLines={1}>
                      {item.alamat.split(',')[0]}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
