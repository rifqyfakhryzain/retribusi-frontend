import Modal from "../../../../components/ui/Modal";
import Button from "../../../../components/ui/Button";
import Input from "../../../../components/ui/Input";
import Alert from "../../../../components/ui/Alert";
import { ZONA_LANTAI_OPTIONS } from "../../../../constants/retribusi";

/**
 * Modal dialog formulir penerbitan kios baru atau pembaruan data/tarif kios
 * Mendukung prop mode="create" | "edit"
 */
export default function KiosFormModal({
  isOpen,
  mode = "create",
  onClose,
  form,
  setForm,
  onSubmit,
  isSubmitting,
  error,
  setError,
  success,
}) {
  if (!isOpen) return null;

  const isEdit = mode === "edit";

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEdit ? "Edit Data Kios" : "Penerbitan Kios & Stiker Baru"}
      subtitle={
        isEdit
          ? "Perbarui identitas pedagang, zona lantai, atau tarif harian lapak"
          : "Data akan ditandatangani secara kriptografis dengan token HMAC-SHA256"
      }
    >
      {error && (
        <Alert
          variant="error"
          message={error}
          onClose={() => setError("")}
          className="mb-3"
        />
      )}
      {success && (
        <Alert
          variant="success"
          message={success}
          className="mb-3"
        />
      )}

      <form onSubmit={onSubmit} className="space-y-3.5">
        <Input
          label="Kode Kios (Format Resmi)"
          placeholder="Contoh: K-LT1-15, K-BSM-05"
          required={!isEdit}
          disabled={isEdit}
          helperText={
            isEdit ? "Kode kios dikunci karena melekat pada stiker QR fisik." : undefined
          }
          value={form.kode_kios}
          onChange={(e) => setForm({ ...form, kode_kios: e.target.value })}
          className={isEdit ? "bg-slate-50 text-slate-500 font-mono cursor-not-allowed" : "font-mono"}
        />

        <Input
          label="Nama Pedagang / Pemilik Lapak"
          placeholder="Nama lengkap pedagang"
          required
          value={form.nama_pemilik}
          onChange={(e) => setForm({ ...form, nama_pemilik: e.target.value })}
        />

        <Input
          label="Jenis Dagangan / Komoditas"
          placeholder="Contoh: Sayur Mayur, Daging, Pakaian"
          required
          value={form.jenis_dagangan}
          onChange={(e) => setForm({ ...form, jenis_dagangan: e.target.value })}
        />

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1.5">
            Zona / Lantai Kios <span className="text-rose-500">*</span>
          </label>
          <select
            value={form.lantai}
            onChange={(e) => setForm({ ...form, lantai: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-emerald-700 bg-white text-slate-800 cursor-pointer"
          >
            {ZONA_LANTAI_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <Input
          label="Tarif Retribusi Harian (Rp)"
          type="number"
          placeholder="5000"
          required
          value={form.tarif_retribusi}
          onChange={(e) =>
            setForm({
              ...form,
              tarif_retribusi: Number(e.target.value),
            })
          }
          className="tabular-nums font-mono"
        />

        <div className="pt-3 flex gap-2.5 border-t border-slate-200 mt-2">
          <Button
            type="button"
            variant="outline"
            size="md"
            className="flex-1"
            onClick={onClose}
          >
            Batal
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="md"
            isLoading={isSubmitting}
            className="flex-1"
          >
            {isEdit ? "Simpan Perubahan" : "Terbitkan Kios"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
