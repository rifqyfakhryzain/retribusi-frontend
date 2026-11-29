import { Building2, LogOut } from "lucide-react";

/**
 * Header navigasi mobile untuk layar pemindai petugas lapangan
 */
export default function ScannerHeader({ user, location, gpsAccuracy = 0, onLogout }) {
  const gpsDotColor = !location
    ? "bg-slate-400"
    : gpsAccuracy <= 10
      ? "bg-emerald-400"
      : gpsAccuracy <= 20
        ? "bg-amber-400"
        : "bg-rose-400";

  return (
    <header className="h-14 bg-emerald-800 border-b border-emerald-900 text-white px-4 sticky top-0 z-20 flex items-center justify-between shadow-2xs">
      <div className="flex items-center gap-2.5">
        <div className="h-8 w-8 rounded-lg bg-emerald-900 text-emerald-100 border border-emerald-700 flex items-center justify-center shrink-0 shadow-2xs">
          <Building2 className="h-4 w-4 stroke-[2]" />
        </div>
        <div>
          <h1 className="text-xs font-bold uppercase tracking-wide text-white leading-tight">
            {user?.nama || "Petugas Lapangan"}
          </h1>
          <p className="text-[10px] text-emerald-200 font-sans leading-none">
            Pasar Cicalengka
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* GPS Telemetry Pill */}
        <div
          className="bg-emerald-900/90 border border-emerald-700 text-emerald-100 text-xs font-mono px-2.5 py-1 rounded-full flex items-center gap-1.5 select-none"
          title={`Akurasi GPS: ±${Math.round(gpsAccuracy)}m`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${gpsDotColor}`} />
          <span className="tabular-nums">
            {location ? `±${Math.round(gpsAccuracy)}m` : "Mencari GPS"}
          </span>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="text-red-500 hover:text-white p-1.5 rounded-md hover:bg-emerald-700 transition-colors cursor-pointer"
          title="Keluar"
          aria-label="Keluar"
        >
          <LogOut className="h-4 w-4 stroke-[2]" />
        </button>
      </div>
    </header>
  );
}
