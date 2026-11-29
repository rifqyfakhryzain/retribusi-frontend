import { ShieldAlert } from "lucide-react";
import Badge from "../../../../components/ui/Badge";
import { formatWaktuWIB, formatTanggalSingkat } from "../../../../utils/formatters";

/**
 * Tabel audit log pelanggaran transaksi yang ditolak
 * akibat pelanggaran batas perimeter geofence pasar atau kegagalan verifikasi kriptografis
 */
export default function FraudAuditTable({
  rejectedTransactions = [],
  selectedDate,
}) {
  return (
    <div className="space-y-4">
      {/* Banner Informasi Kebijakan Audit Spasial */}
      <div className="bg-white border border-slate-200 p-4 sm:p-5 rounded-lg">
        <div className="flex items-start gap-3">
          <div className="h-8 w-8 rounded-md bg-slate-100 flex items-center justify-center shrink-0 text-slate-700">
            <ShieldAlert className="h-4 w-4 stroke-[1.75]" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Audit Spasial &amp; Pencegahan Pungutan Liar
            </h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Laporan ini memuat seluruh transaksi yang otomatis dibatalkan atau ditolak oleh sistem
              akibat koordinat GPS terdeteksi berada di luar batas geofence resmi Pasar Cicalengka
              atau kegagalan verifikasi kriptografi.
            </p>
          </div>
        </div>
      </div>

      {/* Tabel Log Transaksi Ditolak */}
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-xs font-semibold text-slate-800 uppercase tracking-wider">
            Daftar Transaksi Ditolak ({rejectedTransactions.length})
          </h3>
          <span className="text-xs text-slate-500 font-mono">
            Periode: {formatTanggalSingkat(selectedDate)}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Waktu</th>
                <th className="py-3 px-4">Kode Kios</th>
                <th className="py-3 px-4">Nama Pedagang</th>
                <th className="py-3 px-4">Petugas</th>
                <th className="py-3 px-4">Koordinat GPS</th>
                <th className="py-3 px-4">Akurasi Satelit</th>
                <th className="py-3 px-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rejectedTransactions.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="py-8 text-center text-slate-400 font-sans"
                  >
                    Tidak ada anomali atau fraud yang terdeteksi pada periode ini.
                  </td>
                </tr>
              ) : (
                rejectedTransactions.map((trx) => (
                  <tr
                    key={trx.id}
                    className="hover:bg-rose-50/30 transition-colors"
                  >
                    <td className="py-3 px-4 font-mono text-slate-500">
                      {formatWaktuWIB(trx.created_at)}
                    </td>
                    <td className="py-3 px-4 font-mono font-semibold text-slate-900">
                      {trx.kode_kios}
                    </td>
                    <td className="py-3 px-4 text-slate-800">
                      {trx.nama_pemilik}
                    </td>
                    <td className="py-3 px-4 text-slate-600">
                      {trx.petugas || "Petugas"}
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-600 tabular-nums">
                      {trx.latitude
                        ? `${trx.latitude.toFixed(5)}, ${trx.longitude.toFixed(5)}`
                        : "N/A"}
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-600 tabular-nums">
                      {trx.accuracy ? `±${Math.round(trx.accuracy)}m` : "N/A"}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <Badge variant="danger" size="sm">
                        Ditolak (Luar Radius)
                      </Badge>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
