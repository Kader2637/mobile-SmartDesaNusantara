import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter, Stack } from 'expo-router';
import { dummyTransparansi, dummyKasSummary } from '../../data/kas';
import { Ionicons } from '@expo/vector-icons';

export default function TransparansiKeuangan() {
  const router = useRouter();
  const [filterType, setFilterType] = useState<'semua' | 'pemasukan' | 'pengeluaran'>('semua');

  // Format currency helper
  const formatIDR = (num: number) => {
    return 'Rp ' + num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  };

  const filteredItems = dummyTransparansi.filter((item) => {
    if (filterType === 'semua') return true;
    return item.tipe === filterType;
  });

  return (
    <SafeAreaView className="flex-1 bg-bgLight">
      <Stack.Screen
        options={{
          headerShown: true,
          title: "Transparansi Keuangan",
          headerTitleStyle: { fontWeight: '800', fontSize: 16, color: '#0F172A' },
          headerTitleAlign: 'center',
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} className="p-2 ml-1">
              <Ionicons name="arrow-back" size={22} color="#0F172A" />
            </TouchableOpacity>
          )
        }}
      />
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-6 py-6">
        
        {/* Cash Balance overview cards */}
        <View className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm mb-6 flex-row justify-between">
          <View className="w-[48%] items-center py-2 border-r border-slate-50">
            <Text className="text-slate-400 text-[10px] font-bold uppercase mb-1.5">Pemasukan RT</Text>
            <Text className="text-green-600 font-black text-sm">{formatIDR(dummyKasSummary.totalPemasukan)}</Text>
          </View>
          <View className="w-[48%] items-center py-2">
            <Text className="text-slate-400 text-[10px] font-bold uppercase mb-1.5">Pengeluaran RT</Text>
            <Text className="text-red-600 font-black text-sm">{formatIDR(dummyKasSummary.totalPengeluaran)}</Text>
          </View>
        </View>

        {/* Filter buttons */}
        <View className="flex-row mb-6 bg-slate-100/60 p-1.5 rounded-2xl border border-slate-200/50">
          {(['semua', 'pemasukan', 'pengeluaran'] as const).map((type) => {
            const isSelected = filterType === type;
            return (
              <TouchableOpacity
                key={type}
                onPress={() => setFilterType(type)}
                className={`flex-1 py-2.5 rounded-xl ${
                  isSelected ? 'bg-white shadow-xs' : 'bg-transparent'
                }`}
              >
                <Text
                  className={`text-center text-xs font-extrabold capitalize ${
                    isSelected ? 'text-primary' : 'text-slate-500'
                  }`}
                >
                  {type}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Transactions list */}
        <View className="mb-10">
          <Text className="text-[15px] font-extrabold text-textDark mb-4">Catatan Kas Masuk & Keluar</Text>
          
          {filteredItems.map((item) => {
            const isIncome = item.tipe === 'pemasukan';
            return (
              <View
                key={item.id}
                className="bg-white border border-slate-100 rounded-3xl p-5 mb-4 shadow-sm"
              >
                <View className="flex-row justify-between items-start mb-2">
                  <View className="flex-1 pr-2">
                    <View className="flex-row items-center mb-1">
                      <View className={`w-2 h-2 rounded-full mr-2 ${isIncome ? 'bg-green-500' : 'bg-red-500'}`} />
                      <Text className="text-slate-400 text-[10px] font-bold uppercase tracking-wide">
                        {item.kategori}
                      </Text>
                    </View>
                    <Text className="text-textDark font-bold text-sm leading-snug">{item.keterangan}</Text>
                  </View>
                  <Text className={`font-black text-[15px] ${isIncome ? 'text-green-600' : 'text-red-600'}`}>
                    {isIncome ? '+' : '-'} {formatIDR(item.nominal)}
                  </Text>
                </View>
                <View className="border-t border-slate-50 pt-2 flex-row justify-between items-center mt-1">
                  <Text className="text-slate-400 text-[11px] font-semibold">Tanggal: {item.tanggal}</Text>
                  <View className={`px-2 py-0.5 rounded-lg border ${
                    isIncome ? 'bg-green-50/50 border-green-100' : 'bg-red-50/50 border-red-100'
                  }`}>
                    <Text className={`text-[9px] font-extrabold capitalize ${
                      isIncome ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {item.tipe}
                    </Text>
                  </View>
                </View>
              </View>
            );
          })}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
