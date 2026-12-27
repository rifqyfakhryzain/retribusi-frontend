import { Search, UserPlus } from "lucide-react";
import Button from "../../../../components/ui/Button";
import {
  ROLE_OPTIONS,
  FILTER_STATUS_OPTIONS,
} from "../../../../constants/retribusi";

/**
 * Toolbar pencarian nama/username, filter role dan status akun pengguna,
 * serta tombol pembuka modal tambah pengguna baru
 */
export default function UserFilterToolbar({
  searchUser,
  setSearchUser,
  filterRole,
  setFilterRole,
  filterStatus,
  setFilterStatus,
  onOpenAddModal,
}) {
  return (
    <div className="bg-white p-3.5 rounded-lg border border-slate-200 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
      <div className="flex flex-1 flex-wrap sm:flex-nowrap items-center gap-2">
        <div className="relative flex-1 min-w-[200px] sm:max-w-xs">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400 stroke-[1.75]" />
          <input
            type="text"
            placeholder="Cari nama atau username..."
            value={searchUser}
            onChange={(e) => setSearchUser(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-300 rounded-md focus:outline-none focus:border-emerald-700 bg-white"
          />
        </div>

        <select
          value={filterRole}
          onChange={(e) => setFilterRole(e.target.value)}
          className="px-3 py-1.5 text-xs border border-slate-300 rounded-md focus:outline-none focus:border-emerald-700 bg-white text-slate-700 cursor-pointer"
        >
          <option value="ALL">Semua Peran</option>
          {ROLE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-3 py-1.5 text-xs border border-slate-300 rounded-md focus:outline-none focus:border-emerald-700 bg-white text-slate-700 cursor-pointer"
        >
          {FILTER_STATUS_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <Button
        variant="primary"
        size="sm"
        icon={UserPlus}
        onClick={onOpenAddModal}
      >
        Tambah Pengguna
      </Button>
    </div>
  );
}
