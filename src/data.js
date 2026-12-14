// Data dummy sementara (belum terhubung database)
export const fmtRp = (n) =>
  "Rp " + Number(n || 0).toLocaleString("id-ID");

export const fmtDate = (d) => {
  if (!d) return "-";
  try {
    return new Date(d + "T00:00:00").toLocaleDateString("id-ID", {
      day: "numeric", month: "short", year: "numeric",
    });
  } catch { return d; }
};

export const uid = () => Math.random().toString(36).slice(2, 9);

export const initialSettings = {
  coop: {
    nama: "Koperasi Serba Usaha Maju Bersama",
    singkatan: "Ilyas Project",
    alamat: "Jl. Merdeka No. 12, Jakarta Selatan",
    telepon: "(021) 7200-1234",
    email: "info@majubersama.coop",
    ketua: "Budi Santoso",
    bendahara: "Siti Rahayu",
    badanHukum: "No. 001/BH/XII/2010",
    tahunBerdiri: "2010",
  },
  simpanan: { pokok: 100000, wajib: 50000, sukarelaMin: 10000 },
  bunga: 1.5,
  admin: { nama: "Admin Koperasi", email: "admin@majubersama.coop", jabatan: "Administrator" },
  sistem: { notifJatuhTempo: true, waGateway: false, backupOtomatis: true, modeMaintenance: false },
};

export const initialMembers = [
  { id: "m1", noAnggota: "A001", nama: "Budi Santoso", telepon: "0812-3456-7801", email: "budi@mail.com", alamat: "Jl. Sudirman No. 5, Jakarta", pekerjaan: "Wiraswasta", tanggalGabung: "2022-01-10", status: "Aktif" },
  { id: "m2", noAnggota: "A002", nama: "Siti Rahayu", telepon: "0813-4567-8902", email: "siti@mail.com", alamat: "Jl. Melati No. 3, Jakarta", pekerjaan: "Guru", tanggalGabung: "2022-03-15", status: "Aktif" },
  { id: "m3", noAnggota: "A003", nama: "Andi Wijaya", telepon: "0812-9876-5433", email: "andi@mail.com", alamat: "Jl. Kenanga No. 8, Bekasi", pekerjaan: "Pegawai Negeri", tanggalGabung: "2022-06-20", status: "Aktif" },
  { id: "m4", noAnggota: "A004", nama: "Dewi Lestari", telepon: "0857-1122-3344", email: "dewi@mail.com", alamat: "Jl. Anggrek No. 2, Tangerang", pekerjaan: "Karyawan Swasta", tanggalGabung: "2023-02-08", status: "Aktif" },
  { id: "m5", noAnggota: "A005", nama: "Rina Amelia", telepon: "0819-2233-4455", email: "rina@mail.com", alamat: "Jl. Flamboyan No. 9, Jakarta", pekerjaan: "Pedagang", tanggalGabung: "2023-05-12", status: "Aktif" },
  { id: "m6", noAnggota: "A006", nama: "Joko Prasetyo", telepon: "0821-3344-5566", email: "joko@mail.com", alamat: "Jl. Cempaka No. 4, Depok", pekerjaan: "Wiraswasta", tanggalGabung: "2023-08-01", status: "Aktif" },
  { id: "m7", noAnggota: "A007", nama: "Maya Putri", telepon: "0878-4455-6677", email: "maya@mail.com", alamat: "Jl. Dahlia No. 6, Jakarta", pekerjaan: "Perawat", tanggalGabung: "2023-11-19", status: "Aktif" },
  { id: "m8", noAnggota: "A008", nama: "Hendra Gunawan", telepon: "0815-5566-7788", email: "hendra@mail.com", alamat: "Jl. Teratai No. 1, Bogor", pekerjaan: "Karyawan Swasta", tanggalGabung: "2024-01-25", status: "Aktif" },
  { id: "m9", noAnggota: "A009", nama: "Fitri Handayani", telepon: "0812-6677-8899", email: "fitri@mail.com", alamat: "Jl. Mawar No. 7, Jakarta", pekerjaan: "Guru", tanggalGabung: "2024-04-30", status: "Nonaktif" },
  { id: "m10", noAnggota: "A010", nama: "Eko Purnomo", telepon: "0852-7788-9900", email: "eko@mail.com", alamat: "Jl. Kamboja No. 10, Bekasi", pekerjaan: "Petani", tanggalGabung: "2024-07-14", status: "Aktif" },
  { id: "m11", noAnggota: "A011", nama: "Lilis Susanti", telepon: "0813-8899-0011", email: "lilis@mail.com", alamat: "Jl. Bougenville No. 12, Tangerang", pekerjaan: "Ibu Rumah Tangga", tanggalGabung: "2025-02-03", status: "Aktif" },
  { id: "m12", noAnggota: "A012", nama: "Agus Salim", telepon: "0822-9900-1122", email: "agus@mail.com", alamat: "Jl. Sakura No. 15, Jakarta", pekerjaan: "Wiraswasta", tanggalGabung: "2025-09-18", status: "Aktif" },
];

export const initialSavings = [
  { id: "s1", memberId: "m1", jenis: "Pokok", jumlah: 100000, tanggal: "2026-11-05", metode: "Transfer", keterangan: "Setoran pokok" },
  { id: "s2", memberId: "m1", jenis: "Wajib", jumlah: 50000, tanggal: "2026-12-05", metode: "Tunai", keterangan: "Wajib Desember" },
  { id: "s3", memberId: "m1", jenis: "Sukarela", jumlah: 250000, tanggal: "2026-12-08", metode: "Transfer", keterangan: "Tabungan sukarela" },
  { id: "s4", memberId: "m2", jenis: "Pokok", jumlah: 100000, tanggal: "2026-11-06", metode: "Tunai", keterangan: "Setoran pokok" },
  { id: "s5", memberId: "m2", jenis: "Wajib", jumlah: 50000, tanggal: "2026-12-05", metode: "Tunai", keterangan: "Wajib Desember" },
  { id: "s6", memberId: "m2", jenis: "Sukarela", jumlah: 150000, tanggal: "2026-12-09", metode: "QRIS", keterangan: "Tabungan sukarela" },
  { id: "s7", memberId: "m3", jenis: "Pokok", jumlah: 100000, tanggal: "2026-11-10", metode: "Transfer", keterangan: "Setoran pokok" },
  { id: "s8", memberId: "m3", jenis: "Wajib", jumlah: 100000, tanggal: "2026-12-06", metode: "Transfer", keterangan: "Wajib Nov-Des" },
  { id: "s9", memberId: "m4", jenis: "Pokok", jumlah: 100000, tanggal: "2026-11-11", metode: "Tunai", keterangan: "Setoran pokok" },
  { id: "s10", memberId: "m4", jenis: "Sukarela", jumlah: 300000, tanggal: "2026-12-10", metode: "Transfer", keterangan: "Tabungan sukarela" },
  { id: "s11", memberId: "m5", jenis: "Pokok", jumlah: 100000, tanggal: "2026-11-12", metode: "QRIS", keterangan: "Setoran pokok" },
  { id: "s12", memberId: "m5", jenis: "Wajib", jumlah: 50000, tanggal: "2026-12-05", metode: "Tunai", keterangan: "Wajib Desember" },
  { id: "s13", memberId: "m6", jenis: "Pokok", jumlah: 100000, tanggal: "2026-11-15", metode: "Tunai", keterangan: "Setoran pokok" },
  { id: "s14", memberId: "m6", jenis: "Sukarela", jumlah: 100000, tanggal: "2026-12-11", metode: "Transfer", keterangan: "Tabungan sukarela" },
  { id: "s15", memberId: "m7", jenis: "Pokok", jumlah: 100000, tanggal: "2026-11-18", metode: "Transfer", keterangan: "Setoran pokok" },
  { id: "s16", memberId: "m8", jenis: "Pokok", jumlah: 100000, tanggal: "2026-11-20", metode: "Tunai", keterangan: "Setoran pokok" },
  { id: "s17", memberId: "m8", jenis: "Wajib", jumlah: 50000, tanggal: "2026-12-07", metode: "QRIS", keterangan: "Wajib Desember" },
  { id: "s18", memberId: "m10", jenis: "Pokok", jumlah: 100000, tanggal: "2026-11-22", metode: "Tunai", keterangan: "Setoran pokok" },
  { id: "s19", memberId: "m11", jenis: "Sukarela", jumlah: 75000, tanggal: "2026-12-12", metode: "Tunai", keterangan: "Tabungan sukarela" },
  { id: "s20", memberId: "m12", jenis: "Pokok", jumlah: 100000, tanggal: "2026-12-01", metode: "Transfer", keterangan: "Setoran pokok" },
];

export const initialLoans = [
  { id: "l1", no: "PNJ-001", memberId: "m1", jumlah: 5000000, tenor: 10, bunga: 1.5, tujuan: "Modal usaha warung", tanggalPengajuan: "2026-11-01", tanggalCair: "2026-11-05", status: "Cair" },
  { id: "l2", no: "PNJ-002", memberId: "m3", jumlah: 3000000, tenor: 6, bunga: 1.5, tujuan: "Biaya pendidikan anak", tanggalPengajuan: "2026-11-10", tanggalCair: "2026-11-15", status: "Cair" },
  { id: "l3", no: "PNJ-003", memberId: "m5", jumlah: 7500000, tenor: 12, bunga: 1.5, tujuan: "Modal dagangan", tanggalPengajuan: "2026-11-20", tanggalCair: "2026-11-25", status: "Cair" },
  { id: "l4", no: "PNJ-004", memberId: "m6", jumlah: 2000000, tenor: 6, bunga: 1.5, tujuan: "Perbaikan kendaraan", tanggalPengajuan: "2026-12-02", tanggalCair: null, status: "Pengajuan" },
  { id: "l5", no: "PNJ-005", memberId: "m8", jumlah: 4000000, tenor: 8, bunga: 1.5, tujuan: "Renovasi rumah", tanggalPengajuan: "2026-12-05", tanggalCair: null, status: "Disetujui" },
  { id: "l6", no: "PNJ-006", memberId: "m2", jumlah: 1000000, tenor: 5, bunga: 1.5, tujuan: "Kebutuhan darurat", tanggalPengajuan: "2026-10-01", tanggalCair: "2026-10-05", status: "Lunas" },
  { id: "l7", no: "PNJ-007", memberId: "m10", jumlah: 6000000, tenor: 12, bunga: 1.5, tujuan: "Modal pertanian", tanggalPengajuan: "2026-11-28", tanggalCair: null, status: "Pengajuan" },
];

function mkInst(prefix, loanId, memberId, amount, due, status, paidDate) {
  return { id: prefix, loanId, memberId, ke: Number(prefix.replace(/\D/g, "").slice(-2)) || 1, jatuhTempo: due, jumlah: amount, status, tanggalBayar: paidDate || null, metode: paidDate ? "Transfer" : "-" };
}

export const initialInstallments = [
  { id: "a1", loanId: "l1", memberId: "m1", ke: 1, jatuhTempo: "2026-12-05", jumlah: 575000, status: "Lunas", tanggalBayar: "2026-12-04", metode: "Transfer" },
  { id: "a2", loanId: "l1", memberId: "m1", ke: 2, jatuhTempo: "2027-01-05", jumlah: 575000, status: "Belum Jatuh Tempo", tanggalBayar: null, metode: "-" },
  { id: "a3", loanId: "l2", memberId: "m3", ke: 1, jatuhTempo: "2026-12-15", jumlah: 545000, status: "Belum Jatuh Tempo", tanggalBayar: null, metode: "-" },
  { id: "a4", loanId: "l2", memberId: "m3", ke: 2, jatuhTempo: "2027-01-15", jumlah: 545000, status: "Belum Jatuh Tempo", tanggalBayar: null, metode: "-" },
  { id: "a5", loanId: "l3", memberId: "m5", ke: 1, jatuhTempo: "2026-12-10", jumlah: 768750, status: "Tunggakan", tanggalBayar: null, metode: "-" },
  { id: "a6", loanId: "l3", memberId: "m5", ke: 2, jatuhTempo: "2027-01-10", jumlah: 768750, status: "Belum Jatuh Tempo", tanggalBayar: null, metode: "-" },
  { id: "a7", loanId: "l6", memberId: "m2", ke: 1, jatuhTempo: "2026-11-05", jumlah: 215000, status: "Lunas", tanggalBayar: "2026-11-04", metode: "Tunai" },
  { id: "a8", loanId: "l6", memberId: "m2", ke: 2, jatuhTempo: "2026-12-05", jumlah: 215000, status: "Lunas", tanggalBayar: "2026-12-05", metode: "Tunai" },
  { id: "a9", loanId: "l6", memberId: "m2", ke: 3, jatuhTempo: "2027-01-05", jumlah: 215000, status: "Lunas", tanggalBayar: "2026-12-10", metode: "Transfer" },
  { id: "a10", loanId: "l6", memberId: "m2", ke: 4, jatuhTempo: "2027-02-05", jumlah: 215000, status: "Lunas", tanggalBayar: "2026-12-10", metode: "Transfer" },
  { id: "a11", loanId: "l6", memberId: "m2", ke: 5, jatuhTempo: "2027-03-05", jumlah: 215000, status: "Lunas", tanggalBayar: "2026-12-10", metode: "Transfer" },
];

export const initialTransactions = [
  { id: "t1", tanggal: "2026-12-04", jenis: "Masuk", kategori: "Angsuran Pinjaman", keterangan: "Angsuran PNJ-001 Budi Santoso ke-1", jumlah: 575000, bukti: "bukti-angsuran-001.jpg", dibuatOleh: "Siti Rahayu" },
  { id: "t2", tanggal: "2026-12-05", jenis: "Masuk", kategori: "Simpanan Wajib", keterangan: "Setoran wajib anggota", jumlah: 350000, bukti: "rekap-wajib-des.pdf", dibuatOleh: "Siti Rahayu" },
  { id: "t3", tanggal: "2026-12-06", jenis: "Keluar", kategori: "Operasional", keterangan: "Pembelian ATK kantor", jumlah: 185000, bukti: "nota-atk.jpg", dibuatOleh: "Budi Santoso" },
  { id: "t4", tanggal: "2026-12-08", jenis: "Masuk", kategori: "Simpanan Sukarela", keterangan: "Setoran sukarela Budi Santoso", jumlah: 250000, bukti: "transfer-bca.jpg", dibuatOleh: "Siti Rahayu" },
  { id: "t5", tanggal: "2026-12-10", jenis: "Keluar", kategori: "Pencairan Pinjaman", keterangan: "Pencairan PNJ-003 Rina Amelia", jumlah: 7500000, bukti: "kuitansi-pnj003.pdf", dibuatOleh: "Budi Santoso" },
  { id: "t6", tanggal: "2026-12-10", jenis: "Masuk", kategori: "Jasa Pinjaman", keterangan: "Jasa angsuran lunas PNJ-006", jumlah: 75000, bukti: "jasa-pnj006.xlsx", dibuatOleh: "Siti Rahayu" },
  { id: "t7", tanggal: "2026-12-11", jenis: "Keluar", kategori: "Utilitas", keterangan: "Listrik dan internet Desember", jumlah: 320000, bukti: "tagihan-des.jpg", dibuatOleh: "Siti Rahayu" },
  { id: "t8", tanggal: "2026-12-12", jenis: "Masuk", kategori: "Simpanan Sukarela", keterangan: "Setoran sukarela Lilis Susanti", jumlah: 75000, bukti: "tunai.jpg", dibuatOleh: "Budi Santoso" },
  { id: "t9", tanggal: "2026-12-13", jenis: "Keluar", kategori: "Operasional", keterangan: "Transport rapat anggota", jumlah: 150000, bukti: "nota-transport.jpg", dibuatOleh: "Siti Rahayu" },
];

export const categoryOptions = {
  Masuk: ["Simpanan Pokok", "Simpanan Wajib", "Simpanan Sukarela", "Angsuran Pinjaman", "Jasa Pinjaman", "Lainnya"],
  Keluar: ["Pencairan Pinjaman", "Operasional", "Utilitas", "Gaji / Honor", "Pengadaan", "Lainnya"],
};

// Grafik 6 bulan terakhir (dummy, untuk tampilan)
export const chartData = [
  { bulan: "Jul", masuk: 4200000, keluar: 3100000 },
  { bulan: "Agu", masuk: 5100000, keluar: 3600000 },
  { bulan: "Sep", masuk: 4800000, keluar: 2900000 },
  { bulan: "Okt", masuk: 6300000, keluar: 5200000 },
  { bulan: "Nov", masuk: 5900000, keluar: 7400000 },
  { bulan: "Des", masuk: 7150000, keluar: 8155000 },
];

export const loanTotal = (loan) =>
  Math.round(loan.jumlah * (1 + (loan.bunga / 100) * loan.tenor));
export const loanPerMonth = (loan) => Math.round(loanTotal(loan) / loan.tenor);
