import { DollarSign, Store, Clock, ShieldAlert } from "lucide-react";
import { formatRupiah } from "../../../../utils/formatters";

/**
 * Grid 4 kartu metrik KPI utama penerimaan retribusi harian:
 * total nominal terkumpul, jumlah kios lunas, jumlah kios belum lunas, dan percobaan fraud
 */
export default function DashboardStatsGrid({
  stats = {},
  totalLunasCount = 0,
  belumLunasCount = 0,
  totalKiosCount = 0,
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Kartu 1: Total Setoran */}
      <div className="bg-white border border-slate-200 rounded-lg p-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
            Total Setoran Hari Ini
          </span>
          <DollarSign className="h-4 w-4 text-emerald-700 stroke-[1.75]" />
        </div>
        <div className="text-2xl font-semibold text-slate-900 tabular-nums mt-2">
          {formatRupiah(stats.total_nominal_terkumpul || 0)}
        </div>
        <p className="text-xs text-slate-500 mt-1">
          {stats.total_transaksi_lunas || 0} transaksi berhasil
        </p>
      </div>

      {/* Kartu 2: Kios Lunas */}
      <div className="bg-white border border-slate-200 rounded-lg p-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
            Kios Lunas
          </span>
          <Store className="h-4 w-4 text-emerald-700 stroke-[1.75]" />
        </div>
        <div className="text-2xl font-semibold text-slate-900 tabular-nums mt-2">
          {totalLunasCount}
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Dari total {totalKiosCount} lapak terdaftar
        </p>
      </div>

      {/* Kartu 3: Kios Belum Lunas */}
      <div className="bg-white border border-slate-200 rounded-lg p-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
            Kios Belum Lunas
          </span>
          <Clock className="h-4 w-4 text-amber-600 stroke-[1.75]" />
        </div>
        <div className="text-2xl font-semibold text-slate-900 tabular-nums mt-2">
          {belumLunasCount}
        </div>
        <p className="text-xs text-slate-500 mt-1">
          {belumLunasCount === 0
            ? "Semua lapak telah lunas"
            : `Tersisa dari total ${totalKiosCount} lapak`}
        </p>
      </div>

      {/* Kartu 4: Percobaan Fraud / Pelanggaran */}
      <div className="bg-white border border-slate-200 rounded-lg p-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
            Pelanggaran
          </span>
          <ShieldAlert
            className={`h-4 w-4 stroke-[1.75] ${
              stats.total_fraud_ditolak > 0
                ? "text-rose-600"
                : "text-slate-400"
            }`}
          />
        </div>
        <div
          className={`text-2xl font-semibold tabular-nums mt-2 ${
            stats.total_fraud_ditolak > 0
              ? "text-rose-700"
              : "text-slate-900"
          }`}
        >
          {stats.total_fraud_ditolak || 0}
        </div>
        <p className="text-xs text-slate-500 mt-1">
          {stats.total_fraud_ditolak > 0
            ? "Pelanggaran radius terdeteksi"
            : "Zero fraud violation"}
        </p>
      </div>
    </div>
  );
}
