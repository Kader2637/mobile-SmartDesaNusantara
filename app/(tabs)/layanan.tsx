import React, { useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, SafeAreaView, ActivityIndicator } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { useStorage } from '../../hooks/useStorage';
import { Ionicons } from '@expo/vector-icons';

export interface PengajuanSurat {
  id: string;
  jenisSurat: string;
  nama: string;
  nik: string;
  nomorHp: string;
  alamat: string;
  keperluan: string;
  tanggal: string;
  status: 'Menunggu' | 'Disetujui' | 'Ditolak';
}

const JENIS_SURAT_LIST = [
  { id: 'domisili', nama: 'Surat Domisili', desc: 'Bukti domisili tempat tinggal resmi warga' },
  { id: 'sku', nama: 'Surat Keterangan Usaha', desc: 'Pengantar legalitas bagi wirausaha lokal' },
  { id: 'skck', nama: 'Surat Pengantar SKCK', desc: 'Syarat kepolisian menerbitkan rekam kriminal' },
  { id: 'sktm', nama: 'Surat Keterangan Tidak Mampu', desc: 'Keringanan biaya sekolah, kesehatan & sosial' }
];

export default function LayananDesa() {
  const router = useRouter();
  const { data: pengajuanList, loading, refresh } = useStorage<PengajuanSurat>('layanan_pengajuan', []);

  // Refresh history when screen is focused
  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [])
  );

  const handleAjukan = (jenisSurat: string) => {
    router.push({
      pathname: '/layanan/pengajuan',
      params: { jenisSurat }
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Menunggu':
        return 'bg-amber-100 text-amber-600 border-amber-200';
      case 'Disetujui':
        return 'bg-green-100 text-green-600 border-green-200';
      case 'Ditolak':
        return 'bg-red-100 text-red-600 border-red-200';
      default:
        return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-bgLight">
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-6 py-4">
        {/* Section Title */}
        <View className="mb-6">
          <Text className="text-xl font-black text-textDark">Ajukan Dokumen & Surat</Text>
          <Text className="text-slate-500 text-sm mt-1">
            Pilih jenis surat di bawah untuk melakukan pengajuan secara online
          </Text>
        </View>

        {/* Jenis Surat Options */}
        <View className="mb-8">
          {JENIS_SURAT_LIST.map((item) => (
            <TouchableOpacity
              key={item.id}
              className="bg-white border border-slate-100 rounded-3xl p-5 mb-4 shadow-sm flex-row justify-between items-center active:bg-slate-50"
              onPress={() => handleAjukan(item.nama)}
            >
              <View className="flex-1 pr-4">
                <Text className="text-textDark font-extrabold text-[16px]">{item.nama}</Text>
                <Text className="text-slate-500 text-xs mt-1 leading-relaxed">{item.desc}</Text>
              </View>
              <View className="bg-primary/10 p-2.5 rounded-2xl">
                <Ionicons name="arrow-forward" size={18} color="#16A34A" />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Riwayat Pengajuan */}
        <View className="mb-10">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-extrabold text-textDark">Riwayat Pengajuan Anda</Text>
            <TouchableOpacity onPress={refresh} className="p-1">
              <Ionicons name="refresh" size={18} color="#16A34A" />
            </TouchableOpacity>
          </View>

          {loading ? (
            <View className="py-10 justify-center items-center">
              <ActivityIndicator size="small" color="#16A34A" />
            </View>
          ) : pengajuanList.length === 0 ? (
            <View className="bg-white border border-dashed border-slate-200 rounded-3xl p-8 items-center justify-center">
              <Ionicons name="document-text-outline" size={40} color="#94A3B8" />
              <Text className="text-slate-500 text-sm font-semibold mt-3 text-center">
                Belum ada riwayat pengajuan surat.
              </Text>
              <Text className="text-slate-400 text-xs mt-1 text-center">
                Surat yang Anda ajukan akan terdaftar di sini.
              </Text>
            </View>
          ) : (
            pengajuanList.map((item) => (
              <TouchableOpacity
                key={item.id}
                className="bg-white border border-slate-100 rounded-3xl p-4.5 mb-3.5 shadow-sm active:bg-slate-50"
                onPress={() => router.push(`/layanan/${item.id}`)}
              >
                <View className="flex-row justify-between items-start mb-2">
                  <View className="flex-1 pr-2">
                    <Text className="text-textDark font-bold text-base" numberOfLines={1}>
                      {item.jenisSurat}
                    </Text>
                    <Text className="text-slate-400 text-xs mt-0.5">{item.tanggal}</Text>
                  </View>
                  <View className={`px-3 py-1 rounded-xl border ${getStatusColor(item.status).split(' ')[0]} ${getStatusColor(item.status).split(' ')[2]}`}>
                    <Text className={`text-[11px] font-extrabold uppercase ${getStatusColor(item.status).split(' ')[1]}`}>
                      {item.status}
                    </Text>
                  </View>
                </View>
                <View className="border-t border-slate-50 pt-2 flex-row justify-between items-center">
                  <Text className="text-slate-500 text-xs leading-relaxed" numberOfLines={1}>
                    Keperluan: {item.keperluan}
                  </Text>
                  <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
