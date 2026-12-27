import { useState, useEffect, useCallback, useMemo } from "react";
import retribusiService from "../../../services/retribusiService";
import socket from "../../../services/socket";
import { formatRupiah, formatWaktuWIB, getTodayString } from "../../../utils/formatters";
import { RETRIBUSI_TIMING, GPS_CONFIG } from "../../../constants/retribusi";

const INITIAL_STATS = {
  total_transaksi_lunas: 0,
  total_nominal_terkumpul: 0,
  total_fraud_ditolak: 0,
};

/**
 * Hook untuk mengelola pemantauan transaksi real-time, statistik KPI penerimaan retribusi,
 * langganan WebSocket Socket.io, dan sinkronisasi berkala
 */
export function useDashboardMonitoring({ selectedDate, kiosList = [] }) {
  const [stats, setStats] = useState(INITIAL_STATS);
  const [transactions, setTransactions] = useState([]);
  const [isLoadingMonitoring, setIsLoadingMonitoring] = useState(false);
  const [monitoringError, setMonitoringError] = useState("");
  const [isSocketConnected, setIsSocketConnected] = useState(socket.connected);
  const [realtimeNotification, setRealtimeNotification] = useState(null);
  const [newlyAddedTrxId, setNewlyAddedTrxId] = useState(null);

  const [isSyncing, setIsSyncing] = useState(false);
  const [syncFeedback, setSyncFeedback] = useState("");

  const fetchMonitoringData = useCallback(
    async (isSilent = false, targetDate = selectedDate) => {
      if (!isSilent) setIsLoadingMonitoring(true);
      setMonitoringError("");
      try {
        const [statsRes, transRes] = await Promise.all([
          retribusiService.getStatistikHariIni(targetDate),
          retribusiService.getAllTransactions({ tanggal: targetDate }),
        ]);

        if (statsRes?.data) setStats(statsRes.data);
        if (transRes?.data) setTransactions(transRes.data || []);
      } catch (err) {
        if (!isSilent) {
          setMonitoringError(
            err.response?.data?.message ||
              err.message ||
              "Gagal memuat data monitoring real-time",
          );
        }
      } finally {
        if (!isSilent) setIsLoadingMonitoring(false);
      }
    },
    [selectedDate],
  );

  // Muat data saat selectedDate berubah
  useEffect(() => {
    let isSubscribed = true;
    (async () => {
      await Promise.resolve();
      if (isSubscribed) {
        fetchMonitoringData(false, selectedDate);
      }
    })();
    return () => {
      isSubscribed = false;
    };
  }, [selectedDate, fetchMonitoringData]);

  // Lifecycle WebSocket & Data Real-Time
  useEffect(() => {
    if (!socket.connected) {
      socket.connect();
    }

    const handleConnect = () => {
      console.log("[Socket.io] Dashboard terhubung:", socket.id);
      setIsSocketConnected(true);
    };

    const handleDisconnect = (reason) => {
      console.warn("[Socket.io] Dashboard terputus:", reason);
      setIsSocketConnected(false);
    };

    const handleConnectError = (error) => {
      console.warn("[Socket.io] Kesalahan koneksi:", error.message);
      setIsSocketConnected(false);
    };

    const handleTransaksiBaru = (payload) => {
      const newTrx = payload.data;
      if (!newTrx) return;

      console.log("[Socket.io] Real-time transaksi baru diterima:", newTrx.kode_kios);

      const todayStr = getTodayString();
      const isCurrentlyToday = selectedDate === todayStr;

      if (isCurrentlyToday) {
        setNewlyAddedTrxId(newTrx.id);
        setTimeout(() => setNewlyAddedTrxId(null), RETRIBUSI_TIMING.ROW_HIGHLIGHT_DURATION_MS);

        setTransactions((prev) => {
          const alreadyExists = prev.some((t) => t.id === newTrx.id);
          if (alreadyExists) return prev;
          return [newTrx, ...prev];
        });

        setStats((prev) => ({
          ...prev,
          total_transaksi_lunas: (prev.total_transaksi_lunas || 0) + 1,
          total_nominal_terkumpul:
            (prev.total_nominal_terkumpul || 0) + Number(newTrx.nominal || 0),
        }));

        fetchMonitoringData(true, todayStr);
      }

      setRealtimeNotification({
        type: "SUCCESS",
        title: "SETORAN LAPAK DITERIMA",
        message: `Kios ${newTrx.kode_kios} (${newTrx.nama_pemilik}) telah melunasi ${formatRupiah(newTrx.nominal)}`,
        time: formatWaktuWIB(new Date()),
        isTodayView: isCurrentlyToday,
      });
    };

    const handleFraudTerdeteksi = (payload) => {
      const todayStr = getTodayString();
      const isCurrentlyToday = selectedDate === todayStr;

      if (isCurrentlyToday) {
        setStats((prev) => ({
          ...prev,
          total_fraud_ditolak: (prev.total_fraud_ditolak || 0) + 1,
        }));
        fetchMonitoringData(true, todayStr);
      }

      const detail = payload.data;
      const detailParts = [];
      if (detail?.kode_kios) detailParts.push(`Kios ${detail.kode_kios}`);
      if (detail?.petugas) detailParts.push(`Petugas: ${detail.petugas}`);
      if (
        typeof detail?.latitude === "number" &&
        typeof detail?.longitude === "number"
      ) {
        detailParts.push(
          `GPS ${detail.latitude.toFixed(GPS_CONFIG.DECIMAL_PRECISION)}, ${detail.longitude.toFixed(GPS_CONFIG.DECIMAL_PRECISION)}`,
        );
      }

      const baseMessage =
        payload.message || "Upaya penagihan di luar radius pasar diblokir!";
      const enrichedMessage =
        detailParts.length > 0
          ? `${baseMessage} (${detailParts.join(" • ")})`
          : baseMessage;

      setRealtimeNotification({
        type: "FRAUD",
        title: "PERINGATAN AUDIT SPASIAL",
        message: enrichedMessage,
        time: formatWaktuWIB(new Date()),
        isTodayView: isCurrentlyToday,
      });
    };

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("connect_error", handleConnectError);
    socket.on("transaksi_baru", handleTransaksiBaru);
    socket.on("fraud_terdeteksi", handleFraudTerdeteksi);

    const heartbeatInterval = setInterval(() => {
      if (selectedDate === getTodayString()) {
        fetchMonitoringData(true, selectedDate);
      }
    }, RETRIBUSI_TIMING.HEARTBEAT_INTERVAL_MS);

    return () => {
      clearInterval(heartbeatInterval);
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("connect_error", handleConnectError);
      socket.off("transaksi_baru", handleTransaksiBaru);
      socket.off("fraud_terdeteksi", handleFraudTerdeteksi);
    };
  }, [fetchMonitoringData, selectedDate]);

  const handleManualSync = async (onExtraSync) => {
    setIsSyncing(true);
    setSyncFeedback("");
    try {
      if (!socket.connected) {
        socket.connect();
      }
      const tasks = [fetchMonitoringData(false, selectedDate)];
      if (typeof onExtraSync === "function") {
        tasks.push(onExtraSync());
      }
      await Promise.all(tasks);
      setSyncFeedback(`Tersinkronisasi ${new Date().toLocaleTimeString("id-ID")}`);
      setTimeout(() => setSyncFeedback(""), RETRIBUSI_TIMING.SYNC_FEEDBACK_DURATION_MS);
    } catch (err) {
      console.warn("Sinkronisasi manual menemui kendala:", err);
    } finally {
      setIsSyncing(false);
    }
  };

  // Kalkulasi Transaksi Ditolak / Fraud
  const rejectedTransactions = useMemo(() => {
    return transactions.filter((t) => t.status === "DITOLAK" || !t.is_geofence_valid);
  }, [transactions]);

  // Kalkulasi Lapak Lunas & Belum Lunas (hanya menghitung kios aktif)
  const { totalLunasCount, belumLunasCount } = useMemo(() => {
    const activeKiosCount = kiosList.filter((k) => k.is_active !== false).length;
    const lunasSet = new Set(
      transactions
        .filter((t) => t.status === "LUNAS")
        .map((t) => t.kios_id || t.kode_kios),
    );
    const lunasCount = lunasSet.size > 0 ? lunasSet.size : stats.total_transaksi_lunas || 0;
    const belumCount = Math.max(0, activeKiosCount - lunasCount);
    return { totalLunasCount: lunasCount, belumLunasCount: belumCount };
  }, [transactions, stats.total_transaksi_lunas, kiosList]);

  return {
    stats,
    transactions,
    rejectedTransactions,
    totalLunasCount,
    belumLunasCount,
    isLoadingMonitoring,
    monitoringError,
    setMonitoringError,
    isSocketConnected,
    realtimeNotification,
    setRealtimeNotification,
    newlyAddedTrxId,
    isSyncing,
    syncFeedback,
    fetchMonitoringData,
    handleManualSync,
  };
}

export default useDashboardMonitoring;
