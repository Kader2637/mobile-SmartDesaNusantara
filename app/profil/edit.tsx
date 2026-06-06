import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, SafeAreaView, KeyboardAvoidingView, Platform } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { useRouter, Stack } from 'expo-router';
import { useAuth, User } from '../../context/auth';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { Ionicons } from '@expo/vector-icons';

interface EditFormInputs {
  namaLengkap: string;
  email: string;
  nomorHp: string;
  rt: string;
  rw: string;
}

export default function EditProfil() {
  const { user, updateProfile } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const { control, handleSubmit, formState: { errors } } = useForm<EditFormInputs>({
    defaultValues: {
      namaLengkap: user?.namaLengkap || '',
      email: user?.email || '',
      nomorHp: user?.nomorHp || '',
      rt: user?.rt || '',
      rw: user?.rw || ''
    }
  });

  const onSubmit = async (data: EditFormInputs) => {
    setLoading(true);
    // Generate new photo avatar if name is changed
    const photo = `https://ui-avatars.com/api/?name=${encodeURIComponent(data.namaLengkap)}&background=16A34A&color=fff&size=128`;
    
    const res = await updateProfile({
      ...data,
      photo
    });
    setLoading(false);

    if (res.success) {
      Alert.alert(
        "Profil Diperbarui",
        "Data profil kependudukan Anda berhasil diperbarui.",
        [{ text: "OK", onPress: () => router.back() }]
      );
    } else {
      Alert.alert("Gagal", res.message);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-bgLight">
      <Stack.Screen
        options={{
          headerShown: true,
          title: "Ubah Data Profil",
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
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="px-6 py-6" showsVerticalScrollIndicator={false}>
          <View className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm mb-6">
            
            <Controller
              control={control}
              rules={{ required: "Nama Lengkap wajib diisi" }}
              name="namaLengkap"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Nama Lengkap"
                  placeholder="Masukkan nama lengkap"
                  autoCapitalize="words"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.namaLengkap?.message}
                />
              )}
            />

            <Controller
              control={control}
              rules={{
                required: "Email wajib diisi",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Format email tidak valid"
                }
              }}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Alamat Email"
                  placeholder="contoh@email.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.email?.message}
                />
              )}
            />

            <Controller
              control={control}
              rules={{
                required: "Nomor HP wajib diisi",
                pattern: {
                  value: /^[0-9]{10,14}$/,
                  message: "Nomor HP tidak valid (10-14 digit)"
                }
              }}
              name="nomorHp"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Nomor WhatsApp / HP"
                  placeholder="Contoh: 08123456789"
                  keyboardType="phone-pad"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.nomorHp?.message}
                />
              )}
            />

            <View className="flex-row justify-between">
              <View className="w-[47%]">
                <Controller
                  control={control}
                  rules={{
                    required: "RT wajib",
                    pattern: { value: /^[0-9]+$/, message: "Angka saja" }
                  }}
                  name="rt"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                      label="RT"
                      placeholder="Contoh: 03"
                      keyboardType="numeric"
                      maxLength={3}
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      error={errors.rt?.message}
                    />
                  )}
                />
              </View>
              <View className="w-[47%]">
                <Controller
                  control={control}
                  rules={{
                    required: "RW wajib",
                    pattern: { value: /^[0-9]+$/, message: "Angka saja" }
                  }}
                  name="rw"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                      label="RW"
                      placeholder="Contoh: 02"
                      keyboardType="numeric"
                      maxLength={3}
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      error={errors.rw?.message}
                    />
                  )}
                />
              </View>
            </View>

            <Button
              title="Simpan Perubahan"
              onPress={handleSubmit(onSubmit)}
              isLoading={loading}
              className="mt-4"
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
