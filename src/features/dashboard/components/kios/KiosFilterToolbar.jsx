import { Search, Plus } from "lucide-react";
import Button from "../../../../components/ui/Button";
import {
  FILTER_LANTAI_OPTIONS,
  FILTER_STATUS_OPTIONS,
} from "../../../../constants/retribusi";

/**
 * Baris toolbar pencarian dan filter lantai/status katalog kios,
 * serta tombol aksi pembuka modal pendaftaran kios baru
 */
export default function KiosFilterToolbar({
  searchKios,
  setSearchKios,
  filterLantai,
  setFilterLantai,
  filterStatus = "ALL",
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
            placeholder="Cari kode kios, pedagang..."
            value={searchKios}
            onChange={(e) => setSearchKios(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-300 rounded-md focus:outline-none focus:border-emerald-700 bg-white"
          />
        </div>

        <select
          value={filterLantai}
          onChange={(e) => setFilterLantai(e.target.value)}
          className="px-3 py-1.5 text-xs border border-slate-300 rounded-md focus:outline-none focus:border-emerald-700 bg-white text-slate-700 cursor-pointer"
        >
          {FILTER_LANTAI_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        {setFilterStatus && (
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
        )}
      </div>

      <Button
        variant="primary"
        size="sm"
        icon={Plus}
        onClick={onOpenAddModal}
      >
        Terbitkan Kios Baru
      </Button>
    </div>
  );
}
