import React, { useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, SafeAreaView, ActivityIndicator } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { useStorage } from '../../hooks/useStorage';
import { dummyTagihanIuran, dummyKasSummary } from '../../data/kas';
import { Ionicons } from '@expo/vector-icons';

export interface TagihanIuran {
  id: string;
  nama: string;
  nominal: number;
  bulan: string;
  status: 'Belum Bayar' | 'Menunggu Verifikasi' | 'Lunas';
  buktiBayar?: string;
  tanggalBayar?: string;
}

export default function KasRT() {
  const router = useRouter();
  const { data: tagihanList, loading, refresh } = useStorage<TagihanIuran>('kas_tagihan_iuran', dummyTagihanIuran);

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [])
  );

  // Format currency helper
  const formatIDR = (num: number) => {
    return 'Rp ' + num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  };

  // Status Badge configurations
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Belum Bayar':
        return {
          bg: 'bg-red-50 border-red-100',
          text: 'text-red-600',
          label: 'Belum Bayar'
        };
      case 'Menunggu Verifikasi':
        return {
          bg: 'bg-amber-50 border-amber-100',
          text: 'text-amber-600',
          label: 'Menunggu Verifikasi'
        };
      case 'Lunas':
        return {
          bg: 'bg-green-50 border-green-100',
          text: 'text-green-600',
          label: 'Lunas'
        };
      default:
        return {
          bg: 'bg-slate-50 border-slate-100',
          text: 'text-slate-600',
          label: status
        };
    }
  };

  const handlePay = (tagihan: TagihanIuran) => {
    if (tagihan.status !== 'Belum Bayar') return;
    router.push({
      pathname: '/kas/pembayaran',
      params: { id: tagihan.id, nama: tagihan.nama, nominal: tagihan.nominal.toString() }
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-bgLight">
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-6 py-4">
        
        {/* Total Kas Card */}
        <View className="bg-primary rounded-3xl p-6 shadow-md mb-6 border border-primary/20">
          <View className="flex-row justify-between items-center mb-1.5">
            <Text className="text-green-100 text-xs font-bold uppercase tracking-wider">Saldo Kas RT Aktif</Text>
            <Ionicons name="wallet" size={20} color="#ffffff" />
          </View>
          <Text className="text-white text-3xl font-black tracking-tight">{formatIDR(dummyKasSummary.saldo)}</Text>
          
          <View className="border-t border-white/20 mt-4 pt-4 flex-row justify-between">
            <View className="w-[48%]">
              <Text className="text-green-100 text-[10px] uppercase font-bold mb-0.5">Total Pemasukan</Text>
              <Text className="text-white font-extrabold text-sm">{formatIDR(dummyKasSummary.totalPemasukan)}</Text>
            </View>
            <View className="w-[48%]">
              <Text className="text-green-100 text-[10px] uppercase font-bold mb-0.5">Total Pengeluaran</Text>
              <Text className="text-white font-extrabold text-sm">{formatIDR(dummyKasSummary.totalPengeluaran)}</Text>
            </View>
          </View>
        </View>

        {/* Transparansi Keuangan Navigation Button */}
        <TouchableOpacity
          className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm mb-6 flex-row justify-between items-center active:bg-slate-50"
          onPress={() => router.push('/kas/transparansi')}
        >
          <View className="flex-row items-center">
            <View className="bg-indigo-50 p-2.5 rounded-xl mr-3">
              <Ionicons name="bar-chart" size={18} color="#4F46E5" />
            </View>
            <View>
              <Text className="text-textDark font-extrabold text-[15px]">Transparansi Keuangan</Text>
              <Text className="text-slate-400 text-xs mt-0.5">Lihat rincian pemasukan & pengeluaran kas RT</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
        </TouchableOpacity>

        {/* Tagihan Section */}
        <View className="mb-10">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-extrabold text-textDark">Iuran Warga Periode Ini</Text>
            <TouchableOpacity onPress={refresh} className="p-1">
              <Ionicons name="refresh" size={18} color="#16A34A" />
            </TouchableOpacity>
          </View>

          {loading ? (
            <View className="py-10 justify-center items-center">
              <ActivityIndicator size="small" color="#16A34A" />
            </View>
          ) : (
            tagihanList.map((item) => {
              const badge = getStatusBadge(item.status);
              return (
                <TouchableOpacity
                  key={item.id}
                  disabled={item.status !== 'Belum Bayar'}
                  className="bg-white border border-slate-100 rounded-3xl p-5 mb-4 shadow-sm active:bg-slate-50"
                  onPress={() => handlePay(item)}
                >
                  <View className="flex-row justify-between items-start mb-3">
                    <View className="flex-1 pr-2">
                      <Text className="text-textDark font-extrabold text-base leading-snug">{item.nama}</Text>
                      <Text className="text-slate-400 text-xs mt-0.5">{item.bulan}</Text>
                    </View>
                    <View className={`px-2.5 py-1 rounded-xl border ${badge.bg}`}>
                      <Text className={`text-[10px] font-extrabold uppercase ${badge.text}`}>
                        {badge.label}
                      </Text>
                    </View>
                  </View>

                  <View className="border-t border-slate-50 pt-3 flex-row justify-between items-center">
                    <View>
                      <Text className="text-slate-400 text-[10px] font-bold uppercase">Nominal</Text>
                      <Text className="text-primary font-black text-[15px]">{formatIDR(item.nominal)}</Text>
                    </View>
                    
                    {item.status === 'Belum Bayar' ? (
                      <View className="bg-primary px-4 py-2 rounded-xl flex-row items-center">
                        <Text className="text-white text-xs font-extrabold mr-1">Bayar</Text>
                        <Ionicons name="chevron-forward" size={12} color="#ffffff" />
                      </View>
                    ) : item.status === 'Menunggu Verifikasi' ? (
                      <Text className="text-slate-400 text-xs italic">Verifikasi Admin</Text>
                    ) : (
                      <View className="flex-row items-center">
                        <Ionicons name="checkmark-circle" size={16} color="#16A34A" />
                        <Text className="text-green-600 text-xs font-bold ml-1">Lunas</Text>
                      </View>
                    )}
                  </View>
                </TouchableOpacity>
              );
            })
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
