import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, SafeAreaView, KeyboardAvoidingView, Platform } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { Link, useRouter } from 'expo-router';
import { useAuth } from '../../context/auth';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { Ionicons } from '@expo/vector-icons';

export default function Login() {
  const { login } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [secureText, setSecureText] = useState(true);

  const validateIdentifier = (value: string) => {
    const isNik = /^[0-9]{16}$/.test(value);
    const isEmail = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value);
    if (!isNik && !isEmail) {
      return "Masukkan 16 digit NIK atau Email yang valid";
    }
    return true;
  };

  const { control, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      identifier: '',
      password: ''
    }
  });

  const onSubmit = async (data: any) => {
    setLoading(true);
    const res = await login(data.identifier, data.password);
    setLoading(false);
    
    if (res.success) {
      router.replace('/(tabs)');
    } else {
      Alert.alert("Login Gagal", res.message);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-bgLight">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }} className="px-6 py-12">
          <View className="items-center mb-10">
            <View className="bg-primary/10 p-4 rounded-3xl mb-4">
              <Ionicons name="business" size={48} color="#16A34A" />
            </View>
            <Text className="text-3xl font-extrabold text-textDark text-center tracking-tight">
              Smart Desa
            </Text>
            <Text className="text-primary font-bold text-lg tracking-wider uppercase mb-1">
              Nusantara
            </Text>
            <Text className="text-slate-500 text-center text-sm">
              Silakan login untuk mengakses layanan warga
            </Text>
          </View>

          <View className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm mb-6">
            <Controller
              control={control}
              rules={{
                required: "NIK atau Email wajib diisi",
                validate: validateIdentifier
              }}
              name="identifier"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="NIK atau Email"
                  placeholder="Masukkan NIK atau Email"
                  autoCapitalize="none"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.identifier?.message}
                />
              )}
            />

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
                    label="Password"
                    placeholder="Masukkan password Anda"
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
              title="Masuk ke Dashboard"
              onPress={handleSubmit(onSubmit)}
              isLoading={loading}
              className="mt-4"
            />
          </View>

          <View className="flex-row justify-center items-center mt-2">
            <Text className="text-slate-500 text-sm">Belum terdaftar? </Text>
            <Link href="/register" asChild>
              <TouchableOpacity>
                <Text className="text-primary font-bold text-sm">Daftar Akun Warga</Text>
              </TouchableOpacity>
            </Link>
          </View>

          <View className="mt-8 items-center bg-slate-50 border border-slate-100 p-4 rounded-2xl">
            <Text className="text-slate-500 text-[11px] font-bold mb-1.5 text-center">
              💡 AKUN DEFAULT UNTUK TESTING (Password: password123)
            </Text>
            <Text className="text-slate-400 text-[10px] text-left leading-relaxed">
              • NIK <Text className="font-bold">1111111111111111</Text> (Admin Desa / Kades){"\n"}
              • NIK <Text className="font-bold">2222222222222222</Text> (Ketua RT Bambang){"\n"}
              • NIK <Text className="font-bold">3333333333333333</Text> (Pelaku UMKM Ibu Siti){"\n"}
              • NIK <Text className="font-bold">1234567890123456</Text> (Warga Budi Santoso)
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
