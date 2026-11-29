import Badge from "../../../components/ui/Badge";
import { formatRupiah } from "../../../utils/formatters";

/**
 * Komponen rekapitulasi penagihan dan riwayat transaksi shift petugas hari ini
 */
export default function ScannerSessionHistory({
  sessionScans = [],
  totalNominalHariIni = 0,
  todayFormatted = "",
}) {
  return (
    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
      <div className="px-3.5 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs">
        <span className="font-semibold text-slate-800 uppercase tracking-wider">
          Riwayat Sesi Hari Ini
        </span>
        <span className="font-mono text-[11px] text-slate-500">
          {todayFormatted}
        </span>
      </div>

      {/* Ringkasan Kas Mini */}
      <div className="grid grid-cols-2 divide-x divide-slate-100 p-3 bg-slate-50/50 border-b border-slate-100 text-xs font-mono">
        <div>
          <span className="text-[10px] text-slate-500 block uppercase font-medium">
            Kios Lunas
          </span>
          <span className="text-base font-semibold text-slate-900 tabular-nums">
            {sessionScans.length} Lapak
          </span>
        </div>
        <div className="pl-3 text-right">
          <span className="text-[10px] text-slate-500 block uppercase font-medium">
            Total Terkumpul
          </span>
          <span className="text-base font-semibold text-emerald-800 tabular-nums">
            {formatRupiah(totalNominalHariIni)}
          </span>
        </div>
      </div>

      {/* List Transaksi Petugas */}
      <div className="divide-y divide-slate-100 max-h-56 overflow-y-auto">
        {sessionScans.length === 0 ? (
          <div className="p-6 text-center text-xs text-slate-400 font-sans">
            Belum ada retribusi yang dipindai hari ini.
          </div>
        ) : (
          sessionScans.map((item) => (
            <div
              key={item.id}
              className="p-3 flex items-center justify-between hover:bg-slate-50 transition-colors text-xs"
            >
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-mono font-semibold text-slate-900 bg-slate-100 px-1.5 py-0.5 rounded text-[11px] border border-slate-200">
                    {item.kode_kios}
                  </span>
                  <span className="font-medium text-slate-800">
                    {item.nama_pemilik}
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 font-mono mt-0.5">
                  {item.waktu} WIB &bull; {item.lantai}
                </p>
              </div>

              <div className="text-right space-y-0.5">
                <span className="font-mono font-semibold text-slate-900 block tabular-nums">
                  {formatRupiah(item.tarif)}
                </span>
                {item.is_basement ? (
                  <Badge variant="warning" size="sm">
                    BASEMENT
                  </Badge>
                ) : (
                  <Badge variant="success" size="sm">
                    LUNAS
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
