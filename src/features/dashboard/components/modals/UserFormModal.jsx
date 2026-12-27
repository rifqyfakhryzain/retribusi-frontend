import Modal from "../../../../components/ui/Modal";
import Button from "../../../../components/ui/Button";
import Input from "../../../../components/ui/Input";
import Alert from "../../../../components/ui/Alert";
import { ROLE_OPTIONS } from "../../../../constants/retribusi";

/**
 * Modal dialog tambah atau edit akun pengguna khusus Admin
 * Mendukung prop mode="create" | "edit"
 */
export default function UserFormModal({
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
      title={isEdit ? "Edit Akun Pengguna" : "Tambah Akun Pengguna Baru"}
      subtitle={
        isEdit
          ? "Perbarui nama lengkap, username, atau peran akses pengguna"
          : "Buat kredensial baru untuk Petugas Lapangan atau pengelola sistem"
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
          label="Nama Lengkap"
          placeholder="Contoh: Budi Santoso"
          required
          value={form.nama}
          onChange={(e) => setForm({ ...form, nama: e.target.value })}
        />

        <Input
          label="Username Login"
          placeholder="Contoh: petugas_05"
          required
          autoComplete="off"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
          className="font-mono"
        />

        {!isEdit && (
          <Input
            label="Kata Sandi Awal"
            type="password"
            placeholder="Minimal 6 karakter"
            required
            autoComplete="new-password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        )}

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1.5">
            Peran Pengguna (Role) <span className="text-rose-500">*</span>
          </label>
          <select
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-emerald-700 bg-white text-slate-800 cursor-pointer"
          >
            {ROLE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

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
            {isEdit ? "Simpan Perubahan" : "Simpan Pengguna"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
