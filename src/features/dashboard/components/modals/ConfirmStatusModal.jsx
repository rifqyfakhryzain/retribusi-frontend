import { Power, PowerOff } from "lucide-react";
import Modal from "../../../../components/ui/Modal";
import Button from "../../../../components/ui/Button";

/**
 * Modal konfirmasi generik sebelum mengaktifkan atau menonaktifkan entitas (soft delete)
 * Dipakai ulang oleh manajemen kios dan manajemen akun pengguna
 */
export default function ConfirmStatusModal({
  isOpen,
  onClose,
  onConfirm,
  isSubmitting = false,
  isDeactivating = true,
  title,
  entityLabel,
  description,
  confirmLabel,
}) {
  if (!isOpen) return null;

  const Icon = isDeactivating ? PowerOff : Power;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      maxWidth="max-w-sm"
    >
      <div className="space-y-4">
        <div
          className={`flex items-start gap-3 p-3 rounded-lg border text-xs leading-relaxed ${
            isDeactivating
              ? "bg-rose-50 border-rose-200 text-rose-900"
              : "bg-emerald-50 border-emerald-200 text-emerald-900"
          }`}
        >
          <Icon
            className={`h-4 w-4 shrink-0 mt-0.5 stroke-[1.75] ${
              isDeactivating ? "text-rose-600" : "text-emerald-700"
            }`}
          />
          <div>
            {entityLabel && (
              <p className="font-semibold mb-1">{entityLabel}</p>
            )}
            <p>{description}</p>
          </div>
        </div>

        <div className="flex gap-2.5 pt-2 border-t border-slate-200">
          <Button
            type="button"
            variant="outline"
            size="md"
            className="flex-1"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Batal
          </Button>
          <Button
            type="button"
            variant={isDeactivating ? "danger" : "primary"}
            size="md"
            className="flex-1"
            onClick={onConfirm}
            isLoading={isSubmitting}
          >
            {confirmLabel || (isDeactivating ? "Nonaktifkan" : "Aktifkan")}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
