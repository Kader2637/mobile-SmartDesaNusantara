import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, SafeAreaView, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { useRouter, Stack } from 'expo-router';
import { useStorage } from '../../hooks/useStorage';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { Ionicons } from '@expo/vector-icons';

interface Pengaduan {
  id: string;
  judul: string;
  kategori: string;
  deskripsi: string;
  tanggal: string;
  status: 'Menunggu' | 'Diproses' | 'Selesai';
}

interface FormInputs {
  judul: string;
  kategori: string;
  deskripsi: string;
}

const CATEGORIES = ['Kebersihan', 'Keamanan', 'Infrastruktur / Fasum', 'Layanan Sosial', 'Lainnya'];

export default function PengaduanWarga() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'buat' | 'riwayat'>('buat');
  const [selectedCat, setSelectedCat] = useState(CATEGORIES[0]);

  // Hook to handle AsyncStorage
  const { data: pengaduanList, loading: loadingList, addItem } = useStorage<Pengaduan>('pengaduan_list', []);

  const { control, handleSubmit, reset, formState: { errors } } = useForm<FormInputs>({
    defaultValues: {
      judul: '',
      deskripsi: ''
    }
  });

  const onSubmit = async (data: FormInputs) => {
    setLoading(true);
    const dateStr = new Date().toISOString().split('T')[0];
    const newPengaduan: Pengaduan = {
      id: Math.random().toString(36).substr(2, 9),
      judul: data.judul,
      kategori: selectedCat,
      deskripsi: data.deskripsi,
      tanggal: dateStr,
      status: 'Menunggu'
    };

    const res = await addItem(newPengaduan);
    setLoading(false);

    if (res.success) {
      Alert.alert(
        "Pengaduan Terkirim",
        "Pengaduan Anda telah terdaftar dan akan segera ditinjau oleh ketua RT/RW.",
        [{
          text: "Lihat Riwayat",
          onPress: () => {
            reset();
            setActiveTab('riwayat');
          }
        }]
      );
    } else {
      Alert.alert("Gagal", "Terjadi kesalahan saat menyimpan pengaduan.");
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-bgLight">
      <Stack.Screen
        options={{
          headerShown: true,
          title: "Pengaduan Warga",
          headerTitleStyle: { fontWeight: '800', fontSize: 18, color: '#0F172A' },
          headerTitleAlign: 'center',
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} className="p-2 ml-1">
              <Ionicons name="arrow-back" size={22} color="#0F172A" />
            </TouchableOpacity>
          )
        }}
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        {/* Toggle tabs */}
        <View className="flex-row px-6 pt-4 bg-white border-b border-slate-100 shadow-xs">
          <TouchableOpacity
            onPress={() => setActiveTab('buat')}
            className={`flex-1 pb-3 items-center border-b-2 ${
              activeTab === 'buat' ? 'border-primary' : 'border-transparent'
            }`}
          >
            <Text className={`font-bold text-sm ${activeTab === 'buat' ? 'text-primary' : 'text-slate-400'}`}>
              Buat Pengaduan
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setActiveTab('riwayat')}
            className={`flex-1 pb-3 items-center border-b-2 ${
              activeTab === 'riwayat' ? 'border-primary' : 'border-transparent'
            }`}
          >
            <Text className={`font-bold text-sm ${activeTab === 'riwayat' ? 'text-primary' : 'text-slate-400'}`}>
              Riwayat Laporan ({pengaduanList.length})
            </Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'buat' ? (
          <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="px-6 py-6" showsVerticalScrollIndicator={false}>
            <View className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm mb-6">
              <Controller
                control={control}
                rules={{ required: "Judul pengaduan wajib diisi" }}
                name="judul"
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input
                    label="Judul Laporan"
                    placeholder="Tuliskan judul singkat pengaduan"
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    error={errors.judul?.message}
                  />
                )}
              />

              {/* Category Picker Mockup */}
              <Text className="text-textDark font-medium mb-1.5 text-sm">Kategori Pengaduan</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row mb-4 pb-2">
                {CATEGORIES.map((cat) => {
                  const isSelected = selectedCat === cat;
                  return (
                    <TouchableOpacity
                      key={cat}
                      onPress={() => setSelectedCat(cat)}
                      className={`px-4 py-2.5 rounded-2xl mr-2 border ${
                        isSelected ? 'bg-primary border-primary' : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <Text className={`text-xs font-bold ${isSelected ? 'text-white' : 'text-slate-500'}`}>
                        {cat}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>

              <Controller
                control={control}
                rules={{ required: "Deskripsi pengaduan wajib diisi" }}
                name="deskripsi"
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input
                    label="Detail Laporan / Kronologi"
                    placeholder="Deskripsikan pengaduan secara lengkap dan jelas"
                    multiline
                    numberOfLines={4}
                    className="h-28"
                    style={{ textAlignVertical: 'top' }}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    error={errors.deskripsi?.message}
                  />
                )}
              />

              <Button
                title="Kirim Laporan Pengaduan"
                onPress={handleSubmit(onSubmit)}
                isLoading={loading}
                className="mt-4"
              />
            </View>
          </ScrollView>
        ) : (
          <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-6 py-6">
            {loadingList ? (
              <View className="py-10 justify-center items-center">
                <ActivityIndicator size="small" color="#16A34A" />
              </View>
            ) : pengaduanList.length === 0 ? (
              <View className="bg-white border border-dashed border-slate-200 rounded-3xl p-8 items-center justify-center py-12">
                <Ionicons name="megaphone-outline" size={44} color="#94A3B8" />
                <Text className="text-slate-500 text-sm font-semibold mt-3 text-center">
                  Belum ada laporan pengaduan.
                </Text>
                <Text className="text-slate-400 text-xs mt-1 text-center">
                  Setiap aspirasi atau keluhan Anda dapat dilaporkan di sini.
                </Text>
              </View>
            ) : (
              pengaduanList.map((item) => (
                <View
                  key={item.id}
                  className="bg-white border border-slate-100 rounded-3xl p-5 mb-4 shadow-sm"
                >
                  <View className="flex-row justify-between items-start mb-3">
                    <View className="flex-1 pr-2">
                      <View className="flex-row items-center mb-1">
                        <Text className="text-primary text-[10px] font-black uppercase tracking-wider">
                          {item.kategori}
                        </Text>
                        <View className="w-1.5 h-1.5 rounded-full bg-slate-200 mx-2" />
                        <Text className="text-slate-400 text-xs font-semibold">{item.tanggal}</Text>
                      </View>
                      <Text className="text-textDark font-extrabold text-base leading-snug">{item.judul}</Text>
                    </View>
                    <View className="bg-amber-50 border border-amber-100 px-2.5 py-1 rounded-xl">
                      <Text className="text-amber-600 text-[10px] font-extrabold uppercase">
                        {item.status}
                      </Text>
                    </View>
                  </View>
                  <Text className="text-slate-500 text-sm leading-relaxed border-t border-slate-50 pt-2.5">
                    {item.deskripsi}
                  </Text>
                </View>
              ))
            )}
            <View className="h-10" />
          </ScrollView>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
