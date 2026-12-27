import { Building2, Menu, Check, RefreshCw } from "lucide-react";
import { formatTanggalIndo } from "../../../../utils/formatters";

/**
 * Header navigasi instansi penuh di bagian atas dasbor PT. Bangun Niaga Perkasa
 * Menampilkan identitas pengelola, context halaman aktif, mode akses, status WebSocket live sync,
 * serta tombol sinkronisasi data manual
 */
export default function DashboardHeader({
  isMobileSidebarOpen,
  setIsMobileSidebarOpen,
  activeMenu,
  selectedDate,
  isToday,
  isKepalaCabang = false,
  isSocketConnected,
  syncFeedback,
  isSyncing,
  isLoadingMonitoring,
  onManualSync,
}) {
  const getMenuTitle = () => {
    switch (activeMenu) {
      case "live":
        return "Monitoring Live";
      case "kios":
        return "Katalog Kios & Registrasi Stiker QR";
      case "users":
        return "Manajemen Pengguna";
      case "fraud":
        return "Log Pelanggaran";
      default:
        return "Dasbor Monitoring";
    }
  };

  return (
    <header className="h-14 bg-emerald-800 border-b border-emerald-900 text-white sticky top-0 z-30 px-4 sm:px-6 flex items-center justify-between shadow-2xs">
      {/* Sisi Kiri: Logo Pasar, Hamburger Mobile, & Konteks Halaman Aktif */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
          className="lg:hidden p-1.5 rounded-md text-emerald-200 hover:text-white hover:bg-emerald-700 transition-colors cursor-pointer"
          aria-label="Toggle menu"
        >
          <Menu className="h-5 w-5 stroke-[2]" />
        </button>

        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-emerald-900 text-emerald-100 border border-emerald-700 flex items-center justify-center shrink-0 shadow-2xs">
            <Building2 className="h-4 w-4 stroke-[2]" />
          </div>
          <div>
            <h1 className="text-xs font-bold uppercase tracking-wide text-white leading-tight">
              Pasar Cicalengka
            </h1>
            <p className="text-[10px] text-emerald-200 font-sans leading-none">
              PT. Bangun Niaga Perkasa
            </p>
          </div>
        </div>

        {/* Pemisah Desktop & Judul Halaman Aktif */}
        <div className="hidden lg:flex items-center gap-3 pl-4 border-l border-emerald-700/80 ml-2">
          <div>
            <h2 className="text-sm font-semibold text-white tracking-tight leading-tight">
              {getMenuTitle()}
            </h2>
            <p className="text-[11px] text-emerald-200 font-sans">
              {formatTanggalIndo(selectedDate)}
            </p>
          </div>
        </div>
      </div>

      {/* Sisi Kanan: Mode Pengawas, Status Koneksi WebSocket & Tombol Sinkronisasi Manual */}
      <div className="flex items-center gap-2 sm:gap-3">
        {isKepalaCabang && (
          <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium bg-emerald-900/70 text-emerald-100 border border-emerald-600/80 select-none">
            Mode Pengawas &bull; Read-Only
          </span>
        )}

        {isToday ? (
          isSocketConnected ? (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-900/90 text-emerald-100 border border-emerald-700 select-none">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] font-mono font-semibold">
                Live Sync
              </span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-rose-950/80 text-rose-200 border border-rose-800 select-none">
              <span className="h-2 w-2 rounded-full bg-rose-400" />
              <span className="text-[11px] font-mono font-semibold">
                Terputus
              </span>
            </div>
          )
        ) : (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-900/80 text-amber-100 border border-amber-700 select-none">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            <span className="text-[11px] font-mono font-semibold">
              Mode Arsip
            </span>
          </span>
        )}

        {syncFeedback && (
          <span className="hidden md:inline-flex items-center gap-1 text-[11px] font-mono text-emerald-100 bg-emerald-900 px-2.5 py-1 rounded-md border border-emerald-700">
            <Check className="h-3 w-3 stroke-[2]" />
            {syncFeedback}
          </span>
        )}

        <button
          type="button"
          onClick={onManualSync}
          disabled={isSyncing || isLoadingMonitoring}
          className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-emerald-950 bg-white border border-emerald-200 rounded-md hover:bg-emerald-50 active:bg-emerald-100 transition-colors disabled:opacity-50 cursor-pointer shadow-2xs"
          title="Sinkronisasi data ulang"
        >
          <RefreshCw
            className={`h-3.5 w-3.5 text-emerald-800 stroke-[2] ${
              isSyncing || isLoadingMonitoring ? "animate-spin" : ""
            }`}
          />
          <span className="hidden sm:inline">
            {isSyncing ? "Menyinkronkan..." : "Sinkronisasi"}
          </span>
        </button>
      </div>
    </header>
  );
}
