import { Search, Plus } from "lucide-react";
import Button from "../../../../components/ui/Button";

/**
 * Baris toolbar pencarian dan filter lantai katalog kios,
 * serta tombol aksi pembuka modal pendaftaran kios baru
 */
export default function KiosFilterToolbar({
  searchKios,
  setSearchKios,
  filterLantai,
  setFilterLantai,
  onOpenAddModal,
}) {
  return (
    <div className="bg-white p-3.5 rounded-lg border border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
      <div className="flex flex-1 items-center gap-2">
        <div className="relative flex-1 sm:max-w-xs">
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
          <option value="ALL">Semua Lantai</option>
          <option value="BASEMENT">Basement (Blindspot)</option>
          <option value="LANTAI_1">Lantai 1</option>
          <option value="LANTAI_2">Lantai 2</option>
        </select>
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
