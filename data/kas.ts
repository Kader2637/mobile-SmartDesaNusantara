export interface KasSummary {
  totalPemasukan: number;
  totalPengeluaran: number;
  saldo: number;
}

export interface TagihanIuran {
  id: string;
  nama: string;
  nominal: number;
  bulan: string;
  status: "Belum Bayar" | "Menunggu Verifikasi" | "Lunas";
  buktiBayar?: string;
  tanggalBayar?: string;
}

export interface TransparansiItem {
  id: string;
  tipe: "pemasukan" | "pengeluaran";
  kategori: string;
  nominal: number;
  keterangan: string;
  tanggal: string;
}

export const dummyKasSummary: KasSummary = {
  totalPemasukan: 15450000,
  totalPengeluaran: 4750000,
  saldo: 10700000
};

export const dummyTagihanIuran: TagihanIuran[] = [
  {
    id: "1",
    nama: "Iuran Kas RT - Juni 2026",
    nominal: 20000,
    bulan: "Juni 2026",
    status: "Belum Bayar"
  },
  {
    id: "2",
    nama: "Iuran Kebersihan - Juni 2026",
    nominal: 15000,
    bulan: "Juni 2026",
    status: "Belum Bayar"
  },
  {
    id: "3",
    nama: "Iuran Keamanan - Juni 2026",
    nominal: 20000,
    bulan: "Juni 2026",
    status: "Lunas",
    buktiBayar: "https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?w=300&auto=format&fit=crop",
    tanggalBayar: "2026-06-01"
  },
  {
    id: "4",
    nama: "Iuran Sosial (Kematian/Sakit) - Juni 2026",
    nominal: 10000,
    bulan: "Juni 2026",
    status: "Lunas",
    buktiBayar: "https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?w=300&auto=format&fit=crop",
    tanggalBayar: "2026-06-01"
  },
  {
    id: "5",
    nama: "Iuran Kas RT - Mei 2026",
    nominal: 20000,
    bulan: "Mei 2026",
    status: "Lunas",
    buktiBayar: "https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?w=300&auto=format&fit=crop",
    tanggalBayar: "2026-05-02"
  },
  {
    id: "6",
    nama: "Iuran Kebersihan - Mei 2026",
    nominal: 15000,
    bulan: "Mei 2026",
    status: "Lunas",
    buktiBayar: "https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?w=300&auto=format&fit=crop",
    tanggalBayar: "2026-05-02"
  }
];

export const dummyTransparansi: TransparansiItem[] = [
  {
    id: "t1",
    tipe: "pemasukan",
    kategori: "Iuran Warga",
    nominal: 12450000,
    keterangan: "Penerimaan iuran bulanan warga periode Mei 2026",
    tanggal: "2026-05-31"
  },
  {
    id: "t2",
    tipe: "pemasukan",
    kategori: "Donasi",
    nominal: 3000000,
    keterangan: "Sumbangan pembangunan sarana pos satpam dari PT. Maju Jaya",
    tanggal: "2026-05-20"
  },
  {
    id: "t3",
    tipe: "pengeluaran",
    kategori: "Lampu Jalan",
    nominal: 750000,
    keterangan: "Pembelian 5 buah bohlam LED jalan & perbaikan kabel putus di RT 03",
    tanggal: "2026-06-02"
  },
  {
    id: "t4",
    tipe: "pengeluaran",
    kategori: "Kebersihan",
    nominal: 1500000,
    keterangan: "Honor petugas angkut sampah lingkungan RT/RW bulan Mei 2026",
    tanggal: "2026-06-01"
  },
  {
    id: "t5",
    tipe: "pengeluaran",
    kategori: "Kerja Bakti",
    nominal: 500000,
    keterangan: "Pembelian konsumsi nasi kotak dan air mineral untuk kerja bakti massal",
    tanggal: "2026-06-05"
  },
  {
    id: "t6",
    tipe: "pengeluaran",
    kategori: "Keamanan",
    nominal: 2000000,
    keterangan: "Honor penjagaan pos ronda malam & pembelian HT (Handy Talky) 2 unit",
    tanggal: "2026-05-28"
  }
];
export const dummyMetodePembayaran = [
  { id: "bca", nama: "Transfer Bank BCA", norek: "8490123456 a.n Kas RT Nusantara" },
  { id: "mandiri", nama: "Transfer Bank Mandiri", norek: "1440098765432 a.n Kas RT Nusantara" },
  { id: "qris", nama: "QRIS Kas RT Digital", norek: "Scan QRIS di kantor RT" }
];
