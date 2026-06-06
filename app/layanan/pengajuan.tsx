import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, SafeAreaView, KeyboardAvoidingView, Platform } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { useRouter, useLocalSearchParams, Stack } from 'expo-router';
import { useAuth } from '../../context/auth';
import { useStorage } from '../../hooks/useStorage';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { Ionicons } from '@expo/vector-icons';
import { PengajuanSurat } from '../(tabs)/layanan';

interface FormInputs {
  nama: string;
  nik: string;
  nomorHp: string;
  alamat: string;
  keperluan: string;
}

export default function PengajuanForm() {
  const { user } = useAuth();
  const router = useRouter();
  const { jenisSurat } = useLocalSearchParams<{ jenisSurat: string }>();
  const [loading, setLoading] = useState(false);

  // Hook to handle AsyncStorage
  const { addItem } = useStorage<PengajuanSurat>('layanan_pengajuan', []);

  const { control, handleSubmit, formState: { errors } } = useForm<FormInputs>({
    defaultValues: {
      nama: user?.namaLengkap || '',
      nik: user?.nik || '',
      nomorHp: user?.nomorHp || '',
      alamat: '',
      keperluan: ''
    }
  });

  const onSubmit = async (data: FormInputs) => {
    setLoading(true);
    const dateStr = new Date().toISOString().split('T')[0];
    const newPengajuan: PengajuanSurat = {
      id: Math.random().toString(36).substr(2, 9),
      jenisSurat: jenisSurat || 'Surat Domisili',
      nama: data.nama,
      nik: data.nik,
      nomorHp: data.nomorHp,
      alamat: data.alamat,
      keperluan: data.keperluan,
      tanggal: dateStr,
      status: 'Menunggu'
    };

    const res = await addItem(newPengajuan);
    setLoading(false);

    if (res.success) {
      Alert.alert(
        "Pengajuan Berhasil",
        `Pengajuan ${jenisSurat} Anda telah diajukan dan sedang diproses.`,
        [{ text: "OK", onPress: () => router.back() }]
      );
    } else {
      Alert.alert("Gagal", "Terjadi kesalahan saat menyimpan pengajuan.");
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-bgLight">
      <Stack.Screen
        options={{
          headerShown: true,
          title: `Pengajuan ${jenisSurat || 'Surat'}`,
          headerTitleStyle: { fontWeight: '800', fontSize: 16, color: '#0F172A' },
          headerTitleAlign: 'center',
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} className="p-2 ml-1">
              <Ionicons name="close" size={22} color="#0F172A" />
            </TouchableOpacity>
          )
        }}
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="px-6 py-6">
          <View className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm mb-6">
            <Controller
              control={control}
              rules={{ required: "Nama Pemohon wajib diisi" }}
              name="nama"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Nama Lengkap Pemohon"
                  placeholder="Masukkan nama lengkap"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.nama?.message}
                />
              )}
            />

            <Controller
              control={control}
              rules={{
                required: "NIK wajib diisi",
                pattern: { value: /^[0-9]{16}$/, message: "NIK harus 16 digit" }
              }}
              name="nik"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="NIK (Nomor Induk Kependudukan)"
                  placeholder="Masukkan NIK 16 digit"
                  keyboardType="numeric"
                  maxLength={16}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.nik?.message}
                />
              )}
            />

            <Controller
              control={control}
              rules={{ required: "Nomor HP/WhatsApp wajib diisi" }}
              name="nomorHp"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Nomor HP / WhatsApp Aktif"
                  placeholder="Masukkan nomor telepon"
                  keyboardType="phone-pad"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.nomorHp?.message}
                />
              )}
            />

            <Controller
              control={control}
              rules={{ required: "Alamat Lengkap wajib diisi" }}
              name="alamat"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Alamat Lengkap"
                  placeholder="Tuliskan RT/RW, Dusun, dan Desa"
                  multiline
                  numberOfLines={3}
                  className="h-24"
                  style={{ textAlignVertical: 'top' }}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.alamat?.message}
                />
              )}
            />

            <Controller
              control={control}
              rules={{ required: "Keperluan pembuatan surat wajib diisi" }}
              name="keperluan"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Keperluan Pengajuan"
                  placeholder="Contoh: Mengurus beasiswa anak"
                  multiline
                  numberOfLines={2}
                  className="h-20"
                  style={{ textAlignVertical: 'top' }}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.keperluan?.message}
                />
              )}
            />

            <Button
              title="Kirim Pengajuan Surat"
              onPress={handleSubmit(onSubmit)}
              isLoading={loading}
              className="mt-6"
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
