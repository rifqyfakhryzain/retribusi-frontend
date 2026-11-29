import { useState } from "react";
import {
  getTodayString,
  getYesterdayString,
  getAdjacentDayString,
  formatTanggalIndo,
  formatTanggalSingkat,
} from "../../../utils/formatters";

/**
 * Hook untuk mengelola navigasi menu tab dasbor dan filter periode tanggal
 */
export function useDashboardFilter() {
  const [activeMenu, setActiveMenu] = useState("live");
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(getTodayString());

  const isToday = selectedDate === getTodayString();
  const isYesterday = selectedDate === getYesterdayString();
  const formattedDateText = formatTanggalIndo(selectedDate);
  const formattedDateShort = formatTanggalSingkat(selectedDate);

  const handlePrevDay = () => {
    setSelectedDate(getAdjacentDayString(selectedDate, -1));
  };

  const handleNextDay = () => {
    const nextStr = getAdjacentDayString(selectedDate, 1);
    if (nextStr <= getTodayString()) {
      setSelectedDate(nextStr);
    }
  };

  const setPresetToday = () => {
    setSelectedDate(getTodayString());
  };

  const setPresetYesterday = () => {
    setSelectedDate(getYesterdayString());
  };

  return {
    activeMenu,
    setActiveMenu,
    isMobileSidebarOpen,
    setIsMobileSidebarOpen,
    selectedDate,
    setSelectedDate,
    isToday,
    isYesterday,
    formattedDateText,
    formattedDateShort,
    handlePrevDay,
    handleNextDay,
    setPresetToday,
    setPresetYesterday,
  };
}

export default useDashboardFilter;
