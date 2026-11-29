import Modal from "../../../components/ui/Modal";
import Badge from "../../../components/ui/Badge";
import Button from "../../../components/ui/Button";
import { CheckCircle2 } from "lucide-react";
import { formatRupiah } from "../../../utils/formatters";

/**
 * Bottom-sheet modal untuk konfirmasi pelunasan retribusi harian kios pedagang
 */
export default function PaymentConfirmModal({
  scanResult,
  isProcessing = false,
  onConfirm,
  onClose,
  location,
}) {
  if (!scanResult) return null;

  return (
    <Modal
      isOpen={Boolean(scanResult)}
      onClose={onClose}
      variant="sheet"
      title="Konfirmasi Pelunasan Retribusi"
    >
      <div className="space-y-4">
        {/* Status Geofence / Validasi */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-500">Status Validasi:</span>
          <Badge variant="success" size="md">
            TANDA TANGAN HMAC SAH
          </Badge>
        </div>

        {/* Rincian Kios Terpindai */}
        <div className="bg-slate-50 rounded-lg border border-slate-200 p-4 space-y-2">
          <div className="flex justify-between items-center pb-2 border-b border-slate-200">
            <span className="text-xs text-slate-500">Kode Lapak:</span>
            <span className="font-mono font-bold text-sm text-slate-900 bg-white px-2 py-0.5 rounded border border-slate-300">
              {scanResult.kode_kios}
            </span>
          </div>

          <div className="flex justify-between text-xs py-0.5">
            <span className="text-slate-500">Pedagang:</span>
            <span className="font-semibold text-slate-900">
              {scanResult.nama_pemilik}
            </span>
          </div>

          <div className="flex justify-between text-xs py-0.5">
            <span className="text-slate-500">Komoditas:</span>
            <span className="text-slate-700">
              {scanResult.jenis_dagangan}
            </span>
          </div>

          <div className="flex justify-between text-xs py-0.5">
            <span className="text-slate-500">Zonasi:</span>
            <span className="font-mono text-slate-700">
              {scanResult.lantai}
            </span>
          </div>
        </div>

        {/* Tagihan Nominal Besar */}
        <div className="text-center py-2 bg-emerald-50/60 rounded-lg border border-emerald-200">
          <span className="text-xs font-medium text-emerald-900 uppercase block tracking-wider">
            Total Tagihan Retribusi
          </span>
          <div className="text-3xl font-bold font-mono text-emerald-800 mt-1 tabular-nums">
            {formatRupiah(scanResult.tarif)}
          </div>
        </div>

        {/* Ringkasan GPS Singkat */}
        <div className="text-[11px] font-mono text-slate-500 text-center">
          {location
            ? `Koordinat: ${location.latitude.toFixed(5)}, ${location.longitude.toFixed(5)} (±${Math.round(location.accuracy || 0)}m)`
            : "Menunggu pembacaan GPS"}
        </div>

        {/* Tombol Aksi */}
        <div className="space-y-2 pt-1">
          <Button
            variant="primary"
            size="lg"
            icon={CheckCircle2}
            isLoading={isProcessing}
            onClick={onConfirm}
            className="w-full h-12 text-sm font-semibold"
          >
            Konfirmasi Pelunasan
          </Button>

          <Button
            variant="ghost"
            size="md"
            onClick={onClose}
            className="w-full text-slate-600 hover:text-slate-900"
          >
            Batalkan
          </Button>
        </div>
      </div>
    </Modal>
  );
}
