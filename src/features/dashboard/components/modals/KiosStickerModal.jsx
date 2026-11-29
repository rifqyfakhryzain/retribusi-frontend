import { Printer } from "lucide-react";
import Modal from "../../../../components/ui/Modal";
import Button from "../../../../components/ui/Button";
import { formatRupiah } from "../../../../utils/formatters";

/**
 * Modal dialog pratinjau dan pencetakan stiker QR Code resmi lapak pedagang
 * yang memuat token HMAC-SHA256 untuk pemindaian petugas
 */
export default function KiosStickerModal({ kios, onClose }) {
  if (!kios) return null;

  return (
    <Modal
      isOpen={Boolean(kios)}
      onClose={onClose}
      title="QR Code Pedagang"
      subtitle="Pasar Cicalengka"
    >
      <div id="print-sticker-container" className="my-2">
        <div className="border border-slate-300 rounded-lg overflow-hidden bg-white max-w-sm mx-auto shadow-xs">
          {/* Header Stiker Resmi */}
          <div className="bg-emerald-950 text-white py-2.5 px-4 text-center">
            <span className="text-[10px] font-mono tracking-wider font-semibold text-white/80 uppercase block">
              PT. Bangun Niaga Perkasa
            </span>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              PASAR CICALENGKA — KABUPATEN BANDUNG
            </h4>
          </div>

          {/* Matriks QR Code */}
          <div className="p-4 text-center bg-white">
            <div className="p-3 bg-white border border-slate-200 rounded-md inline-block">
              {kios.qr_image_url ? (
                <img
                  src={kios.qr_image_url}
                  alt={`QR Code ${kios.kode_kios}`}
                  className="w-44 h-44 mx-auto object-contain"
                />
              ) : (
                <div className="w-44 h-44 flex items-center justify-center bg-slate-100 text-slate-400 text-xs font-mono">
                  QR Image tidak tersedia
                </div>
              )}
            </div>

            <div className="mt-3">
              <div className="text-xl font-bold font-mono text-slate-900 tracking-tight">
                {kios.kode_kios}
              </div>
              <div className="text-xs font-semibold text-slate-700 mt-0.5">
                {kios.nama_pemilik}
              </div>
              <div className="text-[11px] text-slate-500">
                {kios.jenis_dagangan} - {kios.lantai}
              </div>
              <div className="text-xs font-mono font-semibold text-emerald-700 mt-1 tabular-nums">
                Tarif Retribusi: {formatRupiah(kios.tarif_retribusi)} / hari
              </div>
            </div>
          </div>

          <div className="bg-slate-50 px-4 py-2 border-t border-slate-200 text-[10px] font-mono text-slate-500 text-center">
            Keaslian stiker dilindungi tanda tangan kriptografis HMAC-SHA256
          </div>
        </div>
      </div>

      <div className="flex gap-2.5 pt-4 mt-2 border-t border-slate-200">
        <Button
          variant="outline"
          size="md"
          className="flex-1"
          onClick={onClose}
        >
          Tutup
        </Button>
        <Button
          variant="primary"
          size="md"
          icon={Printer}
          className="flex-1"
          onClick={() => window.print()}
        >
          Cetak Stiker
        </Button>
      </div>
    </Modal>
  );
}
