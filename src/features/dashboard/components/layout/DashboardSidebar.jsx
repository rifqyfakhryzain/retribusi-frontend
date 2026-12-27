import { Activity, QrCode, Users, ShieldAlert, LogOut } from "lucide-react";
import Button from "../../../../components/ui/Button";
import { ROLE_LABELS } from "../../../../constants/retribusi";

/**
 * Sidebar navigasi dasbor PT. Bangun Niaga Perkasa dengan backdrop responsif mobile,
 * daftar menu berbasis hak akses (RBAC), indikator jumlah entri, dan tombol logout
 */
export default function DashboardSidebar({
  activeMenu,
  setActiveMenu,
  isMobileSidebarOpen,
  setIsMobileSidebarOpen,
  isToday,
  isSocketConnected,
  isAdmin = false,
  kiosCount = 0,
  usersCount = 0,
  rejectedCount = 0,
  user,
  onLogout,
}) {
  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/60 lg:hidden top-14"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigasi Bersih */}
      <aside
        className={`fixed lg:sticky top-14 bottom-0 lg:bottom-auto left-0 z-40 h-[calc(100dvh-3.5rem)] w-64 bg-white text-slate-700 border-r border-slate-200 flex flex-col justify-between transition-transform duration-200 ease-in-out ${
          isMobileSidebarOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Item Navigasi Menu */}
        <nav className="p-3 space-y-1 overflow-y-auto flex-1">
          <div className="px-3 pt-2 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Menu Utama
          </div>

          <button
            type="button"
            onClick={() => {
              setActiveMenu("live");
              setIsMobileSidebarOpen(false);
            }}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer ${
              activeMenu === "live"
                ? "bg-emerald-50 text-emerald-900 font-semibold border border-emerald-200/60 shadow-2xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Activity
                className={`h-4 w-4 stroke-[1.75] ${
                  activeMenu === "live"
                    ? "text-emerald-700"
                    : "text-slate-400"
                }`}
              />
              <span>Monitoring Live</span>
            </div>
            {isToday && isSocketConnected && (
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 animate-pulse" />
            )}
          </button>

          {isAdmin && (
            <button
              type="button"
              onClick={() => {
                setActiveMenu("kios");
                setIsMobileSidebarOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                activeMenu === "kios"
                  ? "bg-emerald-50 text-emerald-900 font-semibold border border-emerald-200/60 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <QrCode
                  className={`h-4 w-4 stroke-[1.75] ${
                    activeMenu === "kios"
                      ? "text-emerald-700"
                      : "text-slate-400"
                  }`}
                />
                <span>Katalog Kios & QR</span>
              </div>
              <span className="px-1.5 py-0.2 rounded text-[10px] bg-slate-100 text-slate-600 font-mono font-semibold border border-slate-200 tabular-nums">
                {kiosCount}
              </span>
            </button>
          )}

          {isAdmin && (
            <button
              type="button"
              onClick={() => {
                setActiveMenu("users");
                setIsMobileSidebarOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                activeMenu === "users"
                  ? "bg-emerald-50 text-emerald-900 font-semibold border border-emerald-200/60 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Users
                  className={`h-4 w-4 stroke-[1.75] ${
                    activeMenu === "users"
                      ? "text-emerald-700"
                      : "text-slate-400"
                  }`}
                />
                <span>Manajemen Pengguna</span>
              </div>
              <span className="px-1.5 py-0.2 rounded text-[10px] bg-slate-100 text-slate-600 font-mono font-semibold border border-slate-200 tabular-nums">
                {usersCount}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setActiveMenu("fraud");
              setIsMobileSidebarOpen(false);
            }}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer ${
              activeMenu === "fraud"
                ? "bg-rose-50 text-rose-900 font-semibold border border-rose-200/60 shadow-2xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <ShieldAlert
                className={`h-4 w-4 stroke-[1.75] ${
                  activeMenu === "fraud" ? "text-rose-600" : "text-slate-400"
                }`}
              />
              <span>Log Pelanggaran</span>
            </div>
            {rejectedCount > 0 && (
              <span className="px-1.5 py-0.2 rounded text-[10px] bg-rose-100 text-rose-700 font-mono font-semibold border border-rose-200">
                {rejectedCount}
              </span>
            )}
          </button>

          {/* Navigasi Logout Khusus Tampilan Mobile */}
          <div className="pt-3 mt-2 border-t border-slate-200/80 lg:hidden">
            <div className="px-3 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Sesi Pengguna
            </div>
            <button
              type="button"
              onClick={() => {
                setIsMobileSidebarOpen(false);
                onLogout();
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-xs font-medium text-rose-700 hover:bg-rose-50 border border-transparent hover:border-rose-200 transition-colors cursor-pointer"
            >
              <LogOut className="h-4 w-4 stroke-[1.75]" />
              <span>Keluar dari Sistem</span>
            </button>
          </div>
        </nav>

        {/* Footer Sidebar: Info Pengguna & Logout */}
        <div className="p-3 border-t border-slate-200 bg-slate-50/50 shrink-0">
          <div className="px-1 mb-2.5">
            <p className="text-xs font-semibold text-slate-900 truncate">
              {user?.nama || ROLE_LABELS[user?.role] || "Pengguna"}
            </p>
            <p className="text-[11px] text-slate-500 font-sans truncate">
              {ROLE_LABELS[user?.role] || "Pengguna"} &bull; PT. Bangun Niaga Perkasa
            </p>
          </div>

          <Button
            variant="outline"
            size="sm"
            icon={LogOut}
            onClick={() => {
              setIsMobileSidebarOpen(false);
              onLogout();
            }}
            className="w-full justify-start text-slate-600 hover:text-rose-700 hover:bg-rose-50 hover:border-rose-200 text-xs py-1.5 transition-colors cursor-pointer"
          >
            Keluar dari Sistem
          </Button>
        </div>
      </aside>
    </>
  );
}
