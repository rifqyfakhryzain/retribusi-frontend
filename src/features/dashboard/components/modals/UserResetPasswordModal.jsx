import Modal from "../../../../components/ui/Modal";
import Button from "../../../../components/ui/Button";
import Input from "../../../../components/ui/Input";
import Alert from "../../../../components/ui/Alert";

/**
 * Modal dialog khusus reset kata sandi akun pengguna oleh Admin
 */
export default function UserResetPasswordModal({
  user,
  onClose,
  form,
  setForm,
  onSubmit,
  isSubmitting,
  error,
  setError,
  success,
}) {
  if (!user) return null;

  return (
    <Modal
      isOpen={Boolean(user)}
      onClose={onClose}
      title="Reset Kata Sandi"
      subtitle={`Akun: ${user.nama} (${user.username})`}
      maxWidth="max-w-sm"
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
          label="Kata Sandi Baru"
          type="password"
          placeholder="Minimal 6 karakter"
          required
          autoComplete="new-password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <Input
          label="Konfirmasi Kata Sandi Baru"
          type="password"
          placeholder="Ulangi kata sandi baru"
          required
          autoComplete="new-password"
          value={form.confirmPassword}
          onChange={(e) =>
            setForm({ ...form, confirmPassword: e.target.value })
          }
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
            Reset Password
          </Button>
        </div>
      </form>
    </Modal>
  );
}
