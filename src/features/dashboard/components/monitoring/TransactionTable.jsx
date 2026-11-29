import { FileSpreadsheet } from "lucide-react";
import Badge from "../../../../components/ui/Badge";
import { formatRupiah, formatWaktuWIB } from "../../../../utils/formatters";

/**
 * Tabel audit pembantu buku penerimaan retribusi pasar harian
 * Menampilkan catatan transaksi lengkap dengan validasi spasial GPS dan status pelunasan
 */
export default function TransactionTable({ transactions = [], newlyAddedTrxId }) {
  return (
    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
      <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <FileSpreadsheet className="h-4 w-4 text-emerald-700 stroke-[1.75]" />
          <h3 className="text-xs font-semibold text-slate-800 uppercase tracking-wider">
            Buku Pembantu Penerimaan Retribusi
          </h3>
        </div>
        <span className="text-xs font-mono text-slate-500">
          {transactions.length} Data Transaksi
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs text-slate-700">
          <thead className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200">
            <tr>
              <th className="py-3 px-4">Waktu</th>
              <th className="py-3 px-4">Kios &amp; Pedagang</th>
              <th className="py-3 px-4">Zona</th>
              <th className="py-3 px-4">Petugas</th>
              <th className="py-3 px-4 text-right">Nominal (Rp)</th>
              <th className="py-3 px-4">Validasi Spasial</th>
              <th className="py-3 px-4 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {transactions.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="py-8 text-center text-slate-400 font-sans"
                >
                  Tidak ada transaksi untuk tanggal ini.
                </td>
              </tr>
            ) : (
              transactions.map((trx) => (
                <tr
                  key={trx.id}
                  className={`hover:bg-slate-50 transition-colors ${
                    newlyAddedTrxId === trx.id ? "animate-row-highlight" : ""
                  }`}
                >
                  <td className="py-3 px-4 font-mono text-slate-500 text-xs">
                    {formatWaktuWIB(trx.created_at)}
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-mono font-semibold text-slate-900 mr-1.5">
                      {trx.kode_kios}
                    </span>
                    <span className="text-slate-700">{trx.nama_pemilik}</span>
                  </td>
                  <td className="py-3 px-4">
                    <Badge variant="neutral" size="sm">
                      {trx.lantai}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 text-slate-600">
                    {trx.petugas || "Petugas"}
                  </td>
                  <td className="py-3 px-4 text-right font-semibold text-slate-900 tabular-nums">
                    {formatRupiah(trx.nominal)}
                  </td>
                  <td className="py-3 px-4">
                    {trx.is_geofence_valid ? (
                      <Badge variant="success" size="sm">
                        GPS Valid (±{Math.round(trx.accuracy || 0)}m)
                      </Badge>
                    ) : (
                      <Badge variant="danger" size="sm">
                        Luar Radius Pasar
                      </Badge>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {trx.status === "LUNAS" ? (
                      <Badge variant="success" size="sm">
                        LUNAS
                      </Badge>
                    ) : (
                      <Badge variant="danger" size="sm">
                        DITOLAK
                      </Badge>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
