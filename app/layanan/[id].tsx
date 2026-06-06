import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, SafeAreaView, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { useStorage } from '../../hooks/useStorage';
import { PengajuanSurat } from '../(tabs)/layanan';
import { Ionicons } from '@expo/vector-icons';

export default function LayananDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { data: pengajuanList, loading } = useStorage<PengajuanSurat>('layanan_pengajuan', []);

  const pengajuan = pengajuanList.find((p) => p.id === id);

  const getStatusDetails = (status: string) => {
    switch (status) {
      case 'Menunggu':
        return {
          bg: 'bg-amber-100 text-amber-600 border-amber-200',
          desc: 'Dokumen sedang diperiksa oleh perangkat desa setempat. Silakan tunggu informasi selanjutnya.',
          icon: 'time-outline'
        };
      case 'Disetujui':
        return {
          bg: 'bg-green-100 text-green-600 border-green-200',
          desc: 'Surat disetujui dan siap diambil di Kantor Balai Desa dengan membawa KTP asli.',
          icon: 'checkmark-circle-outline'
        };
      case 'Ditolak':
        return {
          bg: 'bg-red-100 text-red-600 border-red-200',
          desc: 'Pengajuan ditolak. Silakan ajukan ulang dengan melampirkan berkas data yang benar.',
          icon: 'close-circle-outline'
        };
      default:
        return {
          bg: 'bg-slate-100 text-slate-600 border-slate-200',
          desc: '',
          icon: 'help-circle-outline'
        };
    }
  };

  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-bgLight justify-center items-center">
        <ActivityIndicator size="large" color="#16A34A" />
      </SafeAreaView>
    );
  }

  if (!pengajuan) {
    return (
      <SafeAreaView className="flex-1 bg-bgLight justify-center items-center">
        <Text className="text-textDark font-bold">Pengajuan tidak ditemukan</Text>
        <TouchableOpacity onPress={() => router.back()} className="mt-4 bg-primary px-4 py-2 rounded-xl">
          <Text className="text-white font-bold">Kembali</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const details = getStatusDetails(pengajuan.status);

  return (
    <SafeAreaView className="flex-1 bg-bgLight">
      <Stack.Screen
        options={{
          headerShown: true,
          title: "Detail Pengajuan",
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
        
        {/* Status Box Banner */}
        <View className={`border rounded-3xl p-5 mb-6 flex-row items-start ${details.bg.split(' ')[0]} ${details.bg.split(' ')[2]}`}>
          <Ionicons name={details.icon as any} size={28} className={details.bg.split(' ')[1]} />
          <View className="ml-3 flex-1">
            <Text className={`font-black text-[15px] uppercase ${details.bg.split(' ')[1]}`}>
              Status: {pengajuan.status}
            </Text>
            <Text className="text-slate-600 text-xs mt-1 leading-relaxed">
              {details.desc}
            </Text>
          </View>
        </View>

        {/* Certificate details */}
        <View className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm mb-8">
          <Text className="text-textDark font-extrabold text-base mb-4 border-b border-slate-50 pb-2">
            Rincian Dokumen
          </Text>

          <View className="mb-4">
            <Text className="text-slate-400 text-xs font-bold uppercase">Jenis Surat</Text>
            <Text className="text-textDark font-bold text-sm mt-1">{pengajuan.jenisSurat}</Text>
          </View>

          <View className="mb-4">
            <Text className="text-slate-400 text-xs font-bold uppercase">Tanggal Pengajuan</Text>
            <Text className="text-textDark font-bold text-sm mt-1">{pengajuan.tanggal}</Text>
          </View>

          <View className="mb-4">
            <Text className="text-slate-400 text-xs font-bold uppercase">Nama Pemohon</Text>
            <Text className="text-textDark font-bold text-sm mt-1">{pengajuan.nama}</Text>
          </View>

          <View className="mb-4">
            <Text className="text-slate-400 text-xs font-bold uppercase">NIK Pemohon</Text>
            <Text className="text-textDark font-bold text-sm mt-1">{pengajuan.nik}</Text>
          </View>

          <View className="mb-4">
            <Text className="text-slate-400 text-xs font-bold uppercase">Nomor HP / WA</Text>
            <Text className="text-textDark font-bold text-sm mt-1">{pengajuan.nomorHp}</Text>
          </View>

          <View className="mb-4">
            <Text className="text-slate-400 text-xs font-bold uppercase">Alamat Lengkap</Text>
            <Text className="text-textDark font-bold text-sm mt-1 leading-relaxed">{pengajuan.alamat}</Text>
          </View>

          <View className="mb-1">
            <Text className="text-slate-400 text-xs font-bold uppercase">Keperluan Pembuatan</Text>
            <Text className="text-textDark font-bold text-sm mt-1 leading-relaxed">{pengajuan.keperluan}</Text>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
