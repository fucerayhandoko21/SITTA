// Data dummy untuk aplikasi SITTA

const dataBahanAjar = [
  { kode: "ADBI4201", nama: "Bahasa Indonesia", jenis: "BMP", edisi: 3, stok: 412, lokasi: "UTMP01" },
  { kode: "ASIP4301", nama: "Pengantar Ilmu Komunikasi", jenis: "BMP", edisi: 2, stok: 548, lokasi: "OTMP01" },
  { kode: "EKMA4111", nama: "Pengantar Bisnis", jenis: "BMP", edisi: 4, stok: 230, lokasi: "UTMP02" },
  { kode: "EKMA4216", nama: "Manajemen Pemasaran", jenis: "BMP", edisi: 3, stok: 175, lokasi: "UTMP02" },
  { kode: "EKMA4315", nama: "Akuntansi Biaya", jenis: "BMP", edisi: 2, stok: 89, lokasi: "UTMP03" },
  { kode: "HKUM4101", nama: "Pengantar Ilmu Hukum", jenis: "BMP", edisi: 5, stok: 320, lokasi: "UTMP04" },
  { kode: "ISIP4110", nama: "Pengantar Sosiologi", jenis: "BMP", edisi: 3, stok: 460, lokasi: "OTMP01" },
  { kode: "MKDK4001", nama: "Pengantar Pendidikan", jenis: "BMP", edisi: 2, stok: 155, lokasi: "UTMP05" },
  { kode: "PUST4101", nama: "Dasar-Dasar Kepustakawanan", jenis: "BMP", edisi: 1, stok: 67, lokasi: "UTMP03" },
  { kode: "SOSI4101", nama: "Sosiologi", jenis: "BMP", edisi: 4, stok: 290, lokasi: "UTMP01" },
  { kode: "SKOM4101", nama: "Komunikasi Massa", jenis: "Modul", edisi: 2, stok: 340, lokasi: "OTMP02" },
  { kode: "EKMA4213", nama: "Manajemen Keuangan", jenis: "BMP", edisi: 3, stok: 198, lokasi: "UTMP02" },
];

const dataTracking = [
  {
    noDO: "DO20210001",
    noBilling: "BL20210001",
    namaMahasiswa: "Roika Heprida Sitio",
    nim: "16503984974",
    asal: "TANGERANGSELATAN",
    tujuan: "PEMATANGSIANTAR",
    alamat: "JALAN DANAU LAUT TAWAR 03 KELURAHAN",
    jenisPaket: "BMP Paket Lengkap",
    totalPembayaran: 450000,
    ekspedisi: "JNE",
    riwayat: [
      { status: "Selesai antar di PEMATANGSIANTAR", tanggal: "2021-03-20", waktu: "13:34:59", ikon: "✅" },
      { status: "Diterima oleh Roika", tanggal: "2021-03-20", waktu: "13:34:59", ikon: "👤" },
      { status: "Proses antar di PEMATANGSIANTAR", tanggal: "2021-03-20", waktu: "09:01:08", ikon: "🚚" },
      { status: "Diteruskan ke Kantor Antaran PEMATANGSIANTAR", tanggal: "2021-03-20", waktu: "09:05:08", ikon: "📦" },
      { status: "Tiba di Hub SFP MEDAN", tanggal: "2021-03-19", waktu: "22:09:42", ikon: "🏭" },
      { status: "Diteruskan ke Hub SFP MEDAN", tanggal: "2021-03-19", waktu: "22:05:36", ikon: "📦" },
      { status: "Diteruskan ke Kantor Antaran Lubukpakam", tanggal: "2021-03-18", waktu: "14:06:11", ikon: "📦" },
      { status: "Tiba di Hub TANGERANGSELATAN", tanggal: "2021-03-10", waktu: "10:37:02", ikon: "🏭" },
      { status: "Penerimaan di loket - TANGERANGSELATAN", tanggal: "2021-03-10", waktu: "15:56:02", ikon: "📬" },
    ]
  },
  {
    noDO: "DO20210002",
    noBilling: "BL20210002",
    namaMahasiswa: "Budi Santoso",
    nim: "17504112233",
    asal: "JAKARTA",
    tujuan: "SURABAYA",
    alamat: "JL. RAYA SEMANGGI NO 45 RT 03",
    jenisPaket: "BMP Semester Ganjil",
    totalPembayaran: 375000,
    ekspedisi: "TIKI",
    riwayat: [
      { status: "Paket sedang dalam pengiriman", tanggal: "2021-04-15", waktu: "08:22:10", ikon: "🚚" },
      { status: "Tiba di Hub SURABAYA", tanggal: "2021-04-14", waktu: "21:45:00", ikon: "🏭" },
      { status: "Berangkat dari JAKARTA", tanggal: "2021-04-13", waktu: "14:00:00", ikon: "📦" },
      { status: "Penerimaan di loket - JAKARTA", tanggal: "2021-04-13", waktu: "09:30:00", ikon: "📬" },
    ]
  },
  {
    noDO: "DO20210003",
    noBilling: "BL20210003",
    namaMahasiswa: "Siti Rahayu",
    nim: "18601234567",
    asal: "BANDUNG",
    tujuan: "YOGYAKARTA",
    alamat: "JL. MALIOBORO GG 7 NO 12",
    jenisPaket: "Modul Praktikum",
    totalPembayaran: 210000,
    ekspedisi: "POS Indonesia",
    riwayat: [
      { status: "Selesai antar di YOGYAKARTA", tanggal: "2021-05-02", waktu: "16:10:00", ikon: "✅" },
      { status: "Diterima oleh Siti Rahayu", tanggal: "2021-05-02", waktu: "16:10:00", ikon: "👤" },
      { status: "Proses antar di YOGYAKARTA", tanggal: "2021-05-02", waktu: "09:00:00", ikon: "🚚" },
      { status: "Tiba di YOGYAKARTA", tanggal: "2021-05-01", waktu: "20:00:00", ikon: "🏭" },
      { status: "Berangkat dari BANDUNG", tanggal: "2021-04-30", waktu: "08:00:00", ikon: "📦" },
      { status: "Penerimaan di loket - BANDUNG", tanggal: "2021-04-30", waktu: "07:30:00", ikon: "📬" },
    ]
  }
];

const dataHistoriTransaksi = [
  { id: "TRX001", tanggal: "2021-03-10", namaMahasiswa: "Roika Heprida Sitio", nim: "16503984974", paket: "BMP Paket Lengkap", jumlah: 8, total: 450000, status: "Terkirim", noDO: "DO20210001" },
  { id: "TRX002", tanggal: "2021-04-13", namaMahasiswa: "Budi Santoso", nim: "17504112233", paket: "BMP Semester Ganjil", jumlah: 6, total: 375000, status: "Dalam Pengiriman", noDO: "DO20210002" },
  { id: "TRX003", tanggal: "2021-04-30", namaMahasiswa: "Siti Rahayu", nim: "18601234567", paket: "Modul Praktikum", jumlah: 3, total: 210000, status: "Terkirim", noDO: "DO20210003" },
  { id: "TRX004", tanggal: "2021-05-05", namaMahasiswa: "Ahmad Fauzi", nim: "19702345678", paket: "BMP Paket Lengkap", jumlah: 8, total: 450000, status: "Diproses", noDO: "DO20210004" },
  { id: "TRX005", tanggal: "2021-05-08", namaMahasiswa: "Dewi Lestari", nim: "20803456789", paket: "BMP Semester Genap", jumlah: 5, total: 320000, status: "Diproses", noDO: "DO20210005" },
  { id: "TRX006", tanggal: "2021-05-10", namaMahasiswa: "Hendra Gunawan", nim: "21904567890", paket: "Modul Praktikum", jumlah: 2, total: 140000, status: "Pending", noDO: "DO20210006" },
];

// Data user untuk simulasi login
const dataUsers = [
  { email: "admin@ut.ac.id", password: "admin123", nama: "Administrator SITTA" },
  { email: "petugas@ut.ac.id", password: "petugas123", nama: "Petugas UT-Daerah" },
  { email: "demo@ut.ac.id", password: "demo123", nama: "Fuce Ray Handoko" },
];

