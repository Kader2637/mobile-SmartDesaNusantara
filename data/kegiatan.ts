export interface Kegiatan {
  id: string;
  judul: string;
  tanggal: string;
  waktu: string;
  lokasi: string;
  keterangan: string;
  kategori: string;
  gambar: string;
}

export const dummyKegiatan: Kegiatan[] = [
  {
    id: "1",
    judul: "Kerja Bakti Bersih Lingkungan RT",
    tanggal: "2026-06-14",
    waktu: "07:00 WIB - Selesai",
    lokasi: "Seluruh Lingkungan RW 01 & RW 02",
    keterangan: "Kegiatan gotong-royong pembersihan selokan saluran pembuangan air hujan guna mengantisipasi penyumbatan genangan air, serta pembersihan rumput liar di tepi jalan utama dusun. Mohon warga membawa peralatan kerja bakti masing-masing seperti cangkul, sabit, sapu lidi, dan gerobak sampah.",
    kategori: "Sosial & Lingkungan",
    gambar: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: "2",
    judul: "Posyandu Balita, Ibu Hamil & Lansia Melati",
    tanggal: "2026-06-16",
    waktu: "08:00 - 11:30 WIB",
    lokasi: "Balai RW 02 Desa Nusantara",
    keterangan: "Pemeriksaan kesehatan rutin bulanan bagi bayi di bawah lima tahun (balita) berupa penimbangan berat badan, imunisasi wajib, pemberian vitamin A. Serta pemeriksaan tekanan darah tinggi/kolesterol bagi lansia, serta konseling gizi kehamilan bagi ibu hamil. Disediakan makanan tambahan bergizi (bubur kacang hijau).",
    kategori: "Kesehatan",
    gambar: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: "3",
    judul: "Musyawarah Perencanaan Anggaran Desa",
    tanggal: "2026-06-20",
    waktu: "19:30 WIB - Selesai",
    lokasi: "Aula Balai Desa Nusantara",
    keterangan: "Rapat kerja membahas laporan pertanggungjawaban anggaran belanja desa triwulan pertama dan perancangan usulan program infrastruktur untuk tahun anggaran berikutnya. Diharapkan kehadiran ketua RT, RW, perwakilan Karang Taruna, PKK, serta tokoh masyarakat.",
    kategori: "Pemerintahan",
    gambar: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=500&auto=format&fit=crop&q=60"
  }
];
