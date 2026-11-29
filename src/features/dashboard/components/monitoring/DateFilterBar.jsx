import { History, ChevronLeft, ChevronRight, Calendar, CalendarDays } from "lucide-react";
import { formatTanggalIndo, getTodayString, getYesterdayString } from "../../../../utils/formatters";

/**
 * Baris toolbar filter periode tanggal audit penerimaan retribusi
 * Menyediakan tombol pintas Hari Ini/Kemarin, stepper maju/mundur 1 hari, dan pemilih tanggal kustom
 */
export default function DateFilterBar({
  selectedDate,
  setSelectedDate,
  isToday,
  isYesterday,
  onPrevDay,
  onNextDay,
}) {
  return (
    <div className="bg-white rounded-lg border border-slate-200 p-3 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-2">
        {/* Tombol Preset Cepat */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-md border border-slate-200">
          <button
            type="button"
            onClick={() => setSelectedDate(getTodayString())}
            className={`px-3 py-1 rounded text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
              isToday
                ? "bg-white text-slate-900 shadow-2xs font-semibold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isToday ? "bg-emerald-600 animate-pulse" : "bg-slate-400"
              }`}
            />
            <span>Hari Ini</span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedDate(getYesterdayString())}
            className={`px-3 py-1 rounded text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
              isYesterday
                ? "bg-white text-slate-900 shadow-2xs font-semibold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <History className="h-3 w-3 stroke-[1.75]" />
            <span>Kemarin</span>
          </button>
        </div>

        {/* Stepper Mundur / Maju 1 Hari */}
        <div className="flex items-center border border-slate-300 rounded-md overflow-hidden bg-white">
          <button
            type="button"
            onClick={onPrevDay}
            title="Mundur 1 Hari"
            className="p-1.5 text-slate-600 hover:bg-slate-100 active:bg-slate-200 border-r border-slate-200 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4 stroke-[1.75]" />
          </button>
          <button
            type="button"
            onClick={onNextDay}
            disabled={isToday}
            title="Maju 1 Hari"
            className="p-1.5 text-slate-600 hover:bg-slate-100 active:bg-slate-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronRight className="h-4 w-4 stroke-[1.75]" />
          </button>
        </div>

        {/* Input Pemilih Tanggal Kalender */}
        <div className="flex items-center gap-1.5">
          <label
            htmlFor="dashboard-date-picker"
            className="text-xs text-slate-600 font-medium flex items-center gap-1"
          >
            <Calendar className="h-3.5 w-3.5 text-slate-500 stroke-[1.75]" />
            <span className="hidden sm:inline">Pilih:</span>
          </label>
          <input
            id="dashboard-date-picker"
            type="date"
            value={selectedDate}
            max={getTodayString()}
            onChange={(e) => {
              if (e.target.value) setSelectedDate(e.target.value);
            }}
            className="px-2.5 py-1 text-xs border border-slate-300 rounded-md font-mono text-slate-800 focus:outline-none focus:border-emerald-700 bg-white cursor-pointer"
          />
        </div>
      </div>

      {/* Label Tanggal Lengkap Format Indonesia */}
      <div className="text-right text-xs">
        <span className="font-semibold text-slate-800 flex items-center gap-1.5 md:justify-end">
          <CalendarDays className="h-3.5 w-3.5 text-emerald-700 stroke-[1.75]" />
          <span>{formatTanggalIndo(selectedDate)}</span>
        </span>
      </div>
    </div>
  );
}
