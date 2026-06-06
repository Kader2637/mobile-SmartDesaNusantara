export interface Berita {
  id: string;
  judul: string;
  tanggal: string;
  thumbnail: string;
  isi: string;
}

export const dummyBerita: Berita[] = [
  {
    id: "1",
    judul: "Kerja Bakti Massal Kebersihan Lingkungan Menyambut HUT RI",
    tanggal: "2026-06-05",
    thumbnail: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=500&auto=format&fit=crop&q=60",
    isi: "Dalam rangka menyambut Hari Kemerdekaan Republik Indonesia, seluruh warga desa bergotong-royong melaksanakan kerja bakti massal. Fokus kegiatan kali ini adalah membersihkan saluran air, memotong rumput liar di bahu jalan, serta menghias gapura desa dengan pernak-pernik bernuansa merah putih. Kepala Desa mengimbau seluruh ketua RT/RW untuk mengoordinasikan warganya agar berpartisipasi aktif dalam kegiatan ini demi menjaga kebersihan dan kerukunan bersama."
  },
  {
    id: "2",
    judul: "Sosialisasi Program UMKM Naik Kelas dan Digitalisasi Pemasaran",
    tanggal: "2026-06-03",
    thumbnail: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=500&auto=format&fit=crop&q=60",
    isi: "Pemerintah Desa Nusantara bekerja sama dengan Dinas Koperasi dan UMKM menyelenggarakan pelatihan digitalisasi pemasaran untuk para pelaku usaha lokal. Acara ini dihadiri oleh puluhan pengusaha kerajinan tangan, kuliner, dan pertanian dari lingkungan desa. Dalam sosialisasi ini, warga diajarkan cara memanfaatkan media sosial, marketplace, dan sistem pembayaran QRIS untuk memperluas jangkauan pasar produk lokal mereka."
  },
  {
    id: "3",
    judul: "Pemeriksaan Kesehatan Gratis dan Posyandu Balita Serta Lansia",
    tanggal: "2026-06-01",
    thumbnail: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=500&auto=format&fit=crop&q=60",
    isi: "Kader Posyandu Desa Nusantara mengadakan kegiatan rutin pemeriksaan kesehatan gratis bagi balita dan lansia. Layanan pemeriksaan meliputi pengukuran tinggi dan berat badan anak, imunisasi, cek tekanan darah, kadar gula darah, serta pembagian makanan tambahan bergizi (PMT). Antusiasme warga sangat tinggi terlihat dari antrean yang tertib sejak pagi hari."
  },
  {
    id: "4",
    judul: "Penyaluran Bantuan Langsung Tunai (BLT) Dana Desa Tahap II",
    tanggal: "2026-05-28",
    thumbnail: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=500&auto=format&fit=crop&q=60",
    isi: "Penyaluran BLT Dana Desa tahap II sukses dilaksanakan di balai pertemuan desa. Sebanyak 75 Keluarga Penerima Manfaat (KPM) menerima bantuan uang tunai guna meringankan beban ekonomi keluarga. Penyaluran dilakukan secara transparan dengan pengawasan dari Bhabinkamtibmas dan tokoh masyarakat untuk memastikan bantuan tepat sasaran."
  },
  {
    id: "5",
    judul: "Pembangunan Akses Jalan Pertanian Baru Guna Memudahkan Distribusi",
    tanggal: "2026-05-25",
    thumbnail: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=500&auto=format&fit=crop&q=60",
    isi: "Pemerintah Desa merealisasikan proyek pembangunan pengerasan jalan tani sepanjang 1.2 kilometer yang menghubungkan sawah warga dengan jalan raya utama. Proyek ini didanai oleh anggaran dana desa tahun berjalan. Dengan adanya akses jalan baru ini, diharapkan biaya angkut hasil panen petani dapat ditekan secara signifikan dan efisiensi waktu distribusi meningkat."
  },
  {
    id: "6",
    judul: "Pelatihan Pembuatan Pupuk Organik Mandiri Bagi Kelompok Tani",
    tanggal: "2026-05-22",
    thumbnail: "https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?w=500&auto=format&fit=crop&q=60",
    isi: "Dalam mengatasi kelangkaan pupuk subsidi, Gabungan Kelompok Tani (Gapoktan) desa mengadakan pelatihan pembuatan pupuk organik padat dan cair menggunakan bahan baku limbah rumah tangga dan kotoran ternak. Instruktur ahli memberikan materi praktis yang mudah ditiru oleh warga. Program ini diharapkan mampu mendorong pertanian berkelanjutan yang ramah lingkungan."
  },
  {
    id: "7",
    judul: "Lomba Kebersihan Tingkat RT Memperebutkan Piala Bergilir Kepala Desa",
    tanggal: "2026-05-20",
    thumbnail: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=500&auto=format&fit=crop&q=60",
    isi: "Penilaian lomba kebersihan tingkat RT kembali digelar tahun ini. Para juri yang terdiri dari perangkat desa dan perwakilan puskesmas mengunjungi seluruh RT untuk menilai kebersihan lingkungan, kerapian tanaman toga, pengelolaan tempat sampah, serta inovasi lingkungan hijau warga. Pemenang lomba akan diumumkan pada malam puncak resepsi kemerdekaan."
  },
  {
    id: "8",
    judul: "Kunjungan Studi Banding Desa Percontohan Digital dari Kabupaten Tetangga",
    tanggal: "2026-05-18",
    thumbnail: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&auto=format&fit=crop&q=60",
    isi: "Desa Nusantara menyambut kedatangan rombongan studi banding dari perwakilan perangkat desa Kabupaten tetangga. Kunjungan ini bertujuan untuk mempelajari sistem digitalisasi pelayanan administrasi desa yang sukses diterapkan di desa kami melalui aplikasi Smart Desa Nusantara. Sesi diskusi interaktif berlangsung hangat di aula serbaguna."
  },
  {
    id: "9",
    judul: "Musyawarah Perencanaan Pembangunan Desa (Musrenbangdes) 2027",
    tanggal: "2026-05-15",
    thumbnail: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=500&auto=format&fit=crop&q=60",
    isi: "Badan Permusyawaratan Desa (BPD) bersama Pemerintah Desa menyelenggarakan Musrenbangdes untuk merumuskan prioritas program kerja pembangunan tahun 2027. Aspirasi warga dari masing-masing dusun ditampung untuk dirangkum ke dalam Rencana Kerja Pemerintah Desa (RKPDes). Diskusi berfokus pada kelanjutan perbaikan infrastruktur jalan dan pemberdayaan pemuda."
  },
  {
    id: "10",
    judul: "Festival Budaya dan Pentas Seni Rakyat Desa Nusantara Berlangsung Meriah",
    tanggal: "2026-05-10",
    thumbnail: "https://images.unsplash.com/photo-1469488865564-c2de10f69f96?w=500&auto=format&fit=crop&q=60",
    isi: "Ribuan warga memadati area lapangan desa untuk menyaksikan Festival Budaya tahunan. Berbagai pertunjukan seni daerah seperti tari tradisional, reog, pencak silat, dan musik keroncong ditampilkan oleh bakat-bakat lokal dari kalangan karang taruna dan anak-anak sekolah. Selain pentas seni, tersedia juga stan kuliner tradisional gratis persembahan ibu-ibu PKK."
  }
];
