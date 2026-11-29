import { QrCode } from "lucide-react";
import Button from "../../../../components/ui/Button";
import Badge from "../../../../components/ui/Badge";
import { formatRupiah } from "../../../../utils/formatters";

/**
 * Tabel katalog master data kios pedagang pasar
 * Menampilkan kode kios, nama pemilik, jenis dagangan, lantai, tarif, dan tombol aksi stiker QR
 */
export default function KiosTable({
  kiosList = [],
  isLoading = false,
  onSelectKios,
}) {
  return (
    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
      {isLoading ? (
        <div className="py-12 text-center text-xs font-mono text-slate-500">
          Memuat data registrasi lapak pedagang...
        </div>
      ) : kiosList.length === 0 ? (
        <div className="py-12 text-center text-xs text-slate-500">
          Tidak ada data lapak yang sesuai dengan pencarian.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Kode Kios</th>
                <th className="py-3 px-4">Nama Pedagang</th>
                <th className="py-3 px-4">Jenis Dagangan</th>
                <th className="py-3 px-4">Lantai</th>
                <th className="py-3 px-4 text-right">Tarif Harian</th>
                <th className="py-3 px-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {kiosList.map((kios) => (
                <tr
                  key={kios.id}
                  className="hover:bg-slate-50 transition-colors"
                >
                  <td className="py-3 px-4 font-mono font-semibold text-slate-900">
                    {kios.kode_kios}
                  </td>
                  <td className="py-3 px-4 font-medium text-slate-800">
                    {kios.nama_pemilik}
                  </td>
                  <td className="py-3 px-4 text-slate-600">
                    {kios.jenis_dagangan}
                  </td>
                  <td className="py-3 px-4">
                    <Badge variant="neutral" size="sm">
                      {kios.lantai}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-semibold text-slate-900 tabular-nums">
                    {formatRupiah(kios.tarif_retribusi)}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <Button
                      variant="outline"
                      size="sm"
                      icon={QrCode}
                      onClick={() => onSelectKios(kios)}
                    >
                      Stiker QR
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
