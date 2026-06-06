import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, SafeAreaView, Dimensions, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../../context/auth';
import { Ionicons } from '@expo/vector-icons';
import { dummyBerita } from '../../data/berita';
import { dummyKegiatan } from '../../data/kegiatan';

const { width } = Dimensions.get('window');

export default function Dashboard() {
  const { user } = useAuth();
  const router = useRouter();

  const getMenuItems = () => {
    switch (user?.role) {
      case 'admin':
        return [
          {
            id: 'kelola_surat',
            title: 'Kelola Surat',
            icon: 'document-text',
            color: 'bg-green-100 text-green-600',
            route: '/layanan/kelola'
          },
          {
            id: 'kelola_berita',
            title: 'Kelola Berita',
            icon: 'newspaper',
            color: 'bg-blue-100 text-blue-600',
            route: '/berita/kelola'
          },
          {
            id: 'kelola_pengaduan',
            title: 'Daftar Pengaduan',
            icon: 'megaphone',
            color: 'bg-rose-100 text-rose-600',
            route: '/pengaduan'
          },
          {
            id: 'kas_desa',
            title: 'Kas Umum Desa',
            icon: 'wallet',
            color: 'bg-indigo-100 text-indigo-600',
            route: '/(tabs)/kas'
          },
          {
            id: 'kelola_umkm',
            title: 'Kelola UMKM',
            icon: 'storefront',
            color: 'bg-amber-100 text-amber-600',
            route: '/(tabs)/umkm'
          },
          {
            id: 'profil',
            title: 'Profil Kades',
            icon: 'person',
            color: 'bg-slate-100 text-slate-600',
            route: '/(tabs)/profil'
          }
        ];
      case 'rt':
        return [
          {
            id: 'verifikasi_kas',
            title: 'Verifikasi Kas',
            icon: 'checkmark-circle-outline',
            color: 'bg-green-100 text-green-600',
            route: '/kas/verifikasi'
          },
          {
            id: 'kelola_warga',
            title: 'Warga RT ' + (user?.rt || '03'),
            icon: 'people',
            color: 'bg-blue-100 text-blue-600',
            route: '/warga/kelola'
          },
          {
            id: 'kas_rt',
            title: 'Kas RT ' + (user?.rt || '03'),
            icon: 'wallet',
            color: 'bg-indigo-100 text-indigo-600',
            route: '/(tabs)/kas'
          },
          {
            id: 'pengaduan_rt',
            title: 'Pengaduan Warga',
            icon: 'megaphone',
            color: 'bg-rose-100 text-rose-600',
            route: '/pengaduan'
          },
          {
            id: 'berita',
            title: 'Berita Desa',
            icon: 'newspaper',
            color: 'bg-slate-100 text-slate-600',
            route: '/berita'
          },
          {
            id: 'profil',
            title: 'Profil Ketua RT',
            icon: 'person',
            color: 'bg-slate-100 text-slate-600',
            route: '/(tabs)/profil'
          }
        ];
      case 'umkm':
        return [
          {
            id: 'kelola_toko',
            title: 'Kelola UMKM',
            icon: 'storefront',
            color: 'bg-amber-100 text-amber-600',
            route: '/(tabs)/umkm'
          },
          {
            id: 'tambah_produk',
            title: 'Tambah Produk',
            icon: 'add-circle-outline',
            color: 'bg-green-100 text-green-600',
            route: '/umkm/tambah'
          },
          {
            id: 'layanan',
            title: 'Layanan Desa',
            icon: 'document-text',
            color: 'bg-blue-100 text-blue-600',
            route: '/(tabs)/layanan'
          },
          {
            id: 'kas_warga',
            title: 'Kas RT (Iuran)',
            icon: 'wallet',
            color: 'bg-indigo-100 text-indigo-600',
            route: '/(tabs)/kas'
          },
          {
            id: 'berita',
            title: 'Berita Desa',
            icon: 'newspaper',
            color: 'bg-slate-100 text-slate-600',
            route: '/berita'
          },
          {
            id: 'profil',
            title: 'Profil Toko',
            icon: 'person',
            color: 'bg-slate-100 text-slate-600',
            route: '/(tabs)/profil'
          }
        ];
      case 'masyarakat':
      default:
        return [
          {
            id: 'layanan',
            title: 'Layanan Desa',
            icon: 'document-text',
            color: 'bg-green-100 text-green-600',
            route: '/(tabs)/layanan'
          },
          {
            id: 'berita',
            title: 'Berita Desa',
            icon: 'newspaper',
            color: 'bg-blue-100 text-blue-600',
            route: '/berita'
          },
          {
            id: 'umkm',
            title: 'UMKM Desa',
            icon: 'storefront',
            color: 'bg-amber-100 text-amber-600',
            route: '/(tabs)/umkm'
          },
          {
            id: 'kas',
            title: 'Kas RT (Iuran)',
            icon: 'wallet',
            color: 'bg-indigo-100 text-indigo-600',
            route: '/(tabs)/kas'
          },
          {
            id: 'kegiatan',
            title: 'Kegiatan Desa',
            icon: 'calendar',
            color: 'bg-purple-100 text-purple-600',
            route: '/kegiatan'
          },
          {
            id: 'pengaduan',
            title: 'Pengaduan Warga',
            icon: 'megaphone',
            color: 'bg-rose-100 text-rose-600',
            route: '/pengaduan'
          },
          {
            id: 'profil',
            title: 'Profil Saya',
            icon: 'person',
            color: 'bg-slate-100 text-slate-600',
            route: '/(tabs)/profil'
          }
        ];
    }
  };

  const menuItems = getMenuItems();

  // Specific menu redirect helper
  const handleMenuPress = (item: any) => {
    if (['kelola_surat', 'kelola_berita', 'verifikasi_kas', 'kelola_warga', 'tambah_produk'].includes(item.id)) {
      Alert.alert(
        item.title,
        `Fitur kelola ini sedang dikembangkan untuk antarmuka ${
          user?.role === 'admin' ? 'Admin Desa (Kades)' :
          user?.role === 'rt' ? 'Ketua RT' : 'Pelaku UMKM'
        }.`
      );
    } else if (item.id === 'berita') {
      router.push('/berita');
    } else if (item.id === 'kegiatan') {
      router.push('/kegiatan');
    } else {
      router.push(item.route as any);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-bgLight">
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        {/* Top Header Section */}
        <View className="bg-primary pt-14 pb-20 px-6 rounded-b-[40px] shadow-lg relative">
          <View className="flex-row justify-between items-center mb-6">
            <View className="flex-row items-center">
              <Image
                source={{ uri: user?.photo || 'https://ui-avatars.com/api/?name=Warga' }}
                className="w-12 h-12 rounded-2xl border-2 border-white/50"
              />
              <View className="ml-3">
                <Text className="text-white/80 text-xs font-semibold">
                  Selamat Datang ({user?.role === 'admin' ? 'Admin' : user?.role === 'rt' ? 'Ketua RT' : user?.role === 'umkm' ? 'Pelaku UMKM' : 'Warga'}),
                </Text>
                <Text className="text-white text-base font-extrabold" numberOfLines={1}>
                  {user?.namaLengkap || 'Warga Desa'}
                </Text>
              </View>
            </View>
            <TouchableOpacity className="bg-white/10 p-2.5 rounded-2xl border border-white/15">
              <Ionicons name="notifications-outline" size={22} color="#ffffff" />
            </TouchableOpacity>
          </View>

          {/* Banner Text */}
          <View className="mt-2">
            <Text className="text-white text-2xl font-black tracking-tight leading-none mb-1">
              Smart Desa Nusantara
            </Text>
            <Text className="text-green-100 text-sm font-semibold tracking-wide">
              Desa Digital untuk Indonesia Maju
            </Text>
          </View>
        </View>

        {/* Quick Summary Card / Floating Section */}
        <View className="px-6 -mt-10">
          <View className="bg-white border border-slate-100 rounded-3xl p-5 shadow-md flex-row justify-between items-center">
            {user?.role === 'admin' ? (
              <>
                <View>
                  <Text className="text-slate-400 text-[10px] font-bold uppercase mb-1">Total Penduduk Desa</Text>
                  <Text className="text-textDark font-extrabold text-base tracking-wide">
                    1.240 Warga
                  </Text>
                </View>
                <View className="bg-slate-50 px-3 py-2 rounded-xl border border-slate-100 flex-row items-center">
                  <Ionicons name="stats-chart" size={14} color="#16A34A" />
                  <Text className="text-textDark font-bold text-xs ml-1">Kas Desa: Rp 45,7M</Text>
                </View>
              </>
            ) : user?.role === 'rt' ? (
              <>
                <View>
                  <Text className="text-slate-400 text-[10px] font-bold uppercase mb-1">Warga RT {user?.rt || '03'}</Text>
                  <Text className="text-textDark font-extrabold text-base tracking-wide">
                    124 Jiwa
                  </Text>
                </View>
                <View className="bg-slate-50 px-3 py-2 rounded-xl border border-slate-100 flex-row items-center">
                  <Ionicons name="wallet-sharp" size={14} color="#16A34A" />
                  <Text className="text-textDark font-bold text-xs ml-1">Saldo Kas: Rp 10,7Jt</Text>
                </View>
              </>
            ) : user?.role === 'umkm' ? (
              <>
                <View>
                  <Text className="text-slate-400 text-[10px] font-bold uppercase mb-1">Kunjungan Toko</Text>
                  <Text className="text-textDark font-extrabold text-base tracking-wide">
                    340 Visitor
                  </Text>
                </View>
                <View className="bg-slate-50 px-3 py-2 rounded-xl border border-slate-100 flex-row items-center">
                  <Ionicons name="ribbon" size={14} color="#16A34A" />
                  <Text className="text-textDark font-bold text-xs ml-1">Status: Terverifikasi</Text>
                </View>
              </>
            ) : (
              <>
                <View>
                  <Text className="text-slate-400 text-[10px] font-bold uppercase mb-1">ID Warga (NIK)</Text>
                  <Text className="text-textDark font-extrabold text-base tracking-widest">
                    {user?.nik ? `${user.nik.slice(0, 4)}***${user.nik.slice(-4)}` : '1234***3456'}
                  </Text>
                </View>
                <View className="bg-slate-50 px-3 py-2 rounded-xl border border-slate-100 flex-row items-center">
                  <Ionicons name="location-sharp" size={14} color="#16A34A" />
                  <Text className="text-textDark font-bold text-xs ml-1">RT {user?.rt || '00'} / RW {user?.rw || '00'}</Text>
                </View>
              </>
            )}
          </View>
        </View>

        {/* Grid Menu Cards (7 Items) */}
        <View className="px-6 mt-8">
          <Text className="text-textDark text-lg font-extrabold mb-4">Layanan & Menu Utama</Text>
          <View className="flex-row flex-wrap justify-between">
            {menuItems.map((item) => {
              const itemWidth = (width - 48 - 16) / 2; // 2 columns dynamic size
              return (
                <TouchableOpacity
                  key={item.id}
                  style={{ width: item.id === 'profil' ? width - 48 : itemWidth }}
                  className="bg-white border border-slate-100 rounded-3xl p-4 mb-4 shadow-sm flex-row items-center active:scale-95 transition-all"
                  onPress={() => handleMenuPress(item)}
                >
                  <View className={`p-3 rounded-2xl ${item.color.split(' ')[0]} mr-3.5`}>
                    <Ionicons name={item.icon as any} size={22} className={item.color.split(' ')[1]} />
                  </View>
                  <Text className="text-textDark font-bold text-[14px] flex-1" numberOfLines={1}>
                    {item.title}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Latest News Preview (Horizontal Scroll) */}
        <View className="mt-4 pb-6">
          <View className="flex-row justify-between items-center px-6 mb-4">
            <Text className="text-textDark text-lg font-extrabold">Berita Terkini</Text>
            <TouchableOpacity onPress={() => router.push('/berita')}>
              <Text className="text-primary font-bold text-sm">Lihat Semua</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingLeft: 24, paddingRight: 8 }}
          >
            {dummyBerita.slice(0, 3).map((item) => (
              <TouchableOpacity
                key={item.id}
                className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm mr-4 w-[260px]"
                onPress={() => router.push(`/berita/${item.id}`)}
              >
                <Image source={{ uri: item.thumbnail }} className="w-full h-32 object-cover" />
                <View className="p-4">
                  <Text className="text-slate-400 text-xs font-semibold mb-1">{item.tanggal}</Text>
                  <Text className="text-textDark font-extrabold text-sm leading-tight mb-1" numberOfLines={2}>
                    {item.judul}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Upcoming Kegiatan Preview */}
        <View className="px-6 mb-8">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-textDark text-lg font-extrabold">Agenda Kegiatan RT/RW</Text>
            <TouchableOpacity onPress={() => router.push('/kegiatan')}>
              <Text className="text-primary font-bold text-sm">Lihat Semua</Text>
            </TouchableOpacity>
          </View>

          {dummyKegiatan.slice(0, 2).map((item) => (
            <TouchableOpacity
              key={item.id}
              className="bg-white border border-slate-100 rounded-3xl p-4 shadow-sm flex-row items-center mb-3 active:bg-slate-50"
              onPress={() => router.push(`/kegiatan/${item.id}`)}
            >
              <View className="bg-primary/10 p-3.5 rounded-2xl mr-4">
                <Ionicons name="calendar-sharp" size={24} color="#16A34A" />
              </View>
              <View className="flex-1">
                <Text className="text-slate-400 text-xs font-semibold">{item.tanggal} • {item.waktu}</Text>
                <Text className="text-textDark font-extrabold text-[15px] mt-0.5" numberOfLines={1}>
                  {item.judul}
                </Text>
                <Text className="text-slate-500 text-xs mt-1" numberOfLines={1}>
                  📍 {item.lokasi}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
