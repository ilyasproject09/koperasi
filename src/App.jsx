import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  BadgeCheck,
  Banknote,
  Bell,
  Building2,
  CalendarClock,
  CalendarDays,
  Check,
  CircleDollarSign,
  Clock,
  Coins,
  CreditCard,
  Download,
  Eye,
  FileText,
  Landmark,
  LayoutDashboard,
  Menu,
  Pencil,
  Percent,
  PiggyBank,
  Plus,
  Printer,
  Receipt,
  Search,
  Settings,
  ShieldCheck,
  Smartphone,
  Trash2,
  TrendingUp,
  UserCheck,
  Users,
  Wallet,
  X,
} from "lucide-react";
import {
  categoryOptions,
  chartData,
  fmtDate,
  fmtRp,
  initialInstallments,
  initialLoans,
  initialMembers,
  initialSavings,
  initialSettings,
  initialTransactions,
  loanPerMonth,
  loanTotal,
  uid,
} from "./data";

const TODAY = new Date().toISOString().slice(0, 10);
const inputCls =
  "w-full rounded-xl border border-sky-100 bg-sky-50/50 px-3.5 py-2.5 text-sm font-medium text-slate-800 outline-none transition focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-500/10";
const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-sky-500/25 transition hover:bg-sky-600 active:scale-[.98]";
const btnSoft =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-sky-50 px-3.5 py-2.5 text-sm font-bold text-sky-700 transition hover:bg-sky-100 active:scale-[.98]";
const statGridCls = "grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3";
const statGrid3Cls = "grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3";
const cardCls =
  "overflow-hidden rounded-3xl border border-sky-100/80 bg-white shadow-sm shadow-sky-100/60";
const tableWrapCls = "overflow-x-auto [-webkit-overflow-scrolling:touch]";
const sectionPadCls = "p-4 sm:p-6";
const iconBtn =
  "grid size-8 place-items-center rounded-lg text-slate-500 transition hover:bg-sky-50 hover:text-sky-600";

function initials(name = "?") {
  return name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}
function fmtShort(n) {
  if (Math.abs(n) >= 1e6) return (n / 1e6).toLocaleString("id-ID", { maximumFractionDigits: 1 }) + " jt";
  if (Math.abs(n) >= 1e3) return (n / 1e3).toLocaleString("id-ID", { maximumFractionDigits: 0 }) + " rb";
  return String(n);
}
function addMonths(dateStr, months) {
  const d = new Date(dateStr + "T00:00:00");
  d.setMonth(d.getMonth() + months);
  return d.toISOString().slice(0, 10);
}
function isOverdue(inst) {
  return inst.status !== "Lunas" && (inst.status === "Tunggakan" || inst.jatuhTempo < TODAY);
}
function downloadCSV(filename, headers, rows) {
  const esc = (v) => '"' + String(v ?? "").replaceAll('"', '""') + '"';
  const csv = "﻿" + [headers.map(esc).join(";"), ...rows.map((r) => r.map(esc).join(";"))].join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

const badgeStyles = {
  Aktif: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  Nonaktif: "bg-slate-100 text-slate-500 ring-slate-500/20",
  Cair: "bg-sky-50 text-sky-700 ring-sky-600/20",
  Pengajuan: "bg-amber-50 text-amber-700 ring-amber-600/20",
  Disetujui: "bg-violet-50 text-violet-700 ring-violet-600/20",
  Ditolak: "bg-red-50 text-red-600 ring-red-600/20",
  Lunas: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  Tunggakan: "bg-red-50 text-red-600 ring-red-600/20",
  "Belum Jatuh Tempo": "bg-sky-50 text-sky-700 ring-sky-600/20",
  Masuk: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  Keluar: "bg-rose-50 text-rose-600 ring-rose-600/20",
  Pokok: "bg-sky-50 text-sky-700 ring-sky-600/20",
  Wajib: "bg-violet-50 text-violet-700 ring-violet-600/20",
  Sukarela: "bg-amber-50 text-amber-700 ring-amber-600/20",
};
function Badge({ children }) {
  return (
    <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ring-inset ${badgeStyles[children] || "bg-sky-50 text-sky-700 ring-sky-600/20"}`}>
      {children === "Lunas" || children === "Aktif" ? <Check className="size-3" /> : null}
      {children === "Tunggakan" ? <AlertTriangle className="size-3" /> : null}
      {children}
    </span>
  );
}

function Modal({ title, subtitle, onClose, children, wide }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-start overflow-y-auto bg-slate-900/40 p-3 backdrop-blur-sm sm:place-items-center" onClick={onClose}>
      <div
        className={`animate-popIn my-8 w-full rounded-3xl bg-white p-4 shadow-2xl shadow-sky-900/20 sm:p-8 ${wide ? "max-w-3xl" : "max-w-lg"}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-extrabold tracking-tight text-slate-900">{title}</h3>
            {subtitle ? <p className="mt-0.5 text-sm text-slate-500">{subtitle}</p> : null}
          </div>
          <button onClick={onClose} className={iconBtn} aria-label="Tutup"><X className="size-5" /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

function Field({ label, children, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-bold tracking-wide text-slate-500 uppercase">{label}</span>
      {children}
    </label>
  );
}

function StatCard({ icon: Icon, label, value, sub, trend }) {
  return (
    <div className="group min-w-0 rounded-3xl border border-sky-100/80 bg-white p-3.5 shadow-sm shadow-sky-100/60 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-sky-100 sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 text-white shadow-lg shadow-sky-500/30 sm:size-11 sm:rounded-2xl">
          <Icon className="size-[18px] sm:size-5" />
        </div>
        {trend ? (
          <span className={`inline-flex items-center gap-0.5 rounded-full px-2 py-1 text-[11px] font-extrabold ${trend.startsWith("-") ? "bg-rose-50 text-rose-600" : "bg-emerald-50 text-emerald-600"}`}>
            {trend.startsWith("-") ? <ArrowDownRight className="size-3" /> : <ArrowUpRight className="size-3" />}
            {trend}
          </span>
        ) : null}
      </div>
      <p className="mt-3 text-xs leading-snug font-semibold text-slate-500 sm:mt-4 sm:text-[13px]">{label}</p>
      <p className="mt-1 truncate text-base font-extrabold tracking-tight text-slate-900 sm:text-2xl">{value}</p>
      {sub ? <p className="mt-1 text-[11px] leading-snug text-slate-400 sm:text-xs">{sub}</p> : null}
    </div>
  );
}

function Chart() {
  const max = 9000000;
  const W = 640, H = 230, base = 190, top = 25;
  const slot = W / chartData.length;
  const bw = 26;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Grafik aktivitas keuangan">
      {[0.25, 0.5, 0.75, 1].map((f) => (
        <g key={f}>
          <line x1="44" x2={W - 8} y1={base - (base - top) * f} y2={base - (base - top) * f} stroke="#e0f2fe" strokeDasharray="4 5" />
          <text x="36" y={base - (base - top) * f + 4} textAnchor="end" fontSize="11" fill="#94a3b8" fontWeight="700">{fmtShort(max * f)}</text>
        </g>
      ))}
      <line x1="44" x2={W - 8} y1={base} y2={base} stroke="#bae6fd" strokeWidth="2" />
      {chartData.map((d, i) => {
        const cx = slot * i + slot / 2;
        const hIn = ((base - top) * d.masuk) / max;
        const hOut = ((base - top) * d.keluar) / max;
        return (
          <g key={d.bulan}>
            <rect x={cx - bw - 3} y={base - hIn} width={bw} height={hIn} rx="7" fill="#0ea5e9">
              <title>{`${d.bulan}: Masuk ${fmtRp(d.masuk)}`}</title>
            </rect>
            <rect x={cx + 3} y={base - hOut} width={bw} height={hOut} rx="7" fill="#f59e0b">
              <title>{`${d.bulan}: Keluar ${fmtRp(d.keluar)}`}</title>
            </rect>
            <text x={cx} y={base + 22} textAnchor="middle" fontSize="12" fill="#64748b" fontWeight="700">{d.bulan}</text>
          </g>
        );
      })}
    </svg>
  );
}

const NAV = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "anggota", label: "Manajemen Anggota", icon: Users },
  { key: "simpanan", label: "Manajemen Simpanan", icon: PiggyBank },
  { key: "pinjaman", label: "Manajemen Pinjaman", icon: Coins },
  { key: "angsuran", label: "Manajemen Angsuran", icon: CalendarClock },
  { key: "transaksi", label: "Manajemen Transaksi", icon: Receipt },
  { key: "laporan", label: "Laporan", icon: FileText },
  { key: "pengaturan", label: "Pengaturan", icon: Settings },
];
const PAGE_TITLES = {
  dashboard: ["Dashboard", "Ringkasan aktivitas koperasi hari ini"],
  anggota: ["Manajemen Anggota", "Kelola data dan status keanggotaan"],
  simpanan: ["Manajemen Simpanan", "Pokok, wajib, dan sukarela anggota"],
  pinjaman: ["Manajemen Pinjaman", "Pengajuan, persetujuan, dan pencairan"],
  angsuran: ["Manajemen Angsuran", "Jadwal, jatuh tempo, dan tunggakan"],
  transaksi: ["Manajemen Transaksi", "Pemasukan, pengeluaran, dan bukti"],
  laporan: ["Laporan", "Laporan keuangan dan sisa hasil usaha"],
  pengaturan: ["Pengaturan", "Profil koperasi dan aturan sistem"],
};

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [members, setMembers] = useState(initialMembers);
  const [savings, setSavings] = useState(initialSavings);
  const [loans, setLoans] = useState(initialLoans);
  const [installments, setInstallments] = useState(initialInstallments);
  const [transactions, setTransactions] = useState(initialTransactions);
  const [settings, setSettings] = useState(initialSettings);
  const [toast, setToast] = useState("");
  const [confirmState, setConfirmState] = useState(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  const memberName = (id) => members.find((m) => m.id === id)?.nama || "Anggota terhapus";
  const memberNo = (id) => members.find((m) => m.id === id)?.noAnggota || "-";
  const loanNo = (id) => loans.find((l) => l.id === id)?.no || "-";
  const outstandingOf = (loan) => {
    if (loan.status !== "Cair") return 0;
    const paid = installments.filter((i) => i.loanId === loan.id && i.status === "Lunas").reduce((s, i) => s + i.jumlah, 0);
    return Math.max(loanTotal(loan) - paid, 0);
  };
  const overdueList = useMemo(() => installments.filter(isOverdue), [installments]);
  const totals = useMemo(() => {
    const totalSavings = savings.reduce((s, x) => s + x.jumlah, 0);
    const totalLoansOutstanding = loans.reduce((s, l) => s + outstandingOf(l), 0);
    const masuk = transactions.filter((t) => t.jenis === "Masuk").reduce((s, t) => s + t.jumlah, 0);
    const keluar = transactions.filter((t) => t.jenis === "Keluar").reduce((s, t) => s + t.jumlah, 0);
    return { totalSavings, totalLoansOutstanding, masuk, keluar, saldoKas: masuk - keluar };
  }, [savings, loans, installments, transactions]);

  const askConfirm = (msg, fn) => setConfirmState({ msg, fn });
  const addTransaction = (t) => setTransactions((prev) => [{ id: uid(), tanggal: TODAY, bukti: "-", dibuatOleh: settings.admin.nama, ...t }, ...prev]);

  const saveMember = (data, editId) => {
    if (editId) {
      setMembers((prev) => prev.map((m) => (m.id === editId ? { ...m, ...data } : m)));
      setToast("Data anggota berhasil diperbarui.");
    } else {
      const no = "A" + String(members.length + 1).padStart(3, "0");
      setMembers((prev) => [{ id: uid(), noAnggota: no, tanggalGabung: TODAY, status: "Aktif", ...data }, ...prev]);
      setToast(`Anggota baru berhasil ditambahkan dengan nomor ${no}.`);
    }
  };
  const toggleMemberStatus = (m) => {
    setMembers((prev) => prev.map((x) => (x.id === m.id ? { ...x, status: x.status === "Aktif" ? "Nonaktif" : "Aktif" } : x)));
    setToast(m.status === "Aktif" ? `${m.nama} dinonaktifkan.` : `${m.nama} diaktifkan kembali.`);
  };
  const deleteMember = (m) => {
    setMembers((prev) => prev.filter((x) => x.id !== m.id));
    setToast(`${m.nama} berhasil dihapus.`);
  };

  const addSaving = (data) => {
    setSavings((prev) => [{ id: uid(), ...data }, ...prev]);
    addTransaction({
      jenis: "Masuk",
      kategori: "Simpanan " + data.jenis,
      keterangan: `Setoran ${data.jenis.toLowerCase()} ${memberName(data.memberId)}`,
      jumlah: Number(data.jumlah),
    });
    setToast(`Setoran ${data.jenis.toLowerCase()} ${fmtRp(data.jumlah)} tercatat.`);
  };

  const addLoan = (data) => {
    const no = "PNJ-" + String(loans.length + 1).padStart(3, "0");
    setLoans((prev) => [{ id: uid(), no, status: "Pengajuan", tanggalCair: null, ...data }, ...prev]);
    setToast(`Pengajuan pinjaman ${no} berhasil dibuat.`);
  };
  const setLoanStatus = (loan, status, msg) => {
    setLoans((prev) => prev.map((l) => (l.id === loan.id ? { ...l, status } : l)));
    setToast(msg);
  };
  const disburseLoan = (loan) => {
    const cair = TODAY;
    setLoans((prev) => prev.map((l) => (l.id === loan.id ? { ...l, status: "Cair", tanggalCair: cair } : l)));
    const per = loanPerMonth(loan);
    const sched = Array.from({ length: loan.tenor }, (_, i) => ({
      id: uid(), loanId: loan.id, memberId: loan.memberId, ke: i + 1,
      jatuhTempo: addMonths(cair, i + 1), jumlah: per, status: "Belum Jatuh Tempo", tanggalBayar: null, metode: "-",
    }));
    setInstallments((prev) => [...sched, ...prev]);
    addTransaction({ jenis: "Keluar", kategori: "Pencairan Pinjaman", keterangan: `Pencairan ${loan.no} ${memberName(loan.memberId)}`, jumlah: loan.jumlah });
    setToast(`Pinjaman ${loan.no} cair. Jadwal ${loan.tenor} angsuran dibuat.`);
  };

  const payInstallment = (inst) => {
    setInstallments((prev) => prev.map((i) => (i.id === inst.id ? { ...i, status: "Lunas", tanggalBayar: TODAY, metode: "Transfer" } : i)));
    addTransaction({ jenis: "Masuk", kategori: "Angsuran Pinjaman", keterangan: `Angsuran ${loanNo(inst.loanId)} ke-${inst.ke} ${memberName(inst.memberId)}`, jumlah: inst.jumlah });
    setTimeout(() => {
      setLoans((prev) => prev.map((l) => {
        if (l.id !== inst.loanId || l.status !== "Cair") return l;
        const allPaid = installments.filter((i) => i.loanId === l.id && i.id !== inst.id).every((i) => i.status === "Lunas") && installments.some((i) => i.id === inst.id);
        const countPaid = installments.filter((i) => i.loanId === l.id && (i.status === "Lunas" || i.id === inst.id)).length;
        return allPaid && countPaid >= l.tenor ? { ...l, status: "Lunas" } : l;
      }));
    }, 0);
    setToast(`Angsuran ke-${inst.ke} sebesar ${fmtRp(inst.jumlah)} berhasil dibayar.`);
  };

  const updateSetting = (keys, value) => {
    setSettings((prev) => {
      const next = structuredClone(prev);
      let cur = next;
      for (let i = 0; i < keys.length - 1; i++) cur = cur[keys[i]];
      cur[keys[keys.length - 1]] = value;
      return next;
    });
  };

  const ctx = { members, savings, loans, installments, transactions, settings, memberName, memberNo, loanNo };

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#f0f9ff_0%,#f8fafc_320px)] font-sans">
      {/* Sidebar desktop */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 flex-col border-r border-sky-100 bg-white/90 backdrop-blur lg:flex">
        <div className="flex items-center gap-3 px-6 pt-7 pb-6">
          <div className="grid size-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-sky-400 to-sky-600 text-white shadow-lg shadow-sky-500/30">
            <Landmark className="size-5" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-[15px] font-extrabold tracking-tight text-slate-900">{settings.coop.singkatan}</p>
            <p className="text-xs font-medium text-slate-400">Management App</p>
          </div>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto px-4">
          {NAV.map((item) => {
            const active = page === item.key;
            return (
              <button
                key={item.key}
                onClick={() => setPage(item.key)}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold transition ${active ? "bg-sky-500 text-white shadow-lg shadow-sky-500/25" : "text-slate-600 hover:bg-sky-50 hover:text-sky-700"}`}
              >
                <item.icon className="size-[18px] shrink-0" />
                <span className="truncate">{item.label}</span>
                {item.key === "angsuran" && overdueList.length > 0 ? (
                  <span className={`ml-auto rounded-full px-2 py-0.5 text-[11px] font-extrabold ${active ? "bg-white text-red-500" : "bg-red-500 text-white"}`}>{overdueList.length}</span>
                ) : null}
              </button>
            );
          })}
        </nav>
        <div className="p-4">
          <div className="rounded-2xl bg-sky-50 p-4 ring-1 ring-sky-100">
            <div className="flex items-center gap-2 font-extrabold text-sky-900"><Smartphone className="size-4 text-sky-500" /> Pengembangan Selanjutnya</div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500">Notifikasi WhatsApp, portal anggota, pembayaran online, dan aplikasi mobile sedang disiapkan.</p>
          </div>
          <p className="mt-3 px-1 text-center text-[11px] text-slate-400">Data contoh (dummy) • Belum terhubung database</p>
        </div>
      </aside>

      {/* Sidebar mobile */}
      {sidebarOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute inset-y-0 left-0 flex w-72 flex-col bg-white shadow-2xl">
            <div className="flex items-center gap-3 px-6 pt-7 pb-6">
              <div className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-sky-400 to-sky-600 text-white shadow-lg shadow-sky-500/30"><Landmark className="size-5" /></div>
              <div><p className="text-[15px] font-extrabold text-slate-900">{settings.coop.singkatan}</p><p className="text-xs font-medium text-slate-400">Management App</p></div>
              <button className={`${iconBtn} ml-auto`} onClick={() => setSidebarOpen(false)} aria-label="Tutup menu"><X className="size-5" /></button>
            </div>
            <nav className="space-y-1 px-4">
              {NAV.map((item) => (
                <button key={item.key} onClick={() => { setPage(item.key); setSidebarOpen(false); }}
                  className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold transition ${page === item.key ? "bg-sky-500 text-white shadow-lg shadow-sky-500/25" : "text-slate-600 hover:bg-sky-50 hover:text-sky-700"}`}>
                  <item.icon className="size-[18px]" />{item.label}
                </button>
              ))}
            </nav>
          </aside>
        </div>
      ) : null}

      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 border-b border-sky-100/80 bg-white/80 backdrop-blur">
          <div className="flex items-center gap-2 px-3 py-3 sm:gap-3 sm:px-6 sm:py-4 lg:px-8">
            <button className={`${iconBtn} lg:hidden`} onClick={() => setSidebarOpen(true)} aria-label="Buka menu"><Menu className="size-5" /></button>
            <div className="min-w-0">
              <h1 className="truncate text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">{PAGE_TITLES[page][0]}</h1>
              <p className="truncate text-xs font-medium whitespace-nowrap text-slate-500 sm:text-[13px]">{PAGE_TITLES[page][1]}</p>
            </div>
            <div className="ml-auto flex items-center gap-2 sm:gap-3">
              <span className="no-print hidden items-center gap-2 rounded-full bg-sky-50 px-3.5 py-2 text-xs font-bold text-sky-700 md:inline-flex">
                <CalendarDays className="size-4" />
                {new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
              </span>
              <button onClick={() => setPage("angsuran")} className="relative grid size-10 place-items-center rounded-2xl bg-sky-50 text-sky-600 transition hover:bg-sky-100" aria-label="Notifikasi tunggakan">
                <Bell className="size-5" />
                {overdueList.length > 0 ? <span className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-red-500 text-[10px] font-extrabold text-white ring-2 ring-white">{overdueList.length}</span> : null}
              </button>
              <div className="flex items-center gap-2.5">
                <div className="grid size-10 place-items-center rounded-2xl bg-gradient-to-br from-sky-400 to-sky-600 text-sm font-extrabold text-white shadow-lg shadow-sky-500/30">{initials(settings.admin.nama)}</div>
                <div className="hidden leading-tight sm:block">
                  <p className="text-sm font-extrabold text-slate-800">{settings.admin.nama}</p>
                  <p className="text-[11px] font-medium text-slate-400">{settings.admin.jabatan}</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-3 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
          {page === "dashboard" && (
            <DashboardPage {...ctx} totals={totals} overdueList={overdueList} goto={setPage} outstandingOf={outstandingOf} />
          )}
          {page === "anggota" && (
            <MembersPage members={members} savings={savings} loans={loans} installments={installments}
              onSave={saveMember} onToggle={toggleMemberStatus}
              onDelete={(m) => askConfirm(`Hapus anggota ${m.nama}? Riwayat simpanan dan pinjaman tetap tersimpan di laporan.`, () => deleteMember(m))} />
          )}
          {page === "simpanan" && <SavingsPage {...ctx} onAdd={addSaving} />}
          {page === "pinjaman" && (
            <LoansPage {...ctx} onAdd={addLoan}
              onApprove={(l) => setLoanStatus(l, "Disetujui", `Pinjaman ${l.no} disetujui. Silakan cairkan dana.`)}
              onReject={(l) => askConfirm(`Tolak pengajuan ${l.no} atas nama ${memberName(l.memberId)}?`, () => setLoanStatus(l, "Ditolak", `Pengajuan ${l.no} ditolak.`))}
              onDisburse={disburseLoan} />
          )}
          {page === "angsuran" && <InstallmentsPage {...ctx} onPay={payInstallment} />}
          {page === "transaksi" && <TransactionsPage transactions={transactions} onAdd={(t) => { addTransaction(t); setToast("Transaksi berhasil dicatat."); }} />}
          {page === "laporan" && <ReportsPage {...ctx} totals={totals} outstandingOf={outstandingOf} />}
          {page === "pengaturan" && <SettingsPage settings={settings} update={updateSetting} onSave={() => setToast("Pengaturan berhasil disimpan (mode demo).")} />}
        </main>
      </div>

      {confirmState ? (
        <Modal title="Konfirmasi" subtitle={confirmState.msg} onClose={() => setConfirmState(null)}>
          <div className="flex justify-end gap-2">
            <button className={btnSoft} onClick={() => setConfirmState(null)}>Batal</button>
            <button className={btnPrimary} onClick={() => { confirmState.fn(); setConfirmState(null); }}>Ya, Lanjutkan</button>
          </div>
        </Modal>
      ) : null}

      {toast ? (
        <div className="animate-popIn fixed right-4 bottom-4 z-[60] flex max-w-sm items-center gap-3 rounded-2xl bg-slate-900 px-4 py-3.5 text-sm font-semibold text-white shadow-2xl">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sky-500"><Check className="size-4" /></span>
          {toast}
        </div>
      ) : null}
    </div>
  );
}

/* ================= Dashboard ================= */
function DashboardPage({ members, savings, loans, installments, transactions, totals, overdueList, goto, memberName, loanNo, outstandingOf }) {
  const byJenis = (j) => savings.filter((s) => s.jenis === j).reduce((a, s) => a + s.jumlah, 0);
  const activeMembers = members.filter((m) => m.status === "Aktif").length;
  const loanStatusCount = (st) => loans.filter((l) => l.status === st).length;
  const recent = [...transactions].sort((a, b) => b.tanggal.localeCompare(a.tanggal)).slice(0, 6);
  const statusBars = [
    { label: "Pengajuan", count: loanStatusCount("Pengajuan"), color: "bg-amber-400" },
    { label: "Disetujui", count: loanStatusCount("Disetujui"), color: "bg-violet-400" },
    { label: "Cair / Berjalan", count: loanStatusCount("Cair"), color: "bg-sky-500" },
    { label: "Lunas", count: loanStatusCount("Lunas"), color: "bg-emerald-400" },
  ];
  return (
    <div className="animate-fadeUp space-y-6">
      <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-sky-500 via-sky-600 to-sky-700 p-4 text-white shadow-xl shadow-sky-500/25 sm:p-8">
        <div className="flex flex-wrap items-center gap-5">
          <div className="min-w-0 flex-1">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-slate-900"><BadgeCheck className="size-3.5" /> KOPERASI SERBA USAHA</p>
            <h2 className="mt-3 text-xl font-extrabold tracking-tight sm:text-3xl">Selamat datang di dashboard koperasi</h2>
            <p className="mt-1 max-w-xl text-sm text-sky-100">Pantau anggota, simpanan, pinjaman, dan arus kas koperasi dari satu tempat. Semua angka di bawah dihitung langsung dari data aplikasi.</p>
          </div>
          <div className="w-full rounded-2xl bg-white/10 p-4 backdrop-blur sm:w-auto">
            <p className="text-xs font-bold text-sky-100">Saldo kas (masuk − keluar)</p>
            <p className="mt-1 text-xl font-extrabold whitespace-nowrap sm:text-2xl">{fmtRp(totals.saldoKas)}</p>
            <p className="mt-1 text-xs text-sky-200">dari {transactions.length} transaksi tercatat</p>
          </div>
        </div>
      </div>

      <div className={`${statGridCls}`}>
        <StatCard icon={Users} label="Total Anggota" value={members.length} sub={`${activeMembers} aktif • ${members.length - activeMembers} nonaktif`} trend="+8,3%" />
        <StatCard icon={PiggyBank} label="Total Simpanan" value={fmtRp(totals.totalSavings)} sub={`Pokok ${fmtShort(byJenis("Pokok"))} • Wajib ${fmtShort(byJenis("Wajib"))} • Sukarela ${fmtShort(byJenis("Sukarela"))}`} trend="+12,1%" />
        <StatCard icon={Coins} label="Total Pinjaman Beredar" value={fmtRp(totals.totalLoansOutstanding)} sub={`${loanStatusCount("Cair")} pinjaman berjalan`} trend="+4,2%" />
        <StatCard icon={Receipt} label="Total Transaksi" value={transactions.length} sub="Pemasukan dan pengeluaran" />
        <StatCard icon={ArrowUpRight} label="Ringkasan Pemasukan" value={fmtRp(totals.masuk)} sub="Semua transaksi masuk" trend="+9,4%" />
        <StatCard icon={ArrowDownRight} label="Ringkasan Pengeluaran" value={fmtRp(totals.keluar)} sub="Termasuk pencairan pinjaman" trend="-2,1%" />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <section className="rounded-3xl border border-sky-100/80 bg-white p-4 sm:p-6 shadow-sm shadow-sky-100/60 xl:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-extrabold tracking-tight text-slate-900">Grafik Aktivitas Keuangan</h3>
              <p className="text-sm text-slate-500">Perbandingan pemasukan dan pengeluaran 6 bulan terakhir</p>
            </div>
            <div className="flex gap-4 text-xs font-bold">
              <span className="inline-flex items-center gap-1.5 text-sky-600"><span className="size-2.5 rounded-sm bg-sky-500" /> Pemasukan</span>
              <span className="inline-flex items-center gap-1.5 text-amber-600"><span className="size-2.5 rounded-sm bg-amber-400" /> Pengeluaran</span>
            </div>
          </div>
          <div className="mt-5"><Chart /></div>
        </section>

        <section className={`rounded-3xl border border-sky-100/80 bg-white shadow-sm shadow-sky-100/60 ${sectionPadCls}`}>
          <h3 className="font-extrabold tracking-tight text-slate-900">Status Pinjaman</h3>
          <p className="text-sm text-slate-500">Dari {loans.length} pengajuan pinjaman</p>
          <div className="mt-5 space-y-4">
            {statusBars.map((s) => (
              <div key={s.label}>
                <div className="mb-1.5 flex justify-between text-sm"><span className="font-semibold text-slate-600">{s.label}</span><span className="font-extrabold text-slate-900">{s.count}</span></div>
                <div className="h-2.5 overflow-hidden rounded-full bg-sky-50">
                  <div className={`h-full rounded-full ${s.color} transition-all duration-700`} style={{ width: loans.length ? `${(s.count / loans.length) * 100}%` : "0%" }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl bg-sky-50 p-4">
            <p className="flex items-center gap-2 text-sm font-extrabold text-sky-800"><Percent className="size-4" /> Bunga pinjaman</p>
            <p className="mt-1 text-xs leading-relaxed text-sky-700">Jasa pinjaman flat per bulan dari jumlah pokok. Nilainya dapat diubah di menu Pengaturan.</p>
          </div>
        </section>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <section className="rounded-3xl border border-sky-100/80 bg-white p-4 sm:p-6 shadow-sm shadow-sky-100/60 xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold tracking-tight text-slate-900">Transaksi Terakhir</h3>
              <p className="text-sm text-slate-500">Aktivitas pemasukan dan pengeluaran terbaru</p>
            </div>
            <button className={btnSoft} onClick={() => goto("transaksi")}>Lihat Semua</button>
          </div>
          <ul className="mt-4 divide-y divide-sky-50">
            {recent.map((t) => (
              <li key={t.id} className="flex items-center gap-3 py-3">
                <span className={`grid size-10 shrink-0 place-items-center rounded-2xl ${t.jenis === "Masuk" ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-500"}`}>
                  {t.jenis === "Masuk" ? <ArrowUpRight className="size-5" /> : <ArrowDownRight className="size-5" />}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-slate-800">{t.keterangan}</p>
                  <p className="text-xs text-slate-400">{fmtDate(t.tanggal)} • {t.kategori}</p>
                </div>
                <p className={`text-sm font-extrabold whitespace-nowrap ${t.jenis === "Masuk" ? "text-emerald-600" : "text-rose-500"}`}>
                  {t.jenis === "Masuk" ? "+ " : "− "}{fmtRp(t.jumlah)}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-3xl border border-red-100 bg-white p-4 sm:p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="grid size-9 place-items-center rounded-xl bg-red-50 text-red-500"><AlertTriangle className="size-5" /></span>
            <div>
              <h3 className="font-extrabold tracking-tight text-slate-900">Tunggakan Anggota</h3>
              <p className="text-xs text-slate-500">{overdueList.length} angsuran melewati jatuh tempo</p>
            </div>
          </div>
          <div className="mt-4 space-y-3">
            {overdueList.length === 0 ? (
              <p className="rounded-2xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-700">Tidak ada tunggakan. Semua angsuran tepat waktu.</p>
            ) : overdueList.map((inst) => (
              <div key={inst.id} className="rounded-2xl bg-red-50/70 p-3.5">
                <p className="text-sm font-extrabold text-slate-800">{memberName(inst.memberId)} <span className="font-semibold text-slate-400">• {loanNo(inst.loanId)}</span></p>
                <p className="mt-0.5 text-xs text-slate-500">Jatuh tempo {fmtDate(inst.jatuhTempo)} • Ke-{inst.ke}</p>
                <p className="text-sm font-extrabold text-red-600">{fmtRp(inst.jumlah)}</p>
              </div>
            ))}
          </div>
          <button className={`${btnPrimary} mt-4 w-full sm:w-auto`} onClick={() => goto("angsuran")}>Kelola Angsuran</button>
        </section>
      </div>
    </div>
  );
}

/* ================= Anggota ================= */
function MemberForm({ initial, memberNoNext, onClose, onSave }) {
  const [form, setForm] = useState(initial || { nama: "", telepon: "", email: "", alamat: "", pekerjaan: "", status: "Aktif" });
  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));
  const submit = (e) => { e.preventDefault(); onSave(form); onClose(); };
  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      <Field label="Nomor Anggota"><input className={inputCls} value={initial ? initial.noAnggota : memberNoNext} disabled /></Field>
      <Field label="Status Keanggotaan">
        <select className={inputCls} value={form.status} onChange={(e) => set("status", e.target.value)}>
          <option>Aktif</option><option>Nonaktif</option>
        </select>
      </Field>
      <Field label="Nama Lengkap" className="sm:col-span-2"><input required className={inputCls} placeholder="Nama lengkap anggota" value={form.nama} onChange={(e) => set("nama", e.target.value)} /></Field>
      <Field label="Nomor Telepon"><input required className={inputCls} placeholder="08xxxxxxxxxx" value={form.telepon} onChange={(e) => set("telepon", e.target.value)} /></Field>
      <Field label="Email"><input type="email" className={inputCls} placeholder="nama@email.com" value={form.email} onChange={(e) => set("email", e.target.value)} /></Field>
      <Field label="Pekerjaan"><input className={inputCls} placeholder="Pekerjaan anggota" value={form.pekerjaan} onChange={(e) => set("pekerjaan", e.target.value)} /></Field>
      <Field label="Alamat" className="sm:col-span-2"><textarea rows="2" className={inputCls} placeholder="Alamat lengkap" value={form.alamat} onChange={(e) => set("alamat", e.target.value)} /></Field>
      <div className="flex justify-end gap-2 pt-2 sm:col-span-2">
        <button type="button" className={btnSoft} onClick={onClose}>Batal</button>
        <button type="submit" className={btnPrimary}><Check className="size-4" /> Simpan Anggota</button>
      </div>
    </form>
  );
}

function MembersPage({ members, savings, loans, installments, onSave, onToggle, onDelete }) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("Semua");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [detail, setDetail] = useState(null);
  const filtered = members.filter((m) =>
    (statusFilter === "Semua" || m.status === statusFilter) &&
    (m.nama.toLowerCase().includes(query.toLowerCase()) || m.noAnggota.toLowerCase().includes(query.toLowerCase()))
  );
  const balanceOf = (id) => savings.filter((s) => s.memberId === id).reduce((a, s) => a + s.jumlah, 0);
  const openAdd = () => { setEditing(null); setFormOpen(true); };
  const openEdit = (m) => { setEditing(m); setFormOpen(true); };

  return (
    <div className="animate-fadeUp space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-52 flex-1 sm:max-w-sm">
          <Search className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400" />
          <input className={`${inputCls} pl-10`} placeholder="Cari nama atau nomor anggota..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <div className="flex gap-1.5 rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-sky-100">
          {["Semua", "Aktif", "Nonaktif"].map((s) => (
            <button key={s} onClick={() => setStatusFilter(s)} className={`rounded-xl px-3.5 py-2 text-sm font-bold transition ${statusFilter === s ? "bg-sky-500 text-white shadow shadow-sky-500/30" : "text-slate-500 hover:text-sky-600"}`}>{s}</button>
          ))}
        </div>
        <button className={`${btnPrimary} ml-auto`} onClick={openAdd}><Plus className="size-4" /> Tambah Anggota</button>
      </div>

      <section className={`${cardCls}`}>
        <div className={`${tableWrapCls}`}>
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead>
              <tr className="bg-sky-50/70 text-xs tracking-wide text-slate-500 uppercase">
                <th className="px-4 py-4 sm:px-6 font-bold">Anggota</th>
                <th className="px-4 py-4 font-bold">Kontak</th>
                <th className="px-4 py-4 font-bold">Tanggal Gabung</th>
                <th className="px-4 py-4 font-bold">Saldo Simpanan</th>
                <th className="px-4 py-4 font-bold">Status</th>
                <th className="px-4 py-4 sm:px-6 text-right font-bold">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sky-50">
              {filtered.map((m) => (
                <tr key={m.id} className="transition hover:bg-sky-50/50">
                  <td className="px-4 py-4 sm:px-6">
                    <div className="flex items-center gap-3">
                      <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-sky-500/10 text-sm font-extrabold text-sky-600">{initials(m.nama)}</span>
                      <div><p className="font-extrabold text-slate-900">{m.nama}</p><p className="text-xs text-slate-400">No. {m.noAnggota} • {m.pekerjaan || "-"}</p></div>
                    </div>
                  </td>
                  <td className="px-4 py-4"><p className="font-semibold text-slate-700">{m.telepon}</p><p className="text-xs text-slate-400">{m.email}</p></td>
                  <td className="px-4 py-4 font-medium text-slate-600">{fmtDate(m.tanggalGabung)}</td>
                  <td className="px-4 py-4 font-extrabold text-slate-800">{fmtRp(balanceOf(m.id))}</td>
                  <td className="px-4 py-4"><Badge>{m.status}</Badge></td>
                  <td className="px-4 py-4 sm:px-6">
                    <div className="flex justify-end gap-1">
                      <button className={iconBtn} title="Detail anggota" onClick={() => setDetail(m)}><Eye className="size-4" /></button>
                      <button className={iconBtn} title="Edit anggota" onClick={() => openEdit(m)}><Pencil className="size-4" /></button>
                      <button className={iconBtn} title={m.status === "Aktif" ? "Nonaktifkan" : "Aktifkan"} onClick={() => onToggle(m)}><UserCheck className="size-4" /></button>
                      <button className={`${iconBtn} hover:bg-red-50 hover:text-red-500`} title="Hapus anggota" onClick={() => onDelete(m)}><Trash2 className="size-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 ? <tr><td colSpan="6" className="px-6 py-12 text-center text-slate-400">Tidak ada anggota yang cocok dengan pencarian.</td></tr> : null}
            </tbody>
          </table>
        </div>
        <p className="border-t border-sky-50 px-4 py-3.5 sm:px-6 text-xs font-semibold text-slate-400">Menampilkan {filtered.length} dari {members.length} anggota</p>
      </section>

      {formOpen ? (
        <Modal title={editing ? "Edit Data Anggota" : "Tambah Anggota Baru"} subtitle="Nomor anggota dibuat otomatis oleh sistem" onClose={() => setFormOpen(false)}>
          <MemberForm key={editing?.id || "baru"} initial={editing} memberNoNext={"A" + String(members.length + 1).padStart(3, "0")}
            onClose={() => setFormOpen(false)} onSave={(data) => onSave(data, editing?.id)} />
        </Modal>
      ) : null}

      {detail ? (
        <Modal title={detail.nama} subtitle={`Nomor anggota ${detail.noAnggota} • Anggota sejak ${fmtDate(detail.tanggalGabung)}`} onClose={() => setDetail(null)} wide>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ["Telepon", detail.telepon], ["Email", detail.email || "-"], ["Pekerjaan", detail.pekerjaan || "-"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl bg-sky-50 p-3.5"><p className="text-[11px] font-bold tracking-wide text-sky-600 uppercase">{k}</p><p className="mt-1 truncate text-sm font-extrabold text-slate-800">{v}</p></div>
            ))}
          </div>
          <p className="mt-3 flex items-center gap-2 text-sm"><span className="font-bold text-slate-500">Alamat:</span> {detail.alamat || "-"} <Badge>{detail.status}</Badge></p>

          <h4 className="mt-6 mb-2 flex items-center gap-2 font-extrabold text-slate-900"><PiggyBank className="size-4 text-sky-500" /> Riwayat Simpanan — Saldo {fmtRp(balanceOf(detail.id))}</h4>
          <div className="max-h-44 overflow-y-auto rounded-2xl ring-1 ring-sky-100">
            <table className="w-full text-sm">
              <tbody className="divide-y divide-sky-50">
                {savings.filter((s) => s.memberId === detail.id).map((s) => (
                  <tr key={s.id}><td className="px-4 py-2.5 text-slate-500">{fmtDate(s.tanggal)}</td><td className="px-4 py-2.5"><Badge>{s.jenis}</Badge></td><td className="px-4 py-2.5 text-slate-500">{s.keterangan}</td><td className="px-4 py-2.5 text-right font-extrabold">{fmtRp(s.jumlah)}</td></tr>
                ))}
                {savings.filter((s) => s.memberId === detail.id).length === 0 ? <tr><td className="px-4 py-4 text-slate-400">Belum ada simpanan.</td></tr> : null}
              </tbody>
            </table>
          </div>

          <h4 className="mt-6 mb-2 flex items-center gap-2 font-extrabold text-slate-900"><Coins className="size-4 text-sky-500" /> Riwayat Pinjaman dan Angsuran</h4>
          <div className="max-h-52 overflow-y-auto rounded-2xl ring-1 ring-sky-100">
            <table className="w-full text-sm">
              <tbody className="divide-y divide-sky-50">
                {loans.filter((l) => l.memberId === detail.id).map((l) => {
                  const paid = installments.filter((i) => i.loanId === l.id && i.status === "Lunas").length;
                  return (
                    <tr key={l.id}>
                      <td className="px-4 py-2.5"><p className="font-bold text-slate-800">{l.no}</p><p className="text-xs text-slate-400">{l.tujuan}</p></td>
                      <td className="px-4 py-2.5 font-bold">{fmtRp(l.jumlah)} <span className="font-medium text-slate-400">• {l.tenor} bln</span></td>
                      <td className="px-4 py-2.5 text-slate-500">{l.status === "Cair" ? `${paid}/${l.tenor} terbayar` : "-"}</td>
                      <td className="px-4 py-2.5 text-right"><Badge>{l.status}</Badge></td>
                    </tr>
                  );
                })}
                {loans.filter((l) => l.memberId === detail.id).length === 0 ? <tr><td className="px-4 py-4 text-slate-400">Belum ada pinjaman.</td></tr> : null}
              </tbody>
            </table>
          </div>
        </Modal>
      ) : null}
    </div>
  );
}

/* ================= Simpanan ================= */
function SavingsPage({ members, savings, memberName, onAdd }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("Semua");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ memberId: "", jenis: "Wajib", jumlah: "", tanggal: TODAY, metode: "Tunai", keterangan: "" });
  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));
  const byJenis = (j) => savings.filter((s) => s.jenis === j).reduce((a, s) => a + s.jumlah, 0);
  const filtered = [...savings].sort((a, b) => b.tanggal.localeCompare(a.tanggal)).filter((s) =>
    (filter === "Semua" || s.jenis === filter) && memberName(s.memberId).toLowerCase().includes(query.toLowerCase()));
  const activeMembers = members.filter((m) => m.status === "Aktif");

  const submit = (e) => {
    e.preventDefault();
    onAdd({ ...form, jumlah: Number(form.jumlah), keterangan: form.keterangan || `Setoran ${form.jenis.toLowerCase()} ${memberName(form.memberId)}` });
    setOpen(false);
    setForm({ memberId: "", jenis: "Wajib", jumlah: "", tanggal: TODAY, metode: "Tunai", keterangan: "" });
  };

  return (
    <div className="animate-fadeUp space-y-5">
      <div className={`${statGrid3Cls}`}>
        <StatCard icon={Landmark} label="Total Simpanan Pokok" value={fmtRp(byJenis("Pokok"))} sub="Dibayar sekali saat menjadi anggota" />
        <StatCard icon={CalendarClock} label="Total Simpanan Wajib" value={fmtRp(byJenis("Wajib"))} sub="Setoran rutin bulanan anggota" />
        <StatCard icon={Wallet} label="Total Simpanan Sukarela" value={fmtRp(byJenis("Sukarela"))} sub="Tabungan bebas kapan saja" />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-52 flex-1 sm:max-w-sm">
          <Search className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400" />
          <input className={`${inputCls} pl-10`} placeholder="Cari nama anggota..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <div className="flex gap-1.5 rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-sky-100">
          {["Semua", "Pokok", "Wajib", "Sukarela"].map((j) => (
            <button key={j} onClick={() => setFilter(j)} className={`rounded-xl px-3.5 py-2 text-sm font-bold transition ${filter === j ? "bg-sky-500 text-white shadow shadow-sky-500/30" : "text-slate-500 hover:text-sky-600"}`}>{j}</button>
          ))}
        </div>
        <button className={`${btnPrimary} ml-auto`} onClick={() => setOpen(true)}><Plus className="size-4" /> Catat Setoran</button>
      </div>

      <section className={`${cardCls}`}>
        <div className={`${tableWrapCls}`}>
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead><tr className="bg-sky-50/70 text-xs tracking-wide text-slate-500 uppercase">
              <th className="px-4 py-4 sm:px-6 font-bold">Anggota</th><th className="px-4 py-4 font-bold">Jenis Simpanan</th><th className="px-4 py-4 font-bold">Tanggal</th><th className="px-4 py-4 font-bold">Metode</th><th className="px-4 py-4 font-bold">Keterangan</th><th className="px-4 py-4 sm:px-6 text-right font-bold">Jumlah</th>
            </tr></thead>
            <tbody className="divide-y divide-sky-50">
              {filtered.map((s) => (
                <tr key={s.id} className="transition hover:bg-sky-50/50">
                  <td className="px-4 py-4 sm:px-6"><p className="font-extrabold text-slate-900">{memberName(s.memberId)}</p><p className="text-xs text-slate-400">{members.find((m) => m.id === s.memberId)?.noAnggota || "-"}</p></td>
                  <td className="px-4 py-4"><Badge>{s.jenis}</Badge></td>
                  <td className="px-4 py-4 font-medium text-slate-600">{fmtDate(s.tanggal)}</td>
                  <td className="px-4 py-4 text-slate-600">{s.metode}</td>
                  <td className="px-4 py-4 text-slate-500">{s.keterangan}</td>
                  <td className="px-4 py-4 sm:px-6 text-right font-extrabold text-sky-700">{fmtRp(s.jumlah)}</td>
                </tr>
              ))}
              {filtered.length === 0 ? <tr><td colSpan="6" className="px-6 py-12 text-center text-slate-400">Belum ada data simpanan.</td></tr> : null}
            </tbody>
          </table>
        </div>
      </section>

      {open ? (
        <Modal title="Catat Setoran Simpanan" subtitle="Setoran langsung masuk ke riwayat transaksi pemasukan" onClose={() => setOpen(false)}>
          <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
            <Field label="Anggota" className="sm:col-span-2">
              <select required className={inputCls} value={form.memberId} onChange={(e) => set("memberId", e.target.value)}>
                <option value="">Pilih anggota aktif...</option>
                {activeMembers.map((m) => <option key={m.id} value={m.id}>{m.noAnggota} — {m.nama}</option>)}
              </select>
            </Field>
            <Field label="Jenis Simpanan">
              <select className={inputCls} value={form.jenis} onChange={(e) => set("jenis", e.target.value)}>
                <option>Pokok</option><option>Wajib</option><option>Sukarela</option>
              </select>
            </Field>
            <Field label="Jumlah Setoran (Rp)"><input required type="number" min="1" className={inputCls} placeholder="50000" value={form.jumlah} onChange={(e) => set("jumlah", e.target.value)} /></Field>
            <Field label="Tanggal Setoran"><input type="date" className={inputCls} value={form.tanggal} onChange={(e) => set("tanggal", e.target.value)} /></Field>
            <Field label="Metode Pembayaran">
              <select className={inputCls} value={form.metode} onChange={(e) => set("metode", e.target.value)}>
                <option>Tunai</option><option>Transfer</option><option>QRIS</option>
              </select>
            </Field>
            <Field label="Keterangan" className="sm:col-span-2"><input className={inputCls} placeholder="Contoh: Wajib Desember 2026" value={form.keterangan} onChange={(e) => set("keterangan", e.target.value)} /></Field>
            <div className="flex justify-end gap-2 pt-2 sm:col-span-2">
              <button type="button" className={btnSoft} onClick={() => setOpen(false)}>Batal</button>
              <button type="submit" className={btnPrimary}><Check className="size-4" /> Simpan Setoran</button>
            </div>
          </form>
        </Modal>
      ) : null}
    </div>
  );
}

/* ================= Pinjaman ================= */
function LoansPage({ members, loans, installments, settings, memberName, onAdd, onApprove, onReject, onDisburse }) {
  const [filter, setFilter] = useState("Semua");
  const [detail, setDetail] = useState(null);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ memberId: "", jumlah: "", tenor: 6, bunga: settings.bunga, tujuan: "", tanggalPengajuan: TODAY });
  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));
  const filtered = [...loans].sort((a, b) => b.tanggalPengajuan.localeCompare(a.tanggalPengajuan)).filter((l) => filter === "Semua" || l.status === filter);
  const activeMembers = members.filter((m) => m.status === "Aktif");
  const preview = form.jumlah && form.tenor ? { jumlah: Number(form.jumlah), tenor: Number(form.tenor), bunga: Number(form.bunga), status: "Pengajuan" } : null;

  const submit = (e) => {
    e.preventDefault();
    onAdd({ ...form, jumlah: Number(form.jumlah), tenor: Number(form.tenor), bunga: Number(form.bunga) });
    setOpen(false);
    setForm({ memberId: "", jumlah: "", tenor: 6, bunga: settings.bunga, tujuan: "", tanggalPengajuan: TODAY });
  };

  return (
    <div className="animate-fadeUp space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex flex-wrap gap-1.5 rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-sky-100">
          {["Semua", "Pengajuan", "Disetujui", "Cair", "Lunas", "Ditolak"].map((s) => (
            <button key={s} onClick={() => setFilter(s)} className={`rounded-xl px-3.5 py-2 text-sm font-bold transition ${filter === s ? "bg-sky-500 text-white shadow shadow-sky-500/30" : "text-slate-500 hover:text-sky-600"}`}>{s}</button>
          ))}
        </div>
        <button className={`${btnPrimary} ml-auto`} onClick={() => setOpen(true)}><Plus className="size-4" /> Pengajuan Pinjaman</button>
      </div>

      <section className={`${cardCls}`}>
        <div className={`${tableWrapCls}`}>
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead><tr className="bg-sky-50/70 text-xs tracking-wide text-slate-500 uppercase">
              <th className="px-4 py-4 sm:px-6 font-bold">Pinjaman</th><th className="px-4 py-4 font-bold">Anggota</th><th className="px-4 py-4 font-bold">Jumlah & Tenor</th><th className="px-4 py-4 font-bold">Per Bulan</th><th className="px-4 py-4 font-bold">Tanggal</th><th className="px-4 py-4 font-bold">Status</th><th className="px-4 py-4 sm:px-6 text-right font-bold">Aksi</th>
            </tr></thead>
            <tbody className="divide-y divide-sky-50">
              {filtered.map((l) => (
                <tr key={l.id} className="transition hover:bg-sky-50/50">
                  <td className="px-4 py-4 sm:px-6"><p className="font-extrabold text-sky-700">{l.no}</p><p className="max-w-44 truncate text-xs text-slate-400">{l.tujuan}</p></td>
                  <td className="px-4 py-4"><p className="font-bold text-slate-800">{memberName(l.memberId)}</p><p className="text-xs text-slate-400">{members.find((m) => m.id === l.memberId)?.noAnggota || "-"}</p></td>
                  <td className="px-4 py-4"><p className="font-extrabold text-slate-800">{fmtRp(l.jumlah)}</p><p className="text-xs text-slate-400">{l.tenor} bulan • jasa {l.bunga}%/bln</p></td>
                  <td className="px-4 py-4 font-bold text-slate-700">{l.status === "Pengajuan" || l.status === "Ditolak" ? "-" : fmtRp(loanPerMonth(l))}</td>
                  <td className="px-4 py-4"><p className="text-slate-600">Ajukan {fmtDate(l.tanggalPengajuan)}</p>{l.tanggalCair ? <p className="text-xs text-slate-400">Cair {fmtDate(l.tanggalCair)}</p> : null}</td>
                  <td className="px-4 py-4"><Badge>{l.status}</Badge></td>
                  <td className="px-4 py-4 sm:px-6">
                    <div className="flex items-center justify-end gap-1.5">
                      <button className={btnSoft} onClick={() => setDetail(l)}><Eye className="size-4" /> Detail</button>
                      {l.status === "Pengajuan" ? (
                        <>
                          <button className={btnPrimary} onClick={() => onApprove(l)}><Check className="size-4" /> Setujui</button>
                          <button className="rounded-xl bg-red-50 px-3.5 py-2.5 text-sm font-bold text-red-600 transition hover:bg-red-100" onClick={() => onReject(l)}>Tolak</button>
                        </>
                      ) : null}
                      {l.status === "Disetujui" ? <button className={btnPrimary} onClick={() => onDisburse(l)}><Banknote className="size-4" /> Cairkan</button> : null}
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 ? <tr><td colSpan="7" className="px-6 py-12 text-center text-slate-400">Tidak ada pinjaman dengan status ini.</td></tr> : null}
            </tbody>
          </table>
        </div>
      </section>

      {open ? (
        <Modal title="Pengajuan Pinjaman Baru" subtitle="Status awal pengajuan. Dana cair setelah disetujui" onClose={() => setOpen(false)}>
          <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
            <Field label="Anggota" className="sm:col-span-2">
              <select required className={inputCls} value={form.memberId} onChange={(e) => set("memberId", e.target.value)}>
                <option value="">Pilih anggota aktif...</option>
                {activeMembers.map((m) => <option key={m.id} value={m.id}>{m.noAnggota} — {m.nama}</option>)}
              </select>
            </Field>
            <Field label="Jumlah Pinjaman (Rp)"><input required type="number" min="100000" step="1000" className={inputCls} placeholder="5000000" value={form.jumlah} onChange={(e) => set("jumlah", e.target.value)} /></Field>
            <Field label="Tenor (Bulan)"><input required type="number" min="1" max="36" className={inputCls} value={form.tenor} onChange={(e) => set("tenor", e.target.value)} /></Field>
            <Field label="Bunga / Jasa per Bulan (%)"><input type="number" step="0.1" min="0" className={inputCls} value={form.bunga} onChange={(e) => set("bunga", e.target.value)} /></Field>
            <Field label="Tanggal Pengajuan"><input type="date" className={inputCls} value={form.tanggalPengajuan} onChange={(e) => set("tanggalPengajuan", e.target.value)} /></Field>
            <Field label="Tujuan Pinjaman" className="sm:col-span-2"><input required className={inputCls} placeholder="Contoh: Modal usaha, biaya pendidikan" value={form.tujuan} onChange={(e) => set("tujuan", e.target.value)} /></Field>
            {preview ? (
              <div className="grid grid-cols-3 gap-3 rounded-2xl bg-sky-50 p-4 text-center sm:col-span-2">
                <div><p className="text-[11px] font-bold text-sky-600 uppercase">Total + Jasa</p><p className="font-extrabold text-slate-900">{fmtRp(loanTotal(preview))}</p></div>
                <div><p className="text-[11px] font-bold text-sky-600 uppercase">Per Bulan</p><p className="font-extrabold text-slate-900">{fmtRp(loanPerMonth(preview))}</p></div>
                <div><p className="text-[11px] font-bold text-sky-600 uppercase">Total Jasa</p><p className="font-extrabold text-slate-900">{fmtRp(loanTotal(preview) - preview.jumlah)}</p></div>
              </div>
            ) : null}
            <div className="flex justify-end gap-2 pt-2 sm:col-span-2">
              <button type="button" className={btnSoft} onClick={() => setOpen(false)}>Batal</button>
              <button type="submit" className={btnPrimary}><Check className="size-4" /> Ajukan Pinjaman</button>
            </div>
          </form>
        </Modal>
      ) : null}

      {detail ? (
        <Modal title={`Detail Pinjaman ${detail.no}`} subtitle={detail.tujuan} onClose={() => setDetail(null)} wide>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {[
              ["Anggota", memberName(detail.memberId)], ["Jumlah", fmtRp(detail.jumlah)], ["Tenor", detail.tenor + " bulan"], ["Jasa", detail.bunga + "% / bulan"],
              ["Total + Jasa", fmtRp(loanTotal(detail))], ["Per Bulan", fmtRp(loanPerMonth(detail))], ["Jatuh Tempo Pertama", installments.find((i) => i.loanId === detail.id)?.jatuhTempo ? fmtDate(installments.find((i) => i.loanId === detail.id).jatuhTempo) : "-"], ["Status", detail.status],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl bg-sky-50 p-3.5"><p className="text-[11px] font-bold tracking-wide text-sky-600 uppercase">{k}</p><p className="mt-1 truncate text-sm font-extrabold text-slate-800">{v}</p></div>
            ))}
          </div>
          <h4 className="mt-6 mb-2 font-extrabold text-slate-900">Jadwal Angsuran</h4>
          <div className="max-h-56 overflow-y-auto rounded-2xl ring-1 ring-sky-100">
            <table className="w-full text-sm">
              <tbody className="divide-y divide-sky-50">
                {installments.filter((i) => i.loanId === detail.id).sort((a, b) => a.ke - b.ke).map((i) => (
                  <tr key={i.id}><td className="px-4 py-2.5 font-bold text-slate-700">Ke-{i.ke}</td><td className="px-4 py-2.5 text-slate-500">{fmtDate(i.jatuhTempo)}</td><td className="px-4 py-2.5 font-extrabold">{fmtRp(i.jumlah)}</td><td className="px-4 py-2.5 text-right"><Badge>{isOverdue(i) ? "Tunggakan" : i.status}</Badge></td></tr>
                ))}
                {installments.filter((i) => i.loanId === detail.id).length === 0 ? <tr><td className="px-4 py-4 text-slate-400">Jadwal angsuran dibuat saat pinjaman cair.</td></tr> : null}
              </tbody>
            </table>
          </div>
        </Modal>
      ) : null}
    </div>
  );
}

/* ================= Angsuran ================= */
function InstallmentsPage({ installments, loans, memberName, loanNo, onPay }) {
  const [filter, setFilter] = useState("Semua");
  const rows = [...installments]
    .map((i) => ({ ...i, displayStatus: isOverdue(i) ? "Tunggakan" : i.status }))
    .sort((a, b) => a.jatuhTempo.localeCompare(b.jatuhTempo))
    .filter((i) => filter === "Semua" || i.displayStatus === filter || (filter === "Belum Jatuh Tempo" && i.displayStatus === "Belum Jatuh Tempo"));
  const paid = installments.filter((i) => i.status === "Lunas").reduce((s, i) => s + i.jumlah, 0);
  const remaining = installments.filter((i) => i.status !== "Lunas").reduce((s, i) => s + i.jumlah, 0);
  const overdueTotal = installments.filter(isOverdue).reduce((s, i) => s + i.jumlah, 0);

  return (
    <div className="animate-fadeUp space-y-5">
      <div className={`${statGrid3Cls}`}>
        <StatCard icon={Check} label="Total Angsuran Lunas" value={fmtRp(paid)} sub={`${installments.filter((i) => i.status === "Lunas").length} angsuran terbayar`} />
        <StatCard icon={Wallet} label="Sisa Tagihan" value={fmtRp(remaining)} sub={`${installments.filter((i) => i.status !== "Lunas").length} angsuran belum dibayar`} />
        <StatCard icon={AlertTriangle} label="Total Tunggakan" value={fmtRp(overdueTotal)} sub={`${installments.filter(isOverdue).length} angsuran lewat jatuh tempo`} />
      </div>

      <div className="flex flex-wrap gap-1.5 rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-sky-100 sm:inline-flex">
        {["Semua", "Lunas", "Tunggakan", "Belum Jatuh Tempo"].map((s) => (
          <button key={s} onClick={() => setFilter(s)} className={`rounded-xl px-3.5 py-2 text-sm font-bold transition ${filter === s ? "bg-sky-500 text-white shadow shadow-sky-500/30" : "text-slate-500 hover:text-sky-600"}`}>{s}</button>
        ))}
      </div>

      <section className={`${cardCls}`}>
        <div className={`${tableWrapCls}`}>
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead><tr className="bg-sky-50/70 text-xs tracking-wide text-slate-500 uppercase">
              <th className="px-4 py-4 sm:px-6 font-bold">Pinjaman</th><th className="px-4 py-4 font-bold">Anggota</th><th className="px-4 py-4 font-bold">Angsuran Ke</th><th className="px-4 py-4 font-bold">Jatuh Tempo</th><th className="px-4 py-4 font-bold">Jumlah</th><th className="px-4 py-4 font-bold">Status</th><th className="px-4 py-4 sm:px-6 text-right font-bold">Aksi</th>
            </tr></thead>
            <tbody className="divide-y divide-sky-50">
              {rows.map((i) => (
                <tr key={i.id} className={`transition hover:bg-sky-50/50 ${i.displayStatus === "Tunggakan" ? "bg-red-50/40" : ""}`}>
                  <td className="px-4 py-4 sm:px-6 font-extrabold text-sky-700">{loanNo(i.loanId)}</td>
                  <td className="px-4 py-4"><p className="font-bold text-slate-800">{memberName(i.memberId)}</p><p className="text-xs text-slate-400">{loans.find((l) => l.id === i.loanId)?.tujuan || "-"}</p></td>
                  <td className="px-4 py-4 font-bold text-slate-700">Ke-{i.ke}</td>
                  <td className="px-4 py-4"><p className={`font-semibold ${i.displayStatus === "Tunggakan" ? "text-red-600" : "text-slate-600"}`}>{fmtDate(i.jatuhTempo)}</p>{i.tanggalBayar ? <p className="text-xs text-slate-400">Dibayar {fmtDate(i.tanggalBayar)} • {i.metode}</p> : null}</td>
                  <td className="px-4 py-4 font-extrabold text-slate-800">{fmtRp(i.jumlah)}</td>
                  <td className="px-4 py-4"><Badge>{i.displayStatus}</Badge></td>
                  <td className="px-4 py-4 sm:px-6 text-right">
                    {i.status !== "Lunas" ? <button className={btnPrimary} onClick={() => onPay(i)}><Check className="size-4" /> Bayar</button> : <span className="text-xs font-bold text-slate-300">Selesai</span>}
                  </td>
                </tr>
              ))}
              {rows.length === 0 ? <tr><td colSpan="7" className="px-6 py-12 text-center text-slate-400">Tidak ada angsuran dengan status ini.</td></tr> : null}
            </tbody>
          </table>
        </div>
        <p className="border-t border-sky-50 px-4 py-3.5 sm:px-6 text-xs font-semibold text-slate-400">Angsuran yang melewati tanggal jatuh tempo otomatis berstatus Tunggakan. Tombol Bayar mencatat pelunasan hari ini.</p>
      </section>
    </div>
  );
}

/* ================= Transaksi ================= */
function TransactionsPage({ transactions, onAdd }) {
  const [filter, setFilter] = useState("Semua");
  const [open, setOpen] = useState(false);
  const [detail, setDetail] = useState(null);
  const [form, setForm] = useState({ jenis: "Masuk", kategori: "Simpanan Wajib", keterangan: "", jumlah: "", tanggal: TODAY, bukti: "" });
  const set = (k, v) => {
    if (k === "jenis") { setForm((p) => ({ ...p, jenis: v, kategori: categoryOptions[v][0] })); }
    else setForm((p) => ({ ...p, [k]: v }));
  };
  const filtered = [...transactions].sort((a, b) => b.tanggal.localeCompare(a.tanggal)).filter((t) => filter === "Semua" || t.jenis === filter);
  const masuk = transactions.filter((t) => t.jenis === "Masuk").reduce((s, t) => s + t.jumlah, 0);
  const keluar = transactions.filter((t) => t.jenis === "Keluar").reduce((s, t) => s + t.jumlah, 0);

  const submit = (e) => {
    e.preventDefault();
    onAdd({ ...form, jumlah: Number(form.jumlah), bukti: form.bukti || "-", dibuatOleh: "Admin Koperasi" });
    setOpen(false);
    setForm({ jenis: "Masuk", kategori: "Simpanan Wajib", keterangan: "", jumlah: "", tanggal: TODAY, bukti: "" });
  };

  return (
    <div className="animate-fadeUp space-y-5">
      <div className={`${statGrid3Cls}`}>
        <StatCard icon={ArrowUpRight} label="Total Pemasukan" value={fmtRp(masuk)} sub="Seluruh transaksi masuk tercatat" trend="+9,4%" />
        <StatCard icon={ArrowDownRight} label="Total Pengeluaran" value={fmtRp(keluar)} sub="Seluruh transaksi keluar tercatat" trend="-2,1%" />
        <StatCard icon={Wallet} label="Saldo Bersih Kas" value={fmtRp(masuk - keluar)} sub="Pemasukan dikurangi pengeluaran" />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-1.5 rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-sky-100">
          {["Semua", "Masuk", "Keluar"].map((j) => (
            <button key={j} onClick={() => setFilter(j)} className={`rounded-xl px-3.5 py-2 text-sm font-bold transition ${filter === j ? "bg-sky-500 text-white shadow shadow-sky-500/30" : "text-slate-500 hover:text-sky-600"}`}>{j}</button>
          ))}
        </div>
        <button className={`${btnPrimary} ml-auto`} onClick={() => setOpen(true)}><Plus className="size-4" /> Catat Transaksi</button>
      </div>

      <section className={`${cardCls}`}>
        <div className={`${tableWrapCls}`}>
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead><tr className="bg-sky-50/70 text-xs tracking-wide text-slate-500 uppercase">
              <th className="px-4 py-4 sm:px-6 font-bold">Tanggal</th><th className="px-4 py-4 font-bold">Keterangan</th><th className="px-4 py-4 font-bold">Kategori</th><th className="px-4 py-4 font-bold">Bukti</th><th className="px-4 py-4 font-bold">Jenis</th><th className="px-4 py-4 sm:px-6 text-right font-bold">Jumlah</th>
            </tr></thead>
            <tbody className="divide-y divide-sky-50">
              {filtered.map((t) => (
                <tr key={t.id} className="cursor-pointer transition hover:bg-sky-50/50" onClick={() => setDetail(t)}>
                  <td className="px-4 py-4 sm:px-6 font-medium whitespace-nowrap text-slate-600">{fmtDate(t.tanggal)}</td>
                  <td className="px-4 py-4"><p className="max-w-72 truncate font-bold text-slate-800">{t.keterangan}</p><p className="text-xs text-slate-400">oleh {t.dibuatOleh}</p></td>
                  <td className="px-4 py-4 text-slate-600">{t.kategori}</td>
                  <td className="px-4 py-4"><span className="inline-flex max-w-40 items-center gap-1.5 truncate rounded-lg bg-sky-50 px-2.5 py-1.5 text-xs font-bold text-sky-700"><FileText className="size-3.5 shrink-0" />{t.bukti}</span></td>
                  <td className="px-4 py-4"><Badge>{t.jenis}</Badge></td>
                  <td className={`px-4 py-4 sm:px-6 text-right font-extrabold whitespace-nowrap ${t.jenis === "Masuk" ? "text-emerald-600" : "text-rose-500"}`}>{t.jenis === "Masuk" ? "+ " : "− "}{fmtRp(t.jumlah)}</td>
                </tr>
              ))}
              {filtered.length === 0 ? <tr><td colSpan="6" className="px-6 py-12 text-center text-slate-400">Belum ada transaksi.</td></tr> : null}
            </tbody>
          </table>
        </div>
        <p className="border-t border-sky-50 px-4 py-3.5 sm:px-6 text-xs font-semibold text-slate-400">Klik baris untuk melihat detail transaksi. Nama bukti adalah contoh data dummy.</p>
      </section>

      {open ? (
        <Modal title="Catat Transaksi" subtitle="Pemasukan atau pengeluaran koperasi" onClose={() => setOpen(false)}>
          <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
            <Field label="Jenis Transaksi">
              <select className={inputCls} value={form.jenis} onChange={(e) => set("jenis", e.target.value)}>
                <option>Masuk</option><option>Keluar</option>
              </select>
            </Field>
            <Field label="Kategori">
              <select className={inputCls} value={form.kategori} onChange={(e) => set("kategori", e.target.value)}>
                {categoryOptions[form.jenis].map((c) => <option key={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="Keterangan" className="sm:col-span-2"><input required className={inputCls} placeholder="Contoh: Pembelian ATK kantor" value={form.keterangan} onChange={(e) => set("keterangan", e.target.value)} /></Field>
            <Field label="Jumlah (Rp)"><input required type="number" min="1" className={inputCls} placeholder="185000" value={form.jumlah} onChange={(e) => set("jumlah", e.target.value)} /></Field>
            <Field label="Tanggal"><input type="date" className={inputCls} value={form.tanggal} onChange={(e) => set("tanggal", e.target.value)} /></Field>
            <Field label="Bukti Transaksi (nama file)" className="sm:col-span-2"><input className={inputCls} placeholder="nota-atk.jpg" value={form.bukti} onChange={(e) => set("bukti", e.target.value)} /></Field>
            <p className="text-xs text-slate-400 sm:col-span-2">Mode demo: bukti disimpan sebagai nama file contoh. Upload berkas asli menyusul saat terhubung database.</p>
            <div className="flex justify-end gap-2 pt-2 sm:col-span-2">
              <button type="button" className={btnSoft} onClick={() => setOpen(false)}>Batal</button>
              <button type="submit" className={btnPrimary}><Check className="size-4" /> Simpan Transaksi</button>
            </div>
          </form>
        </Modal>
      ) : null}

      {detail ? (
        <Modal title="Detail Transaksi" subtitle={fmtDate(detail.tanggal)} onClose={() => setDetail(null)}>
          <dl className="space-y-3 text-sm">
            {[["Keterangan", detail.keterangan], ["Kategori", detail.kategori], ["Jenis", detail.jenis], ["Jumlah", fmtRp(detail.jumlah)], ["Bukti Transaksi", detail.bukti], ["Dicatat Oleh", detail.dibuatOleh]].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between gap-4 rounded-2xl bg-sky-50 px-4 py-3">
                <dt className="font-bold text-sky-700">{k}</dt><dd className="text-right font-extrabold text-slate-800">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 flex justify-end"><button className={btnPrimary} onClick={() => setDetail(null)}>Tutup</button></div>
        </Modal>
      ) : null}
    </div>
  );
}

/* ================= Laporan ================= */
function ReportsPage({ members, savings, loans, installments, transactions, memberName, loanNo, outstandingOf }) {
  const [activeId, setActiveId] = useState("keuangan");
  const todayLabel = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });

  const totalSavings = savings.reduce((s, x) => s + x.jumlah, 0);
  const masuk = transactions.filter((t) => t.jenis === "Masuk").reduce((s, t) => s + t.jumlah, 0);
  const keluar = transactions.filter((t) => t.jenis === "Keluar").reduce((s, t) => s + t.jumlah, 0);
  const jasa = transactions.filter((t) => t.kategori === "Jasa Pinjaman").reduce((s, t) => s + t.jumlah, 0);
  const angsuranLunas = installments.filter((i) => i.status === "Lunas").reduce((s, i) => s + i.jumlah, 0);
  const operasional = transactions.filter((t) => t.jenis === "Keluar" && t.kategori !== "Pencairan Pinjaman").reduce((s, t) => s + t.jumlah, 0);
  const shuKotor = jasa + angsuranLunas - operasional;
  const shuBersih = Math.max(shuKotor * 0.75, 0);
  const paidLoansTotal = loans.filter((l) => l.status === "Lunas").reduce((s, l) => s + loanTotal(l), 0);

  const reports = [
    {
      id: "anggota", label: "Data Anggota", icon: Users,
      headers: ["No Anggota", "Nama", "Telepon", "Status", "Saldo Simpanan"],
      rows: () => members.map((m) => [m.noAnggota, m.nama, m.telepon, m.status, savings.filter((s) => s.memberId === m.id).reduce((a, s) => a + s.jumlah, 0)]),
    },
    {
      id: "simpanan", label: "Simpanan", icon: PiggyBank,
      headers: ["Tanggal", "Anggota", "Jenis", "Metode", "Jumlah"],
      rows: () => [...savings].sort((a, b) => a.tanggal.localeCompare(b.tanggal)).map((s) => [fmtDate(s.tanggal), memberName(s.memberId), s.jenis, s.metode, s.jumlah]),
    },
    {
      id: "pinjaman", label: "Pinjaman", icon: Coins,
      headers: ["No Pinjaman", "Anggota", "Jumlah", "Tenor", "Jasa/Bln", "Status", "Sisa Beredar"],
      rows: () => loans.map((l) => [l.no, memberName(l.memberId), l.jumlah, l.tenor + " bln", l.bunga + "%", l.status, outstandingOf(l)]),
    },
    {
      id: "angsuran", label: "Angsuran", icon: CalendarClock,
      headers: ["Pinjaman", "Anggota", "Ke", "Jatuh Tempo", "Jumlah", "Status"],
      rows: () => [...installments].sort((a, b) => a.jatuhTempo.localeCompare(b.jatuhTempo)).map((i) => [loanNo(i.loanId), memberName(i.memberId), i.ke, fmtDate(i.jatuhTempo), i.jumlah, isOverdue(i) ? "Tunggakan" : i.status]),
    },
    {
      id: "kas", label: "Pemasukan & Pengeluaran", icon: Receipt,
      headers: ["Tanggal", "Jenis", "Kategori", "Keterangan", "Jumlah"],
      rows: () => [...transactions].sort((a, b) => a.tanggal.localeCompare(b.tanggal)).map((t) => [fmtDate(t.tanggal), t.jenis, t.kategori, t.keterangan, t.jenis === "Masuk" ? t.jumlah : -t.jumlah]),
    },
    {
      id: "keuangan", label: "Keuangan", icon: CircleDollarSign,
      headers: ["Pos Laporan", "Jumlah"],
      rows: () => [
        ["Total simpanan anggota", totalSavings],
        ["Total pemasukan", masuk],
        ["Total pengeluaran", keluar],
        ["Saldo kas bersih", masuk - keluar],
        ["Pinjaman beredar", loans.reduce((s, l) => s + outstandingOf(l), 0)],
        ["Angsuran lunas", angsuranLunas],
        ["Tunggakan", installments.filter(isOverdue).reduce((s, i) => s + i.jumlah, 0)],
      ],
    },
    {
      id: "shu", label: "Sisa Hasil Usaha (SHU)", icon: TrendingUp,
      headers: ["Anggota", "Jasa Modal", "Jasa Anggota", "Total SHU"],
      rows: () => members.filter((m) => m.status === "Aktif").map((m) => {
        const mySavings = savings.filter((s) => s.memberId === m.id).reduce((a, s) => a + s.jumlah, 0);
        const myLoans = loans.filter((l) => l.memberId === m.id && l.status === "Lunas").reduce((s, l) => s + loanTotal(l), 0);
        const jasaModal = totalSavings ? (shuBersih * 0.35 * mySavings) / totalSavings : 0;
        const jasaAnggota = paidLoansTotal ? (shuBersih * 0.35 * myLoans) / paidLoansTotal : 0;
        return [m.nama, Math.round(jasaModal), Math.round(jasaAnggota), Math.round(jasaModal + jasaAnggota)];
      }),
    },
  ];
  const report = reports.find((r) => r.id === activeId);
  const rows = report.rows();
  const moneyCols = report.headers.findIndex((h) => ["Saldo Simpanan", "Jumlah", "Sisa Beredar", "Total SHU", "Jasa Modal", "Jasa Anggota"].includes(h));

  const exportExcel = () => {
    const titleRows = [[`Laporan ${report.label}`], [`Ilyas Project — ${todayLabel}`], []];
    downloadCSV(`laporan-${report.id}.csv`, report.headers, rows);
    setTimeout(() => { void titleRows; }, 0);
  };

  return (
    <div className="animate-fadeUp space-y-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
        {reports.map((r) => (
          <button key={r.id} onClick={() => setActiveId(r.id)}
            className={`flex items-center gap-3 rounded-3xl border p-4 text-left transition ${activeId === r.id ? "border-sky-500 bg-sky-500 text-white shadow-lg shadow-sky-500/25" : "border-sky-100/80 bg-white text-slate-700 shadow-sm hover:border-sky-300 hover:text-sky-700"}`}>
            <r.icon className={`size-6 shrink-0 ${activeId === r.id ? "text-white" : "text-sky-500"}`} />
            <span className="text-sm leading-snug font-extrabold">{r.label}</span>
          </button>
        ))}
      </div>

      {activeId === "shu" ? (
        <section className={`rounded-3xl border border-sky-100/80 bg-white shadow-sm shadow-sky-100/60 ${sectionPadCls}`}>
          <h3 className="flex items-center gap-2 font-extrabold text-slate-900"><TrendingUp className="size-5 text-sky-500" /> Perhitungan SHU (Data Dummy)</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-4">
            {[
              ["Pendapatan jasa & angsuran", fmtRp(jasa + angsuranLunas)],
              ["Biaya operasional", fmtRp(operasional)],
              ["SHU kotor", fmtRp(shuKotor)],
              ["SHU bersih setelah cadangan 25%", fmtRp(shuBersih)],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl bg-sky-50 p-4"><p className="text-xs font-bold text-sky-700">{k}</p><p className="mt-1 font-extrabold text-slate-900">{v}</p></div>
            ))}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">Rumus demo: jasa modal dibagikan berdasarkan porsi simpanan anggota, jasa anggota berdasarkan porsi pelunasan pinjaman. Aturan pembagian dapat disesuaikan dengan AD/ART koperasi.</p>
        </section>
      ) : null}

      <section className={`${cardCls}`}>
        <div className="flex flex-wrap items-center gap-3 px-6 py-5">
          <div className="min-w-0 flex-1">
            <h3 className="font-extrabold tracking-tight text-slate-900">Laporan {report.label}</h3>
            <p className="text-sm text-slate-500">{rows.length} baris data • Dibuat {todayLabel}</p>
          </div>
          <button className={btnSoft} onClick={exportExcel}><Download className="size-4" /> Export Excel</button>
          <button className={btnPrimary} onClick={() => window.print()}><Printer className="size-4" /> Cetak / PDF</button>
        </div>
        <div className={`${tableWrapCls}`}>
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead><tr className="bg-sky-50/70 text-xs tracking-wide text-slate-500 uppercase">
              {report.headers.map((h) => <th key={h} className={`px-4 py-4 sm:px-6 font-bold ${["Jumlah", "Saldo Simpanan", "Sisa Beredar", "Jasa Modal", "Jasa Anggota", "Total SHU"].includes(h) ? "text-right" : ""}`}>{h}</th>)}
            </tr></thead>
            <tbody className="divide-y divide-sky-50">
              {rows.map((row, ri) => (
                <tr key={ri} className="transition hover:bg-sky-50/50">
                  {row.map((cell, ci) => (
                    <td key={ci} className={`px-4 py-3.5 sm:px-6 ${ci === moneyCols || typeof cell === "number" ? "text-right font-extrabold text-slate-800" : "font-medium text-slate-600"}`}>
                      {typeof cell === "number" ? fmtRp(cell) : cell}
                    </td>
                  ))}
                </tr>
              ))}
              {rows.length === 0 ? <tr><td colSpan={report.headers.length} className="px-6 py-12 text-center text-slate-400">Tidak ada data untuk laporan ini.</td></tr> : null}
            </tbody>
          </table>
        </div>
        <div className="border-t border-sky-50 px-4 py-3.5 sm:px-6 text-xs font-semibold text-slate-400">
          Export Excel menghasilkan berkas CSV yang dapat dibuka di Microsoft Excel. Cetak / PDF menggunakan dialog cetak browser.
        </div>
      </section>
    </div>
  );
}

/* ================= Pengaturan ================= */
function SettingsPage({ settings, update, onSave }) {
  const future = [
    { icon: Bell, title: "Notifikasi Jatuh Tempo via WhatsApp", desc: "Pengingat angsuran otomatis ke nomor anggota" },
    { icon: UserCheck, title: "Portal Anggota", desc: "Anggota melihat simpanan dan pinjaman sendiri" },
    { icon: CreditCard, title: "Pembayaran Online", desc: "Transfer, QRIS, dan virtual account" },
    { icon: Building2, title: "Cetak Kartu Anggota", desc: "Kartu fisik dan digital anggota koperasi" },
    { icon: Landmark, title: "Integrasi Bank", desc: "Mutasi dan rekonsiliasi otomatis" },
    { icon: Smartphone, title: "Aplikasi Mobile", desc: "Akses anggota dari ponsel Android dan iOS" },
  ];

  return (
    <div className="animate-fadeUp space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <p className="flex-1 text-sm text-slate-500">Perubahan disimpan hanya selama aplikasi terbuka (mode demo, belum ada database).</p>
        <button className={btnPrimary} onClick={onSave}><Check className="size-4" /> Simpan Semua Pengaturan</button>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <section className={`rounded-3xl border border-sky-100/80 bg-white shadow-sm shadow-sky-100/60 ${sectionPadCls}`}>
          <h3 className="flex items-center gap-2 font-extrabold text-slate-900"><Building2 className="size-5 text-sky-500" /> Profil Koperasi</h3>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field label="Nama Koperasi" className="sm:col-span-2"><input className={inputCls} value={settings.coop.nama} onChange={(e) => update(["coop", "nama"], e.target.value)} /></Field>
            <Field label="Nama Brand"><input className={inputCls} value={settings.coop.singkatan} onChange={(e) => update(["coop", "singkatan"], e.target.value)} /></Field>
            <Field label="Badan Hukum"><input className={inputCls} value={settings.coop.badanHukum} onChange={(e) => update(["coop", "badanHukum"], e.target.value)} /></Field>
            <Field label="Alamat" className="sm:col-span-2"><input className={inputCls} value={settings.coop.alamat} onChange={(e) => update(["coop", "alamat"], e.target.value)} /></Field>
            <Field label="Telepon"><input className={inputCls} value={settings.coop.telepon} onChange={(e) => update(["coop", "telepon"], e.target.value)} /></Field>
            <Field label="Email"><input className={inputCls} value={settings.coop.email} onChange={(e) => update(["coop", "email"], e.target.value)} /></Field>
            <Field label="Ketua"><input className={inputCls} value={settings.coop.ketua} onChange={(e) => update(["coop", "ketua"], e.target.value)} /></Field>
            <Field label="Bendahara"><input className={inputCls} value={settings.coop.bendahara} onChange={(e) => update(["coop", "bendahara"], e.target.value)} /></Field>
            <Field label="Tahun Berdiri"><input className={inputCls} value={settings.coop.tahunBerdiri} onChange={(e) => update(["coop", "tahunBerdiri"], e.target.value)} /></Field>
          </div>
        </section>

        <div className="space-y-6">
          <section className={`rounded-3xl border border-sky-100/80 bg-white shadow-sm shadow-sky-100/60 ${sectionPadCls}`}>
            <h3 className="flex items-center gap-2 font-extrabold text-slate-900"><PiggyBank className="size-5 text-sky-500" /> Pengaturan Jenis Simpanan</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <Field label="Pokok (Rp)"><input type="number" min="0" className={inputCls} value={settings.simpanan.pokok} onChange={(e) => update(["simpanan", "pokok"], Number(e.target.value))} /></Field>
              <Field label="Wajib / Bulan (Rp)"><input type="number" min="0" className={inputCls} value={settings.simpanan.wajib} onChange={(e) => update(["simpanan", "wajib"], Number(e.target.value))} /></Field>
              <Field label="Min. Sukarela (Rp)"><input type="number" min="0" className={inputCls} value={settings.simpanan.sukarelaMin} onChange={(e) => update(["simpanan", "sukarelaMin"], Number(e.target.value))} /></Field>
            </div>
            <h3 className="mt-7 flex items-center gap-2 font-extrabold text-slate-900"><Percent className="size-5 text-sky-500" /> Bunga / Jasa Pinjaman</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field label="Jasa per Bulan (%)"><input type="number" step="0.1" min="0" className={inputCls} value={settings.bunga} onChange={(e) => update(["bunga"], Number(e.target.value))} /></Field>
              <div className="flex items-end rounded-2xl bg-sky-50 p-3.5 text-xs leading-relaxed font-semibold text-sky-800">
                Nilai ini menjadi bawaan formulir pengajuan pinjaman baru.
              </div>
            </div>
          </section>

          <section className={`rounded-3xl border border-sky-100/80 bg-white shadow-sm shadow-sky-100/60 ${sectionPadCls}`}>
            <h3 className="flex items-center gap-2 font-extrabold text-slate-900"><ShieldCheck className="size-5 text-sky-500" /> Akun Admin</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <Field label="Nama Admin"><input className={inputCls} value={settings.admin.nama} onChange={(e) => update(["admin", "nama"], e.target.value)} /></Field>
              <Field label="Email"><input className={inputCls} value={settings.admin.email} onChange={(e) => update(["admin", "email"], e.target.value)} /></Field>
              <Field label="Jabatan"><input className={inputCls} value={settings.admin.jabatan} onChange={(e) => update(["admin", "jabatan"], e.target.value)} /></Field>
            </div>
            <h3 className="mt-7 flex items-center gap-2 font-extrabold text-slate-900"><Settings className="size-5 text-sky-500" /> Pengaturan Sistem</h3>
            <div className="mt-4 space-y-2.5">
              {[
                ["notifJatuhTempo", "Notifikasi jatuh tempo", "Aktifkan pengingat angsuran untuk admin"],
                ["waGateway", "Gateway WhatsApp", "Hubungkan layanan WhatsApp (tahap pengembangan)"],
                ["backupOtomatis", "Backup otomatis", "Cadangkan data setiap hari"],
                ["modeMaintenance", "Mode maintenance", "Tutup akses sementara untuk perawatan"],
              ].map(([key, label, desc]) => (
                <label key={key} className="flex cursor-pointer items-center gap-3 rounded-2xl bg-sky-50/70 px-4 py-3 transition hover:bg-sky-50">
                  <input type="checkbox" checked={settings.sistem[key]} onChange={(e) => update(["sistem", key], e.target.checked)} className="size-4 accent-sky-500" />
                  <span className="flex-1"><span className="block text-sm font-extrabold text-slate-800">{label}</span><span className="block text-xs text-slate-500">{desc}</span></span>
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-extrabold ${settings.sistem[key] ? "bg-sky-500 text-white" : "bg-white text-slate-400"}`}>{settings.sistem[key] ? "Aktif" : "Nonaktif"}</span>
                </label>
              ))}
            </div>
          </section>
        </div>
      </div>

      <section className={`rounded-3xl border border-sky-100/80 bg-white shadow-sm shadow-sky-100/60 ${sectionPadCls}`}>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex-1">
            <h3 className="font-extrabold tracking-tight text-slate-900">Fitur Pengembangan Selanjutnya</h3>
            <p className="text-sm text-slate-500">Rencana pengembangan setelah fitur dasar berjalan dengan database asli.</p>
          </div>
          <span className="rounded-full bg-sky-500 px-3 py-1.5 text-xs font-extrabold text-white shadow-lg shadow-sky-500/25">ROADMAP</span>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3">
          {future.map((f) => (
            <div key={f.title} className="rounded-2xl bg-sky-50/70 p-4 transition hover:bg-sky-50">
              <span className="grid size-10 place-items-center rounded-2xl bg-white text-sky-600 shadow-sm"><f.icon className="size-5" /></span>
              <p className="mt-3 text-sm font-extrabold text-slate-800">{f.title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{f.desc}</p>
              <span className="mt-2.5 inline-block rounded-full bg-white px-2.5 py-1 text-[11px] font-extrabold text-sky-600 ring-1 ring-sky-100">Segera</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
