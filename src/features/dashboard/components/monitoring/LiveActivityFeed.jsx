import { Activity } from "lucide-react";
import Badge from "../../../../components/ui/Badge";
import { formatRupiah } from "../../../../utils/formatters";

/**
 * Feed vertikal real-time transaksi masuk dari pemindaian petugas lapangan
 * Menampilkan 15 transaksi terbaru dengan animasi highlight saat transaksi baru tiba
 */
export default function LiveActivityFeed({ transactions = [], newlyAddedTrxId }) {
  return (
    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden flex flex-col h-[415px]">
      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-emerald-700 stroke-[1.75]" />
          <span className="text-xs font-semibold text-slate-800 uppercase tracking-wider">
            Aktivitas Masuk Terakhir
          </span>
        </div>
        <Badge variant="neutral" size="sm">
          {transactions.length} Entri
        </Badge>
      </div>

      <div className="divide-y divide-slate-100 flex-1 overflow-y-auto">
        {transactions.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-400 font-sans">
            Belum ada catatan setoran retribusi untuk periode ini.
          </div>
        ) : (
          transactions.slice(0, 15).map((trx) => (
            <div
              key={trx.id}
              className={`p-3.5 hover:bg-slate-50 transition-colors flex items-center justify-between text-xs ${
                newlyAddedTrxId === trx.id ? "animate-row-highlight" : ""
              }`}
            >
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5">
                  <span className="font-mono font-semibold text-slate-900 bg-slate-100 px-1.5 py-0.5 rounded text-[11px] border border-slate-200">
                    {trx.kode_kios}
                  </span>
                  <span className="font-medium text-slate-800">
                    {trx.nama_pemilik}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 font-mono">
                  {trx.petugas || "Petugas"} &bull; {trx.lantai}
                </p>
              </div>

              <div className="text-right space-y-1">
                <span className="font-mono font-semibold text-slate-900 block text-xs tabular-nums">
                  {formatRupiah(trx.nominal)}
                </span>
                {trx.status === "LUNAS" ? (
                  <Badge variant="success" size="sm">
                    LUNAS
                  </Badge>
                ) : (
                  <Badge variant="danger" size="sm">
                    DITOLAK
                  </Badge>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
