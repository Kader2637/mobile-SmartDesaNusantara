import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, SafeAreaView, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter, useLocalSearchParams, Stack } from 'expo-router';
import { useStorage } from '../../hooks/useStorage';
import { TagihanIuran } from '../(tabs)/kas';
import { dummyMetodePembayaran } from '../../data/kas';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Ionicons } from '@expo/vector-icons';

export default function PembayaranForm() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id: string; nama: string; nominal: string }>();
  const [loading, setLoading] = useState(false);
  const [hasFile, setHasFile] = useState(false);
  const [paymentDate, setPaymentDate] = useState(new Date().toISOString().split('T')[0]);

  // Hook to handle updating iuran state
  const { updateItem } = useStorage<TagihanIuran>('kas_tagihan_iuran', []);

  // Format currency helper
  const formatIDR = (num: number) => {
    return 'Rp ' + num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  };

  const handleUploadImage = () => {
    Alert.alert(
      "Pilih Gambar",
      "Simulasi: Memilih bukti transfer dari Galeri atau Kamera.",
      [
        { text: "Kamera" },
        { text: "Galeri", onPress: () => setHasFile(true) },
        { text: "Batal", style: "cancel" }
      ]
    );
  };

  const onSubmit = async () => {
    if (!hasFile) {
      Alert.alert("Bukti Transfer Wajib", "Silakan unggah bukti transfer/pembayaran Anda terlebih dahulu.");
      return;
    }

    setLoading(true);
    // Simulate updating tagihan item
    const res = await updateItem(params.id, {
      status: 'Menunggu Verifikasi',
      buktiBayar: 'https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?w=300&auto=format&fit=crop',
      tanggalBayar: paymentDate
    });
    setLoading(false);

    if (res.success) {
      Alert.alert(
        "Pembayaran Berhasil Dikirim",
        "Bukti transfer Anda telah dikirim dan menunggu verifikasi dari Admin RT.",
        [{ text: "OK", onPress: () => router.back() }]
      );
    } else {
      Alert.alert("Gagal", "Terjadi kesalahan saat mengupdate status tagihan.");
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-bgLight">
      <Stack.Screen
        options={{
          headerShown: true,
          title: "Pembayaran Iuran",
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
          
          {/* Iuran Info Header */}
          <View className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm mb-6">
            <Text className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Nama Iuran</Text>
            <Text className="text-textDark font-extrabold text-base mt-1.5">{params.nama}</Text>

            <View className="flex-row justify-between items-center mt-4 border-t border-slate-50 pt-3">
              <View>
                <Text className="text-slate-400 text-[10px] font-bold uppercase">Total Tagihan</Text>
                <Text className="text-primary font-black text-lg mt-0.5">
                  {formatIDR(parseInt(params.nominal || '0'))}
                </Text>
              </View>
              <View className="bg-red-50 border border-red-100 px-3 py-1.5 rounded-xl">
                <Text className="text-red-600 text-[10px] font-black uppercase">Belum Bayar</Text>
              </View>
            </View>
          </View>

          {/* Payment transfer details */}
          <View className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm mb-6">
            <Text className="text-textDark font-extrabold text-[15px] mb-4">Informasi Rekening Transfer</Text>
            
            {dummyMetodePembayaran.map((item) => (
              <View key={item.id} className="border-b border-slate-50 pb-3 mb-3 last:border-b-0 last:pb-0 last:mb-0">
                <Text className="text-slate-400 text-xs font-bold">{item.nama}</Text>
                <Text className="text-textDark font-black text-sm mt-1 select-all">{item.norek}</Text>
              </View>
            ))}
          </View>

          {/* Form Upload */}
          <View className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm mb-6">
            
            <Input
              label="Tanggal Transfer"
              value={paymentDate}
              onChangeText={setPaymentDate}
              placeholder="YYYY-MM-DD"
            />

            <Text className="text-textDark font-medium text-sm mb-2">Unggah Bukti Transfer</Text>
            
            <TouchableOpacity
              className={`border-2 border-dashed rounded-3xl p-6 items-center justify-center ${
                hasFile ? 'border-primary/50 bg-green-50/20' : 'border-slate-200 bg-slate-50/50'
              }`}
              onPress={handleUploadImage}
            >
              {hasFile ? (
                <>
                  <Ionicons name="checkmark-circle" size={36} color="#16A34A" />
                  <Text className="text-primary font-extrabold text-[14px] mt-2.5">Bukti Terunggah</Text>
                  <Text className="text-slate-400 text-xs mt-1 text-center">Tap untuk mengganti file gambar</Text>
                </>
              ) : (
                <>
                  <Ionicons name="cloud-upload" size={36} color="#94A3B8" />
                  <Text className="text-textDark font-bold text-[14px] mt-2.5">Unggah Foto Struk / Bukti</Text>
                  <Text className="text-slate-400 text-xs mt-1 text-center">
                    Format JPG, JPEG, PNG (Maks 5MB)
                  </Text>
                </>
              )}
            </TouchableOpacity>

            <Button
              title="Konfirmasi Pembayaran"
              onPress={onSubmit}
              isLoading={loading}
              className="mt-6"
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
