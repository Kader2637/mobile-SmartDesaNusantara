import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, SafeAreaView, KeyboardAvoidingView, Platform } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { Link, useRouter } from 'expo-router';
import { useAuth, User } from '../../context/auth';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { Ionicons } from '@expo/vector-icons';

export default function Register() {
  const { register } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [secureText, setSecureText] = useState(true);

  const { control, handleSubmit, formState: { errors } } = useForm<User>({
    defaultValues: {
      namaLengkap: '',
      nik: '',
      email: '',
      nomorHp: '',
      password: '',
      rt: '',
      rw: ''
    }
  });

  const onSubmit = async (data: User) => {
    setLoading(true);
    // Add default photo placeholder
    const fullData = {
      ...data,
      role: 'masyarakat' as const,
      photo: `https://ui-avatars.com/api/?name=${encodeURIComponent(data.namaLengkap)}&background=16A34A&color=fff&size=128`
    };
    const res = await register(fullData);
    setLoading(false);

    if (res.success) {
      Alert.alert("Registrasi Berhasil", "Akun Anda telah terdaftar dan login otomatis.", [
        { text: "Lanjut ke Dashboard", onPress: () => router.replace('/(tabs)') }
      ]);
    } else {
      Alert.alert("Registrasi Gagal", res.message);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-bgLight">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="px-6 py-8">
          <View className="items-center mt-4 mb-6">
            <View className="bg-primary/10 p-3 rounded-2xl mb-3">
              <Ionicons name="person-add" size={36} color="#16A34A" />
            </View>
            <Text className="text-2xl font-extrabold text-textDark text-center">
              Daftar Akun Warga
            </Text>
            <Text className="text-slate-500 text-center text-sm">
              Lengkapi data kependudukan Anda untuk mulai menggunakan layanan
            </Text>
          </View>

          <View className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm mb-6">
            <Controller
              control={control}
              rules={{ required: "Nama Lengkap wajib diisi" }}
              name="namaLengkap"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Nama Lengkap sesuai KTP"
                  placeholder="Masukkan nama lengkap Anda"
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
                required: "NIK wajib diisi",
                pattern: {
                  value: /^[0-9]{16}$/,
                  message: "NIK harus berupa 16 digit angka"
                }
              }}
              name="nik"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="NIK (Nomor Induk Kependudukan)"
                  placeholder="Masukkan 16 digit NIK Anda"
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

            <View className="relative">
              <Controller
                control={control}
                rules={{
                  required: "Password wajib diisi",
                  minLength: {
                    value: 6,
                    message: "Password minimal 6 karakter"
                  }
                }}
                name="password"
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input
                    label="Buat Password"
                    placeholder="Minimal 6 karakter"
                    secureTextEntry={secureText}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    error={errors.password?.message}
                  />
                )}
              />
              <TouchableOpacity
                className="absolute right-4 top-11 p-2"
                onPress={() => setSecureText(!secureText)}
              >
                <Ionicons
                  name={secureText ? "eye-off-outline" : "eye-outline"}
                  size={20}
                  color="#94A3B8"
                />
              </TouchableOpacity>
            </View>

            <Button
              title="Daftar Sekarang"
              onPress={handleSubmit(onSubmit)}
              isLoading={loading}
              className="mt-4"
            />
          </View>

          <View className="flex-row justify-center items-center mt-2 mb-8">
            <Text className="text-slate-500 text-sm">Sudah punya akun? </Text>
            <Link href="/login" asChild>
              <TouchableOpacity>
                <Text className="text-primary font-bold text-sm">Masuk Disini</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
