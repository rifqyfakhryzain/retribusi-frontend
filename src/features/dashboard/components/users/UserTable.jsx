import { Pencil, KeyRound, Power, PowerOff } from "lucide-react";
import Button from "../../../../components/ui/Button";
import Badge from "../../../../components/ui/Badge";
import { ROLES, ROLE_LABELS } from "../../../../constants/retribusi";

function getRoleBadgeVariant(role) {
  switch (role) {
    case ROLES.ADMIN:
      return "brand";
    case ROLES.KEPALA_CABANG:
      return "info";
    default:
      return "neutral";
  }
}

/**
 * Tabel manajemen akun pengguna khusus Admin
 * Mencegah penonaktifan akun Admin yang sedang login sendiri
 */
export default function UserTable({
  usersList = [],
  isLoading = false,
  currentUserId,
  onEditUser,
  onResetPassword,
  onToggleStatus,
}) {
  return (
    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
      {isLoading ? (
        <div className="py-12 text-center text-xs font-mono text-slate-500">
          Memuat daftar akun pengguna...
        </div>
      ) : usersList.length === 0 ? (
        <div className="py-12 text-center text-xs text-slate-500">
          Tidak ada akun pengguna yang sesuai dengan filter.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Nama Lengkap</th>
                <th className="py-3 px-4">Username</th>
                <th className="py-3 px-4">Peran</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {usersList.map((account) => {
                const isActive = account.is_active !== false;
                const isSelf =
                  currentUserId != null && account.id === currentUserId;

                return (
                  <tr
                    key={account.id}
                    className={`transition-colors ${
                      isActive
                        ? "hover:bg-slate-50"
                        : "bg-slate-50/60 text-slate-500"
                    }`}
                  >
                    <td
                      className={`py-3 px-4 font-medium ${
                        isActive ? "text-slate-900" : "text-slate-500"
                      }`}
                    >
                      <span>{account.nama}</span>
                      {isSelf && (
                        <span className="ml-2 text-[10px] font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">
                          Anda
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-600">
                      {account.username}
                    </td>
                    <td className="py-3 px-4">
                      <Badge
                        variant={getRoleBadgeVariant(account.role)}
                        size="sm"
                      >
                        {ROLE_LABELS[account.role] || account.role}
                      </Badge>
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
                          icon={Pencil}
                          onClick={() => onEditUser(account)}
                          aria-label={`Edit akun ${account.username}`}
                          title="Edit profil & peran"
                        >
                          Edit
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          icon={KeyRound}
                          onClick={() => onResetPassword(account)}
                          aria-label={`Reset kata sandi ${account.username}`}
                          title="Reset kata sandi"
                        >
                          Reset
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          icon={isActive ? PowerOff : Power}
                          disabled={isSelf}
                          onClick={() => onToggleStatus(account)}
                          aria-label={
                            isActive
                              ? `Nonaktifkan akun ${account.username}`
                              : `Aktifkan akun ${account.username}`
                          }
                          title={
                            isSelf
                              ? "Tidak dapat menonaktifkan akun yang sedang digunakan"
                              : isActive
                                ? "Nonaktifkan akun"
                                : "Aktifkan kembali akun"
                          }
                          className={
                            isActive
                              ? "text-rose-700 hover:bg-rose-50 hover:border-rose-200"
                              : "text-emerald-700 hover:bg-emerald-50 hover:border-emerald-200"
                          }
                        >
                          {isActive ? "Nonaktif" : "Aktifkan"}
                        </Button>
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
