import { QrCode, Pencil, Power, PowerOff } from "lucide-react";
import Button from "../../../../components/ui/Button";
import Badge from "../../../../components/ui/Badge";
import { formatRupiah } from "../../../../utils/formatters";

/**
 * Tabel katalog master data kios pedagang pasar
 * Menampilkan status operasional, tarif, serta aksi stiker QR, edit data, dan soft delete
 */
export default function KiosTable({
  kiosList = [],
  isLoading = false,
  onSelectKios,
  onEditKios,
  onToggleStatus,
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
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {kiosList.map((kios) => {
                const isActive = kios.is_active !== false;
                return (
                  <tr
                    key={kios.id}
                    className={`transition-colors ${
                      isActive
                        ? "hover:bg-slate-50"
                        : "bg-slate-50/60 text-slate-500"
                    }`}
                  >
                    <td
                      className={`py-3 px-4 font-mono font-semibold ${
                        isActive ? "text-slate-900" : "text-slate-500"
                      }`}
                    >
                      {kios.kode_kios}
                    </td>
                    <td
                      className={`py-3 px-4 font-medium ${
                        isActive ? "text-slate-800" : "text-slate-500"
                      }`}
                    >
                      {kios.nama_pemilik}
                    </td>
                    <td className="py-3 px-4">{kios.jenis_dagangan}</td>
                    <td className="py-3 px-4">
                      <Badge variant="neutral" size="sm">
                        {kios.lantai}
                      </Badge>
                    </td>
                    <td
                      className={`py-3 px-4 text-right font-mono font-semibold tabular-nums ${
                        isActive ? "text-slate-900" : "text-slate-500"
                      }`}
                    >
                      {formatRupiah(kios.tarif_retribusi)}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <Badge
                        variant={isActive ? "success" : "danger"}
                        size="sm"
                        dot
                      >
                        {isActive ? "Aktif" : "Nonaktif"}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-center gap-1.5">
                        <Button
                          variant="outline"
                          size="sm"
                          icon={QrCode}
                          onClick={() => onSelectKios(kios)}
                        >
                          QR
                        </Button>
                        {onEditKios && (
                          <Button
                            variant="outline"
                            size="sm"
                            icon={Pencil}
                            onClick={() => onEditKios(kios)}
                            aria-label={`Edit kios ${kios.kode_kios}`}
                            title="Edit data kios"
                          >
                            Edit
                          </Button>
                        )}
                        {onToggleStatus && (
                          <Button
                            variant="outline"
                            size="sm"
                            icon={isActive ? PowerOff : Power}
                            onClick={() => onToggleStatus(kios)}
                            aria-label={
                              isActive
                                ? `Nonaktifkan kios ${kios.kode_kios}`
                                : `Aktifkan kios ${kios.kode_kios}`
                            }
                            title={
                              isActive
                                ? "Nonaktifkan kios"
                                : "Aktifkan kembali kios"
                            }
                            className={
                              isActive
                                ? "text-rose-700 hover:bg-rose-50 hover:border-rose-200"
                                : "text-emerald-700 hover:bg-emerald-50 hover:border-emerald-200"
                            }
                          >
                            {isActive ? "Nonaktif" : "Aktifkan"}
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
