export interface UMKM {
  id: string;
  nama: string;
  pemilik: string;
  foto: string;
  deskripsi: string;
  alamat: string;
  whatsapp: string;
  kategori: string;
}

export const dummyUMKM: UMKM[] = [
  {
    id: "1",
    nama: "Kripik Singkong Renyah Bu Sumi",
    pemilik: "Sumiati",
    foto: "https://images.unsplash.com/photo-1599490659213-e2b9527b0876?w=500&auto=format&fit=crop&q=60",
    deskripsi: "Kripik singkong gurih khas Desa Nusantara, diolah secara higienis dari singkong pilihan hasil kebun sendiri. Tersedia dalam berbagai varian rasa seperti original, pedas manis, dan balado jeruk purut.",
    alamat: "Jl. Mawar No. 12, RT 02/RW 01",
    whatsapp: "6281234567890",
    kategori: "Makanan Ringan"
  },
  {
    id: "2",
    nama: "Batik Tulis Motif Nusantara",
    pemilik: "Haji Sukri",
    foto: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=500&auto=format&fit=crop&q=60",
    deskripsi: "Menyediakan aneka kain batik tulis dan batik cap dengan motif tradisional khas pedesaan Jawa Timur. Menerima pesanan seragam keluarga, seragam kantor, maupun custom motif khusus.",
    alamat: "Jl. Diponegoro Gang 3, RT 01/RW 02",
    whatsapp: "6289876543210",
    kategori: "Fashion & Tekstil"
  },
  {
    id: "3",
    nama: "Madu Hutan Murni Lestari",
    pemilik: "Rian Hidayat",
    foto: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=500&auto=format&fit=crop&q=60",
    deskripsi: "Madu murni 100% tanpa bahan pengawet atau campuran air yang dipanen langsung dari hutan sekitar desa. Sangat baik untuk menjaga imunitas tubuh dan kesehatan keluarga.",
    alamat: "Dusun Krajan Lor, RT 04/RW 03",
    whatsapp: "6285748392011",
    kategori: "Kesehatan & Herbal"
  },
  {
    id: "4",
    nama: "Kerajinan Anyaman Bambu Indah",
    pemilik: "Pak Joko",
    foto: "https://images.unsplash.com/photo-1590736969955-71cb94801759?w=500&auto=format&fit=crop&q=60",
    deskripsi: "Kerajinan tangan anyaman bambu premium seperti tas, tudung saji, rantang piknik, wadah tisu, dan dekorasi rumah tangga lainnya. Kuat, ramah lingkungan, dan bernilai seni tinggi.",
    alamat: "Jl. Melati RT 03/RW 01, Dusun Krajan",
    whatsapp: "6282134567899",
    kategori: "Kerajinan Tangan"
  },
  {
    id: "5",
    nama: "Warung Kopi & Roti Bakar Karang Taruna",
    pemilik: "Bagus Pratama",
    foto: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=500&auto=format&fit=crop&q=60",
    deskripsi: "Tempat nongkrong asyik anak muda desa yang dikelola oleh divisi usaha Karang Taruna. Menyediakan kopi arabika lokal khas lereng gunung, roti bakar aneka topping, dan camilan hangat.",
    alamat: "Jl. Raya Desa Nusantara (Depan Alun-alun Desa)",
    whatsapp: "6283145698712",
    kategori: "Kuliner"
  },
  {
    id: "6",
    nama: "Susu Sapi Segar Barokah",
    pemilik: "M. Sholihin",
    foto: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500&auto=format&fit=crop&q=60",
    deskripsi: "Susu sapi murni diperah langsung setiap pagi dari peternakan sapi perah sendiri. Tersedia susu murni tawar segar serta susu rasa melon, cokelat, dan stroberi kemasan botol higienis.",
    alamat: "RT 05/RW 02, Dusun Tempursari",
    whatsapp: "6281122334455",
    kategori: "Minuman & Produk Susu"
  },
  {
    id: "7",
    nama: "Sambal Pecel Asli Nganjuk Bu Sri",
    pemilik: "Sri Wahyuni",
    foto: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=500&auto=format&fit=crop&q=60",
    deskripsi: "Bumbu sambal pecel tradisional legendaris resep turun-temurun dengan kacang tanah sangrai bebas minyak. Rasa gurih manis pedas sedang dengan aroma jeruk purut yang harum.",
    alamat: "Jl. Kenanga No. 25, RT 01/RW 01",
    whatsapp: "6285234561234",
    kategori: "Bahan Makanan"
  },
  {
    id: "8",
    nama: "Furnitur Kayu Jati Minimalis",
    pemilik: "Harto Mebel",
    foto: "https://images.unsplash.com/photo-1581428982868-e410dd047a90?w=500&auto=format&fit=crop&q=60",
    deskripsi: "Pembuatan kusen pintu, jendela, meja makan, kursi tamu, lemari pakaian, dan dipan tidur dari bahan kayu jati perhutani berkualitas. Pengerjaan halus dengan konstruksi kuat.",
    alamat: "Jalan Lingkar Luar RT 03/RW 02",
    whatsapp: "6287890123456",
    kategori: "Furnitur & Perabotan"
  },
  {
    id: "9",
    nama: "Kripik Tempe Sagu Kriuk",
    pemilik: "Mamik Rahayu",
    foto: "https://images.unsplash.com/photo-1599490659213-e2b9527b0876?w=500&auto=format&fit=crop&q=60",
    deskripsi: "Kripik tempe tipis renyah berlapis sagu. Sangat renyah, tidak berminyak, cocok untuk oleh-oleh keluarga atau teman makan bakso dan nasi hangat.",
    alamat: "Jl. Dahlia RT 02/RW 02",
    whatsapp: "6281357924680",
    kategori: "Makanan Ringan"
  },
  {
    id: "10",
    nama: "Bibit Buah Unggul & Pupuk Organik",
    pemilik: "Anto Tani",
    foto: "https://images.unsplash.com/photo-1463936575829-25148e1db1b8?w=500&auto=format&fit=crop&q=60",
    deskripsi: "Menyediakan bibit buah okulasi siap tanam seperti Alpukat Mentega, Mangga Harum Manis, Kelengkeng New Kristal, serta pupuk kandang matang siap pakai.",
    alamat: "Sentra Pembibitan Desa, Dusun Krajan Lor",
    whatsapp: "6282244668800",
    kategori: "Pertanian & Kebun"
  }
];
